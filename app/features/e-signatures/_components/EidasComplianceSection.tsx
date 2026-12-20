import { ShieldCheck, Globe2, Lock, FileCheck2 } from 'lucide-react';

const PILLARS = [
  {
    icon: Globe2,
    title: 'eIDAS Compliant (EU)',
    desc: 'Meets EU Regulation No. 910/2014 for Advanced Electronic Signatures, recognized across all EU member states.',
  },
  {
    icon: ShieldCheck,
    title: 'ESIGN Act Compliant (US)',
    desc: 'Meets the US Electronic Signatures in Global and National Commerce Act, giving e-signatures the same legal weight as ink.',
  },
  {
    icon: Lock,
    title: 'Tamper-Evident Sealing',
    desc: 'Every completed document is sealed with a SHA-256 cryptographic hash. Any edit after signing invalidates the seal.',
  },
  {
    icon: FileCheck2,
    title: 'Full Audit Trail',
    desc: 'Every signer’s name, email, timestamp, and IP address is logged and downloadable as a signature certificate.',
  },
];

export default function EidasComplianceSection() {
  return (
    <section className="bg-white py-20">
      <div className="container">
        <div className="mx-auto max-w-[760px] text-center">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-semibold"
            style={{ backgroundColor: '#E8FBF6', color: '#1DB894' }}
          >
            <ShieldCheck size={14} /> Legally Certified
          </span>
          <h2 className="mt-4 text-[30px] font-semibold tracking-[-0.5px] text-gray-900 sm:text-[34px]">
            Every Signature Is eIDAS &amp; ESIGN Certified
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-gray-500">
            Taskip Documents meets the EU&rsquo;s eIDAS Regulation and the US ESIGN Act for legally binding electronic signatures, so contracts signed with agencies and clients anywhere hold up in court, no notary or wet-ink signature required.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[980px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-gray-200 p-6">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: '#E8FBF6' }}
              >
                <Icon size={18} style={{ color: '#1DB894' }} />
              </span>
              <p className="mt-4 text-[15px] font-semibold text-gray-900">{title}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-gray-500">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
