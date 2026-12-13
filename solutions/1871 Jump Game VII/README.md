# [1871. 跳跃游戏 VII (Jump Game VII)](https://leetcode.cn/problems/jump-game-vii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game-vii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game-vii/description/) | 源码：[JavaScript](./1871%20Jump%20Game%20VII.js) · [Go](./1871%20Jump%20Game%20VII.go) · [Rust](./1871%20Jump%20Game%20VII.rs)

## 题目描述

<p>给你一个下标从 <strong>0 </strong>开始的二进制字符串 <code>s</code> 和两个整数 <code>minJump</code> 和 <code>maxJump</code> 。一开始，你在下标 <code>0</code> 处，且该位置的值一定为 <code>'0'</code> 。当同时满足如下条件时，你可以从下标 <code>i</code> 移动到下标 <code>j</code> 处：</p>

<ul>
	<li><code>i + minJump <= j <= min(i + maxJump, s.length - 1)</code> 且</li>
	<li><code>s[j] == '0'</code>.</li>
</ul>

<p>如果你可以到达 <code>s</code> 的下标<i> </i><code>s.length - 1</code> 处，请你返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "<strong>0</strong>11<strong>0</strong>1<strong>0</strong>", minJump = 2, maxJump = 3
<b>输出：</b>true
<strong>解释：</strong>
第一步，从下标 0 移动到下标 3 。
第二步，从下标 3 移动到下标 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "01101110", minJump = 2, maxJump = 3
<b>输出：</b>false
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= s.length <= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 要么是 <code>'0'</code> ，要么是 <code>'1'</code></li>
	<li><code>s[0] == '0'</code></li>
	<li><code>1 <= minJump <= maxJump < s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 动态规划

> **思考**
>
> 从 $0$ 起只能跳到距离在 $[\textit{minJump},\textit{maxJump}]$ 内的 `'0'`，问能否到达末尾。 $n\le 10^5$，对每个位置再扫跳跃区间会超时。
>
> $f[i]$ 表示 $i$ 可达，当且仅当 $s[i]='0'$ 且区间 $[i-\textit{maxJump},i-\textit{minJump}]$ 中存在可达点。用 $f$ 的前缀和在 $O(1)$ 内查询该区间，从左到右更新即可。

我们定义一个长度为 $n+1$ 的前缀和数组 $\textit{pre}$，其中 $\textit{pre}[i]$ 表示 $s$ 的前 $i$ 个位置中能够到达的个数。定义一个长度为 $n$ 的布尔数组 $f$，其中 $f[i]$ 表示 $s[i]$ 是否能够到达。初始时 $\textit{pre}[1] = 1$，而 $f[0] = \textit{true}$。

考虑 $i \in [1, n)$，如果 $s[i] = 0$，那么我们需要判断 $s$ 的前 $i$ 个位置中是否存在一个位置 $j$，满足 $j$ 能够到达且 $j$ 到 $i$ 的距离在 $[\textit{minJump}, \textit{maxJump}]$ 之间。如果存在这样的位置 $j$，那么我们就有 $f[i] = \textit{true}$，否则 $f[i] = \textit{false}$。在判断 $j$ 是否存在时，我们可以通过前缀和数组 $\textit{pre}$ 在 $O(1)$ 的时间内判断是否存在这样的位置 $j$。

最终答案即为 $f[n-1]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Dynamic Programming

> **Thinking**
>
> From index $0$ we may jump to a `'0'` whose distance lies in $[\textit{minJump},\textit{maxJump}]$. Checking the jump window from every index is too slow for $n\le 10^5$.
>
> $f[i]$ is true iff $s[i]='0'$ and some reachable index sits in $[i-\textit{maxJump},i-\textit{minJump}]$. A prefix sum of $f$ answers that range in $O(1)$, so we fill $f$ from left to right.

We define a prefix sum array $\textit{pre}$ of length $n+1$, where $\textit{pre}[i]$ represents the number of reachable positions in the first $i$ positions of $s$. We define a boolean array $f$ of length $n$, where $f[i]$ indicates whether $s[i]$ is reachable. Initially, $\textit{pre}[1] = 1$ and $f[0] = \textit{true}$.

Consider $i \in [1, n)$, if $s[i] = 0$, then we need to determine whether there exists a position $j$ in the first $i$ positions of $s$, such that $j$ is reachable and the distance from $j$ to $i$ is within $[\textit{minJump}, \textit{maxJump}]$. If such a position $j$ exists, then we have $f[i] = \textit{true}$, otherwise $f[i] = \textit{false}$. When determining whether $j$ exists, we can use the prefix sum array $\textit{pre}$ to determine whether such a position $j$ exists in $O(1)$ time.

The final answer is $f[n-1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 f[0] = true 与可达前缀和 pre[1] = 1"]) --> A["遍历下标 i = 1..n-1"]
    A --> B{"s[i] = '0' 且区间 [i-maxJump, i-minJump] 前缀和增量 大于 0?"}
    B -->|"是"| C["标记可达 f[i] = true"]
    B -->|"否"| D["标记不可达 f[i] = false"]
    C --> E["更新前缀和 pre[i+1] = pre[i] + f[i]"]
    D --> E
    E --> A
    A -->|"遍历结束"| Z(["返回 f[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1871 Jump Game VII.js](./1871%20Jump%20Game%20VII.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game-vii/description/
 */

/**
 * @param {string} s
 * @param {number} minJump
 * @param {number} maxJump
 * @return {boolean}
 */
var canReach = function (s, minJump, maxJump) {
    const n = s.length;
    const pre = Array(n + 1).fill(0);
    pre[1] = 1;
    const f = Array(n).fill(false);
    f[0] = true;
    for (let i = 1; i < n; ++i) {
        if (s[i] === '0') {
            const [l, r] = [Math.max(0, i - maxJump), i - minJump];
            f[i] = l <= r && pre[r + 1] - pre[l] > 0;
        }
        pre[i + 1] = pre[i] + (f[i] ? 1 : 0);
    }
    return f[n - 1];
};
```

### Go

> 源码：[1871 Jump Game VII.go](./1871%20Jump%20Game%20VII.go)

```go
// @desc see:https://leetcode.com/problems/jump-game-vii/description/

func canReach(s string, minJump int, maxJump int) bool {
	n := len(s)
	pre := make([]int, n+1)
	pre[1] = 1
	f := make([]bool, n)
	f[0] = true
	for i := 1; i < n; i++ {
		if s[i] == '0' {
			l, r := max(0, i-maxJump), i-minJump
			f[i] = l <= r && pre[r+1]-pre[l] > 0
		}
		pre[i+1] = pre[i]
		if f[i] {
			pre[i+1]++
		}
	}
	return f[n-1]
}
```

### Rust

> 源码：[1871 Jump Game VII.rs](./1871%20Jump%20Game%20VII.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game-vii/description/

impl Solution {
    pub fn can_reach(s: String, min_jump: i32, max_jump: i32) -> bool {
        let s = s.as_bytes();
        let n = s.len();
        let min_jump = min_jump as usize;
        let max_jump = max_jump as usize;

        let mut pre = vec![0; n + 1];
        pre[1] = 1;

        let mut f = vec![false; n];
        f[0] = true;

        for i in 1..n {
            if s[i] == b'0' {
                let l = i.saturating_sub(max_jump);
                if i >= min_jump {
                    let r = i - min_jump;
                    f[i] = l <= r && pre[r + 1] - pre[l] > 0;
                }
            }
            pre[i + 1] = pre[i] + if f[i] { 1 } else { 0 };
        }

        f[n - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1871](https://leetcode.cn/problems/jump-game-vii/description/) · [LeetCode #1871](https://leetcode.com/problems/jump-game-vii/description/)。
