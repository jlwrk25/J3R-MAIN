
import { motion } from "motion/react";

export const About = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter italic">
            Defining the <span className="text-capri-blue">Next Era</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            Founded with a vision to bridge the gap between complex AI capabilities and enterprise utility, 
            J3R Systems has evolved into a premier architectural firm for integrated ecosystems.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-capri-blue w-1 h-auto shrink-0" />
              <div>
                <h3 className="font-bold text-white uppercase tracking-widest text-sm mb-2">Our Mission</h3>
                <p className="text-gray-500 text-sm">To empower global organizations through seamlessly integrated Google Intelligence and automated data workflows.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/20 w-1 h-auto shrink-0" />
              <div>
                <h3 className="font-bold text-white uppercase tracking-widest text-sm mb-2">Our Presence</h3>
                <p className="text-gray-500 text-sm">Headquartered in the Philippines, operating at a global scale across 12 countries.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-square ms-glass rounded-sm overflow-hidden flex items-center justify-center p-20 border-2 border-capri-blue/10"
        >
          <div className="bg-capri-blue/5 absolute inset-0 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="text-[200px] font-black text-white/5 absolute -bottom-10 -right-10 pointer-events-none italic">J3R</div>
          <div className="relative text-center z-10">
            <div className="text-8xl font-black text-capri-blue mb-2">100%</div>
            <div className="text-sm font-bold text-gray-500 uppercase tracking-[0.3em]">Google Integrated</div>
          </div>
        </motion.div>
      </div>

      <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: "Systems Deployed", val: "450+" },
          { label: "API Integrations", val: "2.1k" },
          { label: "Success Rate", val: "99.9%" }
        ].map((stat, i) => (
          <div key={i} className="text-center p-8 border-t border-white/10">
            <div className="text-4xl font-bold text-white mb-2">{stat.val}</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
