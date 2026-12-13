/**
 * @desc see:https://leetcode.com/problems/meeting-rooms-ii/description/
 */

function minMeetingRooms(intervals) {
    const m = Math.max(...intervals.map(([_, r])=>r));
    const d = Array(m + 1).fill(0);
    for (const [l, r] of intervals){
        d[l]++;
        d[r]--;
    }
    let [ans, s] = [
        0,
        0
    ];
    for (const v of d){
        s += v;
        ans = Math.max(ans, s);
    }
    return ans;
}
