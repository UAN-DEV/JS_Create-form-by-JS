'use strict'

export const formConfiguration = [
  {
    tag: "div",
    className: "form-title",
    childrens: [
      { tag: "h2", textContent: "Create an account", },
      { tag: "p", textContent: "We always keep your name and email address private.", },
    ],
  },
  {
    tag: "div",
    className: "form-input",
    childrens: [
      { tag: "input", attributes: { type: "text", placeholder: "First name", }, },
      { tag: "input", attributes: { type: "text", placeholder: "Last name", }, },
    ],
  },
  {
    tag: "div",
    className: "form-input",
    childrens: [
      { tag: "input", attributes: { type: "text", placeholder: "Display name", }, },
      { tag: "input", attributes: { type: "email", placeholder: "Email address", }, },
    ],
  },
  {
    tag: "div",
    className: "form-input",
    childrens: [
      { tag: "input", attributes: { type: "password", placeholder: "Password", }, },
      { tag: "input", attributes: { type: "password", placeholder: "Password comfirmation", }, },
    ],
  },

  {
    tag: "div",
    className: "form-radio",
    childrens: [
      { tag: "input", attributes: { type: "radio", name: "radio", id: "bayer", }, },
      {
        tag: "div",
        className: "input-label",
        childrens: [
          { tag: "label", attributes: { for: "bayer" }, textContent: "Join As a Buyer", },
          { tag: "p", textContent: " I am looking for a Name, Logo or Tagline for my business, brand or product.", },
        ],
      },
    ],
  },
  {
    tag: "div",
    className: "form-radio",
    childrens: [
      { tag: "input", attributes: { type: "radio", name: "radio", id: "seller" }, },
      {
        tag: "div",
        className: "input-lable",
        childrens: [
          { tag: "label", attributes: { for: "seller" }, textContent: "Join As a Creative or Marketplace Seller", },
          { tag: "p", textContent: "I plan to submit neme ideas, Logo designs or sell names in Domain Marketplace.", },
        ],
      },
    ],
  },
  {
    tag: "div",
    className: "form-check",
    childrens: [
      { tag: "input", attributes: { type: "checkbox", name: "radio", id: "allow" }, },
      { tag: "label", attributes: { for: "allow" }, textContent: "   Allow Squadhelp to send marketing/promotional offers from time to time", },
    ],
  },
  {
    tag: "input",
    attributes: { type: "submit", name: "create", value: "Create account" },
  },
];

// const el = { tag: "", className: "", attributes: {}, childrens: [], textContent: "", };