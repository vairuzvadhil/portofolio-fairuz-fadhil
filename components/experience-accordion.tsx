"use client";

import { CaretDown } from "@phosphor-icons/react";
import { useId, useState } from "react";
import type { ExperienceItem } from "./experience-data";

type ExperienceAccordionProps = {
  items: ExperienceItem[];
};

export function ExperienceAccordion({ items }: ExperienceAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <ul className="exp-list">
      {items.map((item, index) => {
        const open = openIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <li className="exp-item" key={`${item.company}-${item.role}`}>
            <button
              id={triggerId}
              type="button"
              className="exp-trigger"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="exp-trigger__text">
                <span className="exp-trigger__company">{item.company}</span>
                <span className="exp-trigger__role">{item.role}</span>
              </span>
              <CaretDown
                className="exp-trigger__icon"
                size={48}
                weight="bold"
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              className="exp-panel"
              data-open={open}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!open}
            >
              <div className="exp-panel__inner">
                <div className="exp-panel__content">
                  <p className="exp-panel__meta">
                    <span>{item.location}</span>
                    <span>{item.period}</span>
                  </p>
                  <p className="exp-panel__summary">{item.summary}</p>
                  <ul className="exp-panel__points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
