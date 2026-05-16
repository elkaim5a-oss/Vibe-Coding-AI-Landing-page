import { useState } from "react";
import { motion } from "motion/react";
import { Briefcase, Globe } from "lucide-react";
import AiSalesRep from "./components/AiSalesRep";

const tDict = {
  en: {
    riyadh: "Riyadh, KSA",
    brand: "Contracting",
    nav: { about: "About", expertise: "Expertise", contact: "Contact", workWithUs: "Work With Us" },
    hero: {
      overview: "Executive Overview",
      title1: "Pioneering", title2: "Industrial", title3: "Solutions.",
      desc: "Led by Engineer Adel Basiouny, The Contracting Co. delivers premier engineering, contracting, and project management solutions across the Kingdom of Saudi Arabia.",
      btn1: "Request Consultation", btn2: "Company Profile",
      ceoName: "Eng. Adel Basiouny", ceoRole: "Founder & CEO"
    },
    stats: [
      { label: "Founded In", value: "KSA", sub: "Riyadh based" },
      { label: "Quality", value: "Premium", sub: "Standards" },
      { label: "Projects", value: "100+", sub: "Delivered" },
      { label: "Experience", value: "15+", sub: "Years" }
    ],
    expertise: {
      tag: "Core Expertise", title1: "Comprehensive", title2: "Capabilities.",
      desc: "Our company provides end-to-end solutions tailored to the unique demands of the Saudi Arabian market, aligned with Vision 2030.",
      list: [
        { title: "Contracting & Construction", desc: "Full-scale construction management and execution for commercial and residential developments." },
        { title: "Engineering Services", desc: "Precision engineering, structural design, and technical consulting from concept to completion." },
        { title: "Project Management", desc: "Detail-oriented oversight ensuring projects remain on schedule, within budget, and to exact specifications." }
      ]
    },
    about: {
      tag: "About Us", yearStr: "2030", visionText: "Vision\nAligned",
      title1: "Building the future of", title2: "Saudi Arabia.",
      p1: "As the leading force behind the company, Eng. Adel Basiouny brings decades of deep technical expertise and regional business acumen to the forefront of the kingdom's construction sector.",
      p2: "We believe in creating enduring structures and long-lasting partnerships. Our approach combines innovative engineering practices with rigorous quality control, delivering projects that stand as testaments to our dedication.",
      name: "Adel Basiouny", role: "Founder & CEO, Contracting Co."
    },
    contact: {
      tag: "Get in Touch", title1: "Let's discuss your", title2: "next project.",
      desc: "Whether you're looking for contracting services, engineering consultancy, or project management, our company is ready to bring your vision to life.",
      hq: "Headquarters", hqVal: "King Fahd Rd, Riyadh\nKingdom of Saudi Arabia",
      phone: "Phone", phoneVal: "+966 50 000 0000",
      email: "Email", emailVal: "a.basiouny@contracting.com.sa",
      formTag: "Send Inquiry", fName: "First Name", fNameP: "John",
      lName: "Last Name", lNameP: "Doe", emailL: "Email Address", emailP: "john@example.com",
      msgL: "Message", msgP: "Project details...", btn: "Submit Request"
    },
    footer: {
      hq: "Corporate HQ", hqVal: "King Fahd Rd, Riyadh",
      email: "Email", emailVal: "a.basiouny@contracting.com.sa",
      rights: `© ${new Date().getFullYear()} CONTRACTING CO.`
    }
  },
  ar: {
    riyadh: "الرياض، المملكة العربية السعودية",
    brand: "المقاولات",
    nav: { about: "من نحن", expertise: "خبراتنا", contact: "اتصل بنا", workWithUs: "اعمل معنا" },
    hero: {
      overview: "نظرة تنفيذية",
      title1: "ريادة", title2: "الحلول", title3: "الصناعية.",
      desc: "بقيادة المهندس عادل بسيوني، تقدم شركة المقاولات حلولاً رائدة في الهندسة والمقاولات وإدارة المشاريع في جميع أنحاء المملكة العربية السعودية.",
      btn1: "طلب استشارة", btn2: "ملف الشركة",
      ceoName: "م. عادل بسيوني", ceoRole: "المؤسس والرئيس التنفيذي"
    },
    stats: [
      { label: "تأسست في", value: "السعودية", sub: "مقرها الرياض" },
      { label: "الجودة", value: "متميزة", sub: "بأعلى المعايير" },
      { label: "المشاريع", value: "+100", sub: "تم تسليمها" },
      { label: "الخبرة", value: "+15", sub: "سنوات" }
    ],
    expertise: {
      tag: "الخبرات الأساسية", title1: "قدرات", title2: "شاملة.",
      desc: "تقدم شركتنا حلولاً متكاملة مصممة خصيصًا لتلبية المتطلبات الفريدة للسوق السعودي، بما يتماشى مع رؤية 2030.",
      list: [
        { title: "المقاولات والبناء", desc: "إدارة وتنفيذ أعمال البناء على نطاق واسع للتطوير التجاري والسكني." },
        { title: "الخدمات الهندسية", desc: "الهندسة الدقيقة والتصميم الإنشائي والاستشارات الفنية من الفكرة إلى الإنجاز." },
        { title: "إدارة المشاريع", desc: "إشراف دقيق لضمان سير المشاريع وفق الجدول الزمني وفي حدود الميزانية ووفقاً للمواصفات." }
      ]
    },
    about: {
      tag: "نبذة عن الشركة", yearStr: "2030", visionText: "تتماشى\nمع الرؤية",
      title1: "نبني مستقبل", title2: "المملكة.",
      p1: "كقوة رائدة، يجلب المهندس عادل بسيوني عقودًا من الخبرة الفنية العميقة والفطنة التجارية في المنطقة إلى طليعة قطاع البناء في المملكة.",
      p2: "نحن نؤمن بإنشاء مبانٍ دائمة وشراكات طويلة الأمد. يجمع نهجنا بين الممارسات الهندسية المبتكرة والرقابة الصارمة على الجودة، مما يثمر عن مشاريع تقف كشاهد على تفانينا.",
      name: "عادل بسيوني", role: "المؤسس والرئيس التنفيذي، شركة المقاولات"
    },
    contact: {
      tag: "تواصل معنا", title1: "دعنا نناقش", title2: "مشروعك القادم.",
      desc: "سواء كنت تبحث عن خدمات المقاولات أو الاستشارات الهندسية أو إدارة المشاريع، فإن شركتنا مستعدة لتحويل رؤيتك إلى واقع.",
      hq: "المقر الرئيسي", hqVal: "طريق الملك فهد، الرياض\nالمملكة العربية السعودية",
      phone: "الهاتف", phoneVal: "+966 50 000 0000",
      email: "البريد الإلكتروني", emailVal: "a.basiouny@contracting.com.sa",
      formTag: "إرسال استفسار", fName: "الاسم الأول", fNameP: "أحمد",
      lName: "اسم العائلة", lNameP: "محمد", emailL: "البريد الإلكتروني", emailP: "ahmed@example.com",
      msgL: "الرسالة", msgP: "تفاصيل المشروع...", btn: "تقديم الطلب"
    },
    footer: {
      hq: "المقر الرئيسي للشركة", hqVal: "طريق الملك فهد، الرياض",
      email: "البريد الإلكتروني", emailVal: "a.basiouny@contracting.com.sa",
      rights: `© ${new Date().getFullYear()} شركة المقاولات.`
    }
  }
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const t = tDict[lang];

  return (
    <div dir={dir} className={`min-h-screen bg-[#FDFBF7] text-[#1A202C] font-sans selection:bg-[#1A202C] selection:text-[#FDFBF7]`}>
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#1A202C]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[#1A202C]/50 mb-1">{t.riyadh}</span>
            <span className="font-serif italic font-light tracking-tight text-xl">{t.brand}</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[11px] font-medium uppercase tracking-widest text-[#1A202C]">
            <a href="#about" className="hover:opacity-60 transition-opacity">{t.nav.about}</a>
            <a href="#expertise" className="hover:opacity-60 transition-opacity">{t.nav.expertise}</a>
            <a href="#contact" className="hover:opacity-60 transition-opacity">{t.nav.contact}</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} 
              className="flex items-center justify-center gap-2 text-xs uppercase font-bold tracking-widest px-4 py-2 hover:bg-black/5 transition-colors border-[#1A202C]/10"
            >
              <Globe className="w-4 h-4" />
              {lang === 'ar' ? 'English' : 'عربي'}
            </button>
            <a href="#contact" className="hidden md:flex items-center justify-center px-6 py-2.5 bg-[#1A202C] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[#2D3748] transition-colors">
              {t.nav.workWithUs}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 lg:px-12 overflow-hidden border-b border-[#1A202C]/10">
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="h-[1px] w-10 bg-[#1A202C]"></div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#1A202C]">{t.hero.overview}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-light leading-[1.05] tracking-tight mb-8">
              {t.hero.title1} <br />
              <span className="font-serif italic">{t.hero.title2}</span><br/>{t.hero.title3}
            </h1>
            <p className="text-lg text-[#1A202C]/70 max-w-lg mb-12 leading-relaxed">
              {t.hero.desc}
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href="#contact" className="w-full sm:w-auto text-center bg-[#1A202C] text-white px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-[#2D3748] transition-colors">
                {t.hero.btn1}
              </a>
              <a href="#about" className="w-full sm:w-auto text-center border border-[#1A202C] px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-black/5 transition-colors">
                {t.hero.btn2}
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative lg:col-span-5"
          >
            <div className="aspect-[4/5] bg-white/50 border border-[#1A202C]/10 relative overflow-hidden">
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/thumb/b/b2/Kingdom_Centre_Riyadh_2024.jpeg/960px-Kingdom_Centre_Riyadh_2024.jpeg" 
                alt="Contracting - Kingdom Centre Riyadh" 
                className="w-full h-full object-cover"
              />
              {/* Overlay card */}
              <div className="absolute bottom-8 start-8 end-8 bg-[#FDFBF7] p-6 border border-[#1A202C]/10 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg tracking-tight">{t.hero.ceoName}</h3>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A202C]/60 font-semibold mt-1">{t.hero.ceoRole}</p>
                  </div>
                  <div className="w-10 h-10 border border-[#1A202C]/10 rounded-full flex items-center justify-center shrink-0 ms-4">
                    <Briefcase className="w-4 h-4 text-[#1A202C]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="border-b border-[#1A202C]/10 bg-white/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-2 md:grid-cols-4 gap-12">
          {t.stats.map((stat, i) => (
            <div key={i} className="flex flex-col text-center md:border-e border-[#1A202C]/10 last:border-0 md:pe-12 last:pe-0">
              <p className="text-[42px] font-light leading-none tracking-tighter text-[#1A202C] mb-2">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-[#1A202C]/60">{stat.label}</p>
              <p className="text-[10px] font-serif italic text-[#1A202C]/40 mt-1">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-24 md:py-32 px-6 lg:px-12 border-b border-[#1A202C]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="h-[1px] w-10 bg-[#1A202C]"></div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A202C]/60">{t.expertise.tag}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-light leading-[1.1] tracking-tight mb-8">
                {t.expertise.title1} <br/>
                <span className="font-serif italic text-[#1A202C]/60">{t.expertise.title2}</span>
              </h2>
              <p className="text-[#1A202C]/70 leading-relaxed font-light">
                {t.expertise.desc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/50 border border-[#1A202C]/10 p-8 md:p-12">
            <ul className="space-y-12">
              {t.expertise.list.map((service, i) => (
                <motion.li 
                  initial={{ opacity: 0, x: lang === 'ar' ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  key={i} 
                  className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 group"
                >
                  <span className="text-[12px] font-mono text-[#1A202C]/30 mt-1 shrink-0">0{i + 1} /</span>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider mb-2 group-hover:text-[#1A202C]/70 transition-colors">{service.title}</h4>
                    <p className="text-sm text-[#1A202C]/60 leading-relaxed max-w-md">
                      {service.desc}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 px-6 lg:px-12 border-b border-[#1A202C]/10 bg-white/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 relative">
            <div className="aspect-square border border-[#1A202C]/10 bg-white/50 relative overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop" 
                alt="Architectural details" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -end-6 w-48 h-48 bg-[#1A202C] text-[#FDFBF7] p-8 flex flex-col justify-center shadow-xl">
              <span className="text-5xl font-light mb-2 font-serif italic">{t.about.yearStr}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-60 font-bold whitespace-pre-line">{t.about.visionText}</span>
            </div>
          </div>
          
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-[1px] w-10 bg-[#1A202C]"></div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#1A202C]/60">{t.about.tag}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light leading-[1.1] tracking-tight mb-8">
              {t.about.title1} <br/>
              <span className="font-serif italic text-[#1A202C]/60">{t.about.title2}</span>
            </h2>
            <div className="text-sm text-[#1A202C]/70 space-y-6 leading-relaxed max-w-lg mb-10">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-8 border-t border-[#1A202C]/10 max-w-lg">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&h=150&auto=format&fit=crop" 
                alt="Eng. Adel Basiouny portrait" 
                className="w-16 h-16 rounded-full object-cover border border-[#1A202C]/20"
              />
              <div>
                <h4 className="font-bold text-sm tracking-widest uppercase">{t.about.name}</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A202C]/50 mt-1">{t.about.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 px-6 lg:px-12 bg-[#1A202C] text-[#FDFBF7]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-[1px] w-10 bg-[#FDFBF7]/30"></div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#FDFBF7]/60">{t.contact.tag}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light leading-[1.1] tracking-tight mb-6">
              {t.contact.title1} <br className="hidden md:block"/><span className="font-serif italic text-[#FDFBF7]/60">{t.contact.title2}</span>
            </h2>
            <p className="text-[#FDFBF7]/60 leading-relaxed mb-16 max-w-md text-sm">
              {t.contact.desc}
            </p>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <span className="text-[10px] font-mono opacity-30 mt-1 shrink-0">01 /</span>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider mb-2 opacity-80 group-hover:opacity-100 transition-opacity">{t.contact.hq}</h4>
                  <p className="text-[13px] text-[#FDFBF7]/50 font-light whitespace-pre-line">{t.contact.hqVal}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <span className="text-[10px] font-mono opacity-30 mt-1 shrink-0">02 /</span>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider mb-2 opacity-80 group-hover:opacity-100 transition-opacity">{t.contact.phone}</h4>
                  <p dir="ltr" className="text-[13px] text-[#FDFBF7]/50 font-light text-end w-fit md:text-start">{t.contact.phoneVal}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <span className="text-[10px] font-mono opacity-30 mt-1 shrink-0">03 /</span>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider mb-2 opacity-80 group-hover:opacity-100 transition-opacity">{t.contact.email}</h4>
                  <p className="text-[13px] text-[#FDFBF7]/50 font-light">{t.contact.emailVal}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-[#FDFBF7]/5 border border-[#FDFBF7]/10 p-8 md:p-16 flex flex-col justify-center">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 text-[#FDFBF7]/40">{t.contact.formTag}</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest text-[#FDFBF7]/50">{t.contact.fName}</label>
                  <input type="text" className="w-full bg-transparent border-b border-[#FDFBF7]/20 pb-2 text-sm focus:outline-none focus:border-[#FDFBF7] transition-colors" placeholder={t.contact.fNameP} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest text-[#FDFBF7]/50">{t.contact.lName}</label>
                  <input type="text" className="w-full bg-transparent border-b border-[#FDFBF7]/20 pb-2 text-sm focus:outline-none focus:border-[#FDFBF7] transition-colors" placeholder={t.contact.lNameP} />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-[#FDFBF7]/50">{t.contact.emailL}</label>
                <input type="email" className="w-full bg-transparent border-b border-[#FDFBF7]/20 pb-2 text-sm focus:outline-none focus:border-[#FDFBF7] transition-colors" placeholder={t.contact.emailP} />
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-[#FDFBF7]/50">{t.contact.msgL}</label>
                <textarea rows={3} className="w-full bg-transparent border-b border-[#FDFBF7]/20 pb-2 text-sm focus:outline-none focus:border-[#FDFBF7] transition-colors resize-none" placeholder={t.contact.msgP}></textarea>
              </div>
              
              <button type="submit" className="bg-[#FDFBF7] text-[#1A202C] px-8 py-4 w-full text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors mt-8">
                {t.contact.btn}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="h-auto md:h-24 py-8 md:py-0 bg-[#1A202C] text-[#FDFBF7] flex flex-col md:flex-row items-center px-6 lg:px-12 justify-between border-t border-[#FDFBF7]/10 gap-6 md:gap-0">
        <div className="flex flex-col sm:flex-row items-center gap-8 md:gap-12 text-center md:text-start">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest opacity-50 mb-1">{t.footer.hq}</span>
            <span className="text-xs font-medium uppercase text-[#FDFBF7]/80">{t.footer.hqVal}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest opacity-50 mb-1">{t.footer.email}</span>
            <span className="text-xs font-medium uppercase tracking-wider text-[#FDFBF7]/80">{t.footer.emailVal}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <span className="text-[10px] uppercase tracking-[0.4em] opacity-40">{t.footer.rights}</span>
        </div>
      </footer>

      {/* AI Sales Rep Widget */}
      <AiSalesRep lang={lang} />
    </div>
  );
}
