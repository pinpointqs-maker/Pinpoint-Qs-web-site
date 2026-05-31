import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight, Briefcase, Ruler, Calculator, FileWarning, BarChart } from 'lucide-react';

const SERVICES = [
  {
    id: 'qs',
    icon: <Calculator className="w-10 h-10 text-amber-500" />,
    title: 'Quantity Surveying',
    short: 'Comprehensive cost planning and financial control.',
    description: 'We offer robust quantity surveying services to ensure your construction project is financially viable and controlled from inception to completion. Our meticulous approach minimizes financial risk and maximizes value.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Preliminary cost advice and feasibility studies',
      'Preparation of Bills of Quantities (BOQ)',
      'Cost planning and cost modeling',
      'Tender document preparation and evaluation',
      'Interim valuations and progress payments',
      'Final account preparation and settlement'
    ]
  },
  {
    id: 'pm',
    icon: <Briefcase className="w-10 h-10 text-amber-500" />,
    title: 'Project Management',
    short: 'Strategic oversight across the entire project lifecycle.',
    description: 'Our project managers act as the linchpin of your development, coordinating all stakeholders to ensure delivery is on time, within budget, and to the specified quality standards.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Project programming and scheduling',
      'Consultant team coordination',
      'Construction supervision and monitoring',
      'Quality control implementation',
      'Handover and commissioning management'
    ]
  },
  {
    id: 'ca',
    icon: <Ruler className="w-10 h-10 text-amber-500" />,
    title: 'Contract Administration',
    short: 'Safeguarding your contractual rights and obligations.',
    description: 'Navigating construction contracts requires specific expertise. We provide impartial contract administration to ensure all parties adhere to their obligations, mitigating the risk of disputes.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Contract selection and drafting advice',
      'Valuation of variations and change orders',
      'Assessment of extension of time (EOT) claims',
      'Issuing payment certificates',
      'Contractual correspondence management'
    ]
  },
  {
    id: 'dr',
    icon: <FileWarning className="w-10 h-10 text-amber-500" />,
    title: 'Dispute Resolution & Claims',
    short: 'Expert assistance in resolving construction conflicts.',
    description: 'When project conflicts arise, our analytical expertise helps untangle complex claims. We provide robust quantitative analysis to support litigation, arbitration, or mediation proceedings.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Claim preparation and defense',
      'Delay analysis and quantum assessment',
      'Expert witness services',
      'Mediation support',
      'Alternative dispute resolution advice'
    ]
  },
  {
    id: 've',
    icon: <BarChart className="w-10 h-10 text-amber-500" />,
    title: 'Value Engineering',
    short: 'Optimizing costs without sacrificing quality.',
    description: 'We systematically evaluate project designs and specifications to identify opportunities for cost reduction while maintaining or improving functionality and aesthetic standards.',
    image: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Design phase cost modeling',
      'Material alternative analysis',
      'Life cycle costing',
      'Constructability reviews',
      'Sustainability cost-benefit analysis'
    ]
  }
];

export default function Services() {
  return (
    <div className="flex flex-col pt-24 pb-16 bg-slate-50">
      
      {/* Header */}
      <section className="bg-slate-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto"
          >
            Specialized consultancy designed to protect your investments and streamline your construction processes.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12 md:space-y-24">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${
                  idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className="flex-1 space-y-6">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-100">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">{service.title}</h2>
                  <p className="text-xl text-amber-600 font-medium">{service.short}</p>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="pt-6 border-t border-slate-200">
                    <h3 className="text-sm font-bold tracking-wider text-slate-900 uppercase mb-4">Key Capabilities</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                          <span className="text-slate-700 font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Visual / Image */}
                <div className="flex-1 w-full relative">
                  <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                    <div className="absolute inset-0 bg-slate-900/10 z-10" />
                    <img 
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Decorative accent */}
                  <div className={`absolute w-3/4 h-3/4 -z-10 rounded-3xl blur-2xl opacity-50 ${idx % 2 === 0 ? '-bottom-6 -right-6 bg-amber-500/20' : '-top-6 -left-6 bg-slate-500/20'}`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
