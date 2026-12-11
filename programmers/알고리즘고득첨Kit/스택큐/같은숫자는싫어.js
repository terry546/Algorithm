function solution(arr) {
    var answer = [];

    //현제 배열길이 값이 다음 배열에 값과 같으면 입력을 하지 않는다

    for (i = 0; i < arr.length; i++) {
        if (arr[i] !== arr[i + 1]) {
            answer.push(arr[i])
            console.log(answer)
        }
    }

    return answer;
}

solution([1, 1, 3, 3, 0, 1, 1])