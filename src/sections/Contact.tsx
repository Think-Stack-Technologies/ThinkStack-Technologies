"use client";

import { useState, useEffect } from "react";
import { Loader2, CheckCircle2, AlertCircle, Mail, Phone, MapPin, Clock, Calendar, ArrowRight, Rocket, ShieldCheck } from "lucide-react";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: ""
  });
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [scheduleData, setScheduleData] = useState({ name: "", phone: "", motive: "", duration: "30" });
  const [scheduleStatus, setScheduleStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleScheduleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setScheduleData({ ...scheduleData, [e.target.id]: e.target.value });
    if (scheduleStatus === "error") setScheduleStatus("idle");
  };

  const handleScheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setScheduleStatus("loading");
    try {
      const response = await fetch("/api/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(scheduleData),
      });
      if (response.ok) {
        setScheduleStatus("success");
        setScheduleData({ name: "", phone: "", motive: "", duration: "30" });
        setTimeout(() => {
          setScheduleStatus("idle");
          setIsScheduleModalOpen(false);
        }, 3000);
      } else {
        setScheduleStatus("error");
      }
    } catch (error) {
      setScheduleStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", company: "", phone: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMessage("Failed to send message. Please try again.");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("An error occurred. Please check your connection.");
    }
  };

  useEffect(() => {
    // Reveal on scroll functionality
    const reveal = () => {
      const reveals = document.querySelectorAll(".reveal-element");
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add("opacity-100", "translate-y-0");
          reveals[i].classList.remove("opacity-0", "translate-y-8");
        }
      }
    };

    window.addEventListener("scroll", reveal);
    reveal(); // Trigger once on load
    return () => window.removeEventListener("scroll", reveal);
  }, []);

  return (
    <section id="contact" className="relative pt-20 pb-32 overflow-hidden bg-[#f8f9ff] text-[#0b1c30]">
      <style>{`
        .blueprint-grid {
            background-image: 
                linear-gradient(to right, rgba(79, 70, 229, 0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(79, 70, 229, 0.05) 1px, transparent 1px);
            background-size: 40px 40px;
        }
        
        .floating-stat {
            animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
        }

        .glass-card {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(226, 232, 240, 0.8);
            box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.04);
        }
      `}</style>

      {/*  */}
      <div className="absolute inset-0 blueprint-grid pointer-events-none opacity-40"></div>
      <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-[#39b8fd]/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[10%] -right-[5%] w-[40%] h-[50%] bg-[#c3c0ff]/20 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 relative">
        {/*  */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/*  */}
          <div className="lg:col-span-5 space-y-6 reveal-element opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-[#eff4ff] text-[#3525cd] text-sm font-semibold tracking-wider uppercase rounded-full border border-slate-200">
                Available for New Projects
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#0b1c30] tracking-tight leading-tight">
                Let's Build Something <span className="text-[#3525cd]">Exceptional</span> Together
              </h1>
              <p className="text-lg text-slate-600 max-w-xl">
                Whether you're building a startup, scaling an enterprise product, modernizing existing software, or launching an AI-powered platform, our engineering team is ready to help transform your vision into reality.
              </p>
            </div>
            
            {/*  */}
            <div className="flex flex-wrap gap-4 py-4">
              <div className="floating-stat glass-card p-4 rounded-xl flex items-center gap-3 border border-slate-200/50" style={{ animationDelay: "0.2s" }}>
                <Rocket className="w-8 h-8 text-[#006591]" />
                <div>
                  <p className="text-2xl font-bold text-[#3525cd] leading-none">50+</p>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Delivered</p>
                </div>
              </div>
              <div className="floating-stat glass-card p-4 rounded-xl flex items-center gap-3 border border-slate-200/50" style={{ animationDelay: "0.8s" }}>
                <ShieldCheck className="w-8 h-8 text-[#006591]" />
                <div>
                  <p className="text-2xl font-bold text-[#3525cd] leading-none">98%</p>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Satisfaction</p>
                </div>
              </div>
            </div>

            {/*  */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-4 rounded-2xl hover:-translate-y-1 transition-all duration-300">
                <Mail className="w-6 h-6 text-[#3525cd] mb-2" />
                <h4 className="text-lg font-bold">Email Us</h4>
                <p className="text-slate-600 text-sm break-all">thinkstacktechnologies@gmail.com</p>
              </div>
              <div className="glass-card p-4 rounded-2xl hover:-translate-y-1 transition-all duration-300">
                <Phone className="w-6 h-6 text-[#3525cd] mb-2" />
                <h4 className="text-lg font-bold">Call Us</h4>
                <p className="text-slate-600 text-sm">+91 9921139448</p>
              </div>
              <div className="glass-card p-4 rounded-2xl hover:-translate-y-1 transition-all duration-300">
                <MapPin className="w-6 h-6 text-[#3525cd] mb-2" />
                <h4 className="text-lg font-bold">Global HQ</h4>
                <p className="text-slate-600 text-sm">Pune city Katraj, 411046</p>
              </div>
              <div className="glass-card p-4 rounded-2xl hover:-translate-y-1 transition-all duration-300">
                <Clock className="w-6 h-6 text-[#3525cd] mb-2" />
                <h4 className="text-lg font-bold">Hours</h4>
                <p className="text-slate-600 text-sm">Mon-Fri: 9am - 6pm</p>
              </div>
            </div>

            {/*  */}
            <div className="pt-6 space-y-4">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Our Commitment</p>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#dce9ff] rounded-full text-xs font-semibold text-[#0b1c30]">
                  <CheckCircle2 className="w-4 h-4 text-[#3525cd]" /> Response &lt; 24h
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#dce9ff] rounded-full text-xs font-semibold text-[#0b1c30]">
                  <CheckCircle2 className="w-4 h-4 text-[#3525cd]" /> NDA Available
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#dce9ff] rounded-full text-xs font-semibold text-[#0b1c30]">
                  <CheckCircle2 className="w-4 h-4 text-[#3525cd]" /> Agile Method
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#dce9ff] rounded-full text-xs font-semibold text-[#0b1c30]">
                  <CheckCircle2 className="w-4 h-4 text-[#3525cd]" /> Long-term Support
                </span>
              </div>
            </div>
          </div>

          {/*  */}
          <div className="lg:col-span-7 reveal-element opacity-0 translate-y-8 transition-all duration-700 delay-200 ease-out">
            <div className="glass-card p-8 md:p-12 rounded-[32px] relative overflow-hidden group">
              {/*  */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#3525cd]/5 blur-3xl rounded-full group-hover:bg-[#3525cd]/10 transition-colors duration-500"></div>
              
              <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                
                {status === "success" && (
                  <div className="bg-green-50/80 backdrop-blur-sm border border-green-200 p-4 rounded-xl flex items-center gap-3 text-green-700 shadow-sm">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                    <p className="font-semibold">Message sent successfully! We'll be in touch soon.</p>
                  </div>
                )}

                {status === "error" && (
                  <div className="bg-red-50/80 backdrop-blur-sm border border-red-200 p-4 rounded-xl flex items-center gap-3 text-red-700 shadow-sm">
                    <AlertCircle className="w-6 h-6 text-red-500" />
                    <p className="font-semibold">{errorMessage}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm text-slate-600 font-bold ml-1">Full Name</label>
                    <input 
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={status === "loading"}
                      className="w-full bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3.5 text-[#0b1c30] focus:ring-2 focus:ring-[#3525cd] focus:border-transparent focus:bg-white transition-all duration-200 outline-none disabled:opacity-50" 
                      placeholder="John Doe" 
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm text-slate-600 font-bold ml-1">Company</label>
                    <input 
                      id="company"
                      value={formData.company}
                      onChange={handleChange}
                      disabled={status === "loading"}
                      className="w-full bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3.5 text-[#0b1c30] focus:ring-2 focus:ring-[#3525cd] focus:border-transparent focus:bg-white transition-all duration-200 outline-none disabled:opacity-50" 
                      placeholder="Think Stack Ltd." 
                      type="text"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm text-slate-600 font-bold ml-1">Work Email</label>
                    <input 
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={status === "loading"}
                      className="w-full bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3.5 text-[#0b1c30] focus:ring-2 focus:ring-[#3525cd] focus:border-transparent focus:bg-white transition-all duration-200 outline-none disabled:opacity-50" 
                      placeholder="john@company.com" 
                      type="email"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm text-slate-600 font-bold ml-1">Phone Number</label>
                    <input 
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={status === "loading"}
                      className="w-full bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3.5 text-[#0b1c30] focus:ring-2 focus:ring-[#3525cd] focus:border-transparent focus:bg-white transition-all duration-200 outline-none disabled:opacity-50" 
                      placeholder="+91 9921139448" 
                      type="tel"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm text-slate-600 font-bold ml-1">How can we help?</label>
                  <textarea 
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={status === "loading"}
                    className="w-full bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3.5 text-[#0b1c30] focus:ring-2 focus:ring-[#3525cd] focus:border-transparent focus:bg-white transition-all duration-200 outline-none resize-none disabled:opacity-50" 
                    placeholder="Briefly describe your project goals..." 
                    rows={4}
                  ></textarea>
                </div>
                
                <div className="flex items-center gap-3">
                  <input className="w-5 h-5 rounded border-slate-300 text-[#3525cd] focus:ring-[#3525cd]" id="consent" type="checkbox" required />
                  <label className="text-sm text-slate-600 font-medium cursor-pointer" htmlFor="consent">I agree to be contacted via email regarding my project.</label>
                </div>
                
                <button 
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className="w-full bg-[#4f46e5] text-white py-5 rounded-2xl font-bold text-lg hover:shadow-lg hover:shadow-[#4f46e5]/20 hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group/btn"
                >
                  {status === "loading" ? (
                    <>
                      Sending... <Loader2 className="w-6 h-6 animate-spin" />
                    </>
                  ) : status === "success" ? (
                    <>
                      Message Sent! <CheckCircle2 className="w-6 h-6" />
                    </>
                  ) : (
                    <>
                      Start My Project <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
            
            {/*  */}
            <div className="mt-8 glass-card p-6 md:p-8 rounded-[24px] flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-l-[#3525cd]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#c3c0ff] flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-[#3525cd]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold leading-tight">Book a Free Discovery Call</h4>
                  <p className="text-sm text-slate-600 mt-1">Get a 30-min architecture consultation.</p>
                </div>
              </div>
              <button onClick={() => setIsScheduleModalOpen(true)} className="bg-white text-[#3525cd] border border-[#3525cd] px-8 py-3 rounded-full font-bold text-sm hover:bg-[#4f46e5] hover:text-white transition-all duration-300 whitespace-nowrap shadow-sm hover:shadow-md">
                Schedule Free Call
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Call Modal */}
      {isScheduleModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
           <div className="bg-white rounded-[24px] w-full max-w-md overflow-hidden shadow-2xl relative">
             <button onClick={() => setIsScheduleModalOpen(false)} className="absolute top-5 right-5 text-slate-400 hover:text-slate-900 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
             </button>
             <div className="p-8">
               <h3 className="text-2xl font-extrabold text-[#0b1c30] mb-2">Schedule a Call</h3>
               <p className="text-slate-600 text-sm mb-6">Fill in the details to request a call with our team.</p>
               
               <form onSubmit={handleScheduleSubmit} className="space-y-4">
                 {scheduleStatus === "success" && (
                   <div className="bg-green-50 text-green-700 p-3 rounded-xl text-sm font-medium flex items-center gap-2 border border-green-200">
                     <CheckCircle2 className="w-5 h-5" /> Request sent successfully!
                   </div>
                 )}
                 {scheduleStatus === "error" && (
                   <div className="bg-red-50 text-red-700 p-3 rounded-xl text-sm font-medium flex items-center gap-2 border border-red-200">
                     <AlertCircle className="w-5 h-5" /> Failed to send request. Try again.
                   </div>
                 )}
                 
                 <div>
                   <label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">Full Name <span className="text-red-500">*</span></label>
                   <input id="name" value={scheduleData.name} onChange={handleScheduleChange} required disabled={scheduleStatus === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white" placeholder="John Doe" />
                 </div>
                 <div>
                   <label htmlFor="phone" className="text-sm font-bold text-slate-700 ml-1">Phone Number <span className="text-red-500">*</span></label>
                   <input id="phone" type="tel" value={scheduleData.phone} onChange={handleScheduleChange} required disabled={scheduleStatus === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white" placeholder="+91 9921139448" />
                 </div>
                 <div>
                   <label htmlFor="motive" className="text-sm font-bold text-slate-700 ml-1">Motive of Call <span className="text-red-500">*</span></label>
                   <input id="motive" value={scheduleData.motive} onChange={handleScheduleChange} required disabled={scheduleStatus === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white" placeholder="e.g., Project Discussion" />
                 </div>
                 <div>
                   <label htmlFor="duration" className="text-sm font-bold text-slate-700 ml-1">Call Duration <span className="text-red-500">*</span></label>
                   <select id="duration" value={scheduleData.duration} onChange={handleScheduleChange} disabled={scheduleStatus === "loading"} className="w-full mt-1.5 bg-[#eff4ff] border border-slate-300/50 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#3525cd] outline-none transition-all focus:bg-white appearance-none cursor-pointer">
                     <option value="15">15 Minutes</option>
                     <option value="30">30 Minutes</option>
                     <option value="45">45 Minutes</option>
                     <option value="60">60 Minutes</option>
                   </select>
                 </div>
                 <button type="submit" disabled={scheduleStatus === "loading" || scheduleStatus === "success"} className="w-full mt-2 bg-[#4f46e5] text-white py-4 rounded-xl font-bold text-[15px] hover:bg-[#3525cd] transition-colors disabled:opacity-70 flex justify-center items-center gap-2">
                   {scheduleStatus === "loading" ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : "Confirm Schedule"}
                 </button>
               </form>
             </div>
           </div>
        </div>
      )}
    </section>
  );
};

// Invisible change to trigger deployment
