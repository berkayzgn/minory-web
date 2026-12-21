import { useEffect, useRef } from "react";

/** Remotion ile üretilmiş ekran videosunu yalnızca görünürken oynatır. */
export function LoopVideo({ name, className = "", label }: { name: string; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? void el.play().catch(() => {}) : el.pause()),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [name]);
  return (
    <video ref={ref} key={name} className={className} src={`/media/${name}.mp4`} poster={`/media/${name}.webp`} muted loop playsInline preload="none" aria-label={label} />
  );
}

export function Phone({ video, image, label, className = "" }: { video?: string; image?: string; label: string; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-body">
        <div className="phone-screen">
          {video ? <LoopVideo name={video} label={label} /> : <img src={image} alt={label} />}
          {(video || image) && <span className="island" />}
        </div>
      </div>
    </div>
  );
}

export function Rings({ className = "", size = 420 }: { className?: string; size?: number }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {[1, 1.6, 2.3].map((k, i) => (
        <span key={k} className="ring" style={{ width: size * k, height: size * k, left: (-size * k) / 2, top: (-size * k) / 2, animationDelay: `${i * 120}ms` }} />
      ))}
    </div>
  );
}
