'use strict'
import { firstName, lastName, displayName, email, password, passwordConfirm} from "./configurationOfElements.js";

const NAME_REGEX = /^[a-zA-Z'-]{2,30}$/;
const DISPLAY_NAME_REGEX = /^[a-zA-Z0-9_-]{3,20}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S{8,}$/;

const matchField = (targetField) => (value) => value === targetField.value;
const test = (regExp) => (str) => regExp.test(str);

export default function createValidationRules(form) {
  const {
    [firstName.attr.id]: firstNameField,
    [lastName.attr.id]: lastNameField,
    [displayName.attr.id]: displayNameField,
    [email.attr.id]: emailField,
    [password.attr.id]: passwordField,
    [passwordConfirm.attr.id]: passwordConfirmField,
  } = form.elements;

  return [
    { field: firstNameField, validator: test(NAME_REGEX), message: 'Please enter a valid name' },
    { field: lastNameField, validator: test(NAME_REGEX), message: 'Please enter a valid name' },
    { field: displayNameField, validator: test(DISPLAY_NAME_REGEX), message: 'Please enter a valid display name'},
    { field: emailField, validator: test(EMAIL_REGEX), message: 'Invalid email address!', eventName: 'input', delay: 1000 },
    { field: passwordField, validator: test(PASSWORD_REGEX), message: 'Incorrect password', eventName: 'input', delay: 1000 },
    {
      field: passwordConfirmField,
      validator: matchField(passwordField),
      message: 'Passwords do not match!', 
      eventName: 'input',
      syncWith: passwordField,
      delay: 1000
    },
  ];
}