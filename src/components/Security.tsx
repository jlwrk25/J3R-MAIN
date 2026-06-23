
import { motion } from "motion/react";
import { ShieldCheck, Lock, EyeOff, Server, Key, AlertTriangle } from "lucide-react";

export const Security = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20 text-center"
      >
        <div className="inline-flex items-center justify-center p-3 bg-capri-blue/10 rounded-full mb-6">
          <ShieldCheck className="w-8 h-8 text-capri-blue" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
          Enterprise <span className="text-capri-blue">Security</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
          Your data is your most valuable asset. We treat it as such. J3R Systems employs zero-trust 
          architecture and military-grade encryption to ensure absolute integrity.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="ms-glass p-10 rounded-sm border-l-4 border-capri-blue">
          <Lock className="w-10 h-10 text-capri-blue mb-6" />
          <h3 className="text-2xl font-bold mb-4">Zero-Trust Access</h3>
          <p className="text-gray-400 leading-relaxed">
            Every request, every user, and every device must be verified before access is granted. 
            We implement strict IAM policies leveraging Google Cloud Identity and OAuth2 protocols.
          </p>
        </div>
        <div className="ms-glass p-10 rounded-sm border-l-4 border-white/20">
          <EyeOff className="w-10 h-10 text-gray-200 mb-6" />
          <h3 className="text-2xl font-bold mb-4">End-to-End Encryption</h3>
          <p className="text-gray-400 leading-relaxed">
            Data is encrypted at rest using AES-256 and in transit using TLS 1.3. Your keys, your control. 
            We offer managed HSM solutions for the ultimate oversight.
          </p>
        </div>
      </div>

      <div className="bg-white/5 p-12 rounded-sm border border-white/10">
        <h2 className="text-3xl font-bold mb-12 text-center">Security Compliance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "SOC2 Type II", icon: Server },
            { label: "GDPR Ready", icon: Key },
            { label: "HIPAA Compliant", icon: ShieldCheck },
            { label: "ISO 27001", icon: AlertTriangle }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-capri-blue transition-colors">
                <item.icon className="w-8 h-8 text-gray-500" />
              </div>
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
