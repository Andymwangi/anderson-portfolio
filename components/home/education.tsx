import { PhotoStack } from "@/components/home/photo-stack";
import { certificates } from "@/lib/content/profile";

export function Education() {
  return (
    <section id="education" className="section">
      <h2>Education &amp; certificates</h2>
      <PhotoStack>
        <h3 className="text-[17px]">BSc Information Technology</h3>
        <p>
          Jomo Kenyatta University of Agriculture and Technology, 2021 – 2025. Second Class Honours, Upper Division.
        </p>
        <p className="text-muted">
          Specialised in cybersecurity and cloud computing, with advanced coursework in network security, secure system
          design and database optimisation.
        </p>
      </PhotoStack>
      <ul className="mt-6 grid gap-x-7 gap-y-3.5 md:grid-cols-2">
        {certificates.map(({ title, issuer, year, detail }) => (
          <li key={title}>
            <div className="flex justify-between gap-2.5">
              <h3>{title}</h3>
              <p className="whitespace-nowrap pt-px text-[13px] text-muted">
                {issuer}, {year}
              </p>
            </div>
            <p className="mt-[3px] text-sm text-muted">{detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
