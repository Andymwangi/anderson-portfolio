import { clients } from "@/lib/site";

export function Clients() {
  return (
    <section aria-labelledby="clients-heading" className="border-b border-line">
      <div className="shell flex flex-col gap-2.5 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-9">
        <h2 id="clients-heading" className="shrink-0 font-sans text-[15px] text-muted lg:text-base">
          Built for
        </h2>
        <ul className="flex flex-col gap-1 font-display text-[19px] lg:flex-row lg:flex-wrap lg:gap-x-8 lg:text-lg xl:contents">
          {clients.map((client) => (
            <li key={client} className="lg:whitespace-nowrap">
              {client}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
