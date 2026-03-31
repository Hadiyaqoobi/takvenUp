import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle, Users, Building } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import './Contact.css';

export default function Contact() {
    const [formType, setFormType] = useState('employer');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="contact-page">
                <section className="page-hero">
                    <div className="container">
                        <div className="success-message animate-fade-in-up">
                            <CheckCircle size={64} className="success-icon" />
                            <h1 className="page-hero-title">
                                <span className="text-gradient">Message received.</span>
                            </h1>
                            <p className="page-hero-subtitle">
                                We'll get back to you within 24 hours. In the meantime,
                                check out our <a href="/impact">Impact</a> page to see the data behind our platform.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div className="contact-page">
            <section className="page-hero">
                <div className="container">
                    <span className="section-label animate-fade-in-up">Contact</span>
                    <h1 className="page-hero-title animate-fade-in-up delay-100">
                        Let's build the{' '}
                        <span className="text-gradient">future of hiring.</span>
                    </h1>
                    <p className="page-hero-subtitle animate-fade-in-up delay-200">
                        Whether you're an employer looking for talent, an investor exploring
                        the opportunity, or someone who wants to join the mission — reach out.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Form */}
                        <ScrollReveal>
                            <div className="contact-form-wrapper">
                                <div className="form-toggle">
                                    <button
                                        className={`toggle-btn ${formType === 'employer' ? 'active' : ''}`}
                                        onClick={() => setFormType('employer')}
                                    >
                                        <Building size={18} />
                                        I'm an Employer
                                    </button>
                                    <button
                                        className={`toggle-btn ${formType === 'general' ? 'active' : ''}`}
                                        onClick={() => setFormType('general')}
                                    >
                                        <Users size={18} />
                                        General Inquiry
                                    </button>
                                </div>

                                <form className="contact-form" onSubmit={handleSubmit}>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="name">Full Name</label>
                                            <input type="text" id="name" placeholder="Your name" required />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="email">Email</label>
                                            <input type="email" id="email" placeholder="you@company.com" required />
                                        </div>
                                    </div>

                                    {formType === 'employer' && (
                                        <>
                                            <div className="form-row">
                                                <div className="form-group">
                                                    <label htmlFor="company">Company</label>
                                                    <input type="text" id="company" placeholder="Company name" />
                                                </div>
                                                <div className="form-group">
                                                    <label htmlFor="roles">Hiring For</label>
                                                    <input type="text" id="roles" placeholder="e.g. Warehouse, Drivers, Manufacturing" />
                                                </div>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="volume">Monthly Hiring Volume</label>
                                                <select id="volume">
                                                    <option value="">Select volume</option>
                                                    <option value="1-10">1-10 hires/month</option>
                                                    <option value="11-50">11-50 hires/month</option>
                                                    <option value="51-200">51-200 hires/month</option>
                                                    <option value="200+">200+ hires/month</option>
                                                </select>
                                            </div>
                                        </>
                                    )}

                                    <div className="form-group">
                                        <label htmlFor="message">Message</label>
                                        <textarea
                                            id="message"
                                            rows={4}
                                            placeholder={
                                                formType === 'employer'
                                                    ? "Tell us about your hiring needs..."
                                                    : "How can we help?"
                                            }
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary btn-large" style={{ width: '100%', justifyContent: 'center' }}>
                                        Send Message <ArrowRight size={18} />
                                    </button>
                                </form>
                            </div>
                        </ScrollReveal>

                        {/* Sidebar */}
                        <ScrollReveal direction="right" delay={150}>
                            <div className="contact-sidebar">
                                <div className="contact-info-card">
                                    <h3>Reach Us Directly</h3>
                                    <a href="mailto:hadi@takvenup.com" className="contact-direct">
                                        <Mail size={20} />
                                        <span>hadi@takvenup.com</span>
                                    </a>
                                </div>

                                <div className="contact-info-card">
                                    <h3>For Employers</h3>
                                    <ul className="contact-list">
                                        <li><CheckCircle size={16} /> Free demo of the matching platform</li>
                                        <li><CheckCircle size={16} /> WOTC tax credit calculation</li>
                                        <li><CheckCircle size={16} /> Custom matching profile setup</li>
                                        <li><CheckCircle size={16} /> Fairness audit report</li>
                                    </ul>
                                </div>

                                <div className="contact-info-card">
                                    <h3>Based In</h3>
                                    <p className="contact-location">Boston, Massachusetts</p>
                                    <p className="contact-sub">Boston University Alumni Network</p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </div>
    );
}
