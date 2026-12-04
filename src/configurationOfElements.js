'use strict'

const firstNameInputConfig = {tag: "input", attr: {id:"first-name", type: "text", placeholder: "First name"}};
const lastNameInputConfig = {tag: "input", attr: {id:"last-name", type: "text", placeholder: "Last name"}};
const displayNameInputConfig = {tag: "input", attr: {id:"display-name", type: "text", placeholder: "Display name"}};
const emailInputConfig = {tag: "input", attr: {id:"email", type: "email", placeholder: "Email address"}};
const passwordInputConfig = {tag: "input", attr: {id:"password", type: "password", placeholder: "Password"}};
const passwordConfirmInputConfig = 
{tag: "input", attr: {id:"password-confirm", type: "password", placeholder: "Password comfirmation"}};

const toggleButtonConfig = 
{tag: "button", class: "toggle-password", attr: {type: "button", 'aria-label': "Show password"}};

const formConfig = [
  { class: "form-title",
    childrens: [
      { tag: "h2", text: "Create an account", },
      { tag: "p", text: "We always keep your name and email address private.", },
    ],
  },
  { class: "form-input",
    childrens: 
      [{ class: "wrapper", childrens:[ firstNameInputConfig ]}, { class: "wrapper", childrens:[ lastNameInputConfig ]}],
  },
  { class: "form-input",
    childrens: 
      [{ class: "wrapper", childrens:[ displayNameInputConfig ]}, { class: "wrapper", childrens:[ emailInputConfig ]}],
  },
  { class: "form-input",
    childrens: [
      { class: "wrapper", childrens:[ passwordInputConfig, toggleButtonConfig ]},
      { class: "wrapper", childrens:[ passwordConfirmInputConfig, toggleButtonConfig ]},
    ],
  },

  { class: "form-radio",
    childrens: [
      { tag: "input", attr: { id: "bayer", type: "radio", name: "radio", "data-bool": '', checked: ''}, },
      { childrens: [
          { tag: "label", attr: { for: "bayer" }, text: "Join As a Buyer", },
          { tag: "p", text: "I am looking for a Name, Logo or Tagline for my business, brand or product.", },
        ],
      },
    ],
  },
  { class: "form-radio",
    childrens: [
      { tag: "input", attr: { id: "seller", type: "radio", name: "radio", "data-bool": '' }, }, //"data-bool" - if need data in 'checked'
      { childrens: [
          { tag: "label", attr: { for: "seller" }, text: "Join As a Creative or Marketplace Seller", },
          { tag: "p", text: "I plan to submit neme ideas, Logo designs or sell names in Domain Marketplace.", },
        ],
      },
    ],
  },
  { class: "form-check",
    childrens: [
      { tag: "input", attr: { id: "allow", type: "checkbox", name: "checkbox", "data-bool": '' }, },
      { tag: "label", attr: { for: "allow" }, text: "Allow Squadhelp to send marketing/promotional offers from time to time", },
    ],
  },
  {tag: "input", attr: { type: "submit", name: "create", value: "Create account", }},
];

export {
  firstNameInputConfig as firstName,
  lastNameInputConfig as lastName,
  displayNameInputConfig as displayName,
  emailInputConfig as email,
  passwordInputConfig as password,
  passwordConfirmInputConfig as passwordConfirm,
};

export default formConfig;