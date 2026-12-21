import { Scale, GraduationCap, MapPin, BadgeCheck } from 'lucide-react';
import { Reveal } from '@/components/ui';

const advisor = {
  name: 'Adv. Kamlesh Maruti Phadtare',
  role: 'Legal Advisor',
  education: 'B.Com, LL.M.',
  address: 'A-202, Sukhwani Eleganza, Bhosale Nagar, Hadapsar, Pune – 411028',
  image:
    'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=900',
};

const credentials = [
  { icon: GraduationCap, label: 'Education', value: advisor.education },
  { icon: MapPin, label: 'Office', value: advisor.address },
];

export function LegalAdvisor() {
  return (
    <section id="legal-advisor" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-navy-100/40 blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-gold-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 font-btn text-sm font-semibold uppercase tracking-[0.22em] text-gold-500">
              <span className="h-px w-8 bg-gold-500" />
              Legal Expertise
              <span className="h-px w-8 bg-gold-500" />
            </span>
            <h2 className="mt-4 text-3xl font-bold text-navy-800 md:text-4xl">
              Trusted <span className="text-gold-gradient">Legal Guidance</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">
              Every property transaction is backed by sound legal counsel, so your investment stays protected and your paperwork stays flawless.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <Reveal className="lg:col-span-5" y={40}>
            <div className="group relative mx-auto max-w-sm">
              <div className="img-zoom relative overflow-hidden rounded-[2rem] shadow-luxury-lg">
                <img
                  src={advisor.image}
                  alt="Lady Justice with scales and gavel symbolizing legal expertise at Siddhant Realty & Constructions"
                  className="h-[560px] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-5 -right-5 h-40 w-40 rounded-3xl border-2 border-gold-400/50 -z-10" />
              <div className="absolute -left-4 -top-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-navy-900 shadow-gold">
                <Scale className="h-7 w-7" />
              </div>
            </div>
          </Reveal>

          {/* Details */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="glass-light rounded-3xl p-8 shadow-luxury md:p-10">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-6 w-6 text-gold-500" />
                  <span className="font-btn text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
                    Our Legal Advisor
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-navy-800 md:text-3xl">
                  {advisor.name}
                </h3>
                <p className="mt-1 font-btn font-semibold text-gold-500">{advisor.role}</p>

                <div className="mt-7 space-y-4">
                  {credentials.map((c) => (
                    <div key={c.label} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                        <c.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-btn text-xs uppercase tracking-wider text-gray-400">
                          {c.label}
                        </div>
                        <div className="mt-0.5 text-navy-700">{c.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-7 leading-relaxed text-gray-500">
                  With strong academic grounding in both commerce and law, our advisor ensures every agreement, title, and registration is thoroughly verified — giving you complete peace of mind on every deal.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
