import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calculator, HardHat, FileText, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    icon: <Calculator className="w-8 h-8 text-amber-600" />,
    title: 'Cost Estimation & Planning',
    description: 'Accurate and comprehensive cost plans to ensure your project remains financially viable from inception to completion.'
  },
  {
    icon: <HardHat className="w-8 h-8 text-amber-600" />,
    title: 'Project Management',
    description: 'End-to-end guidance and coordination ensuring delivery on time, within budget, and to the highest quality standards.'
  },
  {
    icon: <FileText className="w-8 h-8 text-amber-600" />,
    title: 'Contract Administration',
    description: 'Expert administration of construction contracts, handling variations, and protecting your contractual rights.'
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-amber-600" />,
    title: 'Value Engineering',
    description: 'Optimizing project costs without compromising on quality or performance, maximizing your return on investment.'
  }
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Overlay & Image Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920" 
            alt="Construction background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-400 font-medium text-sm tracking-wide mb-6 border border-amber-500/30">
              Quantity Surveying & Project Management
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Precision in <span className="text-amber-500">Planning</span>, Excellence in <span className="text-amber-500">Execution</span>.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              We provide expert quantity surveying and strategic project management consulting to ensure your construction ventures are delivered flawlessly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/services" 
                className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded-lg transition-colors text-center shadow-lg shadow-amber-900/20 flex items-center justify-center gap-2 group"
              >
                Explore Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium rounded-lg transition-colors text-center backdrop-blur-sm"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction / About Snippet */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">Welcome to Pinpoint</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Your Trusted Advisors in Construction Economics
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed text-lg">
                Pinpoint Quantity Surveyors is a leading consultancy firm based in Kaduwela, Sri Lanka. We specialize in providing comprehensive quantity surveying and project management services for a wide spectrum of construction projects.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                With a commitment to accuracy, integrity, and proactive problem-solving, our dedicated team ensures your financial and contractual interests are safeguarded at every stage of development.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  'Cost certainty and financial control',
                  'Proactive risk mitigation',
                  'Transparent and robust contract administration',
                  'Dedicated project leadership'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-800 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link 
                to="/about" 
                className="inline-flex items-center text-amber-600 font-semibold hover:text-amber-700 group transition-colors"
              >
                Learn more about our practice
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
                <img 
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000" 
                  alt="Architectural structure" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl w-full">
                    <div className="text-4xl font-bold text-white mb-1">10+</div>
                    <div className="text-white/80 font-medium">Years of Combined Expertise</div>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -z-10" />
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-32 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Comprehensive Consultancy Services
            </h3>
            <p className="text-slate-600 text-lg">
              We offer tailored solutions designed to meet the unique challenges of your construction project, from initial feasibility to final account settlement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-amber-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg==')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to initiate your next project?
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Contact us today for a consultation. Let Pinpoint be the foundation of your project's financial success.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-slate-900 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors shadow-xl shadow-amber-900/20"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
