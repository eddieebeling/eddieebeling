import { expect, within } from "storybook/test";
import FormField from "./FormField.vue";
import { portfolio } from "../.storybook/portfolio";

const { form } = portfolio.contact;

export default {
  title: "Design System/Form Field",
  component: FormField,
  parameters: {
    docs: {
      description: {
        component: [
          "A labeled form control. `as` picks the control: `input` (default), `select` (pass the `<option>`s in the slot) or `textarea`. Other attributes, such as `name`, `type`, `placeholder`, `required`, `autocomplete` and `value`, go to the control, not the wrapper.",
          "",
          "**Use it for** every field in a form. Don't write bare `<input>`, `<select>` or `<textarea>` markup.",
          "",
          "**Accessibility:** the label is linked to the control by a generated `id`. `error` shows the message under the field and sets `aria-invalid` and `aria-describedby`. The underline meets 3:1 non-text contrast in both themes and thickens on focus.",
        ].join("\n"),
      },
    },
    layout: "centered",
  },
  argTypes: {
    label: { control: "text" },
    as: { control: "select", options: ["input", "select", "textarea"] },
    error: { control: "text" },
  },
  render: (args) => ({
    components: { FormField },
    setup: () => ({ args, form }),
    template: `
      <div style="width: min(100vw - 2rem, 42rem);">
        <FormField v-bind="args">
          <template v-if="args.as === 'select'">
            <option value="" disabled>{{ form.topicPlaceholder }}</option>
            <option v-for="option in form.topicOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
          </template>
        </FormField>
      </div>
    `,
  }),
};

export const Text = {
  args: { label: form.name, type: "text", name: "name", placeholder: form.namePlaceholder },
};

export const Select = {
  args: { label: form.topic, as: "select", name: "project-type", value: "" },
};

export const Textarea = {
  args: { label: form.message, as: "textarea", name: "message", rows: 4, placeholder: form.messagePlaceholder },
};

export const Invalid = {
  args: { label: form.email, type: "email", name: "email", value: "not-an-email", error: "Enter a valid email address." },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByLabelText(form.email);

    // The error is announced with the field, not folded into its label.
    await expect(control).toHaveAttribute("aria-invalid", "true");
    await expect(control).toHaveAccessibleName(form.email);
    await expect(control).toHaveAccessibleDescription("Enter a valid email address.");
  },
};

export const Disabled = {
  args: { label: form.name, type: "text", name: "name", value: "Unavailable", disabled: true },
};
