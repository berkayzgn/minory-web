import { Icon } from "./ui/Icon";

export interface QA { q: string; a: string }

export function Faq({ title, items }: { title: string; items: QA[] }) {
  return (
    <section className="wrap grid gap-8 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-16">
      <h2 className="h-sec" data-rv>{title}</h2>
      <div className="divide-y divide-ink/15 border-y border-ink/15">
        {items.map((x, i) => (
          <details key={x.q} open={i === 0} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-xl font-bold [&::-webkit-details-marker]:hidden">
              {x.q}
              <Icon name="right" className="h-5 w-5 flex-none transition-transform group-open:rotate-90" />
            </summary>
            <p className="max-w-2xl pb-6 text-[1.0625rem] leading-relaxed text-ink/75">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
