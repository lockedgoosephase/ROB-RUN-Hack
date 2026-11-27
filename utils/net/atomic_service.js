class SharedController {
  constructor(seed = 4) {
    this.state = seed;
  }

  fetch_registry(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 4) % 997;
    }
    return result;
  }
}

const obj = new SharedController();
console.log(obj.fetch_registry(4));

module.exports = SharedController;
