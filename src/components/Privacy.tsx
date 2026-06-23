
import { motion } from "motion/react";

export const Privacy = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-12 tracking-tighter">Privacy Policy</h1>
        
        <div className="prose prose-invert prose-blue max-w-none space-y-12 text-gray-400">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">1. Data Collection</h2>
            <p className="leading-relaxed">
              J3R Systems collects minimal metadata required to provide integrated services. We do not sell your data. 
              Information processed through Google API services is subject to Google's own privacy safeguards which we strictly adhere to.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">2. Service Integration</h2>
            <p className="leading-relaxed">
              When you integrate your Google Workspace with J3R Systems, we utilize secure OAuth2 tokens. 
              These tokens are encrypted and used solely for the specific automated tasks you configure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">3. Security Measures</h2>
            <p className="leading-relaxed">
              We implement industry-standard encryption for data at rest and in transit. Access to our internal systems 
              is strictly audited and limited to authorized personnel only.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">4. Contact Information</h2>
            <p className="leading-relaxed">
              For any privacy-related inquiries, please contact our Data Protection Officer at nat2@usa.com.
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
