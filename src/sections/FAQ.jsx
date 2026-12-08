import SectionHeading from '../components/SectionHeading'
import FAQAccordion from '../components/FAQAccordion'
import Reveal from '../components/Reveal'
import { faqs } from '../data/faqs'

export default function FAQ() {
  return (
    <section id="faq" className="bg-[#efeee4] py-24 lg:py-32">
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading label="Questions" title="Good questions, plain answers." className="lg:sticky lg:top-28" />
        </div>
        <Reveal className="lg:col-span-8"><FAQAccordion items={faqs} /></Reveal>
      </div>
    </section>
  )
}
