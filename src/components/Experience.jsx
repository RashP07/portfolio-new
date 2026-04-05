import React from "react";
import {
  Briefcase,
  GraduationCap,
  MapPin,
} from "@phosphor-icons/react";
import SectionLabel from "./SectionLabel";
import Divider from "./Divider";

const experiences = [
  {
    id: 1,
    role: "Software Development Engineer in Test (SDET)",
    company: "Coforge Limited",
    date: "Oct 2024 — Present",
    highlights: [
      "Designed Playwright/JavaScript automation frameworks for enterprise Node.js and React apps, reducing manual testing effort by ~40%",
      "Developed and executed 70+ test scenarios per release — functional, regression, and integration flows with API validation via Postman and REST Assured",
      "Managed defect lifecycle in Jira with >90% closure rate, identifying edge cases across frontend-backend integration points",
    ],
    active: true,
  },
  {
    id: 2,
    role: "Web Development Intern",
    company: "Raise Digital, 1Stop (IIT Bombay)",
    date: "Nov 2021 — Jan 2022",
    highlights: [
      "Built an e-commerce site with product listings, cart, and checkout flow using PHP and MySQL",
      "Improved page load speed through image optimization and lazy loading under mentorship from IIT Bombay",
    ],
  },
];

const education = [
  {
    id: 1,
    degree: "B.Tech in Computer Science & Engineering",
    school: "ITER, SOA University, Bhubaneswar",
    date: "2020 — 2024",
  },
  {
    id: 2,
    degree: "Class 12th Science",
    school: "Ravenshaw HSS, Odisha",
    date: "2018 — 2020",
  },
];

const TimelineDot = ({ active, icon: Icon }) => (
  <div className="absolute left-0 top-[6px]">
    {active ? (
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-accent-soft border border-accent/30">
        <Icon size={12} weight="fill" className="text-accent" />
      </span>
    ) : (
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-line bg-bg">
        <Icon size={11} weight="duotone" className="text-tertiary" />
      </span>
    )}
  </div>
);

const TimelineItem = ({
  date, title, subtitle, detail, highlights, active, isLast, icon,
}) => (
  <div className="relative pl-9">
    {isLast ? (
      <div
        className="absolute left-[10px] top-[28px] bottom-0 w-px"
        style={{ background: "linear-gradient(to bottom, var(--color-line) 0%, transparent 100%)" }}
      />
    ) : (
      <div className="absolute left-[10px] top-[28px] bottom-0 w-px bg-line" />
    )}
    <TimelineDot active={active} icon={icon} />
    <div className="pb-8">
      <span className="text-[12px] font-mono text-tertiary">{date}</span>
      <h3 className="text-xl font-display text-primary mt-1">{title}</h3>
      <p className="text-[13px] font-medium text-accent-text flex items-center gap-1.5">
        <MapPin size={12} weight="duotone" className="opacity-60" />
        {subtitle}
      </p>
      {detail && (
        <p className="text-[12px] font-mono text-tertiary mt-0.5">{detail}</p>
      )}
      {highlights && (
        <ul className="mt-2.5 space-y-2">
          {highlights.map((h, i) => (
            <li
              key={i}
              className="text-[14px] leading-relaxed text-secondary pl-4 relative"
            >
              <span className="absolute left-0 top-[8px] w-1.5 h-1.5 rounded-full bg-accent/30" />
              {h}
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

const Experience = () => {
  return (
    <>
      <Divider />
      <section className="py-6">
        <SectionLabel icon={Briefcase}>Experience</SectionLabel>
        <div>
          {experiences.map((exp, i) => (
            <TimelineItem
              key={exp.id}
              date={exp.date}
              title={exp.role}
              subtitle={exp.company}
              highlights={exp.highlights}
              active={exp.active}
              isLast={i === experiences.length - 1}
              icon={Briefcase}
            />
          ))}
        </div>

        <div className="mt-4">
          <SectionLabel icon={GraduationCap} as="h3">Education</SectionLabel>
          <div>
            {education.map((edu, i) => (
              <TimelineItem
                key={edu.id}
                date={edu.date}
                title={edu.degree}
                subtitle={edu.school}
                detail={edu.detail}
                isLast={i === education.length - 1}
                icon={GraduationCap}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Experience;
