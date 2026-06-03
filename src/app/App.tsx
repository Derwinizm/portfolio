import { PortfolioItem } from './components/PortfolioItem';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import { portfolioImages, resumeImage } from './portfolio-images';
import { Menu } from 'lucide-react';
import { useState } from 'react';

interface ProjectType {
  images: string[];
  title: string;
  category: string;
  description: string;
  link?: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const projects: Record<string, ProjectType> = {
    BIOGEN: {
      images: [portfolioImages.BIOGEN, portfolioImages.BIOGEN1, portfolioImages.BIOGEN3],
      title: 'Biogen Digital Experience',
      category: 'Digital · Brand',
      description: 'Contributed to the design and execution of digital experiences, including website and email development. Focused on creating clean, intuitive layouts that balance clinical information with user-friendly design. Helped bring consistency and clarity across multiple touchpoints.',
    },
    VITRAKVI: {
      images: [portfolioImages.VITRAKVI_branded, portfolioImages.VITRAKVI_nonbranded, portfolioImages.VITRAKVI_PANEL],
      title: 'VITRAKVI Brand & Educational Materials',
      category: 'Brand · Print',
      description: 'Worked across branded and non-branded materials translating complex clinical data into clear, engaging visuals. From educational brochures to detailed clinical layouts, the goal was always the same: make the science easier to understand without losing its impact.',
    },
    VERQUVO: {
      images: [portfolioImages.VERQUVO_SPREAD1, portfolioImages.VERQUVO_SPREAD2],
      title: 'VERQUVO Brand Concept and Execution',
      category: 'Brand · Concept',
      description: 'From early concept through full execution, helped shape a brand that feels both confident and inviting. The creative direction focused on energy and optimism, bringing a sense of movement and possibility to a serious condition. Contributed to logo development, brand identity, and both branded and non-branded executions.',
    },
    INVOKANA: {
      images: [portfolioImages.INVOKANA_SPREAD1],
      title: 'INVOKANA ASSETS',
      category: 'Brand',
      description: 'Supported the development of value proposition messaging and key visual assets. Focused on aligning strategy with design to ensure the story connected clearly across materials.',
    },
    'VISTAGEN (CONCEPT WORK)': {
      images: [portfolioImages.concept_spreadTTL1, portfolioImages.concept_spreadTTL2, portfolioImages.concept_spreadTTL3],
      title: 'Through Their Lens',
      category: 'Concept',
      description: 'A concept built to capture what patients, especially younger audiences, feel internally when dealing with social anxiety and related disorders. The goal was to make the invisible visible through design, using tone, imagery, and layout to create empathy and understanding.',
    },
    'DIABETES (CONCEPT)': {
      images: [portfolioImages.Diabetes],
      title: 'Diabetes Awareness Concept',
      category: 'Concept',
      description: 'A bold, attention-grabbing concept designed to break through and ask a simple question: are patients really hearing what brands are saying? Focused on clarity, contrast, and messaging that stops people mid-scroll or mid-read.',
    },
    'NBC (BROADCAST DESIGN)': {
      images: [portfolioImages.NBC_SPREAD],
      title: 'NBC Broadcast Concepts',
      category: 'Broadcast · Concept',
      description: 'Concept design work for live television and broadcast programming. Created visual directions for show promotions and episodic content. Some concepts made it to air, others stayed in development, but all were built to perform in high-visibility environments.',
    },
    'PIE (PHARMA INTELLIGENCE ENGINE)': {
      images: [portfolioImages.PIE, portfolioImages.PIESPREAD],
      title: 'PIE — Pharma Intelligence Engine',
      category: 'Innovation · Digital',
      description: 'An original concept exploring how AI can support pharmaceutical marketing workflows. Designed to help teams analyze, annotate, and interact with complex materials more efficiently. Focused on bridging the gap between data, design, and decision-making.',
      link: 'https://duty-wing-61546385.figma.site',
    },
    ORGANON: {
      images: [portfolioImages.ORGANON2],
      title: 'VTAMA Prior Authorization Brochure (Organon)',
      category: 'Brand · Print',
      description: 'Extended Organon\'s VTAMA campaign into a payer-directed educational piece focused on simplifying the prior authorization process. Designed to bring clarity to complex access requirements, the brochure uses strong visual hierarchy and structured content to support understanding and decision-making.',
    },
    'CONCEPT TO EXECUTION': {
      images: [portfolioImages.B1, portfolioImages.B2, portfolioImages.B2_2, portfolioImages.B3],
      title: 'Concept to Execution',
      category: 'Process · Concept',
      description: 'Starting with quick hand sketches, I explore composition, energy, and direction. From there, I use AI as a tool to evolve the idea, refining visuals until it reaches a place where I can take over and complete the final design. It is a balance between instinct, iteration, and execution.',
    },
  };

  const categoryOrder = [
    'BIOGEN',
    'VITRAKVI',
    'VERQUVO',
    'INVOKANA',
    'VISTAGEN (CONCEPT WORK)',
    'DIABETES (CONCEPT)',
    'ORGANON',
    'PIE (PHARMA INTELLIGENCE ENGINE)',
    'NBC (BROADCAST DESIGN)',
    'CONCEPT TO EXECUTION',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center h-16">
            <div className="hidden md:flex items-center gap-8">
              <a href="#work" className="text-sm hover:text-gray-600 transition-colors">Work</a>
              <button onClick={() => setResumeModalOpen(true)} className="text-sm hover:text-gray-600 transition-colors">Resume</button>
              <button onClick={() => setContactModalOpen(true)} className="text-sm hover:text-gray-600 transition-colors">Contact</button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col gap-4">
                <a href="#work" className="text-sm hover:text-gray-600 transition-colors">Work</a>
                <button onClick={() => setResumeModalOpen(true)} className="text-sm hover:text-gray-600 transition-colors text-left">Resume</button>
                <button onClick={() => setContactModalOpen(true)} className="text-sm hover:text-gray-600 transition-colors text-left">Contact</button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl mb-4">Derwin Sierra</h1>
          <p className="text-xl text-gray-600 mb-6">Creative Direction · Brand · Digital · Print</p>
          <p className="text-gray-600 max-w-2xl">
            Building ideas into real-world execution across pharma, digital, and brand storytelling.
          </p>
        </div>
      </section>

      {/* Category Grid */}
      <section id="work" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="mb-12 text-center">Selected Work</h3>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryOrder.map((categoryKey) => {
              const project = projects[categoryKey];
              return (
                <PortfolioItem
                  key={categoryKey}
                  images={project.images}
                  title={project.title}
                  category={project.category}
                  description={project.description}
                  link={project.link}
                />
              );
            })}
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="mb-6">Get In Touch</h3>
          <p className="text-gray-600 mb-8">
            Interested in working together? Let's discuss your next project.
          </p>
          <div className="space-y-4">
            <p className="text-gray-900">sierragroup4@gmail.com</p>
            <p className="text-gray-900">732.910.9614</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-gray-400">© 2026 Derwin Sierra. All rights reserved.</p>
        </div>
      </footer>

      {/* Contact Modal */}
      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} resumeImage={resumeImage} />
    </div>
  );
}