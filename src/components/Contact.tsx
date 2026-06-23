
import { motion } from "motion/react";
import { Phone, Mail, MapPin, MessageSquare, ArrowRight } from "lucide-react";

export const Contact = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
          Connect with <span className="text-capri-blue">Command</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
          Direct access to our architectural specialists. Whether you're scaling a startup 
          or optimizing an enterprise, we're ready to integrate.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        <div className="space-y-8">
          <div className="ms-glass p-8 rounded-sm group hover:border-capri-blue/30 transition-colors">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-capri-blue/10 rounded-full flex items-center justify-center text-capri-blue group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Direct Line</div>
                <div className="text-2xl font-bold text-white">+63 905 440 2302</div>
              </div>
            </div>
          </div>

          <div className="ms-glass p-8 rounded-sm group hover:border-capri-blue/30 transition-colors">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-capri-blue/10 rounded-full flex items-center justify-center text-capri-blue group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Electronic Correspondence</div>
                <div className="text-2xl font-bold text-white">nat2@usa.com</div>
              </div>
            </div>
          </div>

          <div className="ms-glass p-8 rounded-sm group hover:border-capri-blue/30 transition-colors">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-capri-blue/10 rounded-full flex items-center justify-center text-capri-blue group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Physical Command Center</div>
                <div className="text-xl font-bold text-white">Banilad, Mandaue, Philippines</div>
              </div>
            </div>
          </div>
        </div>

        <div className="ms-glass p-10 rounded-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-capri-blue/5 blur-[80px] rounded-full" />
          <h3 className="text-3xl font-bold mb-8">Send a Proposal</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Full Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 p-4 rounded-sm focus:border-capri-blue outline-none transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Enterprise Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 p-4 rounded-sm focus:border-capri-blue outline-none transition-colors" placeholder="john@company.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Inquiry Details</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 p-4 rounded-sm focus:border-capri-blue outline-none transition-colors resize-none" placeholder="Describe your integration requirements..."></textarea>
            </div>
            <button className="w-full bg-capri-blue text-black font-black py-5 rounded-sm flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(0,191,255,0.4)] transition-all group">
              INITIATE CONTACT
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
