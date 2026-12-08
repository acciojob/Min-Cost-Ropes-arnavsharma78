function mincost(arr)
{ 
//write your code here
// return the min cost
	if (!Array.isArray(arr) || arr.length <= 1) {
    return 0;
  }

  class MinHeap {
    constructor(data = []) {
      this.heap = data.slice();
      for (let i = (this.heap.length >> 1) - 1; i >= 0; i--) {
        this._siftDown(i);
      }
    }

    get size() {
      return this.heap.length;
    }

    push(val) {
      this.heap.push(val);
      this._siftUp(this.heap.length - 1);
    }

    pop() {
      if (this.heap.length === 0) return undefined;
      const top = this.heap[0];
      const last = this.heap.pop();
      if (this.heap.length > 0) {
        this.heap[0] = last;
        this._siftDown(0);
      }
      return top;
    }

    _siftUp(idx) {
      while (idx > 0) {
        const parent = (idx - 1) >> 1;
        if (this.heap[idx] >= this.heap[parent]) break;
        [this.heap[idx], this.heap[parent]] = [this.heap[parent], this.heap[idx]];
        idx = parent;
      }
    }

    _siftDown(idx) {
      const n = this.heap.length;
      while (true) {
        let smallest = idx;
        const left = (idx << 1) + 1;
        const right = left + 1;

        if (left < n && this.heap[left] < this.heap[smallest]) smallest = left;
        if (right < n && this.heap[right] < this.heap[smallest]) smallest = right;
        if (smallest === idx) break;

        [this.heap[idx], this.heap[smallest]] = [this.heap[smallest], this.heap[idx]];
        idx = smallest;
      }
    }
  }

  const heap = new MinHeap(arr);
  let totalCost = 0;

  while (heap.size > 1) {
    const first = heap.pop();
    const second = heap.pop();
    const merged = first + second;
    totalCost += merged;
    heap.push(merged);
  }

  return totalCost;
  
}

module.exports=mincost;
