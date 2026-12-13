# [1986. 完成任务的最少工作时间段 (Minimum Number of Work Sessions to Finish the Tasks)](https://leetcode.cn/problems/minimum-number-of-work-sessions-to-finish-the-tasks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-work-sessions-to-finish-the-tasks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/description/) | 源码：[JavaScript](./1986%20Minimum%20Number%20of%20Work%20Sessions%20to%20Finish%20the%20Tasks.js) · [Go](./1986%20Minimum%20Number%20of%20Work%20Sessions%20to%20Finish%20the%20Tasks.go) · [Rust](./1986%20Minimum%20Number%20of%20Work%20Sessions%20to%20Finish%20the%20Tasks.rs)

## 题目描述

<p>你被安排了 <code>n</code>&nbsp;个任务。任务需要花费的时间用长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>tasks</code>&nbsp;表示，第 <code>i</code>&nbsp;个任务需要花费&nbsp;<code>tasks[i]</code>&nbsp;小时完成。一个 <strong>工作时间段</strong>&nbsp;中，你可以 <strong>至多</strong>&nbsp;连续工作&nbsp;<code>sessionTime</code>&nbsp;个小时，然后休息一会儿。</p>

<p>你需要按照如下条件完成给定任务：</p>

<ul>
	<li>如果你在某一个时间段开始一个任务，你需要在 <strong>同一个</strong>&nbsp;时间段完成它。</li>
	<li>完成一个任务后，你可以 <strong>立马</strong>&nbsp;开始一个新的任务。</li>
	<li>你可以按 <strong>任意顺序</strong>&nbsp;完成任务。</li>
</ul>

<p>给你&nbsp;<code>tasks</code> 和&nbsp;<code>sessionTime</code>&nbsp;，请你按照上述要求，返回完成所有任务所需要的&nbsp;<strong>最少</strong>&nbsp;数目的&nbsp;<strong>工作时间段</strong>&nbsp;。</p>

<p>测试数据保证&nbsp;<code>sessionTime</code> <strong>大于等于</strong>&nbsp;<code>tasks[i]</code>&nbsp;中的&nbsp;<strong>最大值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>tasks = [1,2,3], sessionTime = 3
<b>输出：</b>2
<b>解释：</b>你可以在两个工作时间段内完成所有任务。
- 第一个工作时间段：完成第一和第二个任务，花费 1 + 2 = 3 小时。
- 第二个工作时间段：完成第三个任务，花费 3 小时。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>tasks = [3,1,3,1,1], sessionTime = 8
<b>输出：</b>2
<b>解释：</b>你可以在两个工作时间段内完成所有任务。
- 第一个工作时间段：完成除了最后一个任务以外的所有任务，花费 3 + 1 + 3 + 1 = 8 小时。
- 第二个工作时间段，完成最后一个任务，花费 1 小时。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>tasks = [1,2,3,4,5], sessionTime = 15
<b>输出：</b>1
<b>解释：</b>你可以在一个工作时间段以内完成所有任务。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == tasks.length</code></li>
	<li><code>1 &lt;= n &lt;= 14</code></li>
	<li><code>1 &lt;= tasks[i] &lt;= 10</code></li>
	<li><code>max(tasks[i]) &lt;= sessionTime &lt;= 15</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划 + 枚举子集

> **思考**
>
> 任务分配到若干容量为 $\textit{sessionTime}$ 的时间段，段数最少。 $n\le 14$，子集 DP 可行。
>
> 先标记哪些子集能装进一段，再枚举状态 $i$ 的子集 $j$：若 $j$ 合法则 $f[i]=\min(f[i\oplus j]+1)$。
>
> 全集的 $f$ 即为最少段数。

我们注意到 $n$ 不超过 $14$，因此，我们可以考虑使用状态压缩动态规划的方法求解本题。

我们用一个长度为 $n$ 的二进制数 $i$ 来表示当前的任务状态，其中 $i$ 的第 $j$ 位为 $1$，当且仅当第 $j$ 个任务被完成。我们用 $f[i]$ 表示完成状态为 $i$ 的所有任务所需要的最少工作时间段数。

我们可以枚举 $i$ 的所有子集 $j$，其中 $j$ 的二进制表示中的每一位都是 $i$ 的二进制表示中对应位的子集，即 $j \subseteq i$。如果 $j$ 对应的任务可以在一个工作时间段内完成，那么我们可以用 $f[i \oplus j] + 1$ 来更新 $f[i]$，其中 $i \oplus j$ 表示 $i$ 和 $j$ 的按位异或。

最终的答案即为 $f[2^n - 1]$。

时间复杂度 $O(n 3^n)$，空间复杂度 $O(2^n)$。其中 $n$ 为任务的数量。

## Solution Explanation (English)

### Solution 1: State Compression Dynamic Programming + Subset Enumeration

> **Thinking**
>
> Tasks must fill sessions of capacity $\textit{sessionTime}$, using as few sessions as possible. $n\le 14$ admits subset DP.
>
> Mark subsets that fit in one session, then for each mask $i$ try every submask $j$: if $j$ is feasible, $f[i]=\min(f[i\oplus j]+1)$.
>
> $f[2^n-1]$ is the session count.

We note that $n$ does not exceed $14$, so we can consider using state compression dynamic programming to solve this problem.

We use a binary number $i$ of length $n$ to represent the current task state, where the $j$-th bit of $i$ is $1$ if and only if the $j$-th task is completed. We use $f[i]$ to represent the minimum number of work sessions needed to complete all tasks with state $i$.

We can enumerate all subsets $j$ of $i$, where each bit of the binary representation of $j$ is a subset of the corresponding bit of the binary representation of $i$, i.e., $j \subseteq i$. If the tasks corresponding to $j$ can be completed in one work session, then we can update $f[i]$ using $f[i \oplus j] + 1$, where $i \oplus j$ represents the bitwise XOR of $i$ and $j$.

The final answer is $f[2^n - 1]$.

The time complexity is $O(n 3^n)$, and the space complexity is $O(2^n)$, where $n$ is the number of tasks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 tasks 与 sessionTime"]) --> A["预处理子集：耗时 ≤ sessionTime 则 ok[i] = true"]
    A --> B["初始化状压 DP：dp[0] = 0，其余为无穷大"]
    B --> C["枚举任务集合状态 mask = 1 到 2^n - 1"]
    C --> D["枚举 mask 的所有非空子集 sub"]
    D --> E{"ok[sub] 为真?"}
    E -->|"是"| F["状态转移 dp[mask] = min(dp[mask], dp[mask ^ sub] + 1)"]
    E -->|"否"| D
    F --> D
    D -->|"子集枚举完"| C
    C -->|"状态枚举完"| Z(["返回全集 dp[(2^n) - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1986 Minimum Number of Work Sessions to Finish the Tasks.js](./1986%20Minimum%20Number%20of%20Work%20Sessions%20to%20Finish%20the%20Tasks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/description/
 */

/**
 * @param {number[]} tasks
 * @param {number} sessionTime
 * @return {number}
 */
function minSessions(tasks, sessionTime) {
    const n = tasks.length;
    const ok = new Array(1 << n).fill(false);
    for(let i = 1; i < 1 << n; ++i){
        let t = 0;
        for(let j = 0; j < n; ++j){
            if ((i >> j & 1) === 1) {
                t += tasks[j];
            }
        }
        ok[i] = t <= sessionTime;
    }
    const f = new Array(1 << n).fill(1 << 30);
    f[0] = 0;
    for(let i = 1; i < 1 << n; ++i){
        for(let j = i; j > 0; j = j - 1 & i){
            if (ok[j]) {
                f[i] = Math.min(f[i], f[i ^ j] + 1);
            }
        }
    }
    return f[(1 << n) - 1];
}
```

### Go

> 源码：[1986 Minimum Number of Work Sessions to Finish the Tasks.go](./1986%20Minimum%20Number%20of%20Work%20Sessions%20to%20Finish%20the%20Tasks.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/description/

func minSessions(tasks []int, sessionTime int) int {
	n := len(tasks)
	ok := make([]bool, 1<<n)
	f := make([]int, 1<<n)
	for i := 1; i < 1<<n; i++ {
		t := 0
		f[i] = 1 << 30
		for j, x := range tasks {
			if i>>j&1 == 1 {
				t += x
			}
		}
		ok[i] = t <= sessionTime
	}
	for i := 1; i < 1<<n; i++ {
		for j := i; j > 0; j = (j - 1) & i {
			if ok[j] {
				f[i] = min(f[i], f[i^j]+1)
			}
		}
	}
	return f[1<<n-1]
}
```

### Rust

> 源码：[1986 Minimum Number of Work Sessions to Finish the Tasks.rs](./1986%20Minimum%20Number%20of%20Work%20Sessions%20to%20Finish%20the%20Tasks.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/description/

impl Solution {
    pub fn min_sessions(tasks: Vec<i32>, session_time: i32) -> i32 {
        let session_time = session_time as u8;
        let total_combinations = 1 << tasks.len();
        let mut cache = vec![(0_u8, 0_u8); total_combinations].into_boxed_slice();

        cache[0].1 = session_time;

        for combination in 1..total_combinations {
            let mut bits = combination;
            let mut best = (u8::MAX, u8::MAX);

            loop {
                let last_task = bits.trailing_zeros();
                let last_bit = 1 << last_task;
                let prev_session = cache[combination ^ last_bit];
                let task_time = tasks[last_task as usize] as u8;
                let candidate = prev_session.1 + task_time;

                best = best.min(if candidate <= session_time {
                    (prev_session.0, candidate)
                } else {
                    (prev_session.0 + 1, task_time)
                });

                bits ^= last_bit;

                if bits == 0 {
                    break;
                }
            }

            cache[combination] = best;
        }

        i32::from(cache.last().unwrap().0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1986](https://leetcode.cn/problems/minimum-number-of-work-sessions-to-finish-the-tasks/description/) · [LeetCode #1986](https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/description/)。
