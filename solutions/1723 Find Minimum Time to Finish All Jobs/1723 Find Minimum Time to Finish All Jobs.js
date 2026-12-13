/**
 * @desc see:https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/description/
 */

/**
 * @param {number[]} jobs
 * @param {number} k
 * @return {number}
 */
var minimumTimeRequired = function(jobs, k) {
  const n = jobs.length;
  const workerTimes = new Array(k).fill(0);
  let result = Infinity;

  jobs.sort((a, b) => b - a);
  backtrack(0, 0);

  return result;

  function backtrack(jobIndex, maxTime) {
    if (jobIndex === n) {
      result = Math.min(result, maxTime);
      return;
    }

    if (maxTime >= result) return;

    for (let i = 0; i < k; i++) {
      if (workerTimes[i] + jobs[jobIndex] >= result) continue;

      workerTimes[i] += jobs[jobIndex];
      backtrack(jobIndex + 1, Math.max(maxTime, workerTimes[i]));
      workerTimes[i] -= jobs[jobIndex];

      if (workerTimes[i] === 0) break;
    }
  }
};
