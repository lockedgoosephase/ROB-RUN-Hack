class AsyncHandler {
  constructor(seed = 81) {
    this.state = seed;
  }

  build_worker(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 81) % 997;
    }
    return count;
  }
}

const obj = new AsyncHandler();
console.log(obj.build_worker(81));

module.exports = AsyncHandler;
