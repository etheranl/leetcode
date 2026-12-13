/**
 * @desc see:https://leetcode.com/problems/generate-circular-array-values/description/
 */

function* cycleGenerator(arr, startIndex) {
    const n = arr.length;
    while(true){
        const jump = yield arr[startIndex];
        startIndex = ((startIndex + jump) % n + n) % n;
    }
}
