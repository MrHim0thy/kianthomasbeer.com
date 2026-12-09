import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const good = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
export function unionMinutes(rows) { const intervals = rows.map(r => [r.start_time_ms, r.end_time_ms]).sort((a, b) => a[0] - b[0]); let total = 0, end = -Infinity; for (const [a, b] of intervals) {
    if (!Number.isFinite(a) || !Number.isFinite(b) || b <= a)
        throw Error('Invalid sleep interval');
    total += Math.max(0, b - Math.max(a, end));
    end = Math.max(end, b);
} return total / 60000; }
export function importPerformance(old, raw) {
    if (!raw.metrics || raw.timezone !== 'America/New_York')
        throw Error('Unsupported export');
    const out = structuredClone(old), m = raw.metrics;
    let duplicates = 0, conflicts = 0;
    const incoming = new Map();
    for (const w of m.workout ?? []) {
        const code = Number(w.activity.match(/rawValue: (\d+)/)?.[1]);
        if (!Number.isInteger(code) || !good(w.duration_sec) || w.end_time_ms <= w.start_time_ms)
            throw Error('Invalid workout');
        const key = w.start_time_ms + '|' + w.end_time_ms;
        const row = { date: w.start_time_local.slice(0, 10), start: w.start_time_local, end: w.end_time_local, activityCode: code, activity: 'HealthKit activity', durationMinutes: w.duration_sec / 60, distanceMiles: good(w.total_distance_m) ? w.total_distance_m / 1609.344 : null, energyKcal: good(w.total_energy_kcal) ? w.total_energy_kcal : null };
        if (incoming.has(key)) {
            duplicates++;
            const prior = incoming.get(key);
            if (prior.activityCode !== code) {
                prior.activityCode = 0;
                prior.activity = 'Conflicting source activity labels';
                conflicts++;
            }
            for (const field of ['durationMinutes', 'distanceMiles', 'energyKcal'])
                if (prior[field] !== row[field])
                    prior[field] = null;
        }
        else
            incoming.set(key, row);
    }
    const merge = (key, rows, id) => { const existing = new Map((out[key] ?? []).map(r => [id(r), r])); for (const row of rows) {
        const k = id(row);
        if (existing.has(k) && JSON.stringify(existing.get(k)) !== JSON.stringify(row))
            throw Error('Existing ' + key + ' record differs; review rather than overwrite');
        existing.set(k, row);
    } out[key] = [...existing.values()].sort((a, b) => a.date.localeCompare(b.date)); };
    merge('workouts', [...incoming.values()], r => Date.parse(r.start) + '|' + Date.parse(r.end));
    const values = (key) => new Map((m[key] ?? []).map(r => { if (!good(r.value))
        throw Error('Invalid ' + key); return [r.time_local.slice(0, 10), r.value]; }));
    const steps = values('stepCount'), distance = values('distanceWalkingRunning'), energy = values('activeEnergyBurned');
    merge('dailyActivity', [...new Set([...steps.keys(), ...distance.keys(), ...energy.keys()])].map(date => ({ date, steps: steps.get(date) ?? null, walkingRunningMiles: distance.has(date) ? distance.get(date) / 1609.344 : null, activeEnergyKcal: energy.get(date) ?? null })), r => r.date);
    merge('restingHeartRate', [...values('restingHeartRate')].map(([date, bpm]) => ({ date, bpm })), r => r.date);
    for (const [source, key, factor] of [['vo2Max', 'vo2Max', 1], ['bodyMass', 'bodyWeight', 2.20462262185], ['heartRate', 'averageHeartRate', 1], ['respiratoryRate', 'respiratoryRate', 1]])
        merge(key, [...values(source)].map(([date, value]) => ({ date, value: value * factor })), r => r.date);
    const asleep = (m.sleepAnalysis ?? []).filter(r => [1, 3, 4, 5].includes(r.value_code)).sort((a, b) => a.start_time_ms - b.start_time_ms);
    const groups = [];
    for (const r of asleep) {
        const last = groups.at(-1);
        if (!last || r.start_time_ms - last.end > 90 * 60000)
            groups.push({ rows: [r], end: r.end_time_ms });
        else {
            last.rows.push(r);
            last.end = Math.max(last.end, r.end_time_ms);
        }
    }
    merge('sleepSessions', groups.map(g => { const last = g.rows.reduce((a, b) => a.end_time_ms > b.end_time_ms ? a : b); return { date: last.end_time_local.slice(0, 10), end: last.end_time_local, start: g.rows[0].start_time_local, minutesAsleep: unionMinutes(g.rows), coreMinutes: unionMinutes(g.rows.filter(r => r.value_code === 3)), deepMinutes: unionMinutes(g.rows.filter(r => r.value_code === 4)), remMinutes: unionMinutes(g.rows.filter(r => r.value_code === 5)) }; }), r => r.end);
    const dates = Object.values(out).filter(Array.isArray).flat().map(r => r?.date).filter(Boolean).sort();
    out.metadata = { ...out.metadata, snapshotCreated: raw.endDate, lastDataDate: dates.at(-1), notes: [...old.metadata.notes.filter(n => !n.startsWith('Steps are')), ...(old.metadata.imports?.includes(raw.endDate) ? [] : [`Update through ${raw.endDate}: ${incoming.size} unique workout intervals; ${duplicates} repeated intervals removed (conflicting measurements set to null); ${conflicts} conflicting activity interval left unclassified.`, 'December 8, 2026 may be incomplete. New sleep is assigned to wake date; asleep interval unions exclude in-bed and awake time.', 'Daily source values interpreted in standard HealthKit export units: metres, kg, kcal, bpm, breaths/min and mL/kg/min. Source omits explicit unit metadata; confirm upstream units before future imports.'])], imports: [...new Set([...(old.metadata.imports ?? []), raw.endDate])] };
    return out;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    if (!process.argv[2])
        throw Error('Pass an external raw export path');
    const target = 'public/data/performance-lab/health-snapshot.json';
    const result = importPerformance(JSON.parse(fs.readFileSync(target)), JSON.parse(fs.readFileSync(process.argv[2])));
    fs.writeFileSync(target, JSON.stringify(result, null, 2) + '\n');
    console.log('Imported derived athletic metrics only.', Object.fromEntries(Object.entries(result).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v.length])));
}
