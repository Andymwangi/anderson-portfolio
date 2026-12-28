import { PhotoStack } from "@/components/home/photo-stack";
import { Icon } from "@/components/icons";
import { allCertificates, certificates, courses, type Certificate } from "@/lib/content/profile";

const action = "flex items-center gap-1 py-1 font-medium hover:text-accent";

function CertificateItem({ title, issuer, date, detail, file, badge }: Certificate) {
  return (
    <li>
      <div className="flex justify-between gap-2.5">
        <h4 className="font-semibold">{title}</h4>
        <p className="whitespace-nowrap pt-px text-[13px] text-muted">
          {issuer}, {date}
        </p>
      </div>
      <p className="mt-[3px] text-sm text-muted">{detail}</p>
      {file && (
        <div className="mt-0.5 flex gap-4 text-sm">
          <a href={file} target="_blank" rel="noopener" aria-label={`View ${title} certificate`} className={action}>
            <Icon name="eye-scan" size={15} />
            View
          </a>
          <a href={file} download aria-label={`Download ${title} certificate`} className={action}>
            <Icon name="download-minimalistic" size={15} />
            Download
          </a>
          {badge && (
            <a href={badge} target="_blank" rel="noopener" aria-label={`Verify ${title} on Credly`} className={action}>
              <Icon name="shield-check" size={15} />
              Verify
            </a>
          )}
        </div>
      )}
    </li>
  );
}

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
      <div className="mt-7 flex items-center justify-between gap-3">
        <h3 className="text-[17px]">Certificates</h3>
        <a href={allCertificates} download className="btn">
          <Icon name="download-minimalistic" />
          Download all
        </a>
      </div>
      <ul className="mt-3 grid gap-x-7 gap-y-4 md:grid-cols-2">
        {certificates.map((certificate) => (
          <CertificateItem key={certificate.title} {...certificate} />
        ))}
      </ul>
      <p className="mt-4 text-[13px] text-muted">Three of the Cisco certificates carry my other names, Mwangi Mitambo.</p>
      <h3 className="mt-6 text-[17px]">In progress</h3>
      <ul className="mt-2 grid gap-x-7 gap-y-2 md:grid-cols-2">
        {courses.map(({ title, issuer }) => (
          <li key={title}>
            <h4 className="font-semibold">{title}</h4>
            <p className="text-sm text-muted">{issuer}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
