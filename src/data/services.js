import { Globe, LayoutTemplate, ShoppingBag, Wrench } from 'lucide-react'

export const services = [
  {
    icon: Globe,
    title: 'Business Websites',
    description:
      'Professional, responsive websites that introduce a business, showcase services, and generate enquiries.',
    cta: 'Plan a business site',
    type: 'Business website',
  },
  {
    icon: LayoutTemplate,
    title: 'Landing Pages',
    description: 'Focused pages for campaigns, products, launches, and lead generation.',
    cta: 'Plan a landing page',
    type: 'Landing page',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce Websites',
    description: 'Product catalogues, shopping experiences, and suitable commerce integrations.',
    cta: 'Plan an online store',
    type: 'E-commerce website',
  },
  {
    icon: Wrench,
    title: 'Website Care',
    description: 'Agreed maintenance, content updates, technical checks, and ongoing improvements.',
    cta: 'Ask about care plans',
    type: 'Website care',
  },
]

export const websiteTypes = services.map((s) => s.type).concat(['Something else'])
