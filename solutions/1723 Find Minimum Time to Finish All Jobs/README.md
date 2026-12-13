# [1723. 完成所有工作的最短时间 (Find Minimum Time to Finish All Jobs)](https://leetcode.cn/problems/find-minimum-time-to-finish-all-jobs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-time-to-finish-all-jobs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/description/) · [源码文件](./1723%20Find%20Minimum%20Time%20to%20Finish%20All%20Jobs.js)

## 题目描述

<p>给你一个整数数组 <code>jobs</code> ，其中 <code>jobs[i]</code> 是完成第 <code>i</code> 项工作要花费的时间。</p>

<p>请你将这些工作分配给 <code>k</code> 位工人。所有工作都应该分配给工人，且每项工作只能分配给一位工人。工人的 <strong>工作时间</strong> 是完成分配给他们的所有工作花费时间的总和。请你设计一套最佳的工作分配方案，使工人的 <strong>最大工作时间</strong> 得以 <strong>最小化</strong> 。</p>

<p>返回分配方案中尽可能 <strong>最小</strong> 的 <strong>最大工作时间</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>jobs = [3,2,3], k = 3
<strong>输出：</strong>3
<strong>解释：</strong>给每位工人分配一项工作，最大工作时间是 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>jobs = [1,2,4,7,8], k = 2
<strong>输出：</strong>11
<strong>解释：</strong>按下述方式分配工作：
1 号工人：1、2、8（工作时间 = 1 + 2 + 8 = 11）
2 号工人：4、7（工作时间 = 4 + 7 = 11）
最大工作时间是 11 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= k <= jobs.length <= 12</code></li>
	<li><code>1 <= jobs[i] <= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 剪枝

> **思考**
>
> 把工作分给 $k$ 个工人，最小化最大工作量。工作数很小，可搜索分配，但朴素 $k^n$ 过大。
>
> 当前最大工作量一旦不小于已知答案即可剪枝。先分配耗时更长的工作，能更早触发该剪枝。
>
> 将 $\textit{jobs}$ 降序排列后 DFS：尝试放入每个工人，回溯；若某工人当前为空则不必再试后续空工人，避免对称重复。

本题与 [2305. 公平分发饼干](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2305.Fair%20Distribution%20of%20Cookies/README.md) 基本一致，不同的地方仅在于 $k$ 值的大小。

剪枝优化：优化分配花费时间较大的工作，因此可以先对 $\textit{jobs}$ 按照降序排列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Assign jobs to $k$ workers and minimize the maximum load. The job count is small enough to search, but naive $k^n$ is too large.
>
> Abandon a branch once the current max load is already no better than the recorded answer. Assigning longer jobs first triggers that prune sooner.
>
> Sort $\textit{jobs}$ descending and DFS into each worker, then undo. If a worker is still empty, skip later empty workers to cut symmetric assignments.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入工作耗时 jobs 与工人数 k"]) --> A["将 jobs 降序排列，初始化工人耗时数组与 result = ∞"]
    A --> B["从第 0 项工作开始 DFS 分配"]
    B --> C{"当前最大工作量 ≥ result?"}
    C -->|"是"| D["剪枝返回"]
    C -->|"否"| E{"所有工作均已分配?"}
    E -->|"是"| F["更新最优解 result = maxTime"]
    E -->|"否"| G["尝试分配给各工人（连续空工人只试第一个）并递归"]
    G --> B
    F --> Z(["搜索结束，返回 result"])
```

## 代码实现 / Implementation

> 源码：[1723 Find Minimum Time to Finish All Jobs.js](./1723%20Find%20Minimum%20Time%20to%20Finish%20All%20Jobs.js)

```javascript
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
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1723](https://leetcode.cn/problems/find-minimum-time-to-finish-all-jobs/description/) · [LeetCode #1723](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/description/)。
