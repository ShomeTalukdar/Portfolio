import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  ARCHIVE_EXPERIMENTS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectVisualCanvas } from './ProjectVisualCanvas';
import { useReducedMotion } from '../hooks/useReducedMotion';

type ArchiveFilter = 'ALL' | ProjectCategory;

const FILTERS: ArchiveFilter[] = ['ALL', 'ONGOING', 'PROTOTYPE', 'EXPERIMENT'];

function ProjectMetaBlock({
  project,
  hovered,
}: {
  project: ProjectItem;
  hovered: boolean;
}) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em]">
          <span className="text-[#C8C8C8]">
            ARCHIVE // {project.index} · {project.category}
          </span>
          <span className="border border-[#242424] bg-[#0B0B0B] px-2 py-0.5 text-[#9A9A9A]">
            {project.status}
          </span>
        </div>

        <h3 className="mt-5 font-sans text-2xl font-medium tracking-[-0.025em] text-[#F5F5F5] glow-heading sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-1 font-mono text-xs tracking-[0.08em] text-[#7D7D7D]">
          {project.subtitle}
        </p>

        <p className="mt-5 text-sm leading-[1.8] text-[#9C9C9C]">
          {project.description}
        </p>

        <p
          className={`mt-4 border-l pl-3 font-mono text-[11px] leading-relaxed transition-colors duration-300 ${
            hovered
              ? 'border-[#FFFFFF]/45 text-[#CCCCCC]'
              : 'border-[#242424] text-[#666666]'
          }`}
        >
          {project.focusNote}
        </p>
      </div>

      <div className="mt-8 space-y-5">
        <ul
          aria-label={`${project.name} technologies`}
          className="flex flex-wrap gap-x-2 gap-y-1.5"
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="border border-[#1E1E1E] bg-[#090909] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#9A9A9A]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-5 border-t border-[#161616] pt-4 font-mono text-[11px] tracking-[0.18em]">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group/link inline-flex items-center gap-1.5 text-[#E8E8E8] transition-colors hover:text-[#FFFFFF]"
          >
            <span>GITHUB</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#A8A8A8] transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[#FFFFFF]" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-1.5 text-[#9A9A9A] transition-colors hover:text-[#FFFFFF]"
            >
              <span>LIVE DEMO</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [filter, setFilter] = useState<ArchiveFilter>('ALL');
  const reducedMotion = useReducedMotion();

  const visibleProjects = useMemo(
    () =>
      filter === 'ALL'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-[#161616] bg-[#050505] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Archive Category Filter */}
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-[#1A1A1A] pb-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em]">
              <span className="text-[#E2E2E2] glow-label">02</span>
              <span className="text-[#3A3A3A]">//</span>
              <h2 id="projects-heading" className="text-[#F5F5F5] glow-label">
                THE WORKSPACE — PROJECTS &amp; EXPERIMENTS
              </h2>
            </div>
            <p className="mt-4 max-w-2xl font-sans text-xl text-[#9E9E9E] sm:text-2xl">
              An archive of platforms, interactive experiments, and personal
              prototypes — clearly separated by stage and intent.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] transition-all ${
                    active
                      ? 'border-[#FFFFFF]/35 bg-[#0F0F0F] text-[#FFFFFF] glow-panel'
                      : 'border-[#1C1C1C] bg-[#030303] text-[#707070] hover:border-[#343434] hover:text-[#D0D0D0]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flush-Aligned Varied Editorial Layouts (100% Consistent Outer Rails) */}
        <div className="space-y-12 lg:space-y-14">
          {visibleProjects.map((project, idx) => {
            const isPanoramic = project.id === 'echoes';
            const isReversed = !isPanoramic && idx % 2 === 1;

            if (isPanoramic) {
              return (
                <motion.article
                  key={project.id}
                  id={`project-${project.id}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7 }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="border border-[#1B1B1B] bg-[#070707] transition-all glow-panel glow-panel-hover"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#181818] sm:aspect-[21/9]">
                    <ProjectVisualCanvas
                      type={project.visualType}
                      hovered={hoveredId === project.id}
                    />
                    <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-end justify-between sm:bottom-6 sm:left-8 sm:right-8">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.22em] text-[#B8B8B8]">
                          ARCHIVE // {project.index} · {project.category}
                        </span>
                        <h3 className="mt-1 font-sans text-2xl font-medium tracking-[-0.03em] text-[#F5F5F5] glow-heading sm:text-4xl">
                          {project.name}
                        </h3>
                      </div>
                      <span className="hidden border border-[#262626] bg-[#030303]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#A4A4A4] sm:inline">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:p-8">
                    <div className="lg:col-span-7">
                      <p className="text-sm leading-[1.8] text-[#9C9C9C] sm:text-base">
                        {project.description}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-[#6A6A6A]">
                        {project.focusNote}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between gap-5 lg:col-span-5 lg:items-end">
                      <ul className="flex flex-wrap gap-1.5 lg:justify-end">
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="border border-[#1E1E1E] bg-[#0B0B0B] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#9A9A9A]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] text-[#E8E8E8] hover:text-[#FFFFFF]"
                      >
                        <span>INSPECT ON GITHUB</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#A8A8A8] transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[#FFFFFF]" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="grid grid-cols-1 gap-8 border border-[#1B1B1B] bg-[#070707] p-5 transition-all glow-panel glow-panel-hover sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-8"
              >
                <div
                  className={`aspect-[16/10] overflow-hidden border border-[#181818] bg-[#060606] lg:aspect-auto lg:min-h-[330px] ${
                    isReversed
                      ? 'order-1 lg:order-2 lg:col-span-7'
                      : 'lg:col-span-7'
                  }`}
                >
                  <ProjectVisualCanvas
                    type={project.visualType}
                    hovered={hoveredId === project.id}
                  />
                </div>
                <div
                  className={
                    isReversed
                      ? 'order-2 lg:order-1 lg:col-span-5'
                      : 'lg:col-span-5'
                  }
                >
                  <ProjectMetaBlock
                    project={project}
                    hovered={hoveredId === project.id}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Archive Experiments & Prototypes Ledger */}
        <div className="mt-20">
          <div className="mb-6 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#666666]">
            <span>EXPERIMENTS, STUDIES &amp; PROTOTYPES</span>
            <span>ARCHIVE LEDGER</span>
          </div>

          <div className="border-t border-[#1B1B1B]">
            {ARCHIVE_EXPERIMENTS.map((exp) => (
              <div
                key={exp.id}
                className="grid grid-cols-1 gap-3 border-b border-[#161616] py-5 transition-colors hover:bg-[#090909]/80 sm:px-3 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-4 lg:col-span-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#A8A8A8]">
                    {exp.code}
                  </span>
                  <h4 className="font-sans text-base font-medium text-[#EFEFEF]">
                    {exp.title}
                  </h4>
                </div>
                <p className="text-xs leading-relaxed text-[#848484] lg:col-span-6">
                  {exp.summary}
                </p>
                <div className="font-mono text-[10px] tracking-[0.16em] text-[#6A6A6A] lg:col-span-2 lg:text-right">
                  {exp.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
