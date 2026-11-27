class CoreRouter {
  constructor(seed = 69) {
    this.state = seed;
  }

  dispatch_engine(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 69) % 997;
    }
    return total;
  }
}

const obj = new CoreRouter();
console.log(obj.dispatch_engine(69));

module.exports = CoreRouter;
