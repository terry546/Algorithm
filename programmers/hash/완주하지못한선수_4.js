function solution(participant, completion) {
    var answer = '';
    let map = new Map();

    // 중복 이름 확인
    for (i = 0; i < participant.length; i++) {
        let name = participant[i]
        let count = map.get(participant[i])
        if (map.has(name) === true) {
            map.set(name, count + 1)
        } else {
            map.set(name, 1)
            console.log(map)
        }
    }

    //완주자 확인
    for (i = 0; i < completion.length; i++) {
        let name = completion[i]
        let count = map.get(completion[i])
        map.set(name, count - 1)
        console.log(map)
    }

    //미완주자 확인
    for (i = 0; i < participant.length; i++) {
        let name = participant[i]
        let count = map.get(participant[i])
        if (count == 1) {
            console.log(name)
            return answer = name
        }
    }


    return answer;
}

solution(["marina", "josipa", "nikola", "vinko", "filipa"], ["josipa", "filipa", "marina", "nikola"])