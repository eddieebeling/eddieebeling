import SectionHeading from "./SectionHeading.vue";
import TextLink from "./TextLink.vue";
import { portfolio } from "../.storybook/portfolio";

const { technologies, experience, sections, ui } = portfolio;
const linkedIn = portfolio.contact.socialLinks.find((link) => link.label === "LinkedIn");

export default {
  title: "Design System/Section Heading",
  component: SectionHeading,
  parameters: {
    docs: {
      description: {
        component: [
          "The top of a page section: its numbered `SectionLabel`, the section's `<h2>`, and beside it either a short `intro` paragraph or anything passed in the `aside` slot. The heading text goes in the default slot; wrap the emphasised words in a `<span>`.",
          "",
          "**Use it** at the top of every page section that has a label and an `<h2>`. `layout=\"split\"` (default) puts the heading and aside in two columns; `layout=\"spread\"` keeps the heading at the start and pushes the aside to the end. `align` lines them up by their bottoms (`end`, default) or tops (`start`). On phones both stack in one column.",
          "",
          "**Use something else for** the hero (`HeroSection` has its own `<h1>`) and a lead-in above a heading (`Eyebrow`).",
          "",
          "**Adjusting it:** a section may set its own heading measure (`.section-heading__title` max-width) or spacing after the heading in its own styles, as About and Experience do; don't copy the component's layout rules.",
          "",
          "**Accessibility:** renders the section's only `<h2>`; the label is styled text, not a heading.",
        ].join("\n"),
      },
    },
    layout: "padded",
  },
  argTypes: {
    label: { control: "text" },
    intro: { control: "text" },
    layout: { control: "inline-radio", options: ["split", "spread"] },
    align: { control: "inline-radio", options: ["end", "start"] },
  },
};

export const WithIntro = {
  args: {
    label: sections.technologies.label,
    intro: technologies.description,
    layout: "split",
    align: "end",
  },
  render: (args) => ({
    components: { SectionHeading },
    setup: () => ({ args, heading: technologies.heading }),
    template: `<SectionHeading v-bind="args">{{ heading.lead }} <span>{{ heading.emphasis }}</span> {{ heading.tail }}</SectionHeading>`,
  }),
};

export const Spread = {
  args: {
    label: sections.experience.label,
    layout: "spread",
    align: "end",
  },
  render: (args) => ({
    components: { SectionHeading, TextLink },
    setup: () => ({ args, heading: experience.heading, linkedIn, linkLabel: experience.linkedInLabel, icon: ui.externalLinkIcon }),
    template: `<SectionHeading v-bind="args">{{ heading.lead }}<span>{{ heading.emphasis }}</span><template #aside><TextLink :href="linkedIn.href" :icon="icon">{{ linkLabel }}</TextLink></template></SectionHeading>`,
  }),
};
