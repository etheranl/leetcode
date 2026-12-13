# [754. 到达终点数字 (Reach a Number)](https://leetcode.cn/problems/reach-a-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/reach-a-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reach-a-number/description/) | 源码：[JavaScript](./754%20Reach%20a%20Number.js) · [Go](./754%20Reach%20a%20Number.go) · [Rust](./754%20Reach%20a%20Number.rs)

## 题目描述

<p>在一根无限长的数轴上，你站在<code>0</code>的位置。终点在<code>target</code>的位置。</p>

<p>你可以做一些数量的移动 <code>numMoves</code> :</p>

<ul>
	<li>每次你可以选择向左或向右移动。</li>
	<li>第 <code>i</code>&nbsp;次移动（从 &nbsp;<code>i == 1</code>&nbsp;开始，到&nbsp;<code>i == numMoves</code> ），在选择的方向上走 <code>i</code>&nbsp;步。</li>
</ul>

<p>给定整数&nbsp;<code>target</code> ，返回 <em>到达目标所需的 <strong>最小&nbsp;</strong>移动次数(即最小 <code>numMoves</code> )&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> target = 2
<strong>输出:</strong> 3
<strong>解释:</strong>
第一次移动，从 0 到 1 。
第二次移动，从 1 到 -1 。
第三次移动，从 -1 到 2 。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> target = 3
<strong>输出:</strong> 2
<strong>解释:</strong>
第一次移动，从 0 到 1 。
第二次移动，从 1 到 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= target &lt;= 10<sup>9</sup></code></li>
	<li><code>target != 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学分析

> **思考**
>
> 第 $i$ 步必须走 $i$，方向自选，求到达 $\textit{target}$ 的最少步数。目标可达 $10^9$，搜索步数序列不可行。
>
> 方向关于原点对称，可先取绝对值。连续向右走 $k$ 步到达三角数 $s$；若 $s-\textit{target}$ 为偶数，把其中 $\frac{s-\textit{target}}{2}$ 这一步反向即可，步数不变。
>
> 增大 $k$ 直到 $s\ge \textit{target}$ 且差为偶数。 $k$ 为 $O(\sqrt{|\textit{target}|})$。

由于对称性，每次可以选择向左或向右移动，因此，我们可以将 $\textit{target}$ 统一取绝对值。

定义 $s$ 表示当前所处的位置，用变量 $k$ 记录移动的次数。初始时 $s$ 和 $k$ 均为 $0$。

我们将 $s$ 一直循环累加，直到满足 $s\ge \textit{target}$ 并且 $(s-\textit{target}) \bmod 2 = 0$，此时的移动次数 $k$ 就是答案，直接返回。

为什么？因为如果 $s\ge \textit{target}$ 且 $(s-\textit{target})\mod 2 = 0$，我们只需要把前面 $\frac{s-\textit{target}}{2}$ 这个正整数变为负数，就能使得 $s$ 与 $\textit{target}$ 相等。正整数变负数的过程，实际上是将移动的方向改变，但实际移动次数仍然不变。

时间复杂度 $O(\sqrt{\left | \textit{target} \right | })$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematical Analysis

> **Thinking**
>
> Step $i$ must have length $i$; we choose the sign. $|\textit{target}|$ can be $10^9$, so searching sequences is impossible.
>
> The line is symmetric, so take the absolute value. $k$ steps to the right land on the triangular number $s$. If $s-\textit{target}$ is even, flipping a step of size $(s-\textit{target})/2$ hits the target without extra steps.
>
> Increase $k$ until $s\ge \textit{target}$ and the difference is even. $k$ is $O(\sqrt{|\textit{target}|})$.

Due to symmetry, each time we can choose to move left or right, so we can take the absolute value of $\textit{target}$.

Define $s$ as the current position, and use the variable $k$ to record the number of moves. Initially, both $s$ and $k$ are $0$.

We keep adding to $s$ in a loop until $s \ge \textit{target}$ and $(s - \textit{target}) \bmod 2 = 0$. At this point, the number of moves $k$ is the answer, and we return it directly.

Why? Because if $s \ge \textit{target}$ and $(s - \textit{target}) \bmod 2 = 0$, we only need to change the sign of the positive integer $\frac{s - \textit{target}}{2}$ to negative, so that $s$ equals $\textit{target}$. Changing the sign of a positive integer essentially means changing the direction of the move, but the actual number of moves remains the same.

The time complexity is $O(\sqrt{\left | \textit{target} \right | })$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标值 target"]) --> A["取绝对值 target = |target|，初始化 s = 0, k = 0"]
    A --> B{"s ≥ target 且 (s - target) 为偶数?"}
    B -->|"是"| C(["返回步数 k"])
    B -->|"否"| D["步数 k 加 1 并累加 s += k"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[754 Reach a Number.js](./754%20Reach%20a%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reach-a-number/description/
 */

/**
 * @param {number} target
 * @return {number}
 */
var reachNumber = function (target) {
    target = Math.abs(target);
    let [s, k] = [0, 0];
    while (1) {
        if (s >= target && (s - target) % 2 == 0) {
            return k;
        }
        ++k;
        s += k;
    }
};
```

### Go

> 源码：[754 Reach a Number.go](./754%20Reach%20a%20Number.go)

```go
// @desc see:https://leetcode.com/problems/reach-a-number/description/

func reachNumber(target int) int {
	if target < 0 {
		target = -target
	}
	var s, k int
	for {
		if s >= target && (s-target)%2 == 0 {
			return k
		}
		k++
		s += k
	}
}
```

### Rust

> 源码：[754 Reach a Number.rs](./754%20Reach%20a%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/reach-a-number/description/

impl Solution {
    pub fn reach_number(target: i32) -> i32 {
        let target = target.unsigned_abs();
        let mut low = ((f64::from(target * 2) + 0.25).sqrt() - 0.5).ceil() as u32;
        let reached = low * (low + 1) / 2;

        if reached % 2 != target % 2 {
            low = (low + 1) | 1;
        }

        low as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #754](https://leetcode.cn/problems/reach-a-number/description/) · [LeetCode #754](https://leetcode.com/problems/reach-a-number/description/)。
