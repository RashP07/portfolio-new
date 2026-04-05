import React from "react";
import {
  Folder,
  ArrowUpRight,
  GithubLogo,
} from "@phosphor-icons/react";
import SectionLabel from "./SectionLabel";
import Divider from "./Divider";

import logpulse from "../assets/distributed-log-processing-system.JPG";
import ytlearning from "../assets/youtube-learning-companion.JPG";
import outfit from "../assets/outfit-studio.JPG";
import budget from "../assets/budgetpic1.JPG";

const featured = [
  {
    id: 1,
    title: "LogPulse",
    description:
      "Distributed log ingestion pipeline processing logs from multiple microservices with 5x concurrent workers, retry logic, and exponential backoff — handles ~1k logs/sec. Includes MongoDB aggregation APIs for real-time metrics, a cron-based alert system with deduplication, and a React dashboard with filtering and charts.",
    tech: ["Node.js", "MongoDB", "Redis", "BullMQ", "React"],
    src: logpulse,
    code: "https://github.com/RashP07/disrtibuted-log-processing-system",
  },
  {
    id: 2,
    title: "YouTube Learning Companion",
    description:
      "Platform that takes YouTube video transcripts and uses LLMs to generate summaries, quizzes, and flashcards. Handles chunking long transcripts and structuring prompts for consistent, useful outputs.",
    tech: ["React", "Node.js", "MongoDB", "LLM"],
    src: ytlearning,
    code: "https://github.com/RashP07/youtube-learning-companion",
  },
  {
    id: 3,
    title: "Budget Tracker",
    description:
      "Full-stack finance app with transaction management, category-wise analytics, and spending trend charts. Built with type-safe Prisma ORM and Clerk authentication.",
    tech: ["Next.js", "TypeScript", "Prisma", "Clerk"],
    src: budget,
    code: "https://github.com/RashP07/budget-tracker",
  },
  {
    id: 4,
    title: "Outfit Studio",
    description:
      "AI fashion design tool using LLMs to generate outfit concepts with styling suggestions based on user preferences. Includes a preview UI and PDF export for designs.",
    tech: ["React", "LLM", "MongoDB"],
    src: outfit,
    code: "https://github.com/RashP07/outfit-studio",
  },
];

const Projects = () => {
  return (
    <>
      <Divider />
      <section className="py-6">
        <SectionLabel icon={Folder}>Projects</SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {featured.map((project, i) => (
            <a
              key={project.id}
              href={project.code}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-xl overflow-hidden bg-surface border border-line hover:border-accent/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300"
            >
              {/* Image with number overlay */}
              <div className="relative overflow-hidden border-b border-line">
                <img
                  src={project.src}
                  alt={project.title}
                  className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 w-6 h-6 rounded-full bg-bg/90 backdrop-blur-sm border border-line flex items-center justify-center text-[11px] font-mono text-secondary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="text-lg font-display text-primary group-hover:text-accent-text transition-colors duration-200">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={14}
                    weight="bold"
                    className="shrink-0 text-tertiary group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  />
                </div>
                <p className="text-[13px] leading-relaxed text-secondary mb-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-bg text-tertiary border border-line"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://github.com/RashP07?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-medium px-4 py-2 rounded-full text-accent-text hover:text-accent bg-accent-soft/50 hover:bg-accent-soft border border-accent/10 hover:border-accent/25 transition-all duration-200"
          >
            <GithubLogo size={15} weight="duotone" />
            View all projects on GitHub
            <ArrowUpRight size={13} />
          </a>
        </div>
      </section>
    </>
  );
};

export default Projects;
