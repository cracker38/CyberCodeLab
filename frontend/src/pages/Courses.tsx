import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { AsyncState, CardLink, Field, PageHeader, ProgressBar, inputClass } from "../components/ui";
import { useAuth } from "../hooks/useAuth";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { queryString } from "../lib/query";
import { api } from "../services/api";
import type { Course, Facets } from "../types";

const COURSE_LEVELS = [
  {
    value: "Beginner",
    title: "Basic · Beginner",
    description: "Start with cybersecurity, networking, and Linux foundations. No prior security experience is expected.",
  },
  {
    value: "Intermediate",
    title: "Intermediate",
    description: "Build on the fundamentals with coding, cloud, defensive operations, secure development, and authorized penetration testing.",
  },
  {
    value: "Advanced",
    title: "Advanced",
    description: "Apply deeper investigation and engineering skills to forensics, incident response, advanced assessment, and secure delivery.",
  },
] as const;

export function CoursesPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [facets, setFacets] = useState<Facets>({ levels: [], categories: [] });
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const search = useDebouncedValue(q);

  const courseGroups = COURSE_LEVELS.map((group) => ({
    ...group,
    courses: courses.filter((course) => course.level === group.value),
  })).filter((group) => group.courses.length > 0);
  const activeFilters = Number(Boolean(search)) + Number(Boolean(level)) + Number(Boolean(category));

  useEffect(() => {
    setLoading(true);
    api<{ courses: Course[]; facets: Facets }>(`/api/courses${queryString({ q: search, level, category })}`)
      .then((d) => {
        setCourses(d.courses);
        setFacets(d.facets ?? { levels: [], categories: [] });
        setError("");
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [search, level, category, user]);

  return (
    <>
      <Seo
        title="Courses"
        description="Explore structured cybersecurity courses in authorized penetration testing, secure development, blue-team operations, cloud security, forensics, DevSecOps, privacy, and more."
        path="/courses"
      />
      <div className="page-wrap py-12">
        <PageHeader kicker="Learn · Courses" title="Structured courses">
          <p>
            Choose a skill path, learn in focused lessons, then put each idea into practice. Your progress is saved when you sign in.
          </p>
        </PageHeader>
        <Link
          to="/paths/ethical-penetration-testing"
          className="surface group mt-7 flex items-center gap-4 overflow-hidden border-accent/15 bg-gradient-to-r from-accent/[.08] via-[#101820] to-[#101820] p-4 transition-colors hover:border-accent/40 sm:p-5"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/15 bg-accent/10 text-accent" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.75 4.5 7.5v5.25c0 4.1 3.2 6.55 7.5 7.5 4.3-.95 7.5-3.4 7.5-7.5V7.5L12 3.75Zm-3 8 2 2 4-4" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-accent">Featured learning path · three levels</span>
            <span className="mt-1 block font-semibold text-white">Ethical Penetration Testing</span>
            <span className="mt-1 block text-sm text-slate-400">Progress through Basic, Intermediate, and Advanced modules in contained, authorized labs.</span>
          </span>
          <span className="hidden shrink-0 text-sm font-medium text-accent sm:block">Explore path <span aria-hidden="true">→</span></span>
        </Link>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow">Course library</p><h2 className="mt-1 text-xl font-semibold text-white">Find your next skill</h2></div>
          {!loading && !error && <p className="text-sm text-slate-400" aria-live="polite">{courses.length} {courses.length === 1 ? "course" : "courses"}{activeFilters ? " found" : " available"}</p>}
        </div>
        <div className="mt-5 overflow-x-auto pb-1" role="group" aria-label="Filter courses by level">
          <div className="flex w-max min-w-full gap-2">
            <button
              type="button"
              aria-pressed={!level}
              onClick={() => setLevel("")}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${!level ? "border-accent bg-accent text-ink-950" : "border-line bg-ink-900/70 text-slate-300 hover:border-accent/50 hover:text-white"}`}
            >
              All
            </button>
            {COURSE_LEVELS.map((courseLevel) => (
              <button
                key={courseLevel.value}
                type="button"
                aria-label={courseLevel.value === "Beginner" ? "Basic (Beginner)" : courseLevel.value}
                aria-pressed={level === courseLevel.value}
                onClick={() => setLevel(courseLevel.value)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${level === courseLevel.value ? "border-accent bg-accent text-ink-950" : "border-line bg-ink-900/70 text-slate-300 hover:border-accent/50 hover:text-white"}`}
              >
                {courseLevel.value === "Beginner" ? "Basic" : courseLevel.value}
              </button>
            ))}
          </div>
        </div>
        <div className="surface mt-4 grid gap-4 p-4 md:grid-cols-[1.3fr_1fr_auto] md:items-end">
          <Field label="Search courses">
            <input className={inputClass} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “networking” or “Python”" type="search" />
          </Field>
          <Field label="Category">
            <select className={inputClass} value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {(facets.categories ?? []).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          {activeFilters > 0 && <button type="button" className="btn-ghost min-h-[42px] !px-3 text-xs" onClick={() => { setQ(""); setLevel(""); setCategory(""); }}>Clear filters <span className="text-slate-500">{activeFilters}</span></button>}
        </div>
        <AsyncState
          loading={loading}
          error={error}
          hasItems={courses.length > 0}
          empty="No courses match those filters"
          emptyHint="Clear the search or pick another category."
        >
          <div className="mt-8 space-y-10">
            {courseGroups.map((group) => (
              <section key={group.value} aria-labelledby={`level-${group.value.toLowerCase()}`}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 id={`level-${group.value.toLowerCase()}`} className="text-xl font-semibold text-white">
                      {group.title}
                    </h2>
                    <p className="mt-1 max-w-3xl text-sm text-slate-400">{group.description}</p>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500">
                    {group.courses.length} {group.courses.length === 1 ? "course" : "courses"}
                  </span>
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {group.courses.map((c) => (
                    <CardLink
                      key={c.id}
                      to={`/courses/${c.slug}`}
                      title={c.title}
                      meta={`${c.category} · ${group.title} · ${c.estimatedHours}h`}
                      footer={
                        <div className="mt-4">
                          {c.enrolled ? (
                            <>
                              <ProgressBar
                                percent={c.progressPercent ?? 0}
                                label={c.completed
                                  ? `Completed · ${c.lessonCount ?? 0} lessons`
                                  : `${c.lessonsCompleted ?? 0} of ${c.lessonCount ?? 0} lessons · ${c.progressPercent ?? 0}% complete`}
                              />
                              {(c.lessonsStarted ?? 0) > 0 && !c.completed && (
                                <p className="mt-2 text-xs text-amber-200">{c.lessonsStarted} lesson{c.lessonsStarted === 1 ? "" : "s"} in progress</p>
                              )}
                            </>
                          ) : (
                            <p className="font-mono text-[11px] text-slate-500">
                              {c.lessonCount ? `${c.lessonCount} lessons` : "Open to view the syllabus"}
                            </p>
                          )}
                        </div>
                      }
                    >
                      {c.subtitle ?? c.description}
                    </CardLink>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </AsyncState>
      </div>
    </>
  );
}
