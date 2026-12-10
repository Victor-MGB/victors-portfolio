import React from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Marquee from "./Marquee";
import { skills } from "../data/portfolio";
import { CheckIcon, SkillIcon } from "./icons";

const marqueeItems = [
  "Go",
  "TypeScript",
  "Node.js",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Payments",
  "Webhooks",
  "RAG",
  "AI Agents",
  "Distributed Systems"
];

export default function Skills() {
  return (
    <section className="section section--muted" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="A pragmatic engineering toolkit."
          description="The languages, frameworks, and infrastructure I reach for when building production systems."
        />

        <Reveal>
          <Marquee items={marqueeItems} />
        </Reveal>

        <div className="skills__grid">
          {skills.map((category, i) => (
            <Reveal key={category.name} index={i % 3} className="card skills__card">
              <div className="skills__head">
                <span className="skills__icon">
                  <SkillIcon name={category.icon} />
                </span>
                <h3 className="skills__name">{category.name}</h3>
              </div>
              <ul className="skills__list">
                {category.items.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
