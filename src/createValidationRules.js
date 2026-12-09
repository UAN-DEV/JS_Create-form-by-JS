'use strict';

import { DELAY_VALIDATION } from './validationConfig.js';

const matchField = (targetField) => (value) => value === targetField.value;
const test = (regExp) => (str) => regExp.test(str);

export default function createValidationRules(form, rulesConfig = []) {
  return rulesConfig
    .map((el) => {
      const field = form.elements[el.id];
      if (!field) return null;

      const syncField = el.syncWithField ? form.elements[el.syncWithField] : null;

      return {
        field,
        validator: el.regExp ? test(el.regExp) : syncField ? matchField(syncField) : null,
        message: el.errorMessage,
        eventName: el.event,
        delay: el.event === 'input' ? DELAY_VALIDATION : 0,
        syncWith: syncField,
      };
    })
    .filter(Boolean);
}
