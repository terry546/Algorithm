class MinHeap {
    constructor() {
        this.heap = [];
    }

    size() {
        return this.heap.length;
    }

    // 가장 작은 값 확인 (꺼내지 않고 보기만)
    peek() {
        return this.heap[0];
    }

    // 값 추가: 맨 뒤에 넣고 부모와 비교하며 위로 올림
    push(value) {
        this.heap.push(value);
        let idx = this.heap.length - 1;

        while (idx > 0) {
            let parentIdx = Math.floor((idx - 1) / 2);
            if (this.heap[parentIdx] <= this.heap[idx]) break;

            [this.heap[parentIdx], this.heap[idx]] = [this.heap[idx], this.heap[parentIdx]];
            idx = parentIdx;
        }
    }

    // 가장 작은 값(루트) 꺼내기: 맨 뒤 값을 루트로 올리고 자식과 비교하며 아래로 내림
    pop() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();

        const min = this.heap[0];
        this.heap[0] = this.heap.pop();

        let idx = 0;
        const length = this.heap.length;

        while (true) {
            let leftIdx = idx * 2 + 1;
            let rightIdx = idx * 2 + 2;
            let smallest = idx;

            if (leftIdx < length && this.heap[leftIdx] < this.heap[smallest]) {
                smallest = leftIdx;
            }
            if (rightIdx < length && this.heap[rightIdx] < this.heap[smallest]) {
                smallest = rightIdx;
            }
            if (smallest === idx) break;

            [this.heap[idx], this.heap[smallest]] = [this.heap[smallest], this.heap[idx]];
            idx = smallest;
        }

        return min;
    }
}

function solution(scoville, K) {
    const minHeap = new MinHeap();
    let answer = 0;

    for (const s of scoville) {
        minHeap.push(s);
    }

    while (minHeap.size() > 1 && minHeap.peek() < K) {
        const min1 = minHeap.pop();
        const min2 = minHeap.pop();
        minHeap.push(min1 + min2 * 2);
        answer++;
    }

    return minHeap.peek() >= K ? answer : -1;
}