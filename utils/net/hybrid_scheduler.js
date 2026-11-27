class SmartResolver {
  constructor(seed = 29) {
    this.state = seed;
  }

  handle_cache(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 29) % 997;
    }
    return result;
  }
}

const obj = new SmartResolver();
console.log(obj.handle_cache(29));

module.exports = SmartResolver;
