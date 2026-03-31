import { Link } from 'react-router-dom';
import {
    ArrowRight, Shield, Brain, Zap, DollarSign,
    Users, Clock, BarChart3, CheckCircle2
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import './Employers.css';

const benefits = [
    {
        icon: Brain,
        title: '8-Dimension AI Matching',
        text: 'Skills, experience, education, logistics, language, retention prediction, interview readiness, and culture fit — all scored by specialized ML models.',
    },
    {
        icon: Users,
        title: 'Pre-Vetted Talent Pool',
        text: 'Every candidate is profiled, skill-assessed, and matched before you see them. No resume sifting. No guessing.',
    },
    {
        icon: Shield,
        title: 'Built-In Compliance',
        text: 'Counterfactual fairness audits, MA SD.3007 compliance, and anti-discrimination checks automated into every match.',
    },
    {
        icon: DollarSign,
        title: 'WOTC Tax Credits',
        text: 'Earn $2,400–$9,600 per refugee hire through the Work Opportunity Tax Credit. We automate pre-screening and Form 8850.',
    },
    {
        icon: Clock,
        title: 'Faster Time-to-Hire',
        text: 'Our ranked shortlists with transparent scoring mean you interview the right candidates first. Average time-to-fill reduced by 40%.',
    },
    {
        icon: BarChart3,
        title: 'Retention Intelligence',
        text: 'Our 90-day churn prediction model flags retention risks before they happen. Proactive intervention, not reactive turnover.',
    },
];

const steps = [
    {
        step: '01',
        title: 'Post Your Roles',
        text: 'Submit job requirements through our employer portal or ATS integration. Our AI parses requirements automatically.',
    },
    {
        step: '02',
        title: 'Review Matched Candidates',
        text: 'Receive a ranked shortlist with transparent match scores, skill gap analysis, and a fairness audit report.',
    },
    {
        step: '03',
        title: 'Interview & Hire',
        text: 'Interview your top matches with full confidence. We handle WOTC paperwork and onboarding support.',
    },
];

export default function Employers() {
    return (
        <div className="employers-page">
            <section className="page-hero">
                <div className="container">
                    <span className="section-label animate-fade-in-up">For Employers</span>
                    <h1 className="page-hero-title animate-fade-in-up delay-100">
                        Your next best hire{' '}
                        <span className="text-gradient">already survived the hardest interview.</span>
                    </h1>
                    <p className="page-hero-subtitle animate-fade-in-up delay-200">
                        TakvenUp gives you access to professionals who've proven their
                        adaptability, multilingual skills, and work ethic under conditions
                        no job simulation can replicate.
                    </p>
                    <div className="animate-fade-in-up delay-300" style={{ marginTop: 'var(--space-5)' }}>
                        <Link to="/contact" className="btn btn-primary btn-large">
                            Request a Demo <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Benefits ──────────────────────────────────── */}
            <section className="section">
                <div className="container">
                    <ScrollReveal>
                        <span className="section-label">Why Employers Choose TakvenUp</span>
                        <h2 className="section-title">Smart hiring. Measurable results.</h2>
                    </ScrollReveal>

                    <div className="grid-3">
                        {benefits.map((b, i) => (
                            <ScrollReveal key={b.title} delay={(i % 3) * 100}>
                                <div className="card">
                                    <div className="card-icon"><b.icon size={24} /></div>
                                    <h3 className="card-title">{b.title}</h3>
                                    <p className="card-text">{b.text}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── How It Works ──────────────────────────────── */}
            <section className="section section-warm">
                <div className="container">
                    <ScrollReveal>
                        <span className="section-label">Getting Started</span>
                        <h2 className="section-title">Three steps to your strongest team.</h2>
                    </ScrollReveal>

                    <div className="employer-steps">
                        {steps.map((s, i) => (
                            <ScrollReveal key={s.step} delay={i * 120}>
                                <div className="employer-step">
                                    <div className="employer-step-number text-gradient">{s.step}</div>
                                    <div>
                                        <h3 className="employer-step-title">{s.title}</h3>
                                        <p className="card-text">{s.text}</p>
                                    </div>
                                    {i < steps.length - 1 && <div className="step-connector" />}
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── ROI Banner ────────────────────────────────── */}
            <section className="section">
                <div className="container">
                    <ScrollReveal>
                        <div className="roi-banner">
                            <div className="roi-content">
                                <h2 className="section-title" style={{ marginBottom: 'var(--space-3)' }}>
                                    The ROI is clear.
                                </h2>
                                <div className="roi-stats">
                                    {[
                                        '15-20% higher retention vs. standard channels',
                                        'Up to $9,600 WOTC tax credit per hire',
                                        '40% faster time-to-fill with AI matching',
                                        'Zero compliance risk with built-in fairness audits',
                                    ].map((stat) => (
                                        <div key={stat} className="roi-stat">
                                            <CheckCircle2 size={20} className="roi-check" />
                                            <span>{stat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="roi-cta">
                                <Link to="/contact" className="btn btn-primary btn-large">
                                    Start Hiring <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
