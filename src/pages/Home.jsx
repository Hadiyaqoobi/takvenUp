import { Link } from 'react-router-dom';
import {
    ArrowRight, Users, Brain, Shield, Globe,
    CheckCircle, Zap, TrendingUp, Target
} from 'lucide-react';
import './Home.css';

export default function Home() {
    return (
        <div className="home">
            {/* ── Hero ───────────────────────────────────────── */}
            <section className="hero">
                <div className="hero-bg-gradient" />
                <div className="container hero-content">
                    <span className="section-label animate-fade-in-up">
                        AI-Powered Workforce Platform
                    </span>
                    <h1 className="hero-title animate-fade-in-up delay-100">
                        The world's most resilient talent,{' '}
                        <span className="text-gradient">matched to your workforce.</span>
                    </h1>
                    <p className="hero-subtitle animate-fade-in-up delay-200">
                        TakvenUp connects employers with proven, adaptable professionals
                        who've built careers across borders. Not charity — smart hiring
                        backed by 14 AI models.
                    </p>
                    <div className="hero-ctas animate-fade-in-up delay-300">
                        <Link to="/employers" className="btn btn-primary btn-large">
                            Hire Resilient Talent <ArrowRight size={18} />
                        </Link>
                        <Link to="/stories" className="btn btn-secondary btn-large">
                            See Their Stories
                        </Link>
                    </div>
                    <div className="hero-stats animate-fade-in-up delay-400">
                        <div className="hero-stat">
                            <span className="hero-stat-number">14</span>
                            <span className="hero-stat-label">AI Models</span>
                        </div>
                        <div className="hero-stat-divider" />
                        <div className="hero-stat">
                            <span className="hero-stat-number">8</span>
                            <span className="hero-stat-label">Match Dimensions</span>
                        </div>
                        <div className="hero-stat-divider" />
                        <div className="hero-stat">
                            <span className="hero-stat-number">20+</span>
                            <span className="hero-stat-label">Languages</span>
                        </div>
                        <div className="hero-stat-divider" />
                        <div className="hero-stat">
                            <span className="hero-stat-number">98.8%</span>
                            <span className="hero-stat-label">Accuracy</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Narrative Banner ──────────────────────────── */}
            <section className="section narrative-section">
                <div className="container-narrow" style={{ textAlign: 'center' }}>
                    <h2 className="section-title" style={{ maxWidth: '100%' }}>
                        These aren't people who need saving.<br />
                        <span className="text-gradient">They're people who've already saved themselves.</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto', maxWidth: '700px' }}>
                        Every person on our platform has rebuilt their life from scratch —
                        learned new languages, adapted to new cultures, mastered new trades.
                        If they can do that, they can do anything your job requires.
                    </p>
                </div>
            </section>

            {/* ── How It Works ─────────────────────────────── */}
            <section className="section section-dark">
                <div className="container">
                    <span className="section-label">How It Works</span>
                    <h2 className="section-title">Three steps to your strongest workforce.</h2>

                    <div className="grid-3">
                        <div className="card step-card animate-fade-in-up">
                            <div className="step-number">01</div>
                            <div className="card-icon"><Target size={24} /></div>
                            <h3 className="card-title">Profile & Match</h3>
                            <p className="card-text">
                                Candidates create profiles via voice, text, or resume upload — in any language.
                                Our 8-dimension AI scores skills, experience, logistics, culture fit, and more.
                            </p>
                        </div>

                        <div className="card step-card animate-fade-in-up delay-200">
                            <div className="step-number">02</div>
                            <div className="card-icon"><Brain size={24} /></div>
                            <h3 className="card-title">AI-Powered Scoring</h3>
                            <p className="card-text">
                                14 specialized ML models analyze each candidate across scientifically-validated
                                dimensions — from skill inference to retention prediction to culture alignment.
                            </p>
                        </div>

                        <div className="card step-card animate-fade-in-up delay-400">
                            <div className="step-number">03</div>
                            <div className="card-icon"><CheckCircle size={24} /></div>
                            <h3 className="card-title">Hire with Confidence</h3>
                            <p className="card-text">
                                Employers receive a ranked shortlist with transparent match scores,
                                skill gap analysis, and fairness audits — ready for interviews.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Why TakvenUp ──────────────────────────────── */}
            <section className="section">
                <div className="container">
                    <span className="section-label">Why TakvenUp</span>
                    <h2 className="section-title">Hiring resilient talent is the smartest business decision.</h2>

                    <div className="grid-2 why-grid">
                        <div>
                            <div className="why-item">
                                <Zap size={20} className="why-icon" />
                                <div>
                                    <h4>Adaptability Proven by Fire</h4>
                                    <p>They've navigated immigration systems, learned languages under pressure,
                                        and rebuilt careers from zero. That adaptability translates directly to your workplace.</p>
                                </div>
                            </div>
                            <div className="why-item">
                                <TrendingUp size={20} className="why-icon" />
                                <div>
                                    <h4>Higher Retention, Lower Turnover</h4>
                                    <p>Candidates matched through TakvenUp's 8-dimension algorithm stay longer because
                                        the fit is deeper — skills, culture, logistics, and growth potential all align.</p>
                                </div>
                            </div>
                            <div className="why-item">
                                <Shield size={20} className="why-icon" />
                                <div>
                                    <h4>Built-In Compliance</h4>
                                    <p>Counterfactual fairness audits, WOTC tax credit processing, and
                                        MA SD.3007 regulatory compliance — all automated into the platform.</p>
                                </div>
                            </div>
                            <div className="why-item">
                                <Globe size={20} className="why-icon" />
                                <div>
                                    <h4>Multilingual from Day One</h4>
                                    <p>Voice intake in Dari, Pashto, Arabic, Spanish — with real-time translation
                                        powered by NLLB-200. No language barrier between talent and opportunity.</p>
                                </div>
                            </div>
                        </div>

                        <div className="why-visual">
                            <div className="why-visual-card glass">
                                <div className="match-score-demo">
                                    <div className="match-header">
                                        <Users size={20} />
                                        <span>Match Score Breakdown</span>
                                    </div>
                                    <div className="match-bar">
                                        <span>Skills Match</span>
                                        <div className="bar"><div className="bar-fill" style={{ width: '92%' }}>92</div></div>
                                    </div>
                                    <div className="match-bar">
                                        <span>Experience</span>
                                        <div className="bar"><div className="bar-fill" style={{ width: '85%' }}>85</div></div>
                                    </div>
                                    <div className="match-bar">
                                        <span>Culture Fit</span>
                                        <div className="bar"><div className="bar-fill" style={{ width: '88%' }}>88</div></div>
                                    </div>
                                    <div className="match-bar">
                                        <span>Language</span>
                                        <div className="bar"><div className="bar-fill" style={{ width: '95%' }}>95</div></div>
                                    </div>
                                    <div className="match-bar">
                                        <span>Logistics</span>
                                        <div className="bar"><div className="bar-fill" style={{ width: '78%' }}>78</div></div>
                                    </div>
                                    <div className="match-total">
                                        <span>Composite Score</span>
                                        <span className="match-total-score text-gradient">87.4</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ────────────────────────────────────────── */}
            <section className="section cta-section">
                <div className="container-narrow" style={{ textAlign: 'center' }}>
                    <h2 className="section-title">
                        Stop searching for talent.{' '}
                        <span className="text-gradient">Start matching with it.</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto var(--space-xl)' }}>
                        Join the employers who hire the world's most resilient professionals.
                    </p>
                    <div className="hero-ctas" style={{ justifyContent: 'center' }}>
                        <Link to="/contact" className="btn btn-primary btn-large">
                            Get Started <ArrowRight size={18} />
                        </Link>
                        <Link to="/impact" className="btn btn-secondary btn-large">
                            See the Data
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
