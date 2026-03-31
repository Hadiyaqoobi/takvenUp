import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight, Brain, MessageCircle, FileText, DollarSign,
  Globe, Users, Building2, Briefcase, ChefHat, Hammer, Truck, Heart,
  ShoppingBag, Factory, Star, Shield, Zap, CheckCircle2, Menu, X,
} from 'lucide-react';
import './Home.css';

/* ── Design Tokens ─────────────────────────────────────────── */
const T = {
  navy:      '#0B1A2F',
  navyLight: '#132B4D',
  navyMid:   '#1A3A5C',
  coral:     '#FF6B4A',
  coralHov:  '#FF8266',
  blue:      '#3B82F6',
  blueLight: '#60A5FA',
  teal:      '#10B981',
  gold:      '#F59E0B',
  white:     '#FFFFFF',
  offWhite:  '#F8FAFC',
  gray50:    '#F1F5F9',
  gray100:   '#E2E8F0',
  gray200:   '#CBD5E1',
  gray400:   '#94A3B8',
  gray500:   '#64748B',
  gray600:   '#475569',
  gray700:   '#334155',
  gray800:   '#1E293B',
  gray900:   '#0F172A',
  radius:    '12px',
  radiusLg:  '20px',
  font:      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  shadow:    '0 4px 24px rgba(11,26,47,0.08)',
  shadowLg:  '0 12px 40px rgba(11,26,47,0.12)',
};

/* ── Animated Counter Hook ─────────────────────────────────── */
function useCounter(end, duration = 2000, start = 0) {
  const [val, setVal] = useState(start);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const startTime = Date.now();
        const tick = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setVal(Math.floor(start + (end - start) * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, start]);
  return [val, ref];
}

function StatCounter({ value, suffix = '', prefix = '', label }) {
  const [count, ref] = useCounter(value);
  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div className="home-stat-value">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="home-stat-label">{label}</div>
    </div>
  );
}

/* ── Scroll Reveal Hook ────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Section({ bg, children, style, id }) {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} id={id} style={{
      background: bg || T.white, padding: '100px 32px',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.7s ease, transform 0.7s ease',
      ...style,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>{children}</div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════ */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-page">

      {/* ════════════════ NAVIGATION ════════════════ */}
      <nav className={`home-nav ${scrolled ? 'home-nav-scrolled' : ''}`}>
        <div className="home-nav-inner">
          <div className="home-nav-brand" onClick={() => scrollTo('hero')}>
            Takven<span style={{ color: T.coral }}>Up</span>
          </div>

          <div className="home-nav-links">
            {[
              ['For Employers', 'employers'],
              ['For Job Seekers', 'seekers'],
              ['Industries', 'industries'],
              ['How It Works', 'how-it-works'],
            ].map(([label, id]) => (
              <span key={id} className="home-nav-link" onClick={() => scrollTo(id)}>
                {label}
              </span>
            ))}
            <Link to="/contact" className="home-btn home-btn-coral" style={{ padding: '10px 24px', fontSize: 14 }}>
              Get Started
            </Link>
          </div>

          <button className="home-hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="home-mobile-menu">
            {[
              ['For Employers', 'employers'],
              ['For Job Seekers', 'seekers'],
              ['Industries', 'industries'],
              ['How It Works', 'how-it-works'],
            ].map(([label, id]) => (
              <span key={id} className="home-mobile-link" onClick={() => scrollTo(id)}>
                {label}
              </span>
            ))}
            <Link to="/contact" className="home-btn home-btn-coral" style={{ padding: '12px 24px', fontSize: 14, marginTop: 8 }}>
              Get Started
            </Link>
          </div>
        )}
      </nav>

      {/* ════════════════ HERO ════════════════ */}
      <section id="hero" className="home-hero">
        {/* Background decoration */}
        <div className="home-hero-circle home-hero-circle-1" />
        <div className="home-hero-circle home-hero-circle-2" />

        <div className="home-hero-content">
          {/* Badge */}
          <div className="home-hero-badge">
            <Zap size={14} color={T.coral} />
            <span>AI-POWERED WORKFORCE PLATFORM</span>
          </div>

          {/* Headline */}
          <h1 className="home-hero-h1">
            The Bridge Between{' '}
            <span className="home-gradient-text">Talent</span>
            {' '}and{' '}
            <span className="home-gradient-text">Opportunity</span>
          </h1>

          <p className="home-hero-subtitle">
            We connect pre-screened, multilingual professionals with employers
            in manufacturing, food service, and logistics — powered by 14 AI models
            and available in 5 languages.
          </p>

          {/* Dual CTAs */}
          <div className="home-hero-ctas">
            <button className="home-btn home-btn-coral" onClick={() => scrollTo('employers')}>
              I'm an Employer <ArrowRight size={18} />
            </button>
            <button className="home-btn home-btn-glass" onClick={() => scrollTo('seekers')}>
              I'm a Job Seeker <ArrowRight size={18} />
            </button>
          </div>

          {/* Trust Bar */}
          <div className="home-stats-row">
            <StatCounter value={5} label="Intake Languages" />
            <StatCounter value={14} label="AI Models Built" />
            <StatCounter value={8} label="Matching Dimensions" />
            <StatCounter value={9600} prefix="$" label="Max WOTC Credit / Hire" />
          </div>
        </div>
      </section>

      {/* ════════════════ FOR EMPLOYERS ════════════════ */}
      <Section id="employers" bg={T.white}>
        <div className="home-section-header">
          <div className="home-section-label" style={{ color: T.coral }}>FOR EMPLOYERS</div>
          <h2 className="home-section-h2">
            Fill your open roles faster.{' '}
            <span className="home-gradient-text">Get paid to do it.</span>
          </h2>
          <p className="home-section-sub">
            Access a pre-screened talent pool your competitors can't reach — and
            unlock $2,400–$9,600 in federal tax credits per qualifying hire.
          </p>
        </div>

        <div className="home-grid-3">
          {[
            {
              icon: <Brain size={28} />, color: T.blue,
              title: 'AI Candidate Matching',
              desc: 'Our 8-dimension scoring engine evaluates skills, work history, language, commute, shift compatibility, culture fit, retention probability, and credentials.',
            },
            {
              icon: <DollarSign size={28} />, color: T.teal,
              title: 'WOTC Tax Credits',
              desc: 'We automatically screen every candidate for Work Opportunity Tax Credit eligibility and generate pre-filled IRS Form 8850s ready for your signature.',
            },
            {
              icon: <Shield size={28} />, color: T.gold,
              title: 'Pre-Screened & Verified',
              desc: 'Every candidate completes full intake, skills assessment, and work authorization verification before entering the matching pool. You only see qualified candidates.',
            },
          ].map((item, i) => (
            <div key={i} className="home-card">
              <div className="home-card-icon" style={{ background: `${item.color}12`, color: item.color }}>
                {item.icon}
              </div>
              <h3 className="home-card-title">{item.title}</h3>
              <p className="home-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ════════════════ FOR JOB SEEKERS ════════════════ */}
      <Section id="seekers" bg={T.offWhite}>
        <div className="home-section-header">
          <div className="home-section-label" style={{ color: T.blue }}>FOR JOB SEEKERS</div>
          <h2 className="home-section-h2">
            Your skills deserve to be seen.{' '}
            <span style={{ color: T.blue }}>We make sure they are.</span>
          </h2>
          <p className="home-section-sub">
            Tell us about yourself in your own language. Our AI builds your
            professional profile and matches you to real job opportunities.
          </p>
        </div>

        <div className="home-grid-3">
          {[
            {
              icon: <MessageCircle size={28} />, color: T.coral,
              title: 'Chat in Your Language',
              desc: 'Our Telegram chatbot collects your work history in Dari, Pashto, Arabic, Spanish, or English — no forms, no stress. Just have a conversation.',
            },
            {
              icon: <FileText size={28} />, color: T.blue,
              title: 'AI Resume Builder',
              desc: 'We transform your conversation into a professionally formatted, ATS-optimized resume with quantified achievements — following Harvard career office standards.',
            },
            {
              icon: <Briefcase size={28} />, color: T.teal,
              title: 'Matched to Real Jobs',
              desc: 'Get matched to employers in your area based on your actual skills, experience, commute radius, and shift availability. No more endless searching.',
            },
          ].map((item, i) => (
            <div key={i} className="home-card">
              <div className="home-card-icon" style={{ background: `${item.color}12`, color: item.color }}>
                {item.icon}
              </div>
              <h3 className="home-card-title">{item.title}</h3>
              <p className="home-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ════════════════ INDUSTRIES ════════════════ */}
      <Section id="industries" bg={T.white}>
        <div className="home-section-header">
          <div className="home-section-label" style={{ color: T.gray400 }}>INDUSTRIES WE SERVE</div>
          <h2 className="home-section-h2">
            Workforce solutions for the industries<br />
            that <span className="home-gradient-text">feed, build, and move</span> America.
          </h2>
        </div>

        <div className="home-grid-4">
          {[
            { icon: <Factory size={24} />, label: 'Manufacturing' },
            { icon: <ChefHat size={24} />, label: 'Food Service' },
            { icon: <Truck size={24} />, label: 'Warehousing & Logistics' },
            { icon: <Building2 size={24} />, label: 'Hospitality' },
            { icon: <Hammer size={24} />, label: 'Construction' },
            { icon: <Heart size={24} />, label: 'Healthcare Support' },
            { icon: <ShoppingBag size={24} />, label: 'Retail' },
            { icon: <Users size={24} />, label: 'General Labor' },
          ].map((item, i) => (
            <div key={i} className="home-industry-card">
              <div style={{ color: T.coral, marginBottom: 12 }}>{item.icon}</div>
              <div className="home-industry-label">{item.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* ════════════════ HOW IT WORKS ════════════════ */}
      <Section id="how-it-works" bg={T.offWhite}>
        <div className="home-section-header">
          <h2 className="home-section-h2">How It Works</h2>
          <p className="home-section-sub">Simple for both sides. Powerful results.</p>
        </div>

        <div className="home-grid-2">
          {/* Employer flow */}
          <div>
            <div className="home-path-label" style={{ color: T.coral }}>EMPLOYER PATH</div>
            {[
              { num: '1', title: 'Send us your open roles', desc: 'Connect via API or just send job descriptions. We extract skills, shifts, and requirements automatically.' },
              { num: '2', title: 'Receive ranked candidates', desc: 'We match your roles against our pre-screened talent pool and send you a scored shortlist within 48 hours.' },
              { num: '3', title: 'Interview, hire & save', desc: 'Review profiles, hire with confidence. We handle WOTC screening and generate your IRS Form 8850.' },
            ].map((step) => (
              <div key={step.num} className="home-step">
                <div className="home-step-num" style={{ background: `${T.coral}15`, color: T.coral }}>
                  {step.num}
                </div>
                <div>
                  <h4 className="home-step-title">{step.title}</h4>
                  <p className="home-step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Candidate flow */}
          <div>
            <div className="home-path-label" style={{ color: T.blue }}>CANDIDATE PATH</div>
            {[
              { num: '1', title: 'Chat with our Telegram bot', desc: 'Tell us about your work experience in Dari, Pashto, Arabic, Spanish, or English. No forms needed.' },
              { num: '2', title: 'We build your profile', desc: 'Our AI extracts your skills, generates a professional resume, and creates your multilingual candidate profile.' },
              { num: '3', title: 'Get matched to real jobs', desc: 'Receive job matches based on your skills, location, language, and availability. We connect you directly to employers.' },
            ].map((step) => (
              <div key={step.num} className="home-step">
                <div className="home-step-num" style={{ background: `${T.blue}15`, color: T.blue }}>
                  {step.num}
                </div>
                <div>
                  <h4 className="home-step-title">{step.title}</h4>
                  <p className="home-step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ════════════════ WOTC SECTION ════════════════ */}
      <Section bg={T.navy} style={{ padding: '100px 32px' }}>
        <div className="home-wotc-split">
          <div>
            <div className="home-wotc-badge">
              <DollarSign size={14} color={T.teal} />
              <span>TAX CREDITS</span>
            </div>
            <h2 className="home-section-h2" style={{ color: T.white, marginBottom: 20 }}>
              Every hire could save you<br />
              <span style={{ color: T.teal }}>$2,400–$9,600</span> in tax credits.
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,0.65)', marginBottom: 20 }}>
              The Work Opportunity Tax Credit is a federal program that rewards
              employers for hiring from qualifying groups. It's a dollar-for-dollar
              credit against your federal tax liability — not a deduction.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>
              TakvenUp automates eligibility screening and generates pre-filled
              Form 8850s — ready for your signature. No manual paperwork, no missed deadlines.
            </p>
          </div>

          <div className="home-wotc-table">
            <div className="home-wotc-table-header">POTENTIAL ANNUAL SAVINGS</div>
            {[
              { hires: '10 hires', savings: '$24,000' },
              { hires: '50 hires', savings: '$120,000' },
              { hires: '200 hires', savings: '$480,000' },
            ].map((row, i) => (
              <div key={i} className="home-wotc-row" style={{
                borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              }}>
                <span className="home-wotc-hires">{row.hires} / year</span>
                <span className="home-wotc-amount">{row.savings}</span>
              </div>
            ))}
            <p className="home-wotc-note">
              Based on $2,400 avg credit per qualifying hire. Actual amounts depend on
              qualifying category and hours worked.
            </p>
          </div>
        </div>
      </Section>

      {/* ════════════════ TECHNOLOGY ════════════════ */}
      <Section bg={T.white}>
        <div className="home-section-header">
          <div className="home-section-label" style={{ color: T.gray400 }}>OUR TECHNOLOGY</div>
          <h2 className="home-section-h2">
            Built on{' '}
            <span className="home-gradient-text">14 custom AI models.</span>
            <br />Not off-the-shelf.
          </h2>
          <p className="home-section-sub">
            Every model was trained specifically for refugee and immigrant workforce data —
            because generic AI doesn't understand multilingual, cross-cultural hiring.
          </p>
        </div>

        <div className="home-grid-2">
          {[
            { label: 'ROE-SkillInfer', desc: 'Extracts and classifies professional skills from unstructured multilingual text' },
            { label: 'ROE-ResumeNER', desc: 'Named entity recognition for resume parsing across 5 languages' },
            { label: 'ROE-Whisper-Dari', desc: 'Voice transcription tuned for Dari, Pashto, and Arabic speakers' },
            { label: 'ROE-Translate', desc: 'Real-time translation pipeline connecting candidates and employers' },
            { label: 'ROE-Match', desc: '8-dimension candidate-job scoring: skills, logistics, language, culture, and retention' },
            { label: 'ROE-WOTC', desc: 'Automatic tax credit eligibility screening and IRS Form 8850 generation' },
          ].map((item, i) => (
            <div key={i} className="home-tech-item">
              <CheckCircle2 size={20} color={T.teal} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div className="home-tech-name">{item.label}</div>
                <div className="home-tech-desc">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ════════════════ TESTIMONIALS ════════════════ */}
      <Section bg={T.offWhite}>
        <div className="home-section-header">
          <h2 className="home-section-h2" style={{ fontSize: 36 }}>
            Built by people who understand this problem.
          </h2>
          <p className="home-section-sub">
            Our team has direct experience in workforce operations, immigration services,
            and AI engineering — not outsiders guessing.
          </p>
        </div>

        <div className="home-grid-3">
          {[
            {
              quote: 'The multilingual intake changed everything. Candidates who could never fill out an English form now have professional resumes.',
              name: 'Program Director',
              org: 'Refugee Resettlement Agency',
            },
            {
              quote: 'We were leaving thousands in WOTC credits on the table every year. TakvenUp automated the entire process — it pays for itself.',
              name: 'HR Director',
              org: 'Regional Manufacturing Firm',
            },
            {
              quote: 'I told the bot about my 6 years cooking in Kabul and it built me a resume that got me three interviews in one week.',
              name: 'Maria S.',
              org: 'TakvenUp Candidate',
            },
          ].map((item, i) => (
            <div key={i} className="home-testimonial">
              <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill={T.gold} color={T.gold} />)}
              </div>
              <p className="home-testimonial-quote">"{item.quote}"</p>
              <div>
                <div className="home-testimonial-name">{item.name}</div>
                <div className="home-testimonial-org">{item.org}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ════════════════ FAQ ════════════════ */}
      <Section bg={T.white}>
        <div className="home-section-header">
          <h2 className="home-section-h2" style={{ fontSize: 36 }}>Common Questions</h2>
        </div>
        <div className="home-grid-2" style={{ maxWidth: 900, margin: '0 auto' }}>
          {[
            { q: 'How fast can I get matched candidates?', a: 'Most employers receive their first scored shortlist within 48 hours of posting a role.' },
            { q: 'What languages does the chatbot support?', a: 'Dari, Pashto, Arabic, Spanish, and English — with voice transcription available for Dari and Pashto.' },
            { q: 'Is work authorization verified?', a: "Yes. Every candidate's status is verified during intake before they enter the matching pool." },
            { q: 'What size companies do you work with?', a: 'TakvenUp is designed for companies with 50–5,000 employees who hire 10+ people per year in manufacturing, hospitality, or logistics.' },
          ].map((item, i) => (
            <div key={i}>
              <h3 className="home-faq-q">{item.q}</h3>
              <p className="home-faq-a">{item.a}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ════════════════ FINAL CTA ════════════════ */}
      <section className="home-final-cta">
        <div style={{ maxWidth: 650, margin: '0 auto' }}>
          <h2 className="home-final-cta-h2">
            Stop competing for the same<br />shrinking talent pool.
          </h2>
          <p className="home-final-cta-sub">
            See how TakvenUp can fill your open roles — and put tax credits
            back on your balance sheet.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="home-btn home-btn-coral">
              Get Started <ArrowRight size={18} />
            </Link>
            <button className="home-btn home-btn-glass" onClick={() => scrollTo('how-it-works')}>
              See How It Works
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════ FOOTER ════════════════ */}
      <footer className="home-footer">
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="home-footer-grid">
            <div>
              <div className="home-footer-brand">
                Takven<span style={{ color: T.coral }}>Up</span>
              </div>
              <p className="home-footer-tagline">
                AI-powered workforce technology for the industries
                that feed, build, and move America.
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
                {[Globe, Users, Building2].map((Icon, i) => (
                  <div key={i} className="home-footer-social">
                    <Icon size={16} color={T.gray400} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="home-footer-col-title">For Employers</div>
              {['AI Matching', 'WOTC Credits', 'ATS Integration', 'Employer Dashboard'].map(t => (
                <Link key={t} to="/employers" className="home-footer-link">{t}</Link>
              ))}
            </div>

            <div>
              <div className="home-footer-col-title">For Job Seekers</div>
              {['Telegram Chatbot', 'Resume Builder', 'Skills Assessment', 'Job Matching'].map(t => (
                <Link key={t} to="/stories" className="home-footer-link">{t}</Link>
              ))}
            </div>

            <div>
              <div className="home-footer-col-title">Company</div>
              <Link to="/about" className="home-footer-link">About</Link>
              <Link to="/contact" className="home-footer-link">Contact</Link>
              <Link to="/impact" className="home-footer-link">Impact</Link>
            </div>
          </div>

          <div className="home-footer-bottom">
            <span>© {new Date().getFullYear()} TakvenUp. All rights reserved.</span>
            <span>Boston, MA · Houston, TX · Kabul</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
