
import { motion } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { ExternalLink, Cpu, Layout, Workflow, Sparkles, ShieldAlert } from "lucide-react";
import { NAVIGATION_DATA, SubSection } from "../constants";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const chartData = [
  { name: 'Jan', value: 400, growth: 240 },
  { name: 'Feb', value: 300, growth: 139 },
  { name: 'Mar', value: 600, growth: 980 },
  { name: 'Apr', value: 800, growth: 390 },
  { name: 'May', value: 500, growth: 480 },
  { name: 'Jun', value: 900, growth: 380 },
];

export const SystemPage = () => {
  const { categoryId, subId } = useParams();
  
  const category = NAVIGATION_DATA.find(cat => cat.id === categoryId);
  if (!category) return <div className="pt-32 text-center text-white">Category not found</div>;

  let subsection: SubSection | undefined;
  
  // Handle nested subsections for Advance Apps
  if (subId === "advance-apps") {
      // If the subId itself is advance-apps, we might want to show a general page or the first sub-sub
      // But based on user request, "subsections" of advance apps also have pages.
  }
  
  // Find the subsection (including deep search for nested ones)
  const findSub = (subs: any[]): SubSection | undefined => {
      for (const s of subs) {
          if (s.id === subId) return s;
          if (s.subsections) {
              const found = findSub(s.subsections);
              if (found) return found;
          }
      }
      return undefined;
  };

  subsection = findSub(category.subsections);

  if (!subsection) return <div className="pt-32 text-center text-white">Subsection not found</div>;

  return (
    <main className="pt-20 min-h-screen bg-dark-bg text-gray-100">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`https://picsum.photos/seed/${subsection.id}/1920/1080?blur=2`}
            alt={subsection.title}
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 text-capri-blue font-bold uppercase tracking-widest text-xs mb-4">
              <span className="w-12 h-[1px] bg-capri-blue" />
              {category.title}
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
              {subsection.title}
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              {subsection.description}
            </p>
            
            {subsection.appUrl && (
              <a 
                href={subsection.appUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-capri-blue text-black font-bold px-8 py-4 rounded-sm hover:translate-y-[-2px] transition-all hover:shadow-[0_0_20px_rgba(0,191,255,0.4)]"
              >
                Launch App
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 py-24 space-y-32">
        
        {/* AI Integration Detail */}
        <section className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Cpu className="text-capri-blue" />
              Neural Architecture & Logic
            </h2>
            <div className="prose prose-invert max-w-none text-gray-400 space-y-4">
              <p>
                At J3R Systems, we leverage the full spectrum of Google's Generative AI and TensorFlow environments to build {subsection.title}. Our design process starts with deep neural mapping of user workflows, ensuring that every transition in the interface is backed by predictive user intent.
              </p>
              <p>
                The complexity of our software architecture allows for real-time data synchronization with sub-millisecond latency. By integrating multi-modal AI models, we enable a level of automation that traditional systems cannot achieve, transforming raw data into actionable intelligence.
              </p>
            </div>
          </motion.div>
          <div className="ms-glass p-8 rounded-sm overflow-hidden h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00BFFF" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00BFFF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                <XAxis dataKey="name" stroke="#555" />
                <YAxis stroke="#555" />
                <Tooltip contentStyle={{ backgroundColor: '#0F0F0F', border: '1px solid #333' }} />
                <Area type="monotone" dataKey="value" stroke="#00BFFF" fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Design Complexity */}
        <section className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-capri-blue/20 to-purple-600/20 blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
             <img 
               src={`https://picsum.photos/seed/${subsection.id}-ui/800/600`}
               alt="UI Process"
               className="relative ms-border rounded-sm w-full shadow-2xl"
             />
          </div>
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="order-1 lg:order-2"
          >
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Layout className="text-capri-blue" />
              Advanced UI Engineering
            </h2>
            <div className="prose prose-invert max-w-none text-gray-400 space-y-4">
              <p>
                Our user interface philosophy for {subsection.title} is centered on "Cognitive Load Reduction". We utilize advanced React-based state management and motion physics to guide users through complex datasets effortlessly.
              </p>
              <ul className="list-none space-y-4 pt-4">
                {[
                  { icon: Workflow, text: "Seamless transition logic powered by Framer Motion." },
                  { icon: Sparkles, text: "Dynamic context-aware lighting and adaptive components." },
                  { icon: ShieldAlert, text: "End-to-end encryption with zero-trust architecture." }
                ].map((item, index) => (
                  <li key={index} className="flex gap-4 items-start">
                    <item.icon className="w-6 h-6 text-capri-blue shrink-0" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </section>

      </div>
    </main>
  );
};
