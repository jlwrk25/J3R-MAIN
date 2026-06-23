
import { motion } from "motion/react";
import { Globe, Database, Cpu, Cloud, DatabaseZap, Boxes } from "lucide-react";

export const Ecosystem = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
          The J3R <span className="text-capri-blue">Ecosystem</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
          A seamless bridge between enterprise operations and Google's powerful cloud infrastructure. 
          Universal data synchronization across the entire Google Workspace stack.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: "Spreadsheets & BigQuery",
            desc: "Direct bi-directional sync between your business data and cloud-scale analytical databases.",
            icon: DatabaseZap
          },
          {
            title: "AI Studio Integration",
            desc: "Custom models trained on your workspace data, deployed directly through Gemini API.",
            icon: Cpu
          },
          {
            title: "Universal Cloud Storage",
            desc: "Centralized file management leveraging Google Cloud Storage with enterprise-grade encryption.",
            icon: Cloud
          },
          {
            title: "Interactive Workspace",
            desc: "Live collaboration tools that sync with Docs, Sheets, and Slides in real-time.",
            icon: Globe
          },
          {
            title: "Logic & Automation",
            desc: "Serverless functions and automated workflows that connect disparate systems.",
            icon: Boxes
          },
          {
            title: "Data Visualization",
            desc: "Real-time dashboards connected directly to your core business metrics.",
            icon: Database
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="ms-glass p-8 rounded-sm hover:border-capri-blue/50 transition-colors group"
          >
            <item.icon className="w-12 h-12 text-capri-blue mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-12 ms-glass rounded-sm border-2 border-capri-blue/20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to unify your workflow?</h2>
          <p className="text-gray-400">Our integration specialists can help you map out your entire Google Workspace transformation journey.</p>
        </div>
        <button className="bg-capri-blue text-black font-black px-8 py-4 rounded-sm hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transition-all">
          BOOK A DEMO
        </button>
      </div>
    </div>
  );
};
