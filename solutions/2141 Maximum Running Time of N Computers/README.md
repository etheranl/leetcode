# [2141. 同时运行 N 台电脑的最长时间 (Maximum Running Time of N Computers)](https://leetcode.cn/problems/maximum-running-time-of-n-computers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-running-time-of-n-computers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-running-time-of-n-computers/description/) | 源码：[JavaScript](./2141%20Maximum%20Running%20Time%20of%20N%20Computers.js) · [Go](./2141%20Maximum%20Running%20Time%20of%20N%20Computers.go) · [Rust](./2141%20Maximum%20Running%20Time%20of%20N%20Computers.rs)

## 题目描述

<p>你有&nbsp;<code>n</code>&nbsp;台电脑。给你整数&nbsp;<code>n</code>&nbsp;和一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>batteries</code>&nbsp;，其中第&nbsp;<code>i</code>&nbsp;个电池可以让一台电脑 <strong>运行&nbsp;</strong><code>batteries[i]</code>&nbsp;分钟。你想使用这些电池让&nbsp;<strong>全部</strong>&nbsp;<code>n</code>&nbsp;台电脑 <b>同时</b>&nbsp;运行。</p>

<p>一开始，你可以给每台电脑连接 <strong>至多一个电池</strong>&nbsp;。然后在任意整数时刻，你都可以将一台电脑与它的电池断开连接，并连接另一个电池，你可以进行这个操作 <strong>任意次</strong>&nbsp;。新连接的电池可以是一个全新的电池，也可以是别的电脑用过的电池。断开连接和连接新的电池不会花费任何时间。</p>

<p>注意，你不能给电池充电。</p>

<p>请你返回你可以让 <code>n</code>&nbsp;台电脑同时运行的 <strong>最长</strong>&nbsp;分钟数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1-fit.png" style="width: 762px; height: 150px;"></p>

<pre><b>输入：</b>n = 2, batteries = [3,3,3]
<b>输出：</b>4
<b>解释：</b>
一开始，将第一台电脑与电池 0 连接，第二台电脑与电池 1 连接。
2 分钟后，将第二台电脑与电池 1 断开连接，并连接电池 2 。注意，电池 0 还可以供电 1 分钟。
在第 3 分钟结尾，你需要将第一台电脑与电池 0 断开连接，然后连接电池 1 。
在第 4 分钟结尾，电池 1 也被耗尽，第一台电脑无法继续运行。
我们最多能同时让两台电脑同时运行 4 分钟，所以我们返回 4 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2.png" style="width: 629px; height: 150px;"></p>

<pre><b>输入：</b>n = 2, batteries = [1,1,1,1]
<b>输出：</b>2
<b>解释：</b>
一开始，将第一台电脑与电池 0 连接，第二台电脑与电池 2 连接。
一分钟后，电池 0 和电池 2 同时耗尽，所以你需要将它们断开连接，并将电池 1 和第一台电脑连接，电池 3 和第二台电脑连接。
1 分钟后，电池 1 和电池 3 也耗尽了，所以两台电脑都无法继续运行。
我们最多能让两台电脑同时运行 2 分钟，所以我们返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= batteries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= batteries[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 若能同时运行 $t$ 分钟，则也能运行更短时间，具有单调性。 $t$ 的上界为电量总和，枚举 $t$ 不可行。
>
> 一块电池对时长 $t$ 的有效贡献至多为 $t$（同一时刻只能供一台），因此当且仅当 $\sum_i \min(b_i,t)\ge n\cdot t$ 时可行。在 $[0,\sum b_i]$ 上二分 $t$。
>
> 每次用线性扫描验证中间值，取最大可行 $t$。

我们注意到，如果我们可以让 $n$ 台电脑同时运行 $t$ 分钟，那么我们也可以让 $n$ 台电脑同时运行 $t' \le t$ 分钟，这存在着单调性。因此，我们可以使用二分查找的方法找到最大的 $t$。

我们定义二分查找的左边界 $l=0$，右边界 $r=\sum_{i=0}^{n-1} \textit{batteries}[i]$。每次二分查找的过程中，我们使用一个变量 $\textit{mid}$ 表示当前的中间值，即 $\textit{mid} = (l + r + 1) >> 1$。我们判断是否存在一种方案，使得 $n$ 台电脑同时运行 $\textit{mid}$ 分钟。如果存在，那么我们就将 $l$ 更新为 $\textit{mid}$，否则我们将 $r$ 更新为 $\textit{mid} - 1$。最后，我们返回 $l$ 即为答案。

问题转化为如何判断是否存在一种方案，使得 $n$ 台电脑同时运行 $\textit{mid}$ 分钟。如果一个电池可以运行的分钟数大于 $\textit{mid}$，由于电脑同时运行 $\textit{mid}$ 分钟，而一个电池同一时间只能供电一台电脑，因此我们只能使用这个电池 $\textit{mid}$ 分钟。如果一个电池可以运行的分钟数小于等于 $\textit{mid}$，我们可以使用这个电池的全部电量。因此，我们统计所有电池可以供电的分钟数之和 $s$，如果 $s \ge n \times \textit{mid}$，那么我们就可以使得 $n$ 台电脑同时运行 $\textit{mid}$ 分钟。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $M$ 为所有电池的电量之和。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> If $n$ computers can run for $t$ minutes, they can run for any shorter time. $t$ is bounded by the total charge, so it cannot be enumerated.
>
> A battery contributes at most $t$ minutes toward a run of length $t$, so feasibility is $\sum_i \min(b_i,t)\ge n\cdot t$. Binary search $t$ in $[0,\sum b_i]$.
>
> Each mid value is checked with a linear scan; the largest feasible $t$ is the answer.

We notice that if we can run $n$ computers simultaneously for $t$ minutes, then we can also run $n$ computers simultaneously for $t' \le t$ minutes, which shows monotonicity. Therefore, we can use the binary search method to find the maximum $t$.

We define the left boundary of the binary search as $l=0$ and the right boundary as $r=\sum_{i=0}^{n-1} \textit{batteries}[i]$. During each binary search iteration, we use a variable $\textit{mid}$ to represent the current middle value, i.e., $\textit{mid} = (l + r + 1) >> 1$. We check if there exists a scheme that allows $n$ computers to run simultaneously for $\textit{mid}$ minutes. If such a scheme exists, then we update $l$ to $\textit{mid}$; otherwise, we update $r$ to $\textit{mid} - 1$. Finally, we return $l$ as the answer.

The problem is transformed into how to determine if there exists a scheme that allows $n$ computers to run simultaneously for $\textit{mid}$ minutes. If a battery can run for more minutes than $\textit{mid}$, since the computers run simultaneously for $\textit{mid}$ minutes and a battery can only power one computer at a time, we can only use this battery for $\textit{mid}$ minutes. If a battery can run for minutes less than or equal to $\textit{mid}$, we can use all the power of this battery. Therefore, we calculate the total minutes $s$ that all batteries can power, and if $s \ge n \times \textit{mid}$, then we can make $n$ computers run simultaneously for $\textit{mid}$ minutes.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $M$ is the total power of all batteries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入电脑数 n 与电池数组 batteries, 置 l=0, r=sum"]) --> A{"二分边界 l 小于 r?"}
    A -->|"否"| Z(["返回最长同时运行时间 l"])
    A -->|"是"| B["取上中点 mid = (l + r + 1) / 2"]
    B --> C["累加每块电池有效供电 s = sum(min(b, mid))"]
    C --> D{"总有效供电 s ≥ n × mid?"}
    D -->|"是"| E["时间可行, 置 l = mid"]
    D -->|"否"| F["供电不足, 置 r = mid - 1"]
    E --> A
    F --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2141 Maximum Running Time of N Computers.js](./2141%20Maximum%20Running%20Time%20of%20N%20Computers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-running-time-of-n-computers/description/
 */

/**
 * @param {number} n
 * @param {number[]} batteries
 * @return {number}
 */
function maxRunTime(n, batteries) {
    let l = 0n;
    let r = 0n;
    for (const x of batteries){
        r += BigInt(x);
    }
    while(l < r){
        const mid = l + r + 1n >> 1n;
        let s = 0n;
        for (const x of batteries){
            s += BigInt(Math.min(x, Number(mid)));
        }
        if (s >= mid * BigInt(n)) {
            l = mid;
        } else {
            r = mid - 1n;
        }
    }
    return Number(l);
}
```

### Go

> 源码：[2141 Maximum Running Time of N Computers.go](./2141%20Maximum%20Running%20Time%20of%20N%20Computers.go)

```go
// @desc see:https://leetcode.com/problems/maximum-running-time-of-n-computers/description/

func maxRunTime(n int, batteries []int) int64 {
	l, r := 0, 0
	for _, x := range batteries {
		r += x
	}
	for l < r {
		mid := (l + r + 1) >> 1
		s := 0
		for _, x := range batteries {
			s += min(x, mid)
		}
		if s >= n*mid {
			l = mid
		} else {
			r = mid - 1
		}
	}
	return int64(l)
}
```

### Rust

> 源码：[2141 Maximum Running Time of N Computers.rs](./2141%20Maximum%20Running%20Time%20of%20N%20Computers.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-running-time-of-n-computers/description/

impl Solution {
    pub fn max_run_time(n: i32, batteries: Vec<i32>) -> i64 {
        let n = n as i64;
        let mut l: i64 = 0;
        let mut r: i64 = batteries.iter().map(|&x| x as i64).sum();

        while l < r {
            let mid = (l + r + 1) >> 1;
            let mut s: i64 = 0;

            for &x in &batteries {
                let v = x as i64;
                s += if v < mid { v } else { mid };
            }

            if s >= n * mid {
                l = mid;
            } else {
                r = mid - 1;
            }
        }

        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2141](https://leetcode.cn/problems/maximum-running-time-of-n-computers/description/) · [LeetCode #2141](https://leetcode.com/problems/maximum-running-time-of-n-computers/description/)。
