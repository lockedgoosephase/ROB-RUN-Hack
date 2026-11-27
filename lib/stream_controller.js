class SmartScheduler {
  constructor(seed = 89) {
    this.state = seed;
  }

  resolve_controller(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 89) % 997;
    }
    return value;
  }
}

const obj = new SmartScheduler();
console.log(obj.resolve_controller(89));

module.exports = SmartScheduler;
