/**
 * Hukumonline DSAI case study content.
 *
 * Read from the Figma frame "Study Case - DSAI" (node 674:857). Geometry
 * notes stay with the block they describe, so a value can be traced back to
 * the frame it came from.
 */
import {
  CS_FULL_SIZES,
  CS_STILL_SIZES,
  type CaseStudy,
  type CaseStudyHeroPart,
} from "./case-study-model";

const dsaiMedia = "/asset/studycase/dsai";

const dsaiHeroParts: CaseStudyHeroPart[] = [
  {
    slot: "label",
    src: `${dsaiMedia}/hero-preview/label-preview.png`,
    alt: "",
    width: 198,
    height: 109,
    sizes: "88px",
  },
  {
    slot: "button-yellow",
    src: `${dsaiMedia}/hero-preview/button-secondary-preview.png`,
    alt: "",
    width: 431,
    height: 199,
    sizes: "190px",
  },
  {
    slot: "chip",
    src: `${dsaiMedia}/hero-preview/chip-preview.png`,
    alt: "",
    width: 237,
    height: 175,
    sizes: "105px",
  },
  {
    slot: "button-blue",
    src: `${dsaiMedia}/hero-preview/button-primary-preview.png`,
    alt: "",
    width: 430,
    height: 194,
    sizes: "190px",
  },
  {
    slot: "tooltip",
    src: `${dsaiMedia}/hero-preview/tooltip-preview.png`,
    alt: "",
    width: 621,
    height: 363,
    sizes: "274px",
  },
  {
    slot: "input",
    src: `${dsaiMedia}/hero-preview/input-preview.png`,
    alt: "",
    width: 1022,
    height: 192,
    sizes: "440px",
  },
];

export const dsaiCaseStudy: CaseStudy = {
  hero: {
    variant: "dsai",
    parts: dsaiHeroParts,
    alt: "Component sampler from the Hukumonline design system — label, buttons, chip, tooltip, and search field.",
  },
  eyebrow: "HUKUMONLINE.COM",
  title: "Turning a Design System into Something AI Could Understand",
  summary:
    "This project goes beyond using AI to generate more consistent interfaces. It demonstrates how Design Systems need to evolve from visual documentation into a structured representation that can be understood and used by designers, developers, and AI.",
  meta: [
    { label: "Role", values: ["Product Designer", "UI/UX Audit", "Design Engineer"] },
    { label: "Timeline", values: ["March - May 2026"] },
    {
      label: "Team",
      values: [
        { text: "Hendra Sasmerta", role: "Lead Product Designer" },
        { text: "Rangga Pradipta", role: "Senior Product Designer" },
      ],
    },
    { label: "Tools", values: ["Figma Design", "Figma Make", "Notion", "Claude"] },
  ],
  stat: {
    label: "IMPLEMENTED",
    value: "85%",
    caption: "across reusable components.",
  },
  sections: [
    {
      id: "project-origin",
      label: "Project Origin",
      heading: "Can AI Handle Our Design System?",
      blocks: [
        {
          kind: "copy",
          items: [
            "During my six-month internship at Hukumonline, I had the opportunity to explore the role of AI in product design. As the Product Design team began experimenting with tools like Figma Make, Claude, and GPT, we saw opportunities to accelerate discovery, ideation, and prototyping. However, this raised an important question: how could we leverage AI to speed up the design process while preserving the consistency established by our Design System?",
          ],
        },
        {
          kind: "video",
          video: {
            src: `${dsaiMedia}/project-origin.mp4`,
            poster: `${dsaiMedia}/project-origin.png`,
            alt: "Recording of the Figma Make and Claude experiment that started the project.",
            width: 1280,
            height: 672,
          },
        },
        {
          kind: "copy",
          items: [
            "At first, we assumed that having a well-established Design System and component library would be enough for AI to generate interfaces that naturally followed the product's existing design standards.",
          ],
        },
      ],
    },
    {
      id: "challenge",
      label: "Challenge",
      heading: "When AI Doesn't Understand Our Design System",
      blocks: [
        {
          kind: "copy",
          items: [
            "As I experimented with AI across the product design and development workflow using tools like Figma Make, Claude, Codex, ChatGPT, and Antigravity, I began noticing recurring challenges in how AI interpreted and applied components from existing Design System libraries.",
          ],
        },
        {
          kind: "cards",
          variant: "plain",
          items: [
            {
              title: "Component Inconsistency",
              body: "AI generates components with structures, variants, and properties that deviate from the established specifications.",
            },
            {
              title: "Visual Deviation",
              body: "Colors, spacing, and typography are often applied inconsistently, failing to follow the established design standards.",
            },
            {
              title: "Component Duplication",
              body: "AI recreates components that already exist in the Design System library instead of reusing the available ones.",
            },
          ],
        },
        {
          kind: "question",
          lede: "This led me to question:",
          text: "If a Design System already exists, why does AI still struggle to follow it consistently?",
        },
      ],
    },
    {
      id: "the-contextual-gap",
      label: "The Contextual Gap",
      heading: "Finding the Gap Between Design Systems and AI",
      blocks: [
        {
          kind: "copy",
          items: [
            "Through my exploration, I found that Figma Make could recognize visual styles from the imported library, including colors, spacing, and typography. However, recognizing visual styles alone wasn't enough to generate accurate components. AI still struggled to understand component structures, variants, properties, and usage guidelines. As a result, the generated components often deviated from the established Design System standards.",
          ],
        },
        {
          kind: "video",
          video: {
            src: `${dsaiMedia}/contextual-gap.mp4`,
            poster: `${dsaiMedia}/contextual-gap.png`,
            alt: "Animation comparing the token context of a primary button, a secondary button, a success label, and a failure label.",
            width: 1280,
            height: 672,
          },
        },
        {
          kind: "copy",
          items: [
            "As designers, we can understand these rules through visual documentation, component specifications, and usage guidelines. However, AI requires more structured and explicit information to interpret and apply them consistently.",
          ],
        },
        {
          kind: "note",
          text: "The core issue was that our Design System was understandable to humans, but not yet fully interpretable by AI.",
        },
      ],
    },
    {
      id: "the-key-insight",
      label: "The Key Insight",
      heading:
        "An additional layer of information was needed to translate design decisions into a more structured format that AI could understand.",
      blocks: [
        {
          kind: "copy",
          items: [
            "I realized that the problem wasn't the absence of a Design System, but rather how its information was communicated to AI. Our existing Design System already had defined rules, visual standards, and component specifications designed for human use. However, this information wasn't yet fully structured in a way that AI could interpret and apply consistently.",
          ],
        },
        {
          kind: "video",
          video: {
            src: `${dsaiMedia}/key-insight.mp4`,
            poster: `${dsaiMedia}/key-insight.png`,
            alt: "Motion diagram of the AI workflow, Design Token, and Design System layers.",
            width: 1280,
            height: 680,
          },
        },
        {
          kind: "copy",
          items: [
            "The missing layer was Design Tokens. Beyond maintaining visual consistency and making the Design System easier to manage, Design Tokens serve as a structured representation of design decisions. They translate visual values and rules into a format that machines can more easily interpret and apply.",
          ],
        },
      ],
    },
    {
      id: "defining-the-solution",
      label: "Defining the Solution",
      heading: "How Might We",
      blocks: [
        {
          kind: "copy",
          items: [
            "The next challenge was ensuring that the Design Tokens accurately and consistently represented the existing Design System.",
          ],
        },
        {
          kind: "question",
          variant: "hmw",
          text: "How might we build Design Tokens that consistently represent the Design System while remaining easy for AI to understand?",
        },
      ],
    },
    {
      id: "data-sanitation",
      label: "Data Sanitation",
      heading: "Audit & Token Mapping",
      blocks: [
        {
          kind: "copy",
          items: [
            "My first step was to audit the foundation elements (colors, typography, spacing, and radius) across core components such as buttons, dropdowns, and input fields. This helped me understand how these elements were applied across components, identify inconsistencies, and establish a foundation for translating them into three levels of Design Tokens: primitive, semantic, and component.",
          ],
        },
        {
          kind: "video",
          video: {
            src: `${dsaiMedia}/data-sanitation-audit.mp4`,
            poster: `${dsaiMedia}/data-sanitation-audit.png`,
            alt: "Audit of foundation values applied across core components.",
            width: 1280,
            height: 720,
          },
        },
        {
          kind: "copy",
          items: [
            {
              text: "This made it easier to group elements based on similar usage patterns and purposes, including colors, typography, spacing, and component properties. These patterns helped me define a more consistent structure and naming convention for the Design Tokens.",
              variant: "strong",
            },
            "During the audit, I found several inconsistencies in how foundation values were applied across components, particularly in colors, radius, spacing, and typography. Some values did not align with the established standards or intended usage. I documented these findings and brought them to the Product Design team to review existing foundation values and agree on standards that should be consistently applied across components.",
          ],
        },
        {
          kind: "video",
          video: {
            src: `${dsaiMedia}/data-sanitation-result-audit.mp4`,
            poster: `${dsaiMedia}/data-sanitation-result-audit.png`,
            alt: "Result of the foundation audit after the inconsistencies were resolved.",
            width: 1280,
            height: 720,
          },
        },
        {
          kind: "note",
          text: "Rather than relying on assumptions, the naming convention was based on actual patterns found within the Design System. This ensured that every Variable and Design Token followed a consistent structure, remained easy to maintain, and could scale as product needs evolved.",
        },
      ],
    },
    {
      id: "variable-architecture",
      label: "Variable Architecture",
      heading: "Figma Variables as the Single Source of Truth",
      blocks: [
        {
          kind: "copy",
          items: [
            "With the token structure defined, I started implementing it in Figma Variables to establish a centralized system for managing design data. Each visual value, including colors, spacing, radius, and typography, was organized into three layers: Primitive, Semantic, and Component.",
          ],
        },
        {
          kind: "video",
          video: {
            src: `${dsaiMedia}/variable-architecture-figma.mp4`,
            poster: `${dsaiMedia}/variable-architecture-figma.png`,
            alt: "Figma Variables organised into Primitive, Semantic, and Component collections.",
            width: 1280,
            height: 720,
          },
        },
        {
          kind: "copy",
          items: [
            "Figma Variables became the single source of truth for managing and updating Design Token values, making them easier to maintain across both Design and Development teams.",
          ],
        },
      ],
    },
    {
      id: "data-extraction",
      label: "Data Extraction",
      heading: "Exporting Design Tokens into JSON",
      blocks: [
        {
          kind: "copy",
          items: [
            "I exported the Figma Variables into JSON so the Design Tokens could be used beyond Figma and support product implementation. This allowed the token structure and values to serve as a reference for generating the DESIGN.md documentation, while helping developers integrate design values into code without manually redefining each property.",
          ],
        },
        {
          kind: "video",
          video: {
            src: `${dsaiMedia}/data-extraction.mp4`,
            poster: `${dsaiMedia}/data-extraction.png`,
            alt: "Figma Variables being exported into a JSON token file.",
            width: 1280,
            height: 720,
          },
        },
      ],
    },
    {
      id: "context-documentation",
      label: "Context Documentation",
      heading:
        "However, I realized that JSON only contained the data itself, without explaining the context behind the Design System. While AI could read the token values, it still needed additional context about usage rules, hierarchy, and how each token should be applied across components.",
      headingVariant: "lead",
      blocks: [
        {
          kind: "video",
          video: {
            src: `${dsaiMedia}/context-documentation.mp4`,
            poster: `${dsaiMedia}/context-documentation.png`,
            alt: "The DESIGN.md documentation being written alongside the exported JSON tokens.",
            width: 1280,
            height: 720,
          },
        },
        {
          kind: "copy",
          items: [
            "To provide this missing context, I used the JSON data as a reference for creating the DESIGN.md documentation. Beyond documenting Design Tokens, it also defined usage guidelines, component specifications, and interaction patterns to guide both AI and developers.",
          ],
        },
        {
          kind: "stills",
          items: [
            {
              src: `${dsaiMedia}/designtoken.png`,
              alt: "The exported JSON token file open beside its Figma Variables, showing the semantic typography layer.",
              width: 874,
              height: 664,
              sizes: CS_STILL_SIZES,
              surface: "neutral-11",
            },
            {
              src: `${dsaiMedia}/designMD.png`,
              alt: "The DESIGN.md documentation listing the usage rules for each text token.",
              width: 874,
              height: 664,
              sizes: CS_STILL_SIZES,
              surface: "neutral-01",
            },
          ],
        },
        {
          kind: "note",
          text: "JSON defines the component structure, while DESIGN.md provides the context, including usage guidelines for each component. Together, they enable AI to not only read Design Tokens but also understand how and when to apply them.",
        },
      ],
    },
    {
      id: "ai-ready-design-system",
      label: "AI-Ready Design System",
      heading: "Putting the Design System into Practice",
      blocks: [
        {
          kind: "panels",
          items: [
            {
              label: "Prompt to Interface",
              description:
                "Generating a login interface using AI with JSON and DESIGN.md as references.",
              video: {
                src: `${dsaiMedia}/prompt-to-interface.mp4`,
                poster: `${dsaiMedia}/prompt-to-interface.png`,
                alt: "A prompt being turned into an interface that follows the Design System.",
                width: 1280,
                height: 720,
              },
            },
            {
              label: "Token-Driven Implementation",
              description:
                "AI-generated components implemented using the defined Design Tokens and Design System specifications.",
              variant: "overhang",
              image: {
                src: `${dsaiMedia}/token-implementation.png`,
                alt: "A sign-in form on the left and the CSS custom properties that style it on the right.",
                width: 2796,
                height: 1347,
                sizes: CS_FULL_SIZES,
              },
            },
            {
              label: "Component Catalog Translation",
              description:
                "Translating design components into AI-readable documentation.",
              video: {
                src: `${dsaiMedia}/component-catalog-translation.mp4`,
                poster: `${dsaiMedia}/component-catalog-translation.png`,
                alt: "The component catalog translating its token definitions into rendered components.",
                width: 1280,
                height: 674,
              },
            },
          ],
        },
      ],
    },
    {
      id: "key-learnings",
      label: "Key Learnings",
      heading: "Reflection",
      blocks: [
        {
          kind: "copy",
          items: [
            "Looking back, I learned that this project was about more than making AI generate more consistent interfaces. It showed me that a Design System needs to evolve beyond visual documentation into a structured representation that can be understood by designers, developers, and AI alike.",
          ],
        },
        {
          kind: "points",
          heading: "In this project, I made an impact:",
          items: [
            "Standardized across 85% of reusable components.",
            "Building a more consistent Design System.",
            "Centralized design decisions for easier maintenance.",
          ],
        },
        {
          kind: "copy",
          items: [
            "A well-structured Design System built on Design Tokens can serve as a shared contract between designers and developers. Designers gain visual consistency and faster design updates, while developers benefit from clearer specifications and easier maintenance. Both teams can work from a shared language, reducing ambiguity throughout the product development process.",
          ],
        },
      ],
    },
  ],
};
