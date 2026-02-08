
import React from 'react';
import { CONTENT } from './constants';
import ProfileCard from './components/ProfileCard';
import Section from './components/Section';
import { AchievementCard, ProjectCard, CaseCard, SkillCard } from './components/Cards';

const App: React.FC = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-32 selection:bg-teal-500/30 selection:text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
        
        {/* Left Column - Profile Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-16 z-20">
          <ProfileCard />
        </aside>

        {/* Right Column - Content */}
        <main className="lg:col-span-8 space-y-32">
          
          {/* Section 1: Hero */}
          <Section className="animate-reveal stagger-1">
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-black mb-8 tracking-tighter leading-[0.95] heading-reveal">
              {CONTENT.hero.title}
            </h1>
            <h2 className="text-xl md:text-3xl text-[#555] mb-20 font-semibold tracking-tight">
              {CONTENT.hero.subtitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
              {CONTENT.hero.pitch.map((item, idx) => (
                <div key={idx} className="space-y-4">
                  <h4 className="text-[10px] font-black text-[#333] uppercase tracking-[0.25em]">
                    {item.title}
                  </h4>
                  <p className="text-[15px] text-[#888] leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-8 border border-[#1a1a1a] rounded-[32px] bg-[#111]/50 backdrop-blur-sm">
              <p className="text-[17px] text-[#777] font-medium leading-relaxed max-w-2xl">
                <span className="text-teal-500 mr-2">✦</span>
                {CONTENT.hero.tagline}
              </p>
            </div>
          </Section>

          {/* Section 2: Grandes Conquistas */}
          <Section title="Certificações & Foco" className="animate-reveal stagger-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CONTENT.achievements.map((item, idx) => (
                <AchievementCard key={idx} title={item.title} icon={item.icon} />
              ))}
            </div>
          </Section>

          {/* Section 3: Projetos em Destaque */}
          <Section title="Portfolio" className="animate-reveal stagger-3">
            <div className="grid grid-cols-1 gap-8">
              {CONTENT.projects.map((project, idx) => (
                <ProjectCard 
                  key={idx}
                  title={project.title}
                  description={project.description}
                  link={project.link}
                  tags={project.tags}
                />
              ))}
            </div>
          </Section>

          {/* Section 4: Cases */}
          <Section title="Soluções Reais" className="animate-reveal stagger-4">
            <div className="flex flex-col gap-8">
              {CONTENT.cases.map((caseItem) => (
                <CaseCard 
                  key={caseItem.id}
                  title={caseItem.title}
                  problem={caseItem.problem}
                  action={caseItem.action}
                  result={caseItem.result}
                />
              ))}
            </div>
          </Section>

          {/* Section 5: Skills */}
          <Section title="Expertise" className="animate-reveal stagger-5">
            <div className="flex flex-wrap gap-5">
              {CONTENT.skills.map((skill, idx) => (
                <SkillCard key={idx} name={skill.name} icon={skill.icon} />
              ))}
            </div>
          </Section>

          {/* Section 6: Redes */}
          <Section title="Connect">
             <div className="flex flex-col gap-8">
               {CONTENT.profile.socials.map((social, idx) => (
                 <a 
                   key={idx}
                   href={social.url}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-4xl md:text-7xl font-black text-white hover:text-teal-500 transition-all group flex items-center gap-6"
                 >
                   <span className="transition-transform group-hover:translate-x-4 duration-500">{social.name}</span>
                   <span className="text-[#1a1a1a] group-hover:text-white transition-colors duration-500">↗</span>
                 </a>
               ))}
             </div>
          </Section>

          <footer className="pt-32 pb-16 border-t border-[#1a1a1a] flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] uppercase tracking-[0.4em] font-black text-[#222]">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span>© 2026 FELIPE R. ANTONELLI</span>
              <span className="text-[#1a1a1a]">CODE & ARCHITECTURE</span>
            </div>
            <div className="flex gap-12">
              <span className="hover:text-white cursor-crosshair transition-colors">SAO PAULO</span>
              <span className="hover:text-white cursor-crosshair transition-colors">STOCKHOLM</span>
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
};

export default App;
