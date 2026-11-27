'use strict'

export const formConfiguration = [
  {
    className: "form-title",
    childrens: [
      { tag: "h2", textContent: "Create an account", },
      { tag: "p", textContent: "We always keep your name and email address private.", },
    ],
  },
  {
    className: "form-input",
    childrens: [
      { tag: "input", attributes: { type: "text", placeholder: "First name", required: "", }, },
      { tag: "input", attributes: { type: "text", placeholder: "Last name", required: "", }, },
    ],
  },
  {
    className: "form-input",
    childrens: [
      { tag: "input", attributes: { type: "text", placeholder: "Display name", required: "", }, },
      { tag: "input", attributes: { type: "email", placeholder: "Email address", required: "", }, },
    ],
  },
  {
    className: "form-input",
    childrens: [
      { tag: "input", attributes: { type: "password", placeholder: "Password", required: "", }, },
      { tag: "input", attributes: { type: "password", placeholder: "Password comfirmation", required: "", }, },
    ],
  },

  {
    className: "form-radio",
    childrens: [
      { tag: "input", attributes: { type: "radio", name: "radio", id: "bayer", required: "", }, },
      {
        className: "input-label",
        childrens: [
          { tag: "label", attributes: { for: "bayer" }, textContent: "Join As a Buyer", },
          { tag: "p", textContent: " I am looking for a Name, Logo or Tagline for my business, brand or product.", },
        ],
      },
    ],
  },
  {
    className: "form-radio",
    childrens: [
      { tag: "input", attributes: { type: "radio", name: "radio", id: "seller" }, },
      {
        className: "input-lable",
        childrens: [
          { tag: "label", attributes: { for: "seller" }, textContent: "Join As a Creative or Marketplace Seller", },
          { tag: "p", textContent: "I plan to submit neme ideas, Logo designs or sell names in Domain Marketplace.", },
        ],
      },
    ],
  },
  {
    className: "form-check",
    childrens: [
      { tag: "input", attributes: { type: "checkbox", name: "radio", id: "allow", }, },
      { tag: "label", attributes: { for: "allow" }, textContent: "   Allow Squadhelp to send marketing/promotional offers from time to time", },
    ],
  },
  {
    tag: "input",
    attributes: { type: "submit", name: "create", value: "Create account", },
  },
];
