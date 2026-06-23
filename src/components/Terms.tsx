
import { motion } from "motion/react";

export const Terms = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-12 tracking-tighter">Terms of Service</h1>
        
        <div className="prose prose-invert prose-blue max-w-none space-y-12 text-gray-400">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">1. Acceptance of Terms</h2>
            <p className="leading-relaxed">
              By accessing J3R Systems, you agree to bound by these terms. Our services are provided "as is" 
              leveraging Google's infrastructure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">2. Usage Rights</h2>
            <p className="leading-relaxed">
              You maintain full ownership of all data processed through our systems. J3R Systems is granted a 
              temporary license to process this data as necessary to perform the requested automated tasks.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">3. Limitations of Liability</h2>
            <p className="leading-relaxed">
              J3R Systems shall not be liable for any service interruptions caused by third-party providers 
              including but not limited to Google Cloud Platform or local ISP failures.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">4. Governing Law</h2>
            <p className="leading-relaxed">
              These terms are governed by the laws of the Republic of the Philippines.
            </p>
          </section>

          <div className="pt-12 text-xs text-gray-600 border-t border-white/10">
            Last updated: May 14, 2026
          </div>
        </div>
      </motion.div>
    </div>
  );
};
