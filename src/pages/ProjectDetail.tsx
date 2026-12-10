import { Link, useLocation } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { projects, getProjectCategories } from "../content";
import { Heading, Art } from "../components/Shared";
import NotFound from "./NotFound";
import { lazy, Suspense } from "react";
const WorldPlateChronicles = lazy(() => import("./WorldPlateChronicles"));
const VirginiaAirQualityCaseStudy = lazy(() => import("../components/VirginiaAirQualityCaseStudy"));
const HitSongCaseStudy = lazy(() => import("../components/hit-song/HitSongCaseStudy"));
const MathEverydayCaseStudy = lazy(() => import("../components/math-everyday/MathEverydayCaseStudy"));
const CustomerLoyaltyCaseStudy = lazy(() => import("../components/customer-loyalty/CustomerLoyaltyCaseStudy"));
export default function ProjectDetail() {
  const slug = useLocation().pathname.split("/").pop();
  const p = projects.find((p) => p.slug === slug);
  if (!p) return <NotFound />;
  if (p.slug === "world-plate-chronicles") return <Suspense fallback={<p role="status">Opening the kitchen notebook…</p>}><WorldPlateChronicles /></Suspense>;
  if (p.slug === "predicting-customer-loyalty") return <Suspense fallback={<p role="status">Loading customer loyalty case study…</p>}><CustomerLoyaltyCaseStudy /></Suspense>;
  if (p.slug === "math-everyday") return <Suspense fallback={<p role="status">Loading visual stories…</p>}><MathEverydayCaseStudy /></Suspense>;
  if (p.slug === "what-makes-a-hit-song") return <Suspense fallback={<p role="status">Loading music analytics…</p>}><HitSongCaseStudy /></Suspense>;
  if (p.slug === "virginia-air-quality") return <Suspense fallback={<p role="status">Loading research case study…</p>}><VirginiaAirQualityCaseStudy /></Suspense>;
  return (
    <>
      <Link className="back-link" to="/projects">
        <ChevronLeft size={16} />
        All projects
      </Link>
      <Heading label={getProjectCategories(p).join(" · ")} title={p.title} text={p.description} />
      <div className="tags detail-tags">
        {p.tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      {!p.overview && <Art kind={p.kind} large />}
      <div className="detail-layout">
        <aside>
          {p.overview ? (
            <>
              <div className="eyebrow">INSTITUTION & YEAR</div>
              <p>{p.institution}</p>
              <p><time dateTime={String(p.year)}>{p.year}</time></p>
            </>
          ) : (
            <>
              <div className="eyebrow">PROJECT NOTES</div>
              <p>Initial overview</p>
              <p className="muted">Further documentation coming soon.</p>
            </>
          )}
        </aside>
        <div>
          {p.overview ? (
            <section className="prose-block">
              <h2>Project overview</h2>
              <p>{p.overview}</p>
            </section>
          ) : [
            ["The problem", p.problem],
            ["The approach", p.approach],
            ["Tools & methods", p.tools.join(" · ")],
            ["Results", p.results],
            [
              "Visuals & source",
              "Placeholder: project screenshots, source links, and supporting materials have not yet been provided. The artwork above is an abstract illustration.",
            ],
          ].map(([t, b]) => (
            <section className="prose-block" key={t}>
              <h2>{t}</h2>
              <p>{b}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
