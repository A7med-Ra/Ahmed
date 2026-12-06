"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Lock, X, XCircle } from "lucide-react";
import Link from "next/link";
import { useLang } from "@/hooks/useLang";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import ProjectCoverCollage from "@/components/ProjectCoverCollage";
import { scrollPageTo } from "@/lib/lenisControl";

const modalCopy = {
  ar: {
    status: "قيد التجهيز",
    message: "شغالين حالياً على تجهيز دراسة الحالة وكتابة المحتوى التفصيلي لهذا المشروع.. برجاء المحاولة لاحقاً.",
    close: "إغلاق",
    dismiss: "حسناً، فهمت",
  },
  en: {
    status: "In Progress",
    message: "We're currently working on the detailed case study and copywriting for this project. Please check back soon.",
    close: "Close",
    dismiss: "Got it",
  },
};

export default function CaseStudies({ imageGroups }: { imageGroups: string[] }) {
  const { t, lang } = useLang();
  const reduceMotion = useReducedMotion();
  const [f, setF] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const filterKeys = ["all", "jewelry", "services", "software", "marketing"] as const;
  const list = projects.filter(p => f === "all" || (f === "services" ? p.category === "services" : p.category === f));
  const selectedProject = projects.find(project => project.id === selectedId);
  const text = modalCopy[lang];

  useEffect(() => {
    let projectId: string | null = null;
    try {
      projectId = sessionStorage.getItem("projectReturnId");
      if (projectId) sessionStorage.removeItem("projectReturnId");
    } catch {}
    if (!projectId) return;
    const frame = requestAnimationFrame(() => {
      const card = document.getElementById(`project-${projectId}`);
      if (!card) return;
      const margin = Number.parseFloat(getComputedStyle(card).scrollMarginTop) || 0;
      scrollPageTo(card.getBoundingClientRect().top + window.scrollY - margin);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="cases" className="mx-auto max-w-6xl px-5 py-24">
      <span id="projects" className="scroll-anchor" aria-hidden="true" />
      <Reveal>
        <h2 className="text-3xl font-bold text-white md:text-4xl">{t("cases.title")}</h2>
        <p className="mt-3 text-lg text-muted">{t("cases.subtitle")}</p>
        <div className="mt-8 inline-flex max-w-full flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-card/90 p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl">
          {filterKeys.map(x => (
            <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)} className={`project-filter relative isolate rounded-xl px-4 py-2 text-sm transition-colors duration-300 ${f === x ? "text-onaccent" : "text-muted hover:text-white"}`}>
              {f === x && <motion.span layoutId="cases-filter-active" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-xl border border-accent bg-accent shadow-[0_0_24px_rgb(var(--color-accent)/0.1)]" />}
              {t(`cases.filters.${x}`)}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="mt-10 grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((project, index) => {
            const projectIndex = projects.filter(item => item.contentInProgress).indexOf(project);
            const images = imageGroups.slice(projectIndex * 3, projectIndex * 3 + 3);
            const hasCover = Boolean(project.contentInProgress && images.length === 3);
            const title = project.contentInProgress
              ? t(`cases.clients.${project.id}`)
              : project.comingSoonTitle?.[lang] ?? t(`cases.items.${project.id}.name`);
            return (
              <motion.article
                id={`project-${project.id}`}
                key={project.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: reduceMotion ? 0 : 0.24 }}
                className={`scroll-mt-[4.5rem] h-full ${list.length === 5 && index === 3 ? "lg:col-start-3" : ""} ${list.length === 5 && index === 4 ? "lg:col-start-7" : ""} lg:col-span-4`}
              >
                {project.contentInProgress ? <button
                  type="button"
                  onClick={() => hasCover && project.contentInProgress && setSelectedId(project.id)}
                  disabled={!hasCover}
                  aria-haspopup={hasCover ? "dialog" : undefined}
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-card text-start text-white shadow-lg shadow-black/10 backdrop-blur-md transition-all duration-500 ${hasCover ? "cursor-pointer hover:-translate-y-2 hover:border-accent/50 hover:shadow-[0_20px_50px_rgb(var(--color-accent)/0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" : "cursor-default"}`}
                >
                  <span className="sr-only">{hasCover ? `${title} — ${t("cases.read")}` : title}</span>
                  <div className="w-full p-3 pb-0">
                    {hasCover ? (
                      <ProjectCoverCollage images={images} badge={t(`cases.filters.${project.category}`)} alt={title} glowClass={project.glowClass ?? "bg-gradient-to-tr from-accent/30 via-sky-400/20 to-indigo-500/20"} />
                    ) : (
                      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100/90 dark:border-white/5 dark:bg-[#0B1120]">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-accent shadow-[0_0_35px_rgb(var(--color-accent)/0.25)]"><Lock size={32} strokeWidth={1.8} aria-hidden="true" /></div>
                        <span className="absolute right-4 top-4 rounded-full border border-accent/30 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-accent dark:bg-[#111827]/95">{lang === "ar" ? "قريباً" : "Coming Soon"}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 pt-4">
                    <div>
                      <h3 className="mb-2.5 text-xl font-bold text-white transition-colors group-hover:text-accent md:text-2xl">{title}</h3>
                      <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-muted">{project.comingSoonDescription?.[lang]}</p>
                    </div>
                    <div className={`flex w-full items-center justify-between rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-300 ${hasCover ? "border-white/10 bg-card/80 text-white group-hover:border-accent group-hover:bg-accent group-hover:text-onaccent" : "cursor-not-allowed border-white/10 bg-white/5 text-muted opacity-80"}`}>
                      <span>{hasCover ? t("cases.read") : lang === "ar" ? "قريباً" : "Coming Soon"}</span>
                      {hasCover ? <span aria-hidden="true">{lang === "ar" ? "←" : "→"}</span> : <Lock size={17} aria-hidden="true" />}
                    </div>
                  </div>
                </button> : <Link
                  href={`/projects/${project.id}/`}
                  prefetch={true}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-card text-white shadow-lg shadow-black/10 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 hover:shadow-[0_20px_50px_rgb(var(--color-accent)/0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <div className="relative w-full p-3 pb-0">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-100 dark:border-white/10 dark:bg-[#0B1120]">
                      <img src={project.image.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${project.image}` : project.image} alt={title} width={1280} height={800} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute right-4 top-4 max-w-[calc(100%-2rem)] truncate rounded-full border border-accent/35 bg-card/80 px-3.5 py-1.5 text-xs font-semibold text-accent backdrop-blur-md">{t(`cases.items.${project.id}.industry`)}</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 pt-4">
                    <div>
                      <h3 className="mb-2.5 text-xl font-bold transition-colors group-hover:text-accent md:text-2xl">{title}</h3>
                      <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-muted">{t(`cases.items.${project.id}.summary`)}</p>
                    </div>
                    <div className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-card/80 px-5 py-3 text-sm font-semibold transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-onaccent">
                      <span>{t("cases.read")}</span><span aria-hidden="true">{lang === "ar" ? "←" : "→"}</span>
                    </div>
                  </div>
                </Link>}
              </motion.article>
            );
          })}
        </AnimatePresence>
        {list.length === 0 && <p className="col-span-full text-muted">{t("cases.empty")}</p>}
      </div>
      <div className="mt-10 text-center">
        <Link href="/gallery/" className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-6 py-3 font-semibold text-accent transition hover:bg-accent hover:text-onaccent">{lang === "ar" ? "شاهد جميع التصاميم ←" : "View all designs →"}</Link>
      </div>

      {typeof document !== "undefined" && createPortal(<AnimatePresence>
        {selectedProject && <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onMouseDown={event => { if (event.target === event.currentTarget) setSelectedId(null); }}
          role="presentation"
        >
          <motion.div
            role="dialog" aria-modal="true" aria-labelledby="progress-title" aria-describedby="progress-description"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }} transition={{ duration: reduceMotion ? 0 : 0.22 }}
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 text-center text-slate-900 shadow-2xl dark:border-white/10 dark:bg-[#0F172A] dark:text-white sm:p-8"
          >
            <button type="button" onClick={() => setSelectedId(null)} aria-label={text.close} className="absolute right-4 top-4 rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10"><X size={20} /></button>
            <motion.div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/15 text-orange-500" initial={reduceMotion ? false : { rotate: -180, scale: 0.5 }} animate={reduceMotion ? undefined : { rotate: 0, scale: 1, boxShadow: ["0 0 0 0 rgba(249,115,22,0)", "0 0 26px 5px rgba(249,115,22,0.22)", "0 0 0 0 rgba(249,115,22,0)"] }} transition={{ duration: reduceMotion ? 0 : 0.7, boxShadow: { duration: 1.8, repeat: Infinity } }}><XCircle size={31} strokeWidth={1.8} aria-hidden="true" /></motion.div>
            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-600 dark:text-orange-300">{text.status}</span>
            <h2 id="progress-title" className="mt-4 text-2xl font-bold">{text.status}</h2>
            <span className="mt-3 inline-flex max-w-full truncate rounded-full bg-slate-100 px-3.5 py-1.5 text-sm font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">{selectedProject.comingSoonTitle?.[lang]}</span>
            <p id="progress-description" className="mt-4 leading-8 text-slate-600 dark:text-slate-300" dir={lang === "ar" ? "rtl" : "ltr"}>{text.message}</p>
            <button type="button" onClick={() => setSelectedId(null)} className="mt-7 w-full rounded-xl bg-accent px-5 py-3 font-semibold text-onaccent shadow-lg shadow-accent/20 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{text.dismiss}</button>
          </motion.div>
        </motion.div>}
      </AnimatePresence>, document.body)}
    </section>
  );
}
