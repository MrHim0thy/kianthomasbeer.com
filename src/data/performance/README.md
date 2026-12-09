# Performance Lab data and maintenance

The browser loads `public/data/performance-lab/health-snapshot.json`, a derived, public-only athletic snapshot. Raw exports remain outside the repository. No live connection, account identifiers, walking asymmetry, oxygen saturation or basal energy records are published.

Update from an external export with:

    node scripts/import-performance.mjs "C:/Users/kayen/Downloads/performance_lab_update.json"
    node scripts/test-performance-snapshot.mjs
    npm run build

The importer appends, preserves existing rows and is idempotent. Existing conflicting records fail rather than being overwritten. Back up the derived file before importing a new schema. New export arrays are allowlisted; unrelated raw fields never pass through. Unit metadata is absent in this supplied export: standard HealthKit export units are interpreted as metres, kg, kcal, bpm, breaths/min and mL/kg/min. Confirm this upstream before relying on absolute converted weight or distance. Workout distance and daily distance remain separate.

The Nov 5–Dec 8 update adds 53 unique intervals to 46 historical workouts, for 99 workouts and 4,346.35 reported minutes. Four repeated intervals were collapsed. Three conflicting calorie values become null; one interval with activity codes 3000 and 63 becomes unclassified. No distinct overlapping intervals remain. Future ambiguous overlaps are excluded by the loader's conservative reconciliation. Adjacent workouts remain separate. Duration uses reported active duration, which can differ from interval elapsed time.

All original records are retained byte-for-byte as JSON objects. Daily steps now total 266,190 across 48 observed dates. Missing observations remain null/gaps, never inferred zeros. Source local date strings and offsets are retained. December 8 is potentially incomplete. Reporting windows are inclusive; weeks start Monday; boundary periods may be partial. Frequency uses calendar days, not only observed days. Comparisons require at least three observations in both windows and show coverage counts; they compare available means, not matched-day causal effects.

New sleep sessions group asleep segments separated by at most 90 minutes. Only codes 1,3,4,5 are asleep; in-bed 0 and awake 2 are excluded. Duration is the union of intervals, avoiding duplicate/overlapping time. New sessions are dated by wake date; historical dates retain their original convention. Daily total includes naps, while duration consistency uses the longest session per date. Stage charts sum core/deep/REM by date; stage detail is unavailable for old sessions. Duration variation is not a recovery score or bedtime regularity.

HealthKit types verified against https://learn.microsoft.com/en-us/dotnet/api/healthkit.hkworkoutactivitytype and sleep categories at https://learn.microsoft.com/en-us/dotnet/api/healthkit.hkcategoryvaluesleepanalysis . Code 75 means disc sports, not necessarily ultimate. Conflicting codes remain unclassified. VO2 max has only three equal estimates (Dec 5–7), so no improvement is inferred. No exercise HR ranges, zones, HRV, readiness or proprietary load data exist.

Architecture: `snapshot.ts` validates and loads the snapshot; `PerformanceLab.tsx` handles shared reporting windows, tabs and accessible dashboard interactions; `SnapshotChart.tsx` supplies keyboard/touch marks and expandable tables. Page styles and colors are scoped under `.performance-lab`. The dedicated optimized hero asset is derived from the existing ultimate photograph; its original remains untouched. No shared navigation/footer styling changed, and no dependencies were added.

Future manually verified athletic tests should use records with unique id, date, test (10m sprint, 40-yard dash, vertical/broad jump, agility, repeated sprint, strength or ultimate drill), numeric value, unit and protocol. Add an optional `athleticTests` collection and corresponding table when actual approved results exist; the current testing notebook is an explicit empty state, with no invented results.

Validation: production TypeScript/Vite build; snapshot tests cover historical retention, totals, duplicates, conflicts, missing metrics, sleep unions/stage totals, privacy allowlist and repeat imports. Journal regression suite remains unchanged and passes. No lint script is configured. Live checks cover all tabs, presets/custom dates, sport/monthly aggregation, chart readouts, mobile and tablet layouts. Preview: `/#/performance-lab`.
