/**
 * @desc see:https://leetcode.com/problems/employee-free-time/description/
 */

function employeeFreeTime(schedule) {
    const intervals = [];
    for (const e of schedule){
        intervals.push(...e);
    }
    intervals.sort((a, b)=>a.start === b.start ? a.end - b.end : a.start - b.start);
    const merged = [
        intervals[0]
    ];
    for(let i = 1; i < intervals.length; ++i){
        const last = merged[merged.length - 1];
        const cur = intervals[i];
        if (last.end < cur.start) {
            merged.push(cur);
        } else {
            last.end = Math.max(last.end, cur.end);
        }
    }
    const ans = [];
    for(let i = 1; i < merged.length; ++i){
        const a = merged[i - 1];
        const b = merged[i];
        ans.push(new Interval(a.end, b.start));
    }
    return ans;
}
