import { GraduationCap, Brain, Heart, Code, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import './About.css';

const timeline = [
    {
        year: '2024',
        title: 'The Problem',
        text: 'Watching talented refugees struggle with employers who couldn\'t see past their status. The world\'s most resilient people, invisible to the workforce.',
    },
    {
        year: '2025',
        title: 'The Research',
        text: 'Studied matching algorithms, AQ/Grit psychology, and fairness in AI hiring. Published the Yaqoobi Method — a structured methodology for AI-assisted development.',
    },
    {
        year: '2026',
        title: 'The Platform',
        text: 'Built TakvenUp with 14 custom ML models, 8-dimension matching, multilingual support, and counterfactual fairness audits. From research to production.',
    },
];

const values = [
    {
        icon: Target,
        title: 'Talent Over Status',
        text: 'We see skills, experience, and potential — not immigration labels. Every person is evaluated on what they bring, not where they came from.',
    },
    {
        icon: Brain,
        title: 'Science Over Sentiment',
        text: 'Every claim is cited. Every algorithm is validated. We don\'t rely on good intentions — we rely on validated science and measurable outcomes.',
    },
    {
        icon: Heart,
        title: 'Dignity Over Charity',
        text: 'We don\'t ask employers to "give chances." We show them the talent they\'re missing. This is a business proposition backed by economic data.',
    },
    {
        icon: Code,
        title: 'Transparency Over Trust',
        text: 'Match scores are explainable. Fairness audits are automated. Employers see exactly why candidates are recommended — no black boxes.',
    },
];

export default function About() {
    return (
        <div className="about-page">
            <section className="page-hero">
                <div className="container">
                    <span className="section-label animate-fade-in-up">About TakvenUp</span>
                    <h1 className="page-hero-title animate-fade-in-up delay-100">
                        Built by someone who knows{' '}
                        <span className="text-gradient">what resilience looks like.</span>
                    </h1>
                    <p className="page-hero-subtitle animate-fade-in-up delay-200">
                        TakvenUp was founded by Hadi Yaqoobi — a Boston University graduate,
                        AI researcher, and someone who understands the refugee experience
                        firsthand.
                    </p>
                </div>
            </section>

            {/* ── Founder ───────────────────────────────────── */}
            <section className="section">
                <div className="container">
                    <div className="grid-2 founder-grid">
                        <div>
                            <ScrollReveal>
                                <span className="section-label">The Founder</span>
                                <h2 className="section-title">Hadi Yaqoobi</h2>
                            </ScrollReveal>
                            <ScrollReveal delay={100}>
                                <p className="founder-bio">
                                    I didn't build TakvenUp because I felt sorry for refugees.
                                    I built it because I know how talented they are.
                                </p>
                            </ScrollReveal>
                            <ScrollReveal delay={150}>
                                <p className="founder-bio">
                                    As a Boston University graduate and AI researcher, I saw a gap
                                    between what hiring technology could do and what it was actually
                                    doing. Employers used outdated keyword matching. Refugees were
                                    getting overlooked because their resumes didn't follow American
                                    conventions. The talent was there — the technology wasn't.
                                </p>
                            </ScrollReveal>
                            <ScrollReveal delay={200}>
                                <p className="founder-bio">
                                    So I built the technology. 14 custom ML models. An 8-dimension
                                    matching algorithm validated against peer-reviewed research.
                                    Multilingual voice intake in Dari, Pashto, Arabic, and Spanish.
                                    Counterfactual fairness audits to ensure the AI itself isn't biased.
                                </p>
                            </ScrollReveal>
                            <ScrollReveal delay={250}>
                                <p className="founder-bio">
                                    Along the way, I developed the <strong>Yaqoobi Method</strong> — a
                                    structured methodology for AI-assisted software development that
                                    achieved a 1.2% rework rate and 98.8% first-pass test accuracy.
                                </p>
                            </ScrollReveal>
                            <ScrollReveal delay={300}>
                                <div className="founder-credentials">
                                    <div className="credential">
                                        <GraduationCap size={18} />
                                        <span>Boston University Alumni</span>
                                    </div>
                                    <div className="credential">
                                        <Brain size={18} />
                                        <span>14 Custom ML Models Built</span>
                                    </div>
                                    <div className="credential">
                                        <Code size={18} />
                                        <span>Yaqoobi Method Author</span>
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>
                        <ScrollReveal direction="right" delay={200}>
                            <div className="founder-visual">
                                <div className="founder-card">
                                    <div className="founder-card-label">Published Research</div>
                                    <h3>The Yaqoobi Method</h3>
                                    <p>A structured methodology for AI-assisted software development.
                                        Validated through the ROE platform: 574 tests, 96 data contracts,
                                        15.2 hours saved, 1.2% rework rate.</p>
                                    <div className="founder-card-stats">
                                        <div>
                                            <span className="text-gradient founder-stat-number">98.8%</span>
                                            <span>First-pass accuracy</span>
                                        </div>
                                        <div>
                                            <span className="text-gradient founder-stat-number">1.2%</span>
                                            <span>Rework rate</span>
                                        </div>
                                        <div>
                                            <span className="text-gradient founder-stat-number">15.2h</span>
                                            <span>Time saved</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* ── Values ────────────────────────────────────── */}
            <section className="section section-warm">
                <div className="container">
                    <ScrollReveal>
                        <span className="section-label">Our Values</span>
                        <h2 className="section-title">What we believe.</h2>
                    </ScrollReveal>

                    <div className="grid-2">
                        {values.map((v, i) => (
                            <ScrollReveal key={v.title} delay={i * 80}>
                                <div className="card">
                                    <div className="card-icon"><v.icon size={24} /></div>
                                    <h3 className="card-title">{v.title}</h3>
                                    <p className="card-text">{v.text}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Timeline ──────────────────────────────────── */}
            <section className="section">
                <div className="container">
                    <ScrollReveal>
                        <span className="section-label">Our Journey</span>
                        <h2 className="section-title">From research to reality.</h2>
                    </ScrollReveal>

                    <div className="timeline">
                        {timeline.map((t, i) => (
                            <ScrollReveal key={t.year} delay={i * 150}>
                                <div className="timeline-item">
                                    <div className="timeline-dot" />
                                    <div className="timeline-year text-gradient">{t.year}</div>
                                    <div className="timeline-content">
                                        <h3>{t.title}</h3>
                                        <p>{t.text}</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ────────────────────────────────────────── */}
            <section className="section section-warm">
                <div className="container-narrow" style={{ textAlign: 'center' }}>
                    <ScrollReveal>
                        <h2 className="section-title">
                            Want to be part of the mission?
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto var(--space-5)' }}>
                            Whether you're an employer, investor, or potential team member — let's talk.
                        </p>
                        <Link to="/contact" className="btn btn-primary btn-large">
                            Get in Touch
                        </Link>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
