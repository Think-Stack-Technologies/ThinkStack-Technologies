"use client";

import { motion, AnimatePresence } from "framer-motion";
import React, { useRef, useState } from "react";
import { X, Loader2, PhoneCall, CheckCircle2, AlertCircle } from "lucide-react";

const MagneticButton = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    setPosition({ x: x * 0.15, y: y * 0.25 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative ${className}`}
      style={{
        boxShadow: isHovered && className.includes('bg-[#031635]') ? '0 20px 40px -10px rgba(3, 22, 53, 0.4)' : ''
      }}
    >
      {children}
    </motion.button>
  );
};

export const Pricing = () => {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          message: `[Package Selected: ${selectedPackage}]\n\n${formData.message}`
        })
      });
      if (res.ok) {
        setStatus("success");
        setTimeout(() => {
          setSelectedPackage(null);
          setStatus("idle");
          setFormData({ name: "", email: "", phone: "", company: "", message: "" });
        }, 3000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <>
    <section id="pricing" className="relative pt-40 pb-20 overflow-hidden bg-[#fbf8fc] text-[#1b1b1e]">
      <style>{`
        .pricing-blueprint-grid {
            background-image: linear-gradient(to right, rgba(3, 22, 53, 0.04) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(3, 22, 53, 0.04) 1px, transparent 1px);
            background-size: 32px 32px;
        }
        
        .pricing-glass-card {
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.5);
            box-shadow: 
                0 4px 6px -1px rgba(0, 0, 0, 0.02),
                0 20px 40px -10px rgba(3, 22, 53, 0.06),
                inset 0 1px 1px rgba(255, 255, 255, 0.8);
            transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .pricing-glass-card:hover {
            transform: translateY(-12px) scale(1.01);
            border-color: rgba(0, 88, 190, 0.2);
            box-shadow: 
                0 15px 30px -5px rgba(0, 0, 0, 0.05),
                0 40px 60px -20px rgba(3, 22, 53, 0.12);
        }

        .pricing-growth-glow {
            position: relative;
        }
        .pricing-growth-glow::after {
            content: '';
            position: absolute;
            inset: -2px;
            background: linear-gradient(135deg, rgba(33, 112, 228, 0.5), rgba(3, 22, 53, 0.2), rgba(33, 112, 228, 0.3));
            z-index: -1;
            border-radius: 1rem;
            filter: blur(8px);
            opacity: 0.5;
        }

        .pricing-enterprise-exclusive {
            background: rgba(3, 22, 53, 0.02);
            border: 1px solid rgba(3, 22, 53, 0.1);
        }

        .pricing-gradient-text {
            background: linear-gradient(135deg, #031635 0%, #0058be 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .pricing-marker-gradient {
            background: linear-gradient(135deg, #2170e4 0%, #0058be 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
      `}</style>

      {/* Sophisticated Background Layers */}
      <div className="absolute inset-0 pricing-blueprint-grid -z-10 opacity-30"></div>
      <div className="absolute top-[-10%] right-[-5%] w-[1000px] h-[1000px] bg-[#dbeafe]/40 rounded-full blur-[160px] -z-10"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[800px] h-[800px] bg-[#e0e7ff]/30 rounded-full blur-[140px] -z-10"></div>
      
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.2, 0, 0.2, 1] }}
        className="max-w-7xl mx-auto px-6 md:px-16 mb-24 text-center"
      >
        <span className="text-[12px] font-semibold tracking-[0.2em] text-[#0058be] mb-6 inline-block py-1 px-4 bg-[#0058be]/5 rounded-full border border-[#0058be]/10 uppercase">
          ENGINEERED FOR EXCELLENCE
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#031635] mb-8 tracking-[-0.03em] max-w-4xl mx-auto leading-[1.05]">
          Architecting <span className="pricing-gradient-text italic">Digital Legacies</span><br/>With Precision
        </h2>
        <p className="text-lg text-[#44474e] max-w-2xl mx-auto leading-relaxed">
          Scalable, high-performance software engineered for your unique trajectory. Choose a blueprint that fits your vision or consult our architects for a bespoke solution.
        </p>
      </motion.div>

      {/* Pricing Cards Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">
          
          {/* Launch Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0, 0.2, 1] }}
            className="pricing-glass-card p-10 rounded-2xl flex flex-col h-full min-h-[560px]"
          >
            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-[#031635] mb-3">Launch</h3>
              <p className="text-sm text-[#44474e] font-medium">For visionary founders &amp; MVP builds.</p>
            </div>
            <div className="mb-10">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl md:text-5xl font-bold text-[#031635]">₹15,000</span>
                <span className="text-[10px] font-semibold text-[#75777f] tracking-widest uppercase">/ PROJECT START</span>
              </div>
            </div>
            <ul className="space-y-5 mb-12 flex-grow">
              {['Premium Responsive Design', 'Core UI/UX Engineering', 'Performance Optimization', 'SEO Ready Architecture'].map((feature, i) => (
                <li key={i} className="flex items-start gap-4">
                  <svg className="w-5 h-5 pricing-marker-gradient mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  <span className="text-sm font-medium text-[#1b1b1e]/90">{feature}</span>
                </li>
              ))}
            </ul>
            <MagneticButton onClick={() => setSelectedPackage("Launch (₹15,000)")} className="w-full py-4 bg-[#e9e7eb] text-[#031635] font-bold rounded-xl border border-[#031635]/5 hover:bg-[#031635] hover:text-white transition-all duration-300">
              Get Started
            </MagneticButton>
          </motion.div>

          {/* Growth Card (Highlighted) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0, 0.2, 1] }}
            className="pricing-glass-card p-10 rounded-2xl pricing-growth-glow border-[#0058be]/20 relative z-10 flex flex-col h-full min-h-[660px] lg:scale-[1.05] shadow-2xl"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gradient-to-r from-[#0058be] to-[#031635] text-white text-[10px] font-bold rounded-full tracking-[0.2em] shadow-xl whitespace-nowrap">
              MOST POPULAR
            </div>
            <div className="mb-10 mt-2">
              <h3 className="text-2xl font-semibold text-[#031635] mb-3">Growth</h3>
              <p className="text-sm text-[#44474e] font-medium">For scaling brands &amp; robust enterprises.</p>
            </div>
            <div className="mb-10">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl md:text-5xl font-bold text-[#031635]">₹20,000</span>
                <span className="text-[10px] font-semibold text-[#75777f] tracking-widest uppercase">/ PROJECT START</span>
              </div>
            </div>
            <ul className="space-y-5 mb-12 flex-grow">
              <li className="flex items-start gap-4">
                <svg className="w-5 h-5 text-[#0058be] mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                <span className="text-sm font-bold text-[#031635]">Everything in Launch</span>
              </li>
              {['Custom Admin Dashboard', 'Headless CMS Integration', 'Third-party API Integration', 'Advanced Analytics Suite'].map((feature, i) => (
                <li key={i} className="flex items-start gap-4">
                  <svg className="w-5 h-5 pricing-marker-gradient mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  <span className="text-sm font-medium text-[#1b1b1e]/90">{feature}</span>
                </li>
              ))}
            </ul>
            <MagneticButton onClick={() => setSelectedPackage("Growth (₹20,000)")} className="w-full py-4 bg-gradient-to-br from-[#0058be] to-[#031635] text-white font-bold rounded-xl shadow-xl shadow-[#0058be]/30 hover:shadow-[#0058be]/40">
              Let's Build Together
            </MagneticButton>
          </motion.div>

          {/* Enterprise Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.2, 0, 0.2, 1] }}
            className="pricing-glass-card pricing-enterprise-exclusive p-10 rounded-2xl flex flex-col h-full min-h-[590px]"
          >
            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-[#031635] mb-3">Enterprise</h3>
              <p className="text-sm text-[#44474e] font-medium">Handcrafted, high-scale bespoke systems.</p>
            </div>
            <div className="mb-10">
              <span className="text-4xl md:text-5xl font-bold text-[#031635]">Custom</span>
              <p className="text-[10px] font-semibold text-[#75777f] tracking-widest mt-2 uppercase">Tailored Architectures</p>
            </div>
            <ul className="space-y-5 mb-12 flex-grow">
              {['Dedicated Engineering Team', 'Generative AI Integration', 'Cloud Infrastructure Design', 'SLA-based Maintenance'].map((feature, i) => (
                <li key={i} className="flex items-start gap-4">
                  <svg className="w-5 h-5 pricing-marker-gradient mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  <span className="text-sm font-medium text-[#1b1b1e]/90">{feature}</span>
                </li>
              ))}
            </ul>
            <MagneticButton onClick={() => setSelectedPackage("Enterprise (Custom)")} className="w-full py-4 bg-[#031635] text-white font-bold rounded-xl hover:bg-[#0058be] shadow-lg shadow-[#031635]/10">
              Book Consultation
            </MagneticButton>
          </motion.div>

        </div>
      </div>

      {/* Trust Badges Section */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.2, 0, 0.2, 1] }}
        className="max-w-7xl mx-auto px-6 md:px-16 mb-32"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-8 rounded-2xl bg-white/40 border border-[#031635]/5 hover:border-[#0058be]/20 transition-all group">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <svg className="text-[#0058be] w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h4 className="text-xl font-semibold text-[#031635] mb-2">No Hidden Charges</h4>
            <p className="text-sm text-[#44474e] leading-relaxed">Full transparency from blueprint to deployment. Fixed costs for fixed scopes.</p>
          </div>
          <div className="p-8 rounded-2xl bg-white/40 border border-[#031635]/5 hover:border-[#0058be]/20 transition-all group">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <svg className="text-[#0058be] w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
            </div>
            <h4 className="text-xl font-semibold text-[#031635] mb-2">Transparent Pricing</h4>
            <p className="text-sm text-[#44474e] leading-relaxed">Clear breakdowns for every milestone. Know exactly where your investment goes.</p>
          </div>
          <div className="p-8 rounded-2xl bg-white/40 border border-[#031635]/5 hover:border-[#0058be]/20 transition-all group">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <svg className="text-[#0058be] w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <h4 className="text-xl font-semibold text-[#031635] mb-2">Dedicated Engineers</h4>
            <p className="text-sm text-[#44474e] leading-relaxed">Assigned experts who understand your product logic as deeply as you do.</p>
          </div>
        </div>
      </motion.div>

      {/* Bottom CTA Section */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.2, 0, 0.2, 1] }}
        className="max-w-7xl mx-auto px-6 md:px-16 mb-10"
      >
        <div className="pricing-glass-card p-16 md:p-24 rounded-[3rem] text-center relative overflow-hidden">
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#0058be]/10 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-[#031635]/10 rounded-full blur-[100px]"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-[#031635] mb-8 tracking-tight">Need a custom roadmap?</h2>
            <p className="text-lg text-[#44474e]/90 mb-12 leading-relaxed">
              Every great product starts with a conversation. Connect with our solutions architect to discuss your project specificities and receive a handcrafted estimate.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <MagneticButton onClick={() => window.location.href = '#contact'} className="px-10 py-5 bg-[#031635] text-white rounded-2xl font-bold hover:bg-[#0058be] transition-all shadow-2xl shadow-[#031635]/20 w-full sm:w-auto">
                Book Free Consultation
              </MagneticButton>
              <MagneticButton onClick={() => window.location.href = '#contact'} className="px-10 py-5 border-2 border-[#031635]/10 text-[#031635] rounded-2xl font-bold hover:bg-[#031635]/5 transition-all w-full sm:w-auto">
                Schedule Discovery Call
              </MagneticButton>
            </div>
          </div>
        </div>
      </motion.div>

    </section>

      {/* Package Selection Modal */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPackage(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold tracking-wider rounded-full uppercase mb-3">
                  Selected Package
                </span>
                <h3 className="text-2xl font-bold text-slate-900">{selectedPackage}</h3>
                <p className="text-slate-500 text-sm mt-2">
                  Fill out the form below to get started, or call us directly.
                </p>
              </div>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Request Sent Successfully!</h4>
                  <p className="text-slate-600">
                    We have received your details for the {selectedPackage} package. Our team will contact you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === "error" && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-start gap-3 text-sm">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <p>Something went wrong. Please try again or call us directly.</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">Full Name <span className="text-red-500">*</span></label>
                      <input id="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required disabled={status === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white" placeholder="John Doe" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="text-sm font-bold text-slate-700 ml-1">Phone Number <span className="text-red-500">*</span></label>
                      <input id="phone" type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required disabled={status === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white" placeholder="+91 9921139448" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">Email Address <span className="text-red-500">*</span></label>
                    <input id="email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required disabled={status === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white" placeholder="john@company.com" />
                  </div>

                  <div>
                    <label htmlFor="company" className="text-sm font-bold text-slate-700 ml-1">Company / Project Name</label>
                    <input id="company" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} disabled={status === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white" placeholder="e.g., Think Stack Tech" />
                  </div>

                  <div>
                    <label htmlFor="message" className="text-sm font-bold text-slate-700 ml-1">Additional Requirements <span className="text-red-500">*</span></label>
                    <textarea id="message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required disabled={status === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white min-h-[100px] resize-y" placeholder="Tell us about your project requirements..." />
                  </div>

                  <button type="submit" disabled={status === "loading"} className="w-full bg-[#031635] text-white py-4 rounded-xl font-bold text-[15px] hover:bg-[#0058be] transition-colors disabled:opacity-70 flex justify-center items-center gap-2 mt-2 shadow-lg shadow-[#031635]/10">
                    {status === "loading" ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : "Send Request"}
                  </button>

                  <div className="relative flex items-center py-2">
                    <div className="flex-grow border-t border-slate-200"></div>
                    <span className="shrink-0 px-4 text-slate-400 text-sm">OR</span>
                    <div className="flex-grow border-t border-slate-200"></div>
                  </div>

                  <a 
                    href="tel:+919921139448"
                    className="w-full bg-green-50 text-green-600 border border-green-200 py-3 rounded-xl font-bold text-[15px] hover:bg-green-100 transition-colors flex justify-center items-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Call Owner Directly
                  </a>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
