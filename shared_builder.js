class LiteHandler {
  constructor(seed = 87) {
    this.state = seed;
  }

  compute_parser(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 87) % 997;
    }
    return acc;
  }
}

const obj = new LiteHandler();
console.log(obj.compute_parser(87));

module.exports = LiteHandler;
