import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';


const taskPilotImg = 'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif';
const lanSymphonyImg = 'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif';
const anonymousChatImg = 'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif';

interface Project {
  number: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  image: string;
}

const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'TaskPilot',
    category: 'AI Mobile Automation Assistant',
    description:
      'LLM-powered Android assistant that automates daily mobile workflows using Accessibility APIs, with a natural language interface for triggering calls, messages, and app launches hands-free. On-device intent classification keeps it fully offline and private.',
    stack: ['Kotlin', 'Android', 'On-device LLM', 'Accessibility API'],
    image: taskPilotImg,
  },
  {
    number: '02',
    name: 'LanSymphony',
    category: 'Offline P2P Communication Platform',
    description:
      'Real-time peer-to-peer platform for text, voice, and video without internet access, built for emergency and low-connectivity environments. Wi-Fi Direct and Bluetooth power dynamic multi-device mesh discovery with sub-200ms latency.',
    stack: ['Wi-Fi Direct', 'Bluetooth', 'Mesh Networking', 'WebRTC'],
    image: lanSymphonyImg,
  },
  {
    number: '03',
    name: 'Anonymous Chat',
    category: 'Secure Ephemeral Messaging',
    description:
      'Secure, ephemeral chat built with Spring Boot and WebSockets, with encrypted message handling and zero-identity design. Session-based identity management ensures no user data or metadata survives after the session ends.',
    stack: ['Spring Boot', 'WebSockets', 'Encryption', 'Java'],
    image: anonymousChatImg,
  },
];

const TOTAL_CARDS = PROJECTS.length;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (TOTAL_CARDS - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="sticky top-24 h-[85vh] md:top-32"
      style={{ top: `${index * 28}px` }}
    >
      <motion.div
        style={{ scale }}
        className="flex h-full flex-col gap-6 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className="font-black text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA] opacity-60 sm:text-sm">
                {project.category}
              </span>
              <span className="text-lg font-medium uppercase text-[#D7E2EA] sm:text-2xl md:text-3xl">
                {project.name}
              </span>
            </div>
          </div>
          <LiveProjectButton href="https://github.com/sudheeracharya" label="View Code" />
        </div>

        <div className="flex flex-1 flex-col gap-5 overflow-hidden sm:flex-row sm:gap-6">
          <div
            className="relative flex min-h-[140px] flex-1 items-center justify-center overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
            style={{
              background:
                'linear-gradient(145deg, rgba(215,226,234,0.14) 0%, rgba(12,12,12,0) 70%)',
              border: '1px solid rgba(215, 226, 234, 0.2)',
            }}
          >
            <img
              src={project.image}
              alt={`${project.name} preview`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-center gap-4 sm:w-[55%]">
            <p
              className="font-light leading-relaxed text-[#D7E2EA] opacity-75"
              style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1.1rem)' }}
            >
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-[#D7E2EA] opacity-80 sm:text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 scroll-mt-24 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-6xl">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}