/**
 * @desc see:https://leetcode.com/problems/maximum-team-size-with-overlapping-intervals/description/
 */

function maximumTeamSize(startTime, endTime) {
    const n = startTime.length;
    const intervals = Array.from({
        length: n
    }, (_, i)=>[
            startTime[i],
            endTime[i]
        ]);
    startTime.sort((a, b)=>a - b);
    endTime.sort((a, b)=>a - b);
    let ans = 0;
    for (const [l, r] of intervals){
        const i = search(endTime, l - 1);
        const j = search(startTime, r);
        ans = Math.max(ans, j - i);
    }
    return ans;
}
function search(arr, x) {
    let l = 0;
    let r = arr.length;
    while(l < r){
        const mid = l + r >> 1;
        if (arr[mid] > x) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
