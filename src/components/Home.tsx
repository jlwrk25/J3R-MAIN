
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Cpu, Globe, Zap, BarChart3, ChevronRight, Binary, Fingerprint } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const statsData = [
  { name: '2021', apps: 45, ai: 12 },
  { name: '2022', apps: 82, ai: 34 },
  { name: '2023', apps: 130, ai: 89 },
  { name: '2024', apps: 210, ai: 156 },
  { name: '2025', apps: 340, ai: 290 },
];

export const Home = () => {
  return (
    <main className="bg-dark-bg min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,191,255,0.1),transparent_70%)]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        </div>

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-4 text-white">
              J3R SYSTEMS
            </h1>
            <div className="flex items-center justify-center gap-3 text-capri-blue font-semibold text-lg md:text-2xl tracking-[0.2em] mb-8">
              <div className="w-8 md:w-16 h-[2px] bg-capri-blue" />
              POWERED BY GOOGLE INTELLIGENCE
              <div className="w-8 md:w-16 h-[2px] bg-capri-blue" />
            </div>
            <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed mb-12">
              The premier enterprise service provider for sophisticated AI-driven application development. 
              We architect digital ecosystems that evolve with your business through adaptive intelligence.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/inventory/product-inventory" className="bg-capri-blue text-black px-8 py-4 font-bold rounded-sm transition-all hover:scale-105">
                Explore Ecosystem
              </Link>
              <button className="ms-border px-8 py-4 font-bold text-white hover:bg-white/5 transition-all">
                Our Methodology
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
        >
          <ChevronRight className="rotate-90 w-8 h-8" />
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 py-32">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "AI Development",
              desc: "Custom neural network implementation for enterprise automation.",
              icon: Cpu,
              color: "text-capri-blue"
            },
            {
              title: "Integrated Ecosystems",
              desc: "Unified software architectures connecting your entire operation.",
              icon: Globe,
              color: "text-blue-500"
            },
            {
              title: "Real-time Processing",
              desc: "Scalable cloud infrastructures with sub-second data streaming.",
              icon: Zap,
              color: "text-cyan-400"
            }
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="ms-glass p-10 group hover:border-capri-blue/50 transition-all"
            >
              <service.icon className={`w-12 h-12 ${service.color} mb-6`} />
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.desc}</p>
              <div className="h-1 w-0 group-hover:w-full bg-capri-blue transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Charts Section */}
      <section className="bg-dark-card/50 border-y border-dark-border py-32">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Sophisticated Analytics for <span className="text-capri-blue tracking-widest">Complex Systems</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Our integration process utilizes Google Intelligence to monitor system health and deployment metrics in real-time. We optimize every node of your digital infrastructure for maximum throughput.
            </p>
            <div className="space-y-8">
               <div className="flex items-center gap-6">
                 <Binary className="w-10 h-10 text-capri-blue" />
                 <div>
                   <div className="text-2xl font-bold">99.9% Uptime</div>
                   <div className="text-gray-500 text-sm italic">Ensured by redundant AI load balancers</div>
                 </div>
               </div>
               <div className="flex items-center gap-6">
                 <Fingerprint className="w-10 h-10 text-capri-blue" />
                 <div>
                   <div className="text-2xl font-bold">Zero-Trust Protocol</div>
                   <div className="text-gray-500 text-sm italic">Identity verification at every data layer</div>
                 </div>
               </div>
            </div>
          </div>

          <div className="ms-glass p-8 rounded-lg aspect-video bg-black/40">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Digital Transformation Index</h4>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={statsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#444" fontSize={12} />
                <YAxis stroke="#444" fontSize={12} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#050505', border: '1px solid #333', borderRadius: '4px' }} 
                />
                <Bar dataKey="apps" fill="#00BFFF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="ai" fill="#0066FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-5xl font-bold mb-8 italic">Ready to integrate?</h2>
            <p className="text-gray-400 mb-12 text-lg">
              Deployment begins with a single consultation. Our AI models will analyze your current stack and propose a migration path within 24 hours.
            </p>
            <button className="bg-white text-black px-12 py-5 font-black uppercase tracking-tighter text-xl hover:bg-capri-blue transition-colors">
              Request System Audit
            </button>
         </div>
      </section>
    </main>
  );
};
