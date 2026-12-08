const experienceItemTemplate = (item) => `
  <article class="career__row" style="width: min(100%, 72rem);">
    <span class="career__years">${item.years}</span>
    <div class="career__main">
      <h3>${item.role}</h3>
      <p>${item.detail}</p>
    </div>
    <span class="career__company">${item.company}</span>
  </article>
`;

const defaultItem = {
  years: "2021 — now",
  role: "Senior Software Engineer",
  company: "Dot Foods",
  detail: "Scalable web applications, front-end architecture, and product-minded engineering with Optimizely DXP.",
};

const earlierItem = {
  years: "2015 — 2017",
  role: "Senior UI/UX Developer",
  company: "H. D. Smith",
  detail: "Designed and developed ecommerce experiences, contributed to mobile development, and established front-end architecture and reusable UI patterns.",
};

export default {
  title: "Patterns/Experience Item",
  parameters: {
    layout: "centered",
  },
};

export const CurrentRole = {
  render: () => ({
    template: experienceItemTemplate(defaultItem),
  }),
};

export const EarlierRole = {
  render: () => ({
    template: experienceItemTemplate(earlierItem),
  }),
};
