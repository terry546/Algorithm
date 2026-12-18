//Leo는 모든 음식의 스코빌 지수가 K 이상이 될 때까지 반복하여 섞습니다.
//Leo가 가진 음식의 스코빌 지수를 담은 배열 scoville과 원하는 스코빌 지수 K가 주어질 때, 모든 음식의 스코빌 지수를 K 이상으로 만들기 위해 섞어야 하는 최소 횟수를 return 하도록 solution 함수를 작성해주세요.
//합계 = 가장 맵지않은 수 + (두번째로 맵지않은 수*2) 값을 구해서 배열에 앞에 넣어줘야 한다

//1 첫번째 맵지않은 수 구하기
//2 두번쨰 맵지않은 수 구하기
//3 스코빌 지수를 K 이상으로 만들기 위해 섞어야 하는 최소 횟수를 return 하도록 solution 함수를 작성해주세요.


function solution(scoville, K) {
    let answer = 0; // 섞은 횟수

    // 먼저 작은 순서대로 정렬
    scoville.sort((a, b) => a - b);

    // 배열의 길이가 매번 1씩 줄어들므로, 처음 길이를 미리 저장해 둠
    let maxCount = scoville.length - 1;

    for (let i = 0; i < maxCount; i++) {
        // 가장 작은 값이 이미 K 이상이면 더 섞을 필요 없으므로 반복 중단!
        if (scoville[0] >= K) {
            break;
        }

        let min1 = scoville.shift(); // 1번째로 작은 값 꺼내기
        let min2 = scoville.shift(); // 2번째로 작은 값 꺼내기

        let sum = min1 + (min2 * 2); // 섞기
        scoville.push(sum);          // 섞은 음식을 배열에 다시 넣기
        scoville.sort((a, b) => a - b); // 다시 작은 순 정렬

        answer++; // 섞은 횟수 1 증가
    }

    // 다 섞었는데도 가장 작은 값이 K 미만이면 -1
    if (scoville[0] < K) {
        return -1;
    }

    return answer;
}

console.log(solution([1, 2, 3, 9, 10, 12], 7)); // 출력: 2