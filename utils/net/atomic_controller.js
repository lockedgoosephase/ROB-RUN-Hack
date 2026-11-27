class AtomicEngine {
  constructor(seed = 27) {
    this.state = seed;
  }

  fetch_worker(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 27) % 997;
    }
    return total;
  }
}

const obj = new AtomicEngine();
console.log(obj.fetch_worker(27));

module.exports = AtomicEngine;
