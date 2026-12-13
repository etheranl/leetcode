# [1335. 工作计划的最低难度 (Minimum Difficulty of a Job Schedule)](https://leetcode.cn/problems/minimum-difficulty-of-a-job-schedule/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-difficulty-of-a-job-schedule/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/description/) | 源码：[JavaScript](./1335%20Minimum%20Difficulty%20of%20a%20Job%20Schedule.js) · [Go](./1335%20Minimum%20Difficulty%20of%20a%20Job%20Schedule.go) · [Rust](./1335%20Minimum%20Difficulty%20of%20a%20Job%20Schedule.rs)

## 题目描述

<p>你需要制定一份&nbsp;<code>d</code>&nbsp;天的工作计划表。工作之间存在依赖，要想执行第&nbsp;<code>i</code>&nbsp;项工作，你必须完成全部&nbsp;<code>j</code>&nbsp;项工作（&nbsp;<code>0 &lt;= j &lt; i</code>）。</p>

<p>你每天 <strong>至少</strong>&nbsp;需要完成一项任务。工作计划的总难度是这&nbsp;<code>d</code>&nbsp;天每一天的难度之和，而一天的工作难度是当天应该完成工作的最大难度。</p>

<p>给你一个整数数组&nbsp;<code>jobDifficulty</code>&nbsp;和一个整数&nbsp;<code>d</code>，分别代表工作难度和需要计划的天数。第&nbsp;<code>i</code>&nbsp;项工作的难度是&nbsp;<code>jobDifficulty[i]</code>。</p>

<p>返回整个工作计划的 <strong>最小难度</strong> 。如果无法制定工作计划，则返回&nbsp;<strong>-1&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/untitled.png" style="height: 304px; width: 365px;"></p>

<pre><strong>输入：</strong>jobDifficulty = [6,5,4,3,2,1], d = 2
<strong>输出：</strong>7
<strong>解释：</strong>第一天，您可以完成前 5 项工作，总难度 = 6.
第二天，您可以完成最后一项工作，总难度 = 1.
计划表的难度 = 6 + 1 = 7 
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>jobDifficulty = [9,9,9], d = 4
<strong>输出：</strong>-1
<strong>解释：</strong>就算你每天完成一项工作，仍然有一天是空闲的，你无法制定一份能够满足既定工作时间的计划表。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>jobDifficulty = [1,1,1], d = 3
<strong>输出：</strong>3
<strong>解释：</strong>工作计划为每天一项工作，总难度为 3 。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>jobDifficulty = [7,1,7,1,7,1], d = 3
<strong>输出：</strong>15
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>jobDifficulty = [11,111,22,222,33,333,44,444], d = 6
<strong>输出：</strong>843
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= jobDifficulty.length &lt;= 300</code></li>
	<li><code>0 &lt;=&nbsp;jobDifficulty[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= d &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 把工作序列切成 $d$ 段，每段难度为段内最大值，总和尽量小。工作不可重排， $n \le 300$、 $d \le 10$，枚举切分点仍过多。前 $i$ 份工作用 $j$ 天的最优只依赖「最后一天做完 $[k..i]$」。
>
> 令 $f[i][j]$ 为该最优。倒序枚举 $k$ 时可同步维护段内最大值，转移到 $f[k-1][j-1]$。工作数不足天数则无解。

我们定义 $f[i][j]$ 表示完成前 $i$ 项工作，且一共用了 $j$ 天的最小难度。初始时 $f[0][0] = 0$，其余 $f[i][j]$ 均为 $\infty$。

考虑第 $j$ 天的工作安排，我们可以枚举第 $j$ 天完成的工作 $[k,..i]$，那么有状态转移方程：

$$
f[i][j] = \min_{k \in [1,i]} \{f[k-1][j-1] + \max_{k \leq t \leq i} \{\textit{jobDifficulty}[t-1]\}\}
$$

最终答案即为 $f[n][d]$。

时间复杂度 $O(n^2d)$，空间复杂度 $O(nd)$。其中 $n$ 和 $d$ 分别为工作数量和需要计划的天数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Split the job sequence into $d$ contiguous days; a day's difficulty is its max job, and the total should be minimal. Jobs stay in order. $n \le 300$, $d \le 10$ still forbids enumerating all cuts. The best way to finish $i$ jobs in $j$ days depends only on the last day covering $[k..i]$.
>
> $f[i][j]$ stores that optimum. Enumerating $k$ backward maintains the segment max and transitions from $f[k-1][j-1]$. Fewer jobs than days is impossible.

We define $f[i][j]$ as the minimum difficulty to finish the first $i$ jobs within $j$ days. Initially $f[0][0] = 0$, and all other $f[i][j]$ are $\infty$.

For the $j$-th day, we can choose to finish jobs $[k,..i]$ on this day. Therefore, we have the following state transition equation:

$$
f[i][j] = \min_{k \in [1,i]} \{f[k-1][j-1] + \max_{k \leq t \leq i} \{\textit{jobDifficulty}[t]\}\}
$$

The final answer is $f[n][d]$.

The time complexity is $O(n^2d)$, and the space complexity is $O(nd)$, where $n$ and $d$ are the number of jobs and the number of days respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入工作难度 jobDifficulty 与天数 d"]) --> A{"工作数 n 小于天数 d?"}
    A -->|"是"| B(["无法每天至少一项, 返回 -1"])
    A -->|"否"| C["定义 f[i][j] 为前 i 项用 j 天的最小难度"]
    C --> D["枚举天数 j 与结尾工作 i"]
    D --> E["倒序枚举最后一天起点 k 并维护段内最大值 mx"]
    E --> F["状态转移 f[i][j] = min(f[k-1][j-1] + mx)"]
    F --> Z(["返回 f[n][d]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1335 Minimum Difficulty of a Job Schedule.js](./1335%20Minimum%20Difficulty%20of%20a%20Job%20Schedule.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/description/
 */

/**
 * @param {number[]} jobDifficulty
 * @param {number} d
 * @return {number}
 */
function minDifficulty(jobDifficulty, d) {
    const n = jobDifficulty.length;
    const inf = 1 << 30;
    const f = new Array(n + 1).fill(0).map(()=>new Array(d + 1).fill(inf));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= Math.min(d, i); ++j){
            let mx = 0;
            for(let k = i; k > 0; --k){
                mx = Math.max(mx, jobDifficulty[k - 1]);
                f[i][j] = Math.min(f[i][j], f[k - 1][j - 1] + mx);
            }
        }
    }
    return f[n][d] < inf ? f[n][d] : -1;
}
```

### Go

> 源码：[1335 Minimum Difficulty of a Job Schedule.go](./1335%20Minimum%20Difficulty%20of%20a%20Job%20Schedule.go)

```go
// @desc see:https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/description/

func minDifficulty(jobDifficulty []int, d int) int {
	n := len(jobDifficulty)
	f := make([][]int, n+1)
	const inf = 1 << 30
	for i := range f {
		f[i] = make([]int, d+1)
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	f[0][0] = 0
	for i := 1; i <= n; i++ {
		for j := 1; j <= min(d, i); j++ {
			mx := 0
			for k := i; k > 0; k-- {
				mx = max(mx, jobDifficulty[k-1])
				f[i][j] = min(f[i][j], f[k-1][j-1]+mx)
			}
		}
	}
	if f[n][d] == inf {
		return -1
	}
	return f[n][d]
}
```

### Rust

> 源码：[1335 Minimum Difficulty of a Job Schedule.rs](./1335%20Minimum%20Difficulty%20of%20a%20Job%20Schedule.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/description/

// See <https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/discuss/490316/JavaC%2B%2BPython3-DP-O(nd)-Solution>.

use std::mem;

impl Solution {
    pub fn min_difficulty(job_difficulty: Vec<i32>, d: i32) -> i32 {
        let n = job_difficulty.len();
        let d = d as usize;

        if n < d {
            -1
        } else {
            let mut buffer = vec![0; n * 2];
            let (mut cache, mut temp) = buffer.split_at_mut(n);
            let mut max = 0;

            for (target, &difficulty) in cache.iter_mut().zip(&job_difficulty) {
                max = max.max(difficulty);
                *target = max;
            }

            let mut stack = Vec::new();

            for start in 1..d {
                for (i, (&prev, &value)) in (start..).zip(cache[start - 1..].iter().zip(&job_difficulty[start..])) {
                    let mut min = prev + value;

                    while let Some(&j) = stack.last() {
                        let left_difficulty = job_difficulty[j];
                        let left_cost = temp[j];

                        if left_difficulty <= value {
                            min = min.min(left_cost + (value - left_difficulty));

                            stack.pop();
                        } else {
                            min = min.min(left_cost);

                            break;
                        }
                    }

                    stack.push(i);
                    temp[i] = min;
                }

                stack.clear();
                mem::swap(&mut cache, &mut temp);
            }

            *cache.last().unwrap()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1335](https://leetcode.cn/problems/minimum-difficulty-of-a-job-schedule/description/) · [LeetCode #1335](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/description/)。
