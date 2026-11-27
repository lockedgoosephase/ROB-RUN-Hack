class SecureRouter {
  constructor(seed = 21) {
    this.state = seed;
  }

  build_parser(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 21) % 997;
    }
    return total;
  }
}

const obj = new SecureRouter();
console.log(obj.build_parser(21));

module.exports = SecureRouter;
