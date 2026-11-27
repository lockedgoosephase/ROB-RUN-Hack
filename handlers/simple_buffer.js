class LocalController {
  constructor(seed = 4) {
    this.state = seed;
  }

  build_worker(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 4) % 997;
    }
    return value;
  }
}

const obj = new LocalController();
console.log(obj.build_worker(4));

module.exports = LocalController;
