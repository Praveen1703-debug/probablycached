import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const policies = [
  {
    id: 'process',
    title: 'Project delivery',
    text: 'Work begins after scope, timeline, and quotation are confirmed in writing. Progress previews and revision checkpoints help keep feedback clear. Final delivery and source handover are made only after the agreed scope is complete.',
  },
  {
    id: 'payments',
    title: 'Payments and milestones',
    text: 'Milestones and payment terms are included in each written quotation. Third-party domain, hosting, software, stock media, and integration costs are separate unless stated otherwise.',
  },
  {
    id: 'onboarding',
    title: 'Client onboarding',
    text: 'The client provides relevant business details, brand assets, content, accounts, and timely feedback. External delays may change the delivery timeline.',
  },
  {
    id: 'maintenance',
    title: 'Maintenance and support',
    text: 'A separate Website Care plan or agreed support period is required for ongoing updates. Emergency fixes, hosting provider faults, and major feature changes are not assumed to be covered.',
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    text: 'Enquiry details are used only to respond to project requests and discuss relevant services. We do not sell personal information. Third-party email, hosting, analytics, and communication providers may process submitted data under their own policies.',
  },
  {
    id: 'terms',
    title: 'Terms and Conditions',
    text: 'Every engagement is governed by the scope and written quotation agreed by the client and ProbablyCached. Scope changes require approval and may change cost or schedule. No outcome or search ranking is guaranteed.',
  },
  {
    id: 'refunds',
    title: 'Cancellation and Refund Policy',
    text: 'Cancellation and refund terms must be confirmed in the written project agreement. Completed work, third-party fees, and work performed before cancellation may not be refundable. Where possible, cancellation should be requested in writing.',
  },
]

export default function BusinessInformation() {
  return (
    <section id="policies" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading label="Working Together" title="Clear process, plain expectations." />
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {policies.map((policy, index) => (
          <Reveal as="article" id={policy.id} key={policy.id} delay={(index % 2) * 0.08} className="scroll-mt-28 rounded-[1.5rem] border border-forest/10 bg-white/70 p-6 sm:p-8">
            <h3 className="text-xl font-extrabold">{policy.title}</h3>
            <p className="mt-3 leading-relaxed text-forest/70">{policy.text}</p>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-forest/55">These policies are an editable starting point. The owner should confirm final payment, cancellation, ownership, and support terms before accepting paid work.</p>
    </section>
  )
}
