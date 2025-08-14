export default class productEntity {
  #name;
  #price;
  #id;
  constructor(name, price, id) {
    this.#name = name;
    this.#price = price;
    this.#id = id;
  }

  get name() {
    return this.#name;
  }
  get price() {
    return this.#price;
  }
  get id() {
    return this.#id;
  }

  toJSON() {
    return {
      name: this.#name,
      price: this.#price,
      id: this.#id,
    };
  }
}