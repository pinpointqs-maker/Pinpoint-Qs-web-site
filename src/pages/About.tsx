import { motion } from 'motion/react';
import { Target, Lightbulb, Users, Award, ShieldCheck, Clock } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col pt-24 pb-16">
      {/* Page Header */}
      <section className="bg-slate-900 py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920" 
            alt="Corporate office" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-slate-900/70" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">About Us</h1>
            <p className="text-lg md:text-xl text-amber-500 font-medium max-w-2xl mx-auto">
              Building trust through absolute numerical precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                <p>
                  Pinpoint Quantity Surveyors was established with a singular vision: to bring unparalleled accuracy and strategic clarity to the construction sector in Sri Lanka. Based in Kaduwela, our firm operates at the critical intersection of construction, economics, and law.
                </p>
                <p>
                  We understand that a successful project is defined not just by aesthetic or structural integrity, but by stringent financial viability. Our name, <strong>Pinpoint</strong>, reflects our methodology—exacting, precise, and sharply focused on achieving your budgetary goals.
                </p>
                <p>
                  Our team comprises dedicated professionals equipped with up-to-date industry knowledge, robust analytical skills, and a commitment to protecting our clients' best interests from inception to project handover.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4 pt-8">
                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800" alt="Blueprint reading" className="rounded-xl shadow-lg w-full aspect-[4/5] object-cover" />
              </div>
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=800" alt="Construction site surveying" className="rounded-xl shadow-lg w-full aspect-[4/5] object-cover" />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-amber-50 rounded-3xl p-10 lg:p-12 border border-amber-100"
            >
              <div className="w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-slate-700 text-lg leading-relaxed">
                To empower our clients to make informed, financially sound decisions through the provision of expert, independent, and timely quantity surveying and project management consultancy services.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50 rounded-3xl p-10 lg:p-12 border border-slate-200"
            >
              <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-700 text-lg leading-relaxed">
                To be the most trusted and sought-after consultancy firm in Sri Lanka, renowned for our precision, ethical standards, and instrumental role in delivering landmark developments.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Core Values</h2>
            <p className="text-slate-400 text-lg">The principles that guide our work and define our relationships with clients.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target className="w-6 h-6" />,
                title: 'Precision',
                desc: 'Attention to detail is our hallmark. We leave no stone unturned in our calculations.'
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: 'Integrity',
                desc: 'Independent, honest advice you can rely on to make the right contractual and financial choices.'
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: 'Reliability',
                desc: 'Delivering results on time, keeping your project schedule strictly on track.'
              },
              {
                icon: <Award className="w-6 h-6" />,
                title: 'Excellence',
                desc: 'A commitment to continuous improvement and industry-leading standards of practice.'
              }
            ].map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 hover:border-amber-500/50 transition-colors"
              >
                <div className="text-amber-500 mb-6">{val.icon}</div>
                <h4 className="text-xl font-bold mb-4">{val.title}</h4>
                <p className="text-slate-400 leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
