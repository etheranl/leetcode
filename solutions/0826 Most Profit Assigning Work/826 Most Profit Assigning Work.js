/**
 * @desc see:https://leetcode.com/problems/most-profit-assigning-work/description/
 */

/**
 * @param {number[]} difficulty
 * @param {number[]} profit
 * @param {number[]} worker
 * @return {number}
 */
function maxProfitAssignment(difficulty, profit, worker) {
    const n = profit.length;
    worker.sort((a, b)=>a - b);
    const jobs = Array.from({
        length: n
    }, (_, i)=>[
            difficulty[i],
            profit[i]
        ]);
    jobs.sort((a, b)=>a[0] - b[0]);
    let [ans, mx, i] = [
        0,
        0,
        0
    ];
    for (const w of worker){
        while(i < n && jobs[i][0] <= w){
            mx = Math.max(mx, jobs[i++][1]);
        }
        ans += mx;
    }
    return ans;
}
