import { MapPin, Briefcase, Globe, Quote } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import './Stories.css';

const stories = [
    {
        name: 'Ahmad R.',
        origin: 'Afghanistan',
        role: 'Warehouse Operations Lead',
        company: 'National logistics company',
        quote: 'I managed teams of 40 in Kabul. When I arrived in Boston, people saw a refugee. TakvenUp saw a leader.',
        skills: ['Team Management', 'Logistics', 'Bilingual Dari/English'],
        years: '15+ years experience',
        flag: '🇦🇫',
    },
    {
        name: 'Fatima K.',
        origin: 'Syria',
        role: 'Quality Control Technician',
        company: 'Manufacturing facility',
        quote: 'I was a chemistry teacher for 12 years. My attention to detail and analytical thinking translated perfectly into quality control.',
        skills: ['Chemistry', 'Data Analysis', 'Trilingual Arabic/French/English'],
        years: '12 years experience',
        flag: '🇸🇾',
    },
    {
        name: 'Jean-Pierre M.',
        origin: 'Democratic Republic of Congo',
        role: 'Commercial Driver & Trainer',
        company: 'Regional transport company',
        quote: 'I drove supply routes through conflict zones for a decade. American highways? That is easy.',
        skills: ['CDL Licensed', 'Route Planning', 'Multilingual'],
        years: '10 years experience',
        flag: '🇨🇩',
    },
    {
        name: 'Maria L.',
        origin: 'Venezuela',
        role: 'Restaurant Shift Manager',
        company: 'Fast-casual chain',
        quote: 'I ran a restaurant in Caracas through an economic crisis. I know how to do more with less — and keep customers smiling.',
        skills: ['Food Service', 'Staff Training', 'Inventory Management'],
        years: '8 years experience',
        flag: '🇻🇪',
    },
    {
        name: 'Oleksii T.',
        origin: 'Ukraine',
        role: 'Electrical Technician',
        company: 'Construction firm',
        quote: 'I rebuilt power systems in bombed buildings. Wiring a new apartment building is a good day at work.',
        skills: ['Electrical Systems', 'Blueprint Reading', 'Safety Compliance'],
        years: '14 years experience',
        flag: '🇺🇦',
    },
    {
        name: 'Sadia H.',
        origin: 'Somalia',
        role: 'Home Health Aide',
        company: 'Healthcare agency',
        quote: 'Caring for people is what I have always done — for my family through famine, and now for my patients. Compassion is my skill.',
        skills: ['Patient Care', 'CPR Certified', 'Bilingual Somali/English'],
        years: '6 years experience',
        flag: '🇸🇴',
    },
];

export default function Stories() {
    return (
        <div className="stories-page">
            <section className="page-hero">
                <div className="container">
                    <span className="section-label animate-fade-in-up">Stories of Strength</span>
                    <h1 className="page-hero-title animate-fade-in-up delay-100">
                        Not stories of hardship.{' '}
                        <span className="text-gradient">Stories of expertise.</span>
                    </h1>
                    <p className="page-hero-subtitle animate-fade-in-up delay-200">
                        Every person here brings years of professional experience, multilingual
                        abilities, and a resilience that no training program can teach.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="stories-grid">
                        {stories.map((story, i) => (
                            <ScrollReveal key={story.name} delay={(i % 2) * 120}>
                                <article className="story-card">
                                    <div className="story-header">
                                        <div className="story-avatar">{story.flag}</div>
                                        <div>
                                            <h3 className="story-name">{story.name}</h3>
                                            <div className="story-meta">
                                                <span><MapPin size={14} /> {story.origin}</span>
                                                <span><Briefcase size={14} /> {story.years}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="story-role">
                                        <Briefcase size={16} />
                                        <span>{story.role}</span>
                                    </div>

                                    <blockquote className="story-quote">
                                        <Quote size={18} className="story-quote-icon" />
                                        {story.quote}
                                    </blockquote>

                                    <div className="story-skills">
                                        {story.skills.map(skill => (
                                            <span key={skill} className="skill-tag">{skill}</span>
                                        ))}
                                    </div>
                                </article>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-warm">
                <div className="container-narrow" style={{ textAlign: 'center' }}>
                    <ScrollReveal>
                        <h2 className="section-title">
                            These professionals are <span className="text-gradient">ready to work</span>.
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            Behind every story is a decade of experience, a multilingual advantage,
                            and a work ethic forged through real challenges — not simulations.
                        </p>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
