import React from "react";
import {
  Wrench,
  BracketsCurly,
  Layout,
  Database,
  Brain,
  TestTube,
} from "@phosphor-icons/react";
import SectionLabel from "./SectionLabel";
import Divider from "./Divider";

const skillGroups = [
  {
    label: "Languages",
    icon: BracketsCurly,
    skills: ["Java", "JavaScript", "TypeScript", "Python", "C", "PHP"],
  },
  {
    label: "Frontend",
    icon: Layout,
    skills: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    label: "Backend & Databases",
    icon: Database,
    skills: ["Node.js", "Express", "REST APIs", "MongoDB", "MySQL", "Redis", "Prisma", "Firebase"],
  },
  {
    label: "AI & LLM",
    icon: Brain,
    skills: ["Prompt Engineering", "Context Engineering", "Agentic Engineering"],
  },
  {
    label: "Testing & Tools",
    icon: TestTube,
    skills: ["Playwright", "Postman", "REST Assured", "Jira", "Git"],
  },
];

const Skills = () => {
  return (
    <>
      <Divider />
      <section className="py-6">
        <SectionLabel icon={Wrench}>Skills</SectionLabel>
        <div className="space-y-6">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <div className="flex items-center gap-1.5 mb-2.5">
                <group.icon size={13} weight="duotone" className="text-accent" />
                <p className="text-[12px] font-mono text-tertiary uppercase tracking-wider">
                  {group.label}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[13px] font-mono px-3 py-1.5 rounded-lg bg-surface text-secondary border border-line hover:border-accent hover:text-accent-text hover:bg-accent-soft hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Skills;
