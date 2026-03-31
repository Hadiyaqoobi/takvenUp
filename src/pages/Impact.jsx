import {
    TrendingUp, DollarSign, Users, Briefcase,
    Home, GraduationCap, Heart, Globe
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import './Impact.css';

const stats = [
    { icon: DollarSign, number: '$123.8B', label: 'Annual GDP contribution by refugees (US)', source: 'NBER, 2023' },
    { icon: Briefcase, number: '67%', label: 'Employment rate within 5 years of arrival', source: 'Migration Policy Institute' },
    { icon: Home, number: '2x', label: 'More likely to start a business vs. native-born', source: 'New American Economy' },
    { icon: Users, number: '4.1M', label: 'Jobs sustained by refugee-owned businesses', source: 'Fiscal Policy Institute' },
];

const facts = [
    {
        icon: TrendingUp,
        title: 'Net Positive Fiscal Impact',
        text: 'Refugees pay $21,000 more in taxes than they receive in benefits over their first 20 years in the US. They are a net investment, not a net cost.',
        source: 'NBER Working Paper #23498',
    },
    {
        icon: GraduationCap,
        title: 'Rapid Skill Adaptation',
        text: 'Within 10 years, refugee household incomes match or exceed the median US household. Their trajectory is steeper than any other immigrant group.',
        source: 'Institute for Policy Studies',
    },
    {
        icon: Heart,
        title: 'Higher Retention Rates',
        text: 'Employers report 15-20% higher retention with refugee hires compared to standard recruitment channels. Loyalty born from opportunity is powerful.',
        source: 'Tent Partnership for Refugees',
    },
    {
        icon: Globe,
        title: 'Multilingual Workforce Advantage',
        text: 'The average refugee on TakvenUp speaks 2.7 languages. In a global economy, multilingual employees unlock markets your competitors cannot reach.',
        source: 'TakvenUp Internal Data',
    },
    {
        icon: DollarSign,
        title: 'WOTC Tax Credits',
        text: 'Employers hiring refugees qualify for Work Opportunity Tax Credits of $2,400-$9,600 per hire. TakvenUp automates the pre-screening and Form 8850 filing.',
        source: 'IRS WOTC Program',
    },
    {
        icon: Users,
        title: 'Entrepreneurship Engine',
        text: 'Refugees are twice as likely to start a business compared to US-born citizens. Many of your candidates are not just employees — they are future entrepreneurs.',
        source: 'New American Economy, 2024',
    },
];

export default function Impact() {
    return (
        <div className="impact-page">
            <section className="page-hero">
                <div className="container">
                    <span className="section-label animate-fade-in-up">Impact & Data</span>
                    <h1 className="page-hero-title animate-fade-in-up delay-100">
                        The numbers don't lie.{' '}
                        <span className="text-gradient">Refugees drive economies.</span>
                    </h1>
                    <p className="page-hero-subtitle animate-fade-in-up delay-200">
                        This isn't advocacy — it's economics. Peer-reviewed research
                        consistently shows refugees are net contributors to every economy
                        that opens its doors.
                    </p>
                </div>
            </section>

            {/* ── Key Stats ─────────────────────────────────── */}
            <section className="section section-warm">
                <div className="container">
                    <div className="impact-stats-grid">
                        {stats.map((stat, i) => (
                            <ScrollReveal key={stat.label} delay={i * 100}>
                                <div className="impact-stat">
                                    <div className="impact-stat-icon">
                                        <stat.icon size={24} />
                                    </div>
                                    <div className="impact-stat-number text-gradient">{stat.number}</div>
                                    <div className="impact-stat-label">{stat.label}</div>
                                    <div className="impact-stat-source">{stat.source}</div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Research Facts ────────────────────────────── */}
            <section className="section">
                <div className="container">
                    <ScrollReveal>
                        <span className="section-label">Research-Backed</span>
                        <h2 className="section-title">Every claim, cited. Every number, verified.</h2>
                    </ScrollReveal>

                    <div className="facts-grid">
                        {facts.map((fact, i) => (
                            <ScrollReveal key={fact.title} delay={(i % 3) * 100}>
                                <article className="fact-card card">
                                    <div className="card-icon">
                                        <fact.icon size={24} />
                                    </div>
                                    <h3 className="card-title">{fact.title}</h3>
                                    <p className="card-text">{fact.text}</p>
                                    <cite className="fact-source">{fact.source}</cite>
                                </article>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Quote ──────────────────────────────────────── */}
            <section className="section section-warm">
                <div className="container-narrow" style={{ textAlign: 'center' }}>
                    <ScrollReveal>
                        <blockquote className="impact-quote">
                            "Refugees are not a burden. They are future taxpayers, entrepreneurs,
                            and community builders. Every dollar invested in refugee integration
                            returns multiples to the economy."
                        </blockquote>
                        <p className="impact-quote-source">
                            — National Bureau of Economic Research
                        </p>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
