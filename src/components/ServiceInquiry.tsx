
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, ChevronRight, Send, Building2, Phone, Mail, ClipboardList, Users } from "lucide-react";

export const ServiceInquiry = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    organization: "",
    phone: "",
    email: "",
    services: [] as string[],
    userCounts: {} as Record<string, number>
  });

  const services = [
    "Human Resource Management",
    "Inventory Management",
    "Transportation and Logistics",
    "Sales and Customer Records"
  ];

  const handleCheckboxChange = (service: string) => {
    setFormData(prev => {
      const isSelected = prev.services.includes(service);
      const newServices = isSelected
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service];
      
      const newUserCounts = { ...prev.userCounts };
      if (isSelected) {
        delete newUserCounts[service];
      } else {
        newUserCounts[service] = 0; // Default 0
      }

      return { ...prev, services: newServices, userCounts: newUserCounts };
    });
  };

  const handleUserCountChange = (service: string, count: string) => {
    const num = parseInt(count) || 0;
    setFormData(prev => ({
      ...prev,
      userCounts: { ...prev.userCounts, [service]: Math.max(0, num) }
    }));
  };

  const totalUsers: number = (Object.values(formData.userCounts) as number[]).reduce((a: number, b: number) => a + b, 0);
  const totalPrice = (formData.services.length * 30) + (totalUsers * 10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting to nat2@usa.com:", { ...formData, totalPrice });
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="ms-glass p-8 md:p-12 rounded-sm border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-capri-blue/5 blur-[100px] rounded-full -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase italic">
                Service <span className="text-capri-blue">Request</span>
              </h1>
              <p className="text-gray-400 mb-12 max-w-xl">
                Deploy J3R Systems' architecture for your organization. Select your requirements below and our integration team will provide a tailored proposal.
              </p>

              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-[10px] uppercase font-bold text-gray-500 tracking-[0.2em]">
                      <Building2 className="w-3 h-3 text-capri-blue" />
                      Organization Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.organization}
                      onChange={e => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full bg-white/5 border-b border-white/10 p-4 focus:border-capri-blue outline-none transition-all text-white placeholder:text-gray-700"
                      placeholder="Enterprise Corp"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-[10px] uppercase font-bold text-gray-500 tracking-[0.2em]">
                      <Phone className="w-3 h-3 text-capri-blue" />
                      Contact Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border-b border-white/10 p-4 focus:border-capri-blue outline-none transition-all text-white placeholder:text-gray-700"
                      placeholder="+63 000 000 0000"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-[10px] uppercase font-bold text-gray-500 tracking-[0.2em]">
                    <Mail className="w-3 h-3 text-capri-blue" />
                    Contact Email
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border-b border-white/10 p-4 focus:border-capri-blue outline-none transition-all text-white placeholder:text-gray-700"
                    placeholder="architect@enterprise.com"
                  />
                </div>

                <div className="space-y-6 pt-4">
                  <label className="flex items-center gap-2 text-[10px] uppercase font-bold text-gray-500 tracking-[0.2em]">
                    <ClipboardList className="w-3 h-3 text-capri-blue" />
                    Services Required
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((service) => (
                      <label
                        key={service}
                        className={`
                          flex items-center gap-4 p-4 rounded-sm border cursor-pointer transition-all duration-300
                          ${formData.services.includes(service) 
                            ? "bg-capri-blue/10 border-capri-blue text-white shadow-[0_0_15px_rgba(0,191,255,0.1)]" 
                            : "bg-white/5 border-white/5 text-gray-500 hover:border-white/20"}
                        `}
                      >
                        <input
                          type="checkbox"
                          className="hidden"
                          checked={formData.services.includes(service)}
                          onChange={() => handleCheckboxChange(service)}
                        />
                        <div className={`
                          w-5 h-5 rounded-sm border flex items-center justify-center transition-colors
                          ${formData.services.includes(service) ? "bg-capri-blue border-capri-blue" : "border-white/20"}
                        `}>
                          {formData.services.includes(service) && <CheckCircle2 className="w-4 h-4 text-black" />}
                        </div>
                        <span className="text-sm font-medium">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {formData.services.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-6 pt-4 border-t border-white/5"
                  >
                    <label className="flex items-center gap-2 text-[10px] uppercase font-bold text-gray-500 tracking-[0.2em]">
                      <Users className="w-3 h-3 text-capri-blue" />
                      User Allocation
                    </label>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Service</th>
                            <th className="py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest text-right">Number of Users</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {formData.services.map((service) => (
                            <tr key={service}>
                              <td className="py-4 text-sm text-white font-medium">{service}</td>
                              <td className="py-4 text-right">
                                <input
                                  type="number"
                                  min="0"
                                  value={formData.userCounts[service] || 0}
                                  onChange={(e) => handleUserCountChange(service, e.target.value)}
                                  className="bg-white/5 border border-white/10 w-24 p-2 rounded-sm text-right focus:border-capri-blue outline-none transition-colors text-white"
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                <div className="flex flex-col md:flex-row justify-between items-end gap-6 pt-8 border-t border-white/10">
                  <div className="text-left w-full md:w-auto">
                    <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 italic">
                      * Customization fees may vary for your organization
                    </p>
                  </div>
                  <div className="text-right w-full md:w-auto ms-glass p-6 rounded-sm border border-capri-blue/30 shadow-[0_0_20px_rgba(0,191,255,0.05)]">
                    <div className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-2 text-right">Estimated Investment</div>
                    <div className="text-4xl font-black text-capri-blue italic text-right">
                      ${totalPrice.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-gray-600 mt-2 text-right">
                       $30/service + $10/user
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-capri-blue text-black font-black py-5 rounded-sm flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(0,191,255,0.4)] transition-all group mt-4 overflow-hidden relative"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    SUBMIT INQUIRY <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="ms-glass p-12 md:p-20 rounded-sm text-center border-2 border-capri-blue/20"
          >
            <div className="w-24 h-24 bg-capri-blue/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-12 h-12 text-capri-blue" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter italic uppercase text-white">
              Request <span className="text-capri-blue">Received</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-md mx-auto">
              We'll Get in touch! Our architectural specialists are reviewing your requirements.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center gap-2 text-capri-blue font-bold uppercase tracking-widest text-xs hover:gap-4 transition-all"
            >
              Send another request <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
