"use client";

import { motion } from "framer-motion";
import { Users, Shield, Rocket, Smile, Mail, BarChart2, CheckCircle2, ArrowRight, MessageSquare, Link } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/Button";

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TEAM_MEMBERS: any[] = [
  {
    name: "Kaushal Giri",
    role: "CEO & Founder",
    description: "Leads the vision and strategy. 2+ years in tech & business.",
    badge: "Founder",
    badgeColor: "bg-blue-600",
    image: "/images/kaushal.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/kaushal-giri-24a47b346?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "kaushalgiri8080@gmail.com",
    icons: [LinkedinIcon, MessageSquare, Mail]
  },
  {
    name: "Sangita Funde",
    role: "UI/UX Designer",
    description: "Designs intuitive experiences that users love.",
    badge: "Design Lead",
    badgeColor: "bg-purple-600",
    image: "/images/sangita.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/sangita-funde-110014324?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "sangitafunde88@gmail.com",
    icons: [LinkedinIcon,  Mail]
  },
  {
    name: "Akshay Bhawar",
    role: "Full Stack Developer",
    description: "Builds scalable web applications with clean code.",
    badge: "Tech Lead",
    badgeColor: "bg-emerald-600",
    image: "/images/Akshay.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/akshay-bhawar-5a7848291?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "bhawarakshay2003@gmail.com",
    icons: [LinkedinIcon,  Mail]
  },
  {
    name: "Karan Bhawar",
    role: "Mobile App Developer",
    description: "Crafts high-performance mobile apps for iOS & Android.",
    badge: "Mobile Lead",
    badgeColor: "bg-orange-500",
    image: "/images/karan.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/karan-bhavar",
    email: "bhavarkaran888@gmail.com",
    icons: [LinkedinIcon,  Mail]
  },
  {
    name: "Om Raut",
    role: "Sales Engineer",
    description: "Drives brand growth and performance marketing.",
    badge: "Sales Engineer",
    badgeColor: "bg-blue-500",
    image: "/images/om.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/om-raut-705a07346?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "omraut1502@gmail.com",
    icons: [LinkedinIcon,  Mail]
  },
  {
    name: "Tushar Mhargude",
    role: "Project Manager",
    description: "Ensures smooth delivery and on-time project success.",
    badge: "Project Manager",
    badgeColor: "bg-pink-500",
    image: "/images/tushar.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/tushar-mhargude-3835aa348?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "tusharm1616@gmail.com",
    icons: [LinkedinIcon,  Mail]
  },
  {
    name: "Swati Tutare",
    role: "Tester Engineer",
    description: "Ensures highest quality with rigorous testing.",
    badge: "QA Engineer",
    badgeColor: "bg-red-500",
    image: "/images/swati.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/swati-tutare-b5b802347",
    email: "swatitutare2006@gmail.com",
    icons: [LinkedinIcon,  Mail]
  },
  {
    name: "Kiran Kakade",
    role: "Backend Developer",
    description: "Architects robust and secure server-side systems.",
    badge: "Backend",
    badgeColor: "bg-indigo-500",
    image: "/images/kiran.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/kiran-kakade-1a30ab2aa?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    email: "kakadekiran2211@gmail.com",
    icons: [LinkedinIcon,  Mail]
  },
  {
    name: "Pavan Patil",
    role: "Front-end Developer",
    description: "Creates beautiful and responsive user interfaces.",
    badge: "Frontend",
    badgeColor: "bg-cyan-500",
    image: "/images/pavan.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/pavan-patil-7b0366347",
    email: "pavanjpatil1310@gmail.com",
    icons: [LinkedinIcon,  Mail]
  }
];

export const Team = () => {
  return (
    <section className="py-8 md:py-12 bg-[#F8FAFC] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold tracking-wide mb-6">
            <Users className="w-4 h-4" />
            OUR TEAM
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0F172A] mb-6 tracking-tight relative inline-block">
            The Minds Behind{" "}
            <span className="text-[#2563EB] relative inline-block">
              Your Success
              <div className="absolute -bottom-2 left-0 w-full h-1.5 bg-[#2563EB] rounded-full opacity-80"></div>
            </span>
            {/* Hand-drawn arrow annotation */}
            <div className="hidden md:block absolute -top-12 -right-32 text-blue-600 transform rotate-12">
              <div className="relative">
                <svg className="w-16 h-16 absolute -bottom-10 -left-12 transform -rotate-45 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                </svg>
                <p className="font-caveat text-xl whitespace-nowrap">Experts in<br/>Building Growth</p>
              </div>
            </div>
          </h2>
          
          <p className="text-[#475569] text-lg max-w-2xl mx-auto font-medium">
            A passionate team of developers, designers, and strategists working together to build digital products that drive growth.
          </p>
        </div>

        {/* Stats Strip */}
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 md:p-8 mb-20 flex flex-wrap lg:flex-nowrap justify-center lg:justify-between items-center gap-8 lg:gap-4 max-w-5xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 relative flex items-center justify-center shrink-0">
              <Image src="/images/team MEMBER.png" alt="Team Members" fill className="object-contain" unoptimized quality={100} />
            </div>
            <div className="text-left">
              <p className="text-2xl font-black text-[#0F172A]">10+</p>
              <p className="text-xs font-semibold text-[#475569]">Team Members</p>
            </div>
          </div>
          
          <div className="hidden lg:block w-px h-12 bg-slate-200"></div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 relative flex items-center justify-center shrink-0">
              <Image src="/images/year together.png" alt="Years Together" fill className="object-contain" unoptimized quality={100} />
            </div>
            <div className="text-left">
              <p className="text-2xl font-black text-[#0F172A]">3+</p>
              <p className="text-xs font-semibold text-[#475569]">Years Together</p>
            </div>
          </div>
          
          <div className="hidden lg:block w-px h-12 bg-slate-200"></div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 relative flex items-center justify-center shrink-0">
              <Image src="/images/deliverd P.png" alt="Projects Delivered" fill className="object-contain" unoptimized quality={100} />
            </div>
            <div className="text-left">
              <p className="text-2xl font-black text-[#0F172A]">50+</p>
              <p className="text-xs font-semibold text-[#475569]">Projects Delivered</p>
            </div>
          </div>
          
          <div className="hidden lg:block w-px h-12 bg-slate-200"></div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 relative flex items-center justify-center shrink-0">
              <Image src="/images/sa.png" alt="Client Satisfaction" fill className="object-contain" unoptimized quality={100} />
            </div>
            <div className="text-left">
              <p className="text-2xl font-black text-[#0F172A]">99%</p>
              <p className="text-xs font-semibold text-[#475569]">Client Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Team Marquee */}
        <div className="relative overflow-hidden mb-20 -mx-4 md:-mx-8 px-4 md:px-8">
          <style>{`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(calc(-50% - 12px)); }
            }
            .animate-scroll {
              animation: scroll 40s linear infinite;
            }
            .animate-scroll:hover {
              animation-play-state: paused;
            }
          `}</style>
          
          <div className="flex w-max animate-scroll gap-6">
            {[...TEAM_MEMBERS, ...TEAM_MEMBERS].map((member, idx) => (
              <div
                key={idx}
                className="w-72 shrink-0 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image Container */}
                <div className="relative h-72 w-full bg-slate-100 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute bottom-3 left-3 ${member.badgeColor} text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md`}>
                    {member.badge}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 flex-1 flex flex-col bg-white">
                  <h3 className="font-bold text-[#0F172A] text-lg leading-tight mb-1">{member.name}</h3>
                  <p className={`text-xs font-semibold mb-4 ${member.badgeColor.replace('bg-', 'text-').replace('500', '600')}`}>{member.role}</p>
                  <p className="text-sm text-[#475569] leading-relaxed mb-6 flex-1">
                    {member.description}
                  </p>
                  
                  {/* Social Icons */}
                  <div className="flex gap-2">
                    {member.icons.map((Icon: any, i: number) => {
                      const isLinkedin = Icon === LinkedinIcon;
                      const isMessage = Icon === MessageSquare;
                      const isMail = Icon === Mail;
                      
                      let href = undefined;
                      let target = undefined;
                      let rel = undefined;
                      
                      if (isLinkedin && member.linkedinUrl) {
                        href = member.linkedinUrl;
                        target = "_blank";
                        rel = "noopener noreferrer";
                      } else if (isMessage) {
                        href = "#contact";
                      } else if (isMail && member.email) {
                        href = `https://mail.google.com/mail/?view=cm&fs=1&to=${member.email}`;
                        target = "_blank";
                        rel = "noopener noreferrer";
                      }

                      const Wrapper = href ? "a" : "div";
                      
                      return (
                        <Wrapper 
                          key={i}
                          {...(href ? { href, target, rel } : {})}
                          className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-blue-500 hover:bg-blue-50 cursor-pointer transition-colors border border-slate-100"
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </Wrapper>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-[#0F172A] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
          {/* Decor */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="flex items-center gap-6 relative z-10 w-full md:w-auto">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-xl md:text-2xl font-bold text-white leading-tight">
                We're a team that loves challenges<br className="hidden md:block" /> and delivers results.
              </p>
            </div>
          </div>
          
          <div className="hidden md:block w-px h-16 bg-white/10 shrink-0"></div>

          <div className="relative z-10 w-full md:w-auto flex flex-col md:items-end md:text-right gap-4">
            <div>
              <p className="text-white font-bold text-lg">Have a project in mind?</p>
              <p className="text-slate-400 text-sm">Let's collaborate and build something amazing together.</p>
            </div>
            <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-bold transition-colors bg-white text-black hover:bg-slate-50 shadow-xl w-full md:w-auto group">
              Let's Work Together
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
