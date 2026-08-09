import React from "react";
import { User } from "@phosphor-icons/react";
import SectionLabel from "./SectionLabel";
import Divider from "./Divider";

const About = () => {
  return (
    <>
      <Divider />
      <section className="py-6">
        <SectionLabel icon={User}>About</SectionLabel>
        <p className="text-[15px] leading-[1.7] text-secondary">
        I'm a software engineer who enjoys building things end to end — from 
React frontends and Node.js backends to automation frameworks and 
AI-powered tools with LLMs. At Coforge, I work on enterprise web 
applications while designing Playwright test suites that cut manual 
QA by 40%. Outside work, I explore distributed systems and build 
projects around log pipelines, generative AI, and browser graphics —
most recently Raspy, a local-first WebGL2 photo editor. I care about
writing code that's reliable, scalable, and actually ships.
  </p>
      </section>
    </>
  );
};

export default About;
