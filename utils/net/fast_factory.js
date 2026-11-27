class FastHandler {
  constructor(seed = 13) {
    this.state = seed;
  }

  run_context(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 13) % 997;
    }
    return result;
  }
}

const obj = new FastHandler();
console.log(obj.run_context(13));

module.exports = FastHandler;
