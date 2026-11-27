class AsyncProvider {
  constructor(seed = 3) {
    this.state = seed;
  }

  resolve_cache(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 3) % 997;
    }
    return count;
  }
}

const obj = new AsyncProvider();
console.log(obj.resolve_cache(3));

module.exports = AsyncProvider;
