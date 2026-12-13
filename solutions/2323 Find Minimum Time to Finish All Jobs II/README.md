# [2323. 完成所有工作的最短时间 II (Find Minimum Time to Finish All Jobs II) 🔒](https://leetcode.cn/problems/find-minimum-time-to-finish-all-jobs-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-time-to-finish-all-jobs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs-ii/description/) | 源码：[JavaScript](./2323%20Find%20Minimum%20Time%20to%20Finish%20All%20Jobs%20II.js) · [Go](./2323%20Find%20Minimum%20Time%20to%20Finish%20All%20Jobs%20II.go) · [Rust](./2323%20Find%20Minimum%20Time%20to%20Finish%20All%20Jobs%20II.rs)

## 题目描述

<p>给你两个 <b>下标从 0 开始&nbsp;</b>的整数数组 <code>jobs</code> 和&nbsp;<strong>相等&nbsp;</strong>长度的 <code>workers</code> ，其中&nbsp;<code>jobs[i]</code>是完成第 <code>i</code> 个工作所需的时间，<code>workers[j]</code>&nbsp;是第 <code>j</code> 个工人每天可以工作的时间。</p>

<p>每项工作都应该 <strong>正好</strong> 分配给一个工人，这样每个工人就&nbsp;<strong>只能&nbsp;</strong>完成一项工作。</p>

<p>返回<em>分配后完成所有作业所需的最少天数。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> jobs = [5,2,4], workers = [1,7,5]
<strong>输出:</strong> 2
<strong>解释:</strong>
- 把第 2 个工人分配到第 0 个工作。他们花了 1 天时间完成这项工作。
- 把第 0 个工人分配到第 1 个工作。他们花了 2 天时间完成这项工作。
- 把第 1 个工人分配到第 2 个工作。他们花了 1 天时间完成这项工作。
所有工作完成需要 2 天，因此返回 2。
可以证明 2 天是最少需要的天数。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> jobs = [3,18,15,9], workers = [6,5,1,3]
<strong>输出:</strong> 3
<strong>解释:</strong>
- 把第 2 个工人分配到第 0 个工作。他花了 3 天时间完成这项工作。
- 把第 0 个工人分配到第 1 个工作。他花了 3 天时间完成这项工作。
- 把第 1 个工人分配到第 2 个工作。他花了 3 天时间完成这项工作。
- 把第 3 个工人分配到第 3 个工作。他花了 3 天时间完成这项工作。
完成所有工作需要 3 天，因此返回 3。
可以证明，3 天是最少需要的天数。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == jobs.length == workers.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= jobs[i], workers[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每人恰好一份工作，完成时间为 $\lceil \textit{jobs}_i / \textit{workers}_j \rceil$ 的最大值。人数与工作数相同，关键在匹配方式。
>
> 较大工作配较慢工人会抬高最大值。将两边同时排序后按下标配对，相当于让更强工人承担更重工作，再取向上取整后的最大值。

为了使得完成所有工作所需的最少天数尽可能小，我们可以尽量让工作时间较长的工人去完成工作时间较长的工作。

因此，我们可以先对 $\textit{jobs}$ 和 $\textit{workers}$ 进行排序，然后依次将工作分配给对应下标的工人，求最大的工作时间和工人时间的比值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为工作数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Each worker takes exactly one job; the time is the max of $\lceil \textit{jobs}_i / \textit{workers}_j \rceil$. Counts are equal, so only the matching matters.
>
> Pairing a heavy job with a slow worker raises the maximum. Sort both arrays and match by index so stronger workers take heavier jobs, then take the max of the ceilings.

To minimize the number of days required to complete all jobs, we can try to assign longer jobs to workers who can work longer hours.

Therefore, we can first sort $\textit{jobs}$ and $\textit{workers}$, then assign jobs to workers based on their indices. Finally, we calculate the maximum ratio of job time to worker time.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of jobs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 jobs 与 workers"]) --> A["分别对 jobs 和 workers 升序排序"]
    A --> B["初始化 ans = 0, 按下标 i 配对"]
    B --> C["更新 ans = max(ans, 向上取整(jobs[i] / workers[i]))"]
    C -->|"下一对"| B
    C -->|"配对结束"| Z(["返回最短天数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2323 Find Minimum Time to Finish All Jobs II.js](./2323%20Find%20Minimum%20Time%20to%20Finish%20All%20Jobs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs-ii/description/
 */

/**
 * @param {number[]} jobs
 * @param {number[]} workers
 * @return {number}
 */
var minimumTime = function (jobs, workers) {
    jobs.sort((a, b) => a - b);
    workers.sort((a, b) => a - b);
    let ans = 0;
    const n = jobs.length;
    for (let i = 0; i < n; ++i) {
        ans = Math.max(ans, Math.ceil(jobs[i] / workers[i]));
    }
    return ans;
};
```

### Go

> 源码：[2323 Find Minimum Time to Finish All Jobs II.go](./2323%20Find%20Minimum%20Time%20to%20Finish%20All%20Jobs%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs-ii/description/

func minimumTime(jobs []int, workers []int) (ans int) {
	sort.Ints(jobs)
	sort.Ints(workers)
	for i, a := range jobs {
		b := workers[i]
		ans = max(ans, (a+b-1)/b)
	}
	return
}
```

### Rust

> 源码：[2323 Find Minimum Time to Finish All Jobs II.rs](./2323%20Find%20Minimum%20Time%20to%20Finish%20All%20Jobs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs-ii/description/

impl Solution {
    pub fn minimum_time(mut jobs: Vec<i32>, mut workers: Vec<i32>) -> i32 {
        jobs.sort();
        workers.sort();
        jobs.iter()
            .zip(workers.iter())
            .map(|(a, b)| (a + b - 1) / b)
            .max()
            .unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2323](https://leetcode.cn/problems/find-minimum-time-to-finish-all-jobs-ii/description/) · [LeetCode #2323](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs-ii/description/)。
