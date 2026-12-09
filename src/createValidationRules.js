'use strict'

const NAME_REGEX = /^[a-zA-Z'-]{2,30}$/;
const DISPLAY_NAME_REGEX = /^[a-zA-Z0-9_-]{3,20}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S{8,}$/;

const matchField = (targetField) => (value) => value === targetField.value;
const test = (regExp) => (str) => regExp.test(str);
const formFieldsRules = [
    { id: 'first-name', regExp: NAME_REGEX, errorMessage: 'Please enter a valid name' },
    { id: 'last-name', regExp: NAME_REGEX, errorMessage: 'Please enter a valid name' },
    { id: 'display-name', regExp: DISPLAY_NAME_REGEX, errorMessage: 'Please enter a valid display name'},
    { id: 'email', regExp: EMAIL_REGEX, errorMessage: 'Invalid email address!', event: 'input'},
    { id: 'password', regExp: PASSWORD_REGEX, errorMessage: 'Incorrect password', event: 'input'},
    { id: 'password-confirm', syncWithField: 'password',errorMessage: 'Passwords do not match!', event: 'input'},
  ];
const DELAY_VALIDATION = 700;

export default function createValidationRules(form) {
    return formFieldsRules.map( el => form.elements[el.id] && 
    {
      field: form.elements[el.id],
      validator: el.regExp ? test(el.regExp) : el.syncWithField ? matchField(form.elements[el.syncWithField]) : null,
      message: el.errorMessage, 
      eventName: el.event,
      delay: el.event === 'input' ? DELAY_VALIDATION : null,
      syncWith: form.elements[el.syncWithField]
    }
  ).filter(Boolean)
} 