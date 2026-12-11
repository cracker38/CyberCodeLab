import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { useAuth } from "../hooks/useAuth";
import { CHANNEL_VIDEOS_URL, OFFICIAL_VIDEO } from "../lib/youtube";
import { api } from "../services/api";

type HomeData = {
  courses: { slug: string; title: string; subtitle?: string; level: string; category: string }[];
  labs: { slug: string; title: string; category: string; difficulty: string; description: string }[];
  projects: { slug: string; title: string; description: string; difficulty: string }[];
  videos: { youtubeId: string; title: string; description: string }[];
  counts?: { courses: number; labs: number; projects: number; resources: number; videos: number };
};
type Continue = { courseSlug: string; courseTitle: string; lessonSlug: string; lessonTitle: string } | null;

const starters = [
  { mark: "01", title: "Cybersecurity fundamentals", tag: "Start here", href: "/courses/cybersecurity-fundamentals", text: "Build a clear foundation in security principles, risk, and safe practice." },
  { mark: "02", title: "Networking essentials", tag: "Core skills", href: "/courses/networking-essentials", text: "Understand the protocols and systems that move data across a network." },
  { mark: "03", title: "Linux for security", tag: "Hands-on", href: "/courses/linux-for-security", text: "Get comfortable with the command line, permissions, and system basics." },
];

export function HomePage() {
  const { user } = useAuth();
  const [data, setData] = useState<HomeData | null>(null);
  const [resume, setResume] = useState<Continue>(null);

  useEffect(() => { api<HomeData>("/api/catalog").then(setData).catch(() => setData(null)); }, []);
  useEffect(() => {
    if (!user) { setResume(null); return; }
    api<{ continueLearning: Continue }>("/api/progress/dashboard").then((d) => setResume(d.continueLearning)).catch(() => setResume(null));
  }, [user]);

  const counts = data?.counts;
  const featuredCourses = data?.courses.slice(0, 3);
  const paths = featuredCourses?.length ? featuredCourses.map((course, index) => ({
    mark: String(index + 1).padStart(2, "0"), title: course.title, tag: course.level,
    href: `/courses/${course.slug}`, text: course.subtitle || course.category,
  })) : starters;

  return <>
    <Seo title="Master cybersecurity through code" description="Learn cybersecurity through structured courses, practical labs, programming, and real-world projects." path="/" />
    <section className="relative isolate overflow-hidden border-b border-white/[.07]">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10 opacity-90" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-emerald-300/[.08] blur-[100px]" />
      <div className="page-wrap grid min-h-[590px] items-center gap-12 py-16 md:grid-cols-[1.08fr_.92fr] md:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[.07] px-3 py-1.5 text-xs font-medium text-teal-100">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(98,216,184,.8)]" />
            Learn with a clear path forward
          </div>
          <h1 className="mt-6 max-w-2xl text-[2.65rem] font-semibold leading-[1.08] tracking-[-.045em] text-white sm:text-6xl">
            Build skills that make the digital world <span className="text-accent">safer.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Learn cybersecurity by understanding systems, writing code, and practicing in authorized labs. A structured path helps you know what to learn and do next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={user ? "/dashboard" : "/register"} className="btn-primary !px-6">{user ? "Go to my workspace" : "Start learning"}<span aria-hidden="true">↗</span></Link>
            <Link to="/courses" className="btn-ghost !px-6">Explore courses</Link>
          </div>
          {resume && <Link to={`/courses/${resume.courseSlug}/lessons/${resume.lessonSlug}`} className="mt-8 flex max-w-lg items-center gap-4 rounded-2xl border border-white/10 bg-[#101820]/90 p-4 transition hover:border-accent/40">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-lg text-accent" aria-hidden="true">▶</span>
            <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wider text-accent">Pick up where you left off</span><span className="mt-1 block truncate text-sm font-semibold text-white">{resume.lessonTitle}</span><span className="block truncate text-xs text-slate-400">{resume.courseTitle}</span></span>
            <span className="text-slate-500" aria-hidden="true">→</span>
          </Link>}
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-5 text-xs text-slate-400">
            <span className="flex items-center gap-2"><span className="text-accent">✓</span> Structured learning paths</span>
            <span className="flex items-center gap-2"><span className="text-accent">✓</span> Progress saved to your account</span>
            <span className="flex items-center gap-2"><span className="text-accent">✓</span> Authorized practice only</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px]">
          <div aria-hidden className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-accent/10 via-transparent to-sky-400/[.07] blur-2xl" />
          <div className="surface relative overflow-hidden rounded-[1.6rem] border-white/10 p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-white/[.08] pb-4">
              <div className="flex items-center gap-3"><img src="/cybercode-lab-logo.png" alt="" className="h-9 w-9 object-contain" /><div><p className="text-sm font-semibold text-white">Your learning workspace</p><p className="mt-0.5 text-xs text-slate-500">A practical way to grow your skills</p></div></div>
              <span className="rounded-full border border-accent/20 bg-accent/[.07] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-accent">Live path</span>
            </div>
            <div className="mt-5 rounded-2xl border border-white/[.07] bg-[#0b1217] p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div><p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">Recommended starting point</p><h2 className="mt-2 text-lg font-semibold text-white">Cybersecurity fundamentals</h2><p className="mt-1 text-sm text-slate-400">Understand the principles behind safer systems.</p></div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/15 bg-accent/[.08] text-accent" aria-hidden="true">01</span>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-slate-400"><span>Learning path</span><span>Beginner friendly</span></div>
              <div className="mt-2 h-1.5 rounded-full bg-white/[.08]"><div className="h-full w-[38%] rounded-full bg-gradient-to-r from-accent to-teal-200" /></div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {["Learn", "Practice", "Build"].map((step, i) => <div key={step} className={`rounded-xl border px-3 py-2.5 text-center ${i === 0 ? "border-accent/25 bg-accent/[.07] text-teal-100" : "border-white/[.06] bg-white/[.02] text-slate-400"}`}><span className="block font-mono text-[9px] text-slate-500">0{i + 1}</span><span className="mt-1 block text-xs font-medium">{step}</span></div>)}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <MiniFeature label="Course library" value={counts ? `${counts.courses} courses` : "Guided lessons"} mark="01" />
              <MiniFeature label="Hands-on work" value={counts ? `${counts.labs} practice labs` : "Safe environments"} mark="02" />
            </div>
            <p className="mt-4 flex items-center gap-2 px-1 text-[11px] text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Designed for learning at your pace</p>
          </div>
        </div>
      </div>
    </section>

    <section className="page-wrap -mt-1 py-7">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric value={counts?.courses ?? 15} label="Learning paths" />
        <Metric value={counts?.labs ?? "—"} label="Practice labs" />
        <Metric value={counts?.projects ?? "—"} label="Build projects" />
        <Metric value={counts?.resources ?? "—"} label="Study resources" />
      </div>
    </section>

    <section className="page-wrap py-14 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-2xl"><p className="eyebrow">A clear place to begin</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Start with the fundamentals</h2><p className="mt-3 text-slate-400">Build a foundation, explore what interests you, and keep moving forward at your own pace.</p></div>
        <Link to="/courses" className="btn-ghost">Browse all courses <span aria-hidden="true">→</span></Link>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {paths.map((path) => <Link key={path.href} to={path.href} className="surface catalog-card group p-5 transition duration-200 hover:-translate-y-1 hover:border-accent/30 sm:p-6">
          <div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[.08] bg-white/[.035] font-mono text-xs text-accent">{path.mark}</span><span className="rounded-full bg-white/[.045] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">{path.tag}</span></div>
          <h3 className="mt-5 text-lg font-semibold text-white transition group-hover:text-accent">{path.title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">{path.text}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">View course <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></span>
        </Link>)}
      </div>
    </section>

    <section className="page-wrap pb-14 sm:pb-20">
      <div className="grid gap-4 lg:grid-cols-3">
        <PathCard to="/labs" number="01" title="Practice in safe labs" text="Apply concepts in contained environments built for learning and authorized use." action="Explore labs" />
        <PathCard to="/projects" number="02" title="Build something useful" text="Turn what you learn into projects you can explain and keep improving." action="Explore projects" />
        <PathCard to="/learn" number="03" title="See the full roadmap" text="Understand the recommended learning order and choose your next milestone." action="Open roadmap" />
      </div>
    </section>

    <section className="page-wrap pb-16 sm:pb-20">
      <div className="surface overflow-hidden">
        <div className="grid items-center lg:grid-cols-[1.1fr_.9fr]">
          <div className="p-6 sm:p-9 lg:p-11"><p className="eyebrow">CyberCode Lab services</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Technology support built around your goals.</h2><p className="mt-4 max-w-xl leading-7 text-slate-400">Beyond learning, CyberCode Lab supports software and web development, mobile applications, cybersecurity, networking, AI automation, training, and IT troubleshooting.</p><div className="mt-7 flex flex-wrap gap-3"><a href="mailto:info@cybercodelab.com" className="btn-primary">Talk to our team <span aria-hidden="true">↗</span></a><a href={CHANNEL_VIDEOS_URL} target="_blank" rel="noreferrer" className="btn-ghost">Watch on YouTube</a></div></div>
          <div className="border-t border-white/[.07] bg-black/10 p-4 lg:border-l lg:border-t-0"><img src="/cybercode-lab-services.png" alt="CyberCode Lab technology services" className="mx-auto max-h-[460px] w-full rounded-xl object-contain" /></div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-slate-500"><span>{data?.videos?.[0]?.title ?? OFFICIAL_VIDEO.title}</span><Link to="/youtube" className="text-accent hover:text-teal-200">Watch preview on CyberCode Lab →</Link></div>
    </section>
  </>;
}

function MiniFeature({ label, value, mark }: { label: string; value: string; mark: string }) {
  return <div className="rounded-xl border border-white/[.07] bg-white/[.025] p-3"><p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">{mark} · {label}</p><p className="mt-1.5 text-sm font-medium text-slate-200">{value}</p></div>;
}
function Metric({ value, label }: { value: number | string; label: string }) {
  return <div className="stat-card rounded-xl border border-white/[.06] px-4 py-4 sm:px-5"><p className="text-2xl font-semibold tracking-tight text-white">{value}</p><p className="mt-1 text-xs text-slate-400">{label}</p></div>;
}
function PathCard({ to, number, title, text, action }: { to: string; number: string; title: string; text: string; action: string }) {
  return <Link to={to} className="surface group flex items-start gap-4 p-5 transition hover:border-accent/30"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/[.08] font-mono text-xs text-accent">{number}</span><span><span className="block font-semibold text-white group-hover:text-accent">{title}</span><span className="mt-2 block text-sm leading-6 text-slate-400">{text}</span><span className="mt-4 block text-xs font-semibold text-accent">{action} →</span></span></Link>;
}
