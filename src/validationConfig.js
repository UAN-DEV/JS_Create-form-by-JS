'use strict';

export const REGEX = {
  NAME: /^[a-zA-Z'-]{2,30}$/,
  DISPLAY_NAME: /^[a-zA-Z0-9_-]{3,20}$/,
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S{8,}$/,
};

export const DELAY_VALIDATION = 700;

export const REGISTER_FORM_RULES = [
  { id: 'first-name', regExp: REGEX.NAME, errorMessage: 'Please enter a valid name' },
  { id: 'last-name', regExp: REGEX.NAME, errorMessage: 'Please enter a valid name' },
  { id: 'display-name', regExp: REGEX.DISPLAY_NAME, errorMessage: 'Please enter a valid display name' },
  { id: 'email', regExp: REGEX.EMAIL, errorMessage: 'Invalid email address!', event: 'input' },
  { id: 'password', regExp: REGEX.PASSWORD, errorMessage: 'Incorrect password', event: 'input' },
  { id: 'password-confirm', syncWithField: 'password', errorMessage: 'Passwords do not match!', event: 'input' },
];
