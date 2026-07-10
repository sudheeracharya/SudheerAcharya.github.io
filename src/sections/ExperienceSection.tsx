import { useEffect, useRef } from 'react';
import { motion, type Variants } from 'framer-motion';

interface ExperienceItem {
  number: string;
  role: string;
  org: string;
  meta: string;
  description: string;
}

const EXPERIENCE: ExperienceItem[] = [
  {
    number: '01',
    role: 'Software Engineer',
    org: 'Visvasa Data Protection',
    meta: 'Bengaluru · Jan 2026 – Present',
    description:
      'Built production Flutter applications for data protection workflows and architected backend services across Android and iOS, maintaining zero critical bugs across multiple sprint releases.',
  },
  {
    number: '02',
    role: 'Software Developer',
    org: 'Amsteel Castings',
    meta: 'Tamil Nadu · Dec 2025 – Jan 2026',
    description:
      'Built an AI-powered employee assistant for payslips, leave, and production data, and developed ERP modules using Flutter, Java Servlets, MySQL, Firebase, and FastAPI.',
  },
  {
    number: '03',
    role: 'Backend & Agentic AI Developer',
    org: 'Finoco Innovations',
    meta: 'Remote · Jun 2025 – Sep 2025',
    description:
      'Engineered agentic AI workflows for autonomous multi-step task execution and deployed REST APIs in Python/FastAPI powering an AI-driven platform in production.',
  },
  {
    number: '04',
    role: 'AI/ML Intern — RAG Model Developer',
    org: 'The/Nudge Institute & Ministry of Social Justice',
    meta: 'Bengaluru · Apr 2025 – Aug 2025',
    description:
      'Built a RAG-based chatbot indexing 3,500+ government welfare schemes and integrated Bhashini speech APIs for multilingual support across 11 Indic languages.',
  },
  {
    number: '05',
    role: 'Software Trainee — AR/VR',
    org: '4Point2 Technologies',
    meta: 'Bengaluru · Nov 2025',
    description:
      'Developed AR and VR applications using Unity, XR Interaction Toolkit, ARCore, and Vuforia, plus mobile apps in Kotlin and Flutter integrated with Firebase.',
  },
  {
    number: '06',
    role: 'Spring Boot Developer Intern',
    org: 'KaHa Technologies (Cove IoT)',
    meta: 'India · May 2024 – Jun 2024',
    description:
      'Built Spring Boot REST APIs and microservices for boAt wearable device connectivity, integrated with Angular dashboards via Spring Cloud.',
  },
];

/* ---------- clay design tokens ----------
  base    #FFFFFF  white
  surface #FCFCFB -> #ECEBE7 (card gradient)
  ink     #23201A
  ink/60  rgba(35,32,25,0.6)
  clay-a  #3A3A3A  (charcoal — primary knob)
  clay-b  #8A8A8A  (steel grey — secondary knob)
  groove  rgba(0,0,0,0.1)
------------------------------------------ */

function FontLoader() {
  useEffect(() => {
    const id = 'clay-exp-fonts';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap';
    document.head.appendChild(link);
  }, []);
  return null;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const knobVariants: Variants = {
  hidden: { opacity: 0, scale: 0.55 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 320, damping: 22, mass: 0.6 },
  },
};

const lineVariants: Variants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut', delay: 0.12 },
  },
};

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
}

function ExperienceCard({ item, index }: ExperienceCardProps) {
  return (
    <motion.div
      className="clay-row"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.35, margin: '-10% 0px -10% 0px' }}
    >
      <div className="clay-track">
        <motion.span
          className="clay-knob"
          variants={knobVariants}
          style={{
            background:
              index % 2 === 0
                ? 'linear-gradient(150deg, #4A4A4A 0%, #1C1C1C 100%)'
                : 'linear-gradient(150deg, #9A9A9A 0%, #616161 100%)',
          }}
        >
          {item.number}
        </motion.span>
        {index !== EXPERIENCE.length - 1 && (
          <motion.span className="clay-line" variants={lineVariants} style={{ originY: 0 }} />
        )}
      </div>

      <motion.div
        className="clay-card"
        variants={cardVariants}
        style={{ ['--clay-accent' as string]: index % 2 === 0 ? '#2E2E2E' : '#8A8A8A' }}
      >
        <div className="clay-card-inner">
          <h3 className="clay-role">
            {item.role}
            <span className="clay-org"> — {item.org}</span>
          </h3>
          <p className="clay-meta">{item.meta}</p>
          <p className="clay-desc">{item.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  return (
    <section id="experience" className="clay-section">
      <FontLoader />
      <style>{`
        .clay-section {
          position: relative;
          background: #FFFFFF;
          padding: 88px 20px 120px;
          border-radius: 48px 48px 0 0;
          overflow: hidden;
        }
        @media (min-width: 640px) { .clay-section { padding: 110px 40px 140px; border-radius: 60px 60px 0 0; } }
        @media (min-width: 900px) { .clay-section { padding: 140px 56px 160px; border-radius: 72px 72px 0 0; } }

        .clay-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(35,32,25,0.045) 1px, transparent 1px);
          background-size: 18px 18px;
          opacity: 0.6;
          pointer-events: none;
        }

        .clay-heading-wrap { text-align: center; margin-bottom: 64px; position: relative; z-index: 1; }
        @media (min-width: 640px) { .clay-heading-wrap { margin-bottom: 80px; } }
        @media (min-width: 900px) { .clay-heading-wrap { margin-bottom: 112px; } }

        .clay-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(35,32,25,0.5);
          margin-bottom: 18px;
        }        .clay-eyebrow::before {
          content: '';
          width: 7px; height: 7px; border-radius: 50%;
          background: #2E2E2E;
          box-shadow: 0 0 0 4px rgba(46,46,46,0.14);
        }

        .clay-heading {
          margin: 0;
          font-family: inherit;
          font-weight: 900;
          text-transform: uppercase;
          line-height: 1;
          letter-spacing: -0.025em;
          font-size: clamp(3rem, 12vw, 160px);
          background: linear-gradient(135deg, #0C0C0C 0%, #1A1A1A 55%, #333333 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .clay-timeline {
          position: relative;
          z-index: 1;
          max-width: 780px;
          margin: 0 auto;
        }

        .clay-row {
          display: flex;
          gap: 20px;
          align-items: flex-start;
        }
        @media (min-width: 640px) { .clay-row { gap: 28px; } }

        .clay-track {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
          width: 56px;
        }
        @media (min-width: 640px) { .clay-track { width: 76px; } }

        .clay-knob {
          width: 52px; height: 52px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 15px;
          color: #FBF6EC;
          box-shadow:
            5px 5px 10px rgba(0,0,0,0.16),
            -4px -4px 9px rgba(255,255,255,0.9),
            inset 1px 1px 2px rgba(255,255,255,0.35);
          transform-origin: center;
        }
        @media (min-width: 640px) { .clay-knob { width: 68px; height: 68px; font-size: 18px; } }

        .clay-line {
          width: 5px;
          flex: 1;
          margin-top: 6px;
          min-height: 60px;
          border-radius: 4px;
          background: linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.03));
          box-shadow: inset 1px 1px 2px rgba(0,0,0,0.18), inset -1px -1px 2px rgba(255,255,255,0.85);
        }

        .clay-card {
          position: relative;
          flex: 1;
          border-radius: 30px;
          padding: 4px;
          margin-bottom: 34px;
          background: linear-gradient(155deg, #FCFCFB 0%, #ECEBE7 100%);
          border: 1px solid rgba(0,0,0,0.055);
          overflow: hidden;
          box-shadow:
            12px 12px 26px rgba(0,0,0,0.13),
            -10px -10px 22px rgba(255,255,255,0.95);
          transition: box-shadow 0.35s ease, transform 0.35s ease;
        }
        @media (min-width: 640px) { .clay-card { border-radius: 34px; } }

        .clay-card::before {
          content: '';
          position: absolute;
          left: 0; top: 18px; bottom: 18px;
          width: 4px;
          border-radius: 4px;
          background: var(--clay-accent, #2E2E2E);
          opacity: 0.85;
        }

        .clay-card:hover {
          box-shadow:
            inset 7px 7px 16px rgba(0,0,0,0.1),
            inset -7px -7px 16px rgba(255,255,255,0.8);
          transform: translateY(1px) scale(0.997);
        }

        .clay-card-inner {
          padding: 24px 22px 24px 28px;
          font-family: 'Inter', sans-serif;
        }
        @media (min-width: 640px) { .clay-card-inner { padding: 30px 32px 30px 38px; } }

        .clay-role {
          margin: 0 0 8px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          font-size: clamp(1rem, 2vw, 1.4rem);
          color: #23201A;
        }
        .clay-org { font-weight: 500; color: rgba(35,32,25,0.45); text-transform: none; }

        .clay-meta {
          margin: 0 0 12px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #6B6B6B;
        }

        .clay-desc {
          margin: 0;
          max-width: 60ch;
          font-size: clamp(0.88rem, 1.4vw, 1.02rem);
          line-height: 1.65;
          font-weight: 400;
          color: rgba(35,32,25,0.68);
        }
      `}</style>

      <motion.div
        className="clay-heading-wrap"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <span className="clay-eyebrow">6 roles · 2024 — 2026</span>
        <h2 className="clay-heading" ref={headingRef}>
          Experience
        </h2>
      </motion.div>

      <div className="clay-timeline">
        {EXPERIENCE.map((item, i) => (
          <ExperienceCard key={item.number} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}