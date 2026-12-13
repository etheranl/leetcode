# [1235. 规划兼职工作 (Maximum Profit in Job Scheduling)](https://leetcode.cn/problems/maximum-profit-in-job-scheduling/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-profit-in-job-scheduling/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-profit-in-job-scheduling/description/) | 源码：[JavaScript](./1235%20Maximum%20Profit%20in%20Job%20Scheduling.js) · [Go](./1235%20Maximum%20Profit%20in%20Job%20Scheduling.go) · [Rust](./1235%20Maximum%20Profit%20in%20Job%20Scheduling.rs)

## 题目描述

<p>你打算利用空闲时间来做兼职工作赚些零花钱。</p>

<p>这里有&nbsp;<code>n</code>&nbsp;份兼职工作，每份工作预计从&nbsp;<code>startTime[i]</code>&nbsp;开始到&nbsp;<code>endTime[i]</code>&nbsp;结束，报酬为&nbsp;<code>profit[i]</code>。</p>

<p>给你一份兼职工作表，包含开始时间&nbsp;<code>startTime</code>，结束时间&nbsp;<code>endTime</code>&nbsp;和预计报酬&nbsp;<code>profit</code>&nbsp;三个数组，请你计算并返回可以获得的最大报酬。</p>

<p>注意，时间上出现重叠的 2 份工作不能同时进行。</p>

<p>如果你选择的工作在时间&nbsp;<code>X</code>&nbsp;结束，那么你可以立刻进行在时间&nbsp;<code>X</code>&nbsp;开始的下一份工作。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample1_1584.png" style="width: 300px;" /></strong></p>

<pre>
<strong>输入：</strong>startTime = [1,2,3,3], endTime = [3,4,5,6], profit = [50,10,40,70]
<strong>输出：</strong>120
<strong>解释：
</strong>我们选出第 1 份和第 4 份工作， 
时间范围是 [1-3]+[3-6]，共获得报酬 120 = 50 + 70。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample22_1584.png" style="height: 112px; width: 600px;" /> </strong></p>

<pre>
<strong>输入：</strong>startTime = [1,2,3,4,6], endTime = [3,5,10,6,9], profit = [20,20,100,70,60]
<strong>输出：</strong>150
<strong>解释：
</strong>我们选择第 1，4，5 份工作。 
共获得报酬 150 = 20 + 70 + 60。
</pre>

<p><strong class="example">示例 3：</strong></p>

<p><strong><img alt="" src="./images/sample3_1584.png" style="height: 112px; width: 400px;" /></strong></p>

<pre>
<strong>输入：</strong>startTime = [1,1,1], endTime = [2,3,4], profit = [5,6,4]
<strong>输出：</strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= startTime.length == endTime.length ==&nbsp;profit.length&nbsp;&lt;= 5 * 10^4</code></li>
	<li><code>1 &lt;=&nbsp;startTime[i] &lt;&nbsp;endTime[i] &lt;= 10^9</code></li>
	<li><code>1 &lt;=&nbsp;profit[i] &lt;= 10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 二分查找

> **思考**
>
> 工作区间不可重叠， $n \le 5\times 10^4$，按时间枚举子集不可行。做到第 $i$ 份与否只影响其后开始时间不早于其结束时间的工作。
>
> 按开始时间排序后， $\textit{dfs}(i)$ 在「跳过 $i$」与「做 $i$ 再跳到第一份 $\textit{start}\ge \textit{end}_i$ 的工作」之间取大。后者的下标用二分在有序开始时间上查找。记忆化使每个 $i$ 只算一次。

我们先将工作按照开始时间从小到大排序，然后设计一个函数 $\textit{dfs}(i)$ 表示从第 $i$ 份工作开始，可以获得的最大报酬。答案即为 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

对于第 $i$ 份工作，我们可以选择做，也可以选择不做。如果不做，最大报酬就是 $\textit{dfs}(i + 1)$；如果做，我们可以通过二分查找，找到在第 $i$ 份工作结束时间之后开始的第一份工作，记为 $j$，那么最大报酬就是 $\textit{profit}[i] + \textit{dfs}(j)$。取两者的较大值即可。即：

$$
\textit{dfs}(i)=\max(\textit{dfs}(i+1),\textit{profit}[i]+\textit{dfs}(j))
$$

其中 $j$ 是满足 $\textit{startTime}[j] \ge \textit{endTime}[i]$ 的最小的下标。

此过程中，我们可以使用记忆化搜索，将每个状态的答案保存下来，避免重复计算。

时间复杂度 $O(n \log n)$。其中 $n$ 是工作的数量。

## Solution Explanation (English)

### Solution 1: Memoization Search + Binary Search

> **Thinking**
>
> Jobs must not overlap. $n \le 5\times 10^4$ rules out subset search. Whether we take job $i$ only affects jobs that start no earlier than its end.
>
> After sorting by start, $\textit{dfs}(i)$ takes the better of skipping $i$ and taking $i$ then jumping to the first job with $\textit{start}\ge \textit{end}_i$. That index is a binary search on the sorted starts. Memoization evaluates each $i$ once.

First, we sort the jobs by start time in ascending order, then design a function $\textit{dfs}(i)$ to represent the maximum profit that can be obtained starting from the $i$-th job. The answer is $\textit{dfs}(0)$.

The calculation process of function $\textit{dfs}(i)$ is as follows:

For the $i$-th job, we can choose to do it or not. If we don't do it, the maximum profit is $\textit{dfs}(i + 1)$; if we do it, we can use binary search to find the first job that starts after the end time of the $i$-th job, denoted as $j$, then the maximum profit is $\textit{profit}[i] + \textit{dfs}(j)$. We take the larger of the two. That is:

$$
\textit{dfs}(i)=\max(\textit{dfs}(i+1),\textit{profit}[i]+\textit{dfs}(j))
$$

Where $j$ is the smallest index that satisfies $\textit{startTime}[j] \ge \textit{endTime}[i]$.

In this process, we can use memoization search to save the answer of each state to avoid repeated calculations.

The time complexity is $O(n \log n)$, where $n$ is the number of jobs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startTime, endTime 与 profit"]) --> A["按开始时间对兼职工作升序排序"]
    A --> B["定义记忆化搜索 dfs(i) 求第 i 份起最大收益"]
    B --> C["二分查找首份开始时间 ≥ endTime[i] 的工作 j"]
    C --> D["比较跳过 i 的 dfs(i+1) 与选 i 的 profit[i]+dfs(j)"]
    D --> E["取较大值写入缓存 f[i]"]
    E --> Z(["返回 dfs(0) 最大总报酬"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1235 Maximum Profit in Job Scheduling.js](./1235%20Maximum%20Profit%20in%20Job%20Scheduling.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-profit-in-job-scheduling/description/
 */

/**
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @param {number[]} profit
 * @return {number}
 */
function jobScheduling(startTime, endTime, profit) {
    const n = startTime.length;
    const f = new Array(n).fill(0);
    const idx = new Array(n).fill(0).map((_, i)=>i);
    idx.sort((i, j)=>startTime[i] - startTime[j]);
    const search = (x)=>{
        let l = 0;
        let r = n;
        while(l < r){
            const mid = l + r >> 1;
            if (startTime[idx[mid]] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i] !== 0) {
            return f[i];
        }
        const j = search(endTime[idx[i]]);
        return f[i] = Math.max(dfs(i + 1), dfs(j) + profit[idx[i]]);
    };
    return dfs(0);
}
```

### Go

> 源码：[1235 Maximum Profit in Job Scheduling.go](./1235%20Maximum%20Profit%20in%20Job%20Scheduling.go)

```go
// @desc see:https://leetcode.com/problems/maximum-profit-in-job-scheduling/description/

func jobScheduling(startTime []int, endTime []int, profit []int) int {
	n := len(profit)
	type tuple struct{ s, e, p int }
	jobs := make([]tuple, n)
	for i, p := range profit {
		jobs[i] = tuple{startTime[i], endTime[i], p}
	}
	sort.Slice(jobs, func(i, j int) bool { return jobs[i].s < jobs[j].s })
	f := make([]int, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if f[i] != 0 {
			return f[i]
		}
		j := sort.Search(n, func(j int) bool { return jobs[j].s >= jobs[i].e })
		ans := max(dfs(i+1), jobs[i].p+dfs(j))
		f[i] = ans
		return ans
	}
	return dfs(0)
}
```

### Rust

> 源码：[1235 Maximum Profit in Job Scheduling.rs](./1235%20Maximum%20Profit%20in%20Job%20Scheduling.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-profit-in-job-scheduling/description/

impl Solution {
    pub fn job_scheduling(start_time: Vec<i32>, end_time: Vec<i32>, profit: Vec<i32>) -> i32 {
        let n = start_time.len();
        let mut events = Vec::with_capacity(n * 2);

        for (i, (start, end)) in (0_u16..).zip(start_time.into_iter().zip(end_time)) {
            events.extend([(start.cast_unsigned() * 2 + 1, i), (end.cast_unsigned() * 2, i)]);
        }

        events.sort_unstable_by_key(|&(key, _)| key);

        let mut cache = vec![0_u32; n];
        let mut max_profit = 0;

        for (position, i) in events {
            let i = usize::from(i);

            if position % 2 == 0 {
                max_profit = max_profit.max(cache[i]);
            } else {
                cache[i] = max_profit + profit[i].cast_unsigned();
            }
        }

        max_profit.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1235](https://leetcode.cn/problems/maximum-profit-in-job-scheduling/description/) · [LeetCode #1235](https://leetcode.com/problems/maximum-profit-in-job-scheduling/description/)。
