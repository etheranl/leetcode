/**
 * @desc see:https://leetcode.com/problems/design-exam-scores-tracker/description/
 */

class ExamTracker {
    times = [
        0
    ];
    pre = [
        0
    ];
    constructor(){}
    record(time, score) {
        this.times.push(time);
        this.pre.push(this.pre.at(-1) + score);
    }
    totalScore(startTime, endTime) {
        const l = _sortedIndex(this.times, startTime) - 1;
        const r = _sortedIndex(this.times, endTime + 1) - 1;
        return this.pre[r] - this.pre[l];
    }
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
