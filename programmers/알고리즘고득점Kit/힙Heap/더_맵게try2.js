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
        console.log("idx: " + idx)

        while (idx > 0) {
            let parentIdx = Math.floor((idx - 1) / 2);
            console.log("parentIdx: " + parentIdx, ", (idx - 1) / 2::: " + (idx - 1) / 2)
            console.log(this.heap[parentIdx], this.heap[idx])
            console.log(this.heap)
            if (this.heap[parentIdx] <= this.heap[idx]) break;


            // [this.heap[parentIdx], this.heap[idx]] = [this.heap[idx], this.heap[parentIdx]];
            // 부모와 현재 값의 자리를 서로 바꿈 (temp 변수 사용)
            let temp = this.heap[parentIdx];
            this.heap[parentIdx] = this.heap[idx];
            this.heap[idx] = temp;
            console.log("디스힙" + this.heap)

            // 내 위치도 부모 위치로 한 칸 위로 이동
            idx = parentIdx;
        }
    }

    // 가장 작은 값(루트) 꺼내기: 맨 뒤 값을 루트로 올리고 자식과 비교하며 아래로 내림
    popMin() {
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
        console.log("s: " + s)
    }

    while (minHeap.size() > 1 && minHeap.peek() < K) {
        const min1 = minHeap.popMin();
        const min2 = minHeap.popMin();
        minHeap.push(min1 + min2 * 2);
        answer++;
    }

    return minHeap.peek() >= K ? answer : -1;
}

solution([1, 2, 3, 9, 10, 12, 15], 7)