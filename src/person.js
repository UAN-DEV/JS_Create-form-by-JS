'use strict';

export default class Person {
  constructor(data = {}) {
    Object.assign(this, data);
    this.createdAt = new Date().toLocaleString()
  }
}
