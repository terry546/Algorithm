
function solution(numbers) {
    var sum = 0;

    // for (i = 0; i < numbers.length; i++) {
    //     sum += numbers[i]
    //     console.log(sum)
    // }

    for (const value of numbers) {
        sum += value
    }
    console.log(sum)

    // var answer = sum / numbers.length;
    // console.log(answer)

    var answer = sum / numbers.length;
    console.log(answer)
    return answer;
}

solution([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);