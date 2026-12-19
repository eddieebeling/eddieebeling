import { expect, within } from "storybook/test";
import ListRow from "./ListRow.vue";
import TextLink from "./TextLink.vue";
import { portfolio } from "../.storybook/portfolio";

const [currentRole] = portfolio.experience.roles;

export default {
  title: "Design System/List Row",
  component: ListRow,
  parameters: {
    docs: {
      description: {
        component: [
          "One row in a bordered list: short `meta` text (such as years), an `<h3>` `title`, an optional `detail` line, and an optional end column: short text in `end`, or a link or other markup in the `end` slot. On phones the meta stays in the first column and the end column moves above the title.",
          "",
          "**Use it for** lists of dated or titled items, such as roles or projects. `ExperienceItem` is a `ListRow`; a new kind of row should be one too, with its own props, rather than copying these styles. Put the rows in a container with a top border, like the Experience list. `indentOnHover` shifts the row in on hover, for rows that are read rather than clicked; leave it off when the row holds a link.",
          "",
          "**Use something else for** a short set of equal-weight items (`TechnologyGrid`).",
          "",
          "**Accessibility:** an `<article>` with the title as an `<h3>`, so it belongs under a section's `<h2>`. A link in the end slot that repeats across rows needs an `srContext` (see `TextLink`).",
        ].join("\n"),
      },
    },
    layout: "padded",
  },
  argTypes: {
    meta: { control: "text" },
    title: { control: "text" },
    detail: { control: "text" },
    end: { control: "text" },
    indentOnHover: { control: "boolean" },
  },
  render: (args) => ({
    components: { ListRow },
    setup: () => ({ args }),
    // A story-only wrapper that keeps the row readable in the canvas.
    template: `<div style="max-width: 72rem;"><ListRow v-bind="args" /></div>`,
  }),
};

export const Default = {
  args: {
    meta: currentRole.years,
    title: currentRole.role,
    detail: currentRole.detail,
    end: currentRole.company,
    indentOnHover: true,
  },
};

export const WithoutEnd = {
  args: {
    meta: currentRole.years,
    title: currentRole.role,
    detail: currentRole.detail,
  },
};

// A row whose end column is a link, as a project row would be. The labels are
// placeholders that only demonstrate the slot.
export const WithLink = {
  args: {
    meta: "2025",
    title: "Project one",
    detail: "A one-sentence description of the project.",
  },
  render: (args) => ({
    components: { ListRow, TextLink },
    setup: () => ({ args }),
    template: `<div style="max-width: 72rem;"><ListRow v-bind="args"><template #end><TextLink href="#" :sr-context="args.title">View project</TextLink></template></ListRow></div>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("heading", { level: 3, name: "Project one" })).toBeInTheDocument();
    await expect(canvas.getByRole("link")).toHaveAccessibleName("View project Project one");
  },
};
