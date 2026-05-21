/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Server, 
  Network, 
  ShieldCheck, 
  Monitor, 
  Cpu, 
  Youtube, 
  Video, 
  MessageSquare, 
  Mail, 
  Phone, 
  Linkedin, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Award,
  BookOpen,
  Briefcase,
  Users,
  Smartphone,
  Globe,
  Settings,
  Shield,
  Clock
} from "lucide-react";

// Social Links Constant
const SOCIAL_LINKS = {
  gmail: "mailto:phyohankyaw01@gmail.com",
  linkedin: "http://www.linkedin.com/in/phyo-han-kyaw-98677a26a",
  whatsapp: "https://wa.me/qr/ICZFKJRT5MOUO1",
  facebook: "https://www.facebook.com/profile.php?id=61585668590157",
  youtube: "https://youtube.com/@itworld-u2w?si=xP1GMRR5V_I_S4uR",
  tiktok: "https://www.tiktok.com/@itworldbyphyo?is_from_webapp"
};

const SectionHeader = ({ title, subtitle, id }: { title: string; subtitle?: string; id?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-8 md:mb-12 editorial-header px-4 md:px-0"
    id={id}
  >
    <span className="text-brand-primary font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold block mb-2">
      {subtitle || "Information"}
    </span>
    <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-ink-base">
      {title}
    </h2>
  </motion.div>
);

const TechCard = ({ icon: Icon, title, items }: { icon: any; title: string; items: string[] }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-6 md:p-8 bg-surface-dim/40 border border-line rounded-lg hover:border-brand-primary/50 transition-all h-full"
  >
    <div className="w-10 h-10 border border-brand-primary/30 rounded flex items-center justify-center mb-6 text-brand-primary">
      <Icon size={20} />
    </div>
    <h3 className="text-[10px] md:text-xs font-mono uppercase tracking-widest font-bold mb-6 text-ink-base border-b border-line pb-2">{title}</h3>
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="text-ink-dim font-mono text-[11px] md:text-[13px] flex items-center gap-3">
          <div className="w-1 h-1 bg-brand-primary rounded-full shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </motion.div>
);

const ExperienceItem = ({ role, company, period, loc, achievements, description, isHighlighted }: any) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className={`relative pl-6 md:pl-8 pb-10 md:pb-12 last:pb-0 border-l border-line px-4 md:px-0`}
  >
    <div className={`absolute left-[-2.5px] top-0 w-1 h-12 bg-brand-primary`} />
    
    <div className={`p-4 md:p-6 ${isHighlighted ? 'bg-surface-dim/30 border border-line rounded-lg shadow-sm' : ''}`}>
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl md:text-2xl font-extrabold text-ink-base leading-tight mb-1">{role}</h3>
          <p className="text-base md:text-lg font-medium text-brand-primary tracking-tight">{company}</p>
        </div>
        <div className="text-left md:text-right">
          <span className="inline-block px-3 py-1 border border-brand-primary/30 rounded text-[10px] font-mono font-bold text-brand-primary mb-2">
            {period}
          </span>
          {loc && (
            <p className="text-[10px] text-ink-dim flex items-center md:justify-end gap-1 uppercase tracking-widest font-bold">
              <MapPin size={10} /> {loc}
            </p>
          )}
        </div>
      </div>

      {achievements && (
        <div className="mb-6 md:mb-8 p-4 md:p-6 bg-surface-dim/50 border border-line rounded-lg">
          <h4 className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em] mb-3">Impact Highlight</h4>
          <p className="text-ink-base text-base md:text-lg font-light leading-relaxed italic">
            "{achievements}"
          </p>
        </div>
      )}

      <ul className="space-y-3 md:space-y-4">
        {description.map((item: string, i: number) => (
          <li key={i} className="text-ink-dim flex items-start gap-3 md:gap-4 text-xs md:text-sm leading-relaxed">
            <div className="w-1.5 h-px bg-brand-primary mt-2.5 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const PlatformCard = ({ name, handle, icon: Icon, href }: any) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="group relative flex items-center gap-4 p-5 md:p-6 rounded-lg bg-surface-dim/30 border border-line hover:border-brand-primary/50 transition-all shadow-sm overflow-hidden"
  >
    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center bg-brand-primary/10 text-brand-primary border border-brand-primary/20`}>
      <Icon size={20} className="md:w-6 md:h-6" />
    </div>
    <div className="flex-1">
      <h4 className="font-bold text-ink-base text-base md:text-lg leading-tight">{name}</h4>
      <p className="text-[10px] md:text-xs text-ink-dim font-mono uppercase tracking-widest mt-1">{handle}</p>
    </div>
    <div className="opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
      <ExternalLink size={16} className="text-brand-primary" />
    </div>
  </motion.a>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-primary/20 selection:text-brand-primary overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 tech-grid -z-10 opacity-30 md:opacity-40 pointer-events-none" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface-base/80 backdrop-blur-md border-b border-line h-16 md:h-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-brand-primary rounded flex items-center justify-center text-brand-secondary font-black text-sm md:text-base">P</div>
            <span className="font-display font-black text-lg md:text-xl tracking-tighter uppercase whitespace-nowrap">PHYO HAN KYAW</span>
          </div>
          <div className="flex items-center gap-4 md:gap-8">
            <a href="#about" className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-ink-dim hover:text-brand-primary transition-colors hidden xs:block">About</a>
            <a href="#experience" className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-ink-dim hover:text-brand-primary transition-colors hidden xs:block">Experience</a>
            <a href="#credentials" className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-ink-dim hover:text-brand-primary transition-colors hidden xs:block">Certs</a>
            <a 
              href={SOCIAL_LINKS.whatsapp} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 md:px-6 py-2 bg-brand-primary text-brand-secondary rounded font-black text-[10px] md:text-xs uppercase tracking-widest transition-all hover:brightness-110"
            >
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-16 md:mb-24 pb-16 md:pb-24 border-b border-line">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
                <div className="lg:col-span-2">
                    <span className="text-brand-primary font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] font-extrabold block mb-4">IT Support Associate | Infrastructure Technician</span>
                    <h1 className="text-5xl sm:text-7xl md:text-[110px] font-display font-black leading-[0.85] tracking-tighter text-ink-base mb-8 md:mb-12">
                        PHYO<br className="hidden sm:block" /> HAN KYAW
                    </h1>
                    <div className="p-6 bg-surface-dim/30 border border-line rounded-xl mb-10">
                        <p className="text-lg md:text-xl text-ink-base leading-relaxed font-light italic">
                           "Detail-oriented IT Technician with 2+ years of hands-on experience in network operations, hardware deployment, and end-user technical support. Skinned in leveraging technical expertise to drive operational efficiency."
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 text-ink-dim font-mono text-xs uppercase tracking-widest">
                        <Globe size={16} className="text-brand-primary" />
                        <span>2 years + total experience</span>
                      </div>
                      <div className="flex items-center gap-3 text-ink-dim font-mono text-xs uppercase tracking-widest">
                        <Smartphone size={16} className="text-brand-primary" />
                        <span>Mobile-View Optimized GUI</span>
                      </div>
                    </div>
                </div>
                <div className="flex flex-col lg:justify-end items-start lg:items-end gap-6 border-t lg:border-t-0 border-line pt-8 lg:pt-0">
                    <div className="w-full lg:w-auto p-4 border border-brand-primary/30 rounded text-brand-primary text-[10px] font-mono font-bold uppercase tracking-widest text-center">
                        Active & Available
                    </div>
                    <div className="space-y-4 w-full">
                        <a href={SOCIAL_LINKS.gmail} className="flex items-center lg:justify-end gap-3 text-ink-dim hover:text-brand-primary transition-colors font-mono text-xs uppercase tracking-widest underline decoration-line underline-offset-4">
                           {SOCIAL_LINKS.gmail.replace('mailto:', '')} <Mail size={14} />
                        </a>
                        <div className="flex items-center lg:justify-end gap-3 text-ink-dim font-mono text-xs uppercase tracking-widest">
                           +971 501 291 731 <Phone size={14} />
                        </div>
                        <div className="flex justify-start lg:justify-end items-center gap-4 pt-2">
                           <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 border border-line hover:border-brand-primary text-ink-dim hover:text-brand-primary rounded-lg transition-all"><Linkedin size={18} /></a>
                           <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="p-2 border border-line hover:border-brand-primary text-ink-dim hover:text-brand-primary rounded-lg transition-all"><MessageSquare size={18} /></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24 md:mb-32">
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-8 md:gap-12 border-b border-line pb-16 md:pb-24">
                <div className="stat-item">
                    <h3 className="stat-number">80<span className="text-brand-primary">+</span></h3>
                    <p className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-ink-dim mt-4">Systems Migrated</p>
                </div>
                <div className="stat-item">
                    <h3 className="stat-number">25<span className="text-brand-primary">%</span></h3>
                    <p className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-ink-dim mt-4">Ticket Reduction</p>
                </div>
                <div className="stat-item">
                    <h3 className="stat-number">35<span className="text-brand-primary">%</span></h3>
                    <p className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-ink-dim mt-4">Deployment Boost</p>
                </div>
            </div>
        </section>

        {/* Technical Mastery */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24 md:mb-32" id="about">
          <SectionHeader title="Technical Ecosystem" subtitle="Skills & Domain Mastery" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <TechCard 
              icon={Network}
              title="Networking"
              items={["DHCP, DNS, TCP/IP", "VLANs & Wi-Fi Setups", "Routers & Switches", "Cabinet Management"]}
            />
            <TechCard 
              icon={Monitor}
              title="Software & Tools"
              items={["Active Directory / Azure AD", "Microsoft 365 (Legacy/Admin)", "BitLocker & Intune", "Automated Imaging Tools"]}
            />
            <TechCard 
              icon={Cpu}
              title="Systems & HW"
              items={["Windows (Expert Level)", "Linux/Ubuntu (Upper-Int)", "PC Setup & Deployment", "Multi-screen Workstations"]}
            />
            <TechCard 
              icon={ShieldCheck}
              title="IT Operations"
              items={["L1/L2 Troubleshooting", "Backups & System Health", "Asset Inventory Mgmt", "Technical Documentation"]}
            />
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24 md:mb-32" id="experience">
          <SectionHeader title="Experience" subtitle="Professional Trajectory" />
          
          <div className="max-w-4xl mx-auto md:mx-0">
            <ExperienceItem 
              role="IT Technician"
              company="ADNOC Group (Onshore)"
              period="August 2025 – Present"
              isHighlighted={true}
              achievements="Achieved a 25% reduction in support tickets and 35% faster deployment via automated imaging tools across five departments."
              description={[
                "Configured and maintained network infrastructure including routers, switches, VLANs, and access points across multiple departments.",
                "Diagnosed and resolved hardware, software, and network connectivity issues, minimizing downtime for end-users.",
                "Installed and configured multiple-screen control monitors for specialized control room and engineering systems.",
                "Streamlined user onboarding/offboarding by configuring workstation profiles and managing permissions.",
                "Generated technical reports on complex issues and provided direct engineering assistance."
              ]}
            />

            <ExperienceItem 
              role="IT Associate"
              company="Shop.com.mm — Daraz (Alibaba Group)"
              period="Jan 2018 – July 2019"
              description={[
                "Installed and configured hardware, software, networks, and handheld devices for high-volume e-commerce setups.",
                "Troubleshot system and network problems; diagnosed and resolved critical hardware/software conflicts.",
                "Managed backups, email systems, and licensing renewals to ensure enterprise data integrity.",
                "Conducted electrical safety checks and managed VPN/Remote connectivity for a large workforce.",
                "Streamlined IT asset management by tracking inventory and coordinating deployments."
              ]}
            />
          </div>
        </section>

        {/* Brand & Social Matrix */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-24 md:mb-32" id="projects">
          <div className="p-8 md:p-20 border border-line rounded-2xl text-ink-base relative overflow-hidden bg-surface-dim/20">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
              <div>
                <span className="text-brand-primary font-mono text-[10px] font-black uppercase tracking-[0.5em] block mb-6">Content Brand</span>
                <h2 className="text-4xl md:text-7xl font-display font-black leading-tight mb-8 md:mb-12">
                  IT WORLD BY <span className="text-brand-primary italic">PHYO.</span>
                </h2>
                <div className="space-y-8 md:space-y-12 mb-12 md:mb-16">
                  <div className="flex items-start gap-4 md:gap-6 border-l-2 border-brand-primary pl-6">
                    <div>
                      <h4 className="font-display font-black text-lg md:text-xl uppercase tracking-tight mb-2">Technical Authority</h4>
                      <p className="text-ink-dim font-light leading-relaxed text-sm md:text-base">Specialized in Windows Command Line (CMD/PowerShell) orchestration, OS Installation & Optimization guides, and high-fidelity troubleshooting tutorials using OBS & CapCut.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <PlatformCard 
                  name="YouTube" 
                  handle="@itworld-u2w" 
                  icon={Youtube} 
                  href={SOCIAL_LINKS.youtube}
                />
                <PlatformCard 
                  name="TikTok" 
                  handle="@itworldbyphyo" 
                  icon={Smartphone} 
                  href={SOCIAL_LINKS.tiktok}
                />
                <PlatformCard 
                  name="Facebook" 
                  handle="Phyo Han Kyaw" 
                  icon={MessageSquare} 
                  href={SOCIAL_LINKS.facebook}
                />
                <PlatformCard 
                  name="WhatsApp" 
                  handle="Direct Chat" 
                  icon={MessageSquare} 
                  href={SOCIAL_LINKS.whatsapp}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Academic Profile */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
            <div>
              <SectionHeader title="Academic Base" subtitle="Education & Certs" />
              <div className="grid gap-10 md:gap-11">
                <a 
                  href="https://photos.app.goo.gl/eqPLGk1ct3qnxXKQA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-6 md:gap-8 items-start group hover:bg-surface-dim/30 p-4 -m-4 rounded-xl transition-all"
                >
                  <div className="w-10 md:w-14 h-10 md:h-14 border border-brand-primary rounded flex items-center justify-center shrink-0 text-brand-primary group-hover:bg-brand-primary group-hover:text-brand-secondary transition-all">
                    <Award size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-black text-ink-base mb-1 group-hover:text-brand-primary transition-colors flex items-center gap-2">
                      Mini MBA (Management) <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-primary shrink-0" />
                    </h3>
                    <p className="text-brand-primary font-mono text-[10px] md:text-xs uppercase tracking-widest mb-4">ETVA (Euroskills Technical & Vocational Academy) | 2023</p>
                    <div className="flex flex-wrap gap-2">
                       <span className="px-2 py-1 border border-line text-[9px] uppercase tracking-tighter text-ink-dim">Business Strategy</span>
                       <span className="px-2 py-1 border border-line text-[9px] uppercase tracking-tighter text-ink-dim">Finance</span>
                       <span className="px-2 py-1 border border-line text-[9px] uppercase tracking-tighter text-ink-dim">Human Resources</span>
                    </div>
                  </div>
                </a>

                <a 
                  href="https://photos.app.goo.gl/YHnRwdcjJKTWSnVJ7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-6 md:gap-8 items-start group hover:bg-surface-dim/30 p-4 -m-4 rounded-xl transition-all"
                >
                  <div className="w-10 md:w-14 h-10 md:h-14 border border-brand-primary rounded flex items-center justify-center shrink-0 text-brand-primary group-hover:bg-brand-primary group-hover:text-brand-secondary transition-all">
                    <BookOpen size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-black text-ink-base mb-1 group-hover:text-brand-primary transition-colors flex items-center gap-2">
                      Diploma in IT <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-primary shrink-0" />
                    </h3>
                    <p className="text-brand-primary font-mono text-[10px] md:text-xs uppercase tracking-widest mb-4">MIBA College | 2022</p>
                    <p className="text-ink-dim text-xs md:text-sm font-light leading-relaxed">Advanced specialization in system administration, network architecture, and technical resilience.</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-surface-dim/30 p-8 md:p-12 rounded-xl border border-line">
               <SectionHeader title="Aptitudes" subtitle="Soft Skills Matrix" />
               <div className="space-y-10">
                  {[
                    { label: "Critical Diagnostics", level: "95%", desc: "Proven track record in tracing complex hardware/security failures." },
                    { label: "Operational Communication", level: "90%", desc: "Translating architectural IT concepts for non-technical stakeholders." },
                    { label: "Multinational Adaptation", level: "100%", desc: "Successful execution at scale within major groups like ADNOC & Alibaba." }
                  ].map((skill, idx) => (
                    <div key={idx} className="group">
                      <div className="flex justify-between items-end mb-3">
                        <span className="font-display font-black text-[10px] md:text-xs uppercase tracking-[0.2em] text-ink-base">{skill.label}</span>
                        <span className="text-brand-primary font-mono font-bold text-[10px] uppercase tracking-widest">{skill.level}</span>
                      </div>
                      <div className="h-px w-full bg-line relative overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level }}
                          transition={{ duration: 1.5, delay: idx * 0.2, ease: "circOut" }}
                          className="h-full bg-brand-primary shadow-[0_0_10px_rgba(56,189,248,0.5)]" 
                        />
                      </div>
                      <p className="mt-3 text-[10px] md:text-xs text-ink-dim italic font-light">{skill.desc}</p>
                    </div>
                  ))}
                  
                  <div className="pt-6 border-t border-line">
                    <p className="text-[10px] font-mono text-ink-dim uppercase tracking-[0.3em] mb-4">Languages</p>
                    <div className="flex flex-wrap gap-4 text-xs font-bold text-ink-base">
                       <span className="flex items-center gap-2 underline decoration-brand-primary underline-offset-4">ENGLISH (Upper Int)</span>
                       <span className="flex items-center gap-2 underline decoration-brand-primary underline-offset-4">MYANMAR (Native)</span>
                       <span className="flex items-center gap-2 underline decoration-line underline-offset-4">HINDI (Basic)</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Professional Credentials & Certificates Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-32" id="credentials">
          <SectionHeader title="Verified Credentials" subtitle="Professional Certificates" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Basic HR Certification",
                sub: "People Operations & Workflow Security",
                link: "https://photos.app.goo.gl/7B9pEKna2E3gu1rr6"
              },
              {
                title: "Business Management",
                sub: "Strategic Planning & Enterprise Operations",
                link: "https://photos.app.goo.gl/QZRbmWsU5cgUo98C6"
              },
              {
                title: "Financial Management",
                sub: "Asset Optimization & Fiscal Frameworks",
                link: "https://photos.app.goo.gl/YC6i63Ku2UBVNopXA"
              },
              {
                title: "Sales & Digital Marketing",
                sub: "Audience Architect & Technical Strategy",
                link: "https://photos.app.goo.gl/JLmn86vjyzZqYbZw5"
              },
              {
                title: "Certified Typist",
                sub: "Speed & High-Fidelity Professional Output",
                link: "https://photos.app.goo.gl/qXCSgHBBdvdu9Mwx9"
              },
              {
                title: "EFST Certificate",
                sub: "Essential Food Safety & Compliance",
                link: "https://photos.app.goo.gl/dymxhZuzCVJev8Wn7"
              }
            ].map((cert, index) => (
              <motion.a 
                key={index}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, borderColor: "var(--color-brand-primary)" }}
                className="group relative flex flex-col justify-between p-6 bg-surface-dim/30 border border-line rounded-xl transition-all h-full"
              >
                <div>
                  <div className="w-10 h-10 border border-line group-hover:border-brand-primary/50 rounded flex items-center justify-center mb-6 text-brand-primary/80 group-hover:text-brand-primary group-hover:bg-brand-primary/10 transition-all">
                    <ShieldCheck size={20} />
                  </div>
                  <h3 className="text-lg font-extrabold text-ink-base group-hover:text-brand-primary transition-colors mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-ink-dim font-light leading-relaxed mb-6">
                    {cert.sub}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-brand-primary border-t border-line/50 pt-4">
                  <span>Verify Certificate</span>
                  <ExternalLink size={10} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </motion.a>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-brand-primary py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div>
              <h4 className="text-brand-secondary font-display font-black text-3xl md:text-4xl tracking-tighter uppercase mb-2 italic">PHYO HAN KYAW</h4>
              <p className="text-brand-secondary/70 font-mono text-[10px] uppercase tracking-widest font-black">IT INFRASTRUCTURE • DIGITAL CONTENT • MANAGEMENT</p>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-6 text-brand-secondary font-mono text-[10px] uppercase tracking-widest font-bold">
              <div className="flex gap-4 md:gap-8">
                <a href={SOCIAL_LINKS.linkedin} className="hover:opacity-60 transition-opacity">LN</a>
                <a href={SOCIAL_LINKS.youtube} className="hover:opacity-60 transition-opacity">YT</a>
                <a href={SOCIAL_LINKS.tiktok} className="hover:opacity-60 transition-opacity">TT</a>
                <a href={SOCIAL_LINKS.facebook} className="hover:opacity-60 transition-opacity">FB</a>
              </div>
              <p className="opacity-60">© 2026 ARCHITECTURE & INTEGRITY</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
