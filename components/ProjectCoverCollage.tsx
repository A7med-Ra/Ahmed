import { asset } from "@/lib/asset";

export default function ProjectCoverCollage({ images, badge, alt, glowClass }: { images: string[]; badge: string; alt: string; glowClass: string }) {
  return (
    <div className="group/collage relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/60 bg-gradient-to-br from-slate-100 via-white to-slate-200 px-5 dark:border-white/10 dark:from-slate-900 dark:via-[#111827] dark:to-slate-800">
      <div className={`pointer-events-none absolute inset-[14%] rounded-full blur-2xl opacity-80 transition-opacity group-hover/collage:opacity-100 ${glowClass}`} aria-hidden="true" />
      <div className="relative flex h-[64%] w-full max-w-[390px] items-center justify-center [perspective:1000px]">
        {images.map((image, index) => (
          <div
            key={image}
            className={`absolute aspect-[4/5] h-auto w-[42%] overflow-hidden rounded-xl border border-white/80 bg-white p-1 shadow-xl transition-transform duration-500 ease-out dark:border-white/20 dark:bg-slate-950 ${
              index === 0
                ? "-translate-x-[75%] -rotate-12 scale-[.88] group-hover/collage:-translate-x-[94%] group-hover/collage:-rotate-[16deg]"
                : index === 1
                  ? "z-20 scale-105 shadow-2xl group-hover/collage:scale-110"
                  : "translate-x-[75%] rotate-12 scale-[.88] group-hover/collage:translate-x-[94%] group-hover/collage:rotate-[16deg]"
            }`}
            style={{ zIndex: index === 1 ? 20 : index === 0 ? 10 : 9 }}
          >
            <img src={asset(image)} alt={index === 1 ? alt : ""} aria-hidden={index !== 1} className="h-full w-full rounded-lg object-contain" loading="lazy" decoding="async" />
          </div>
        ))}
      </div>
      <span className="absolute right-4 top-4 z-30 max-w-[calc(100%-2rem)] truncate rounded-full border border-accent/35 bg-card/90 px-3.5 py-1.5 text-xs font-semibold text-accent backdrop-blur-md">{badge}</span>
    </div>
  );
}
