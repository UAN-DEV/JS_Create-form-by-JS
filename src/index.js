import { formConfiguration } from "./formConfiguration.js";

function createEl({ tag, className, attributes, textContent, childrens }) {
  const el = document.createElement(tag);
  
  if (className) el.className = className;
  if (attributes) for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
  el.textContent = textContent;
  if (Array.isArray(childrens)) el.append(...childrens.map((childConfig) => createEl(childConfig)))

  return el;
}

const form = createEl({
  tag: "form",
  className: "form-container",
  childrens: formConfiguration,
});

document.body.append(form);
