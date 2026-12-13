/**
 * @desc see:https://leetcode.com/problems/maximum-students-on-a-single-bench/description/
 */

function maxStudentsOnBench(students) {
    const d = new Map();
    for (const [studentId, benchId] of students){
        if (!d.has(benchId)) {
            d.set(benchId, new Set());
        }
        d.get(benchId)?.add(studentId);
    }
    let ans = 0;
    for (const s of d.values()){
        ans = Math.max(ans, s.size);
    }
    return ans;
}
