# [1155. 掷骰子等于目标和的方法数 (Number of Dice Rolls With Target Sum)](https://leetcode.cn/problems/number-of-dice-rolls-with-target-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-dice-rolls-with-target-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/description/) | 源码：[JavaScript](./1155%20Number%20of%20Dice%20Rolls%20With%20Target%20Sum.js) · [Go](./1155%20Number%20of%20Dice%20Rolls%20With%20Target%20Sum.go) · [Rust](./1155%20Number%20of%20Dice%20Rolls%20With%20Target%20Sum.rs)

## 题目描述

<p>这里有&nbsp;<code>n</code>&nbsp;个一样的骰子，每个骰子上都有&nbsp;<code>k</code>&nbsp;个面，分别标号为&nbsp;<code>1</code>&nbsp;到 <code>k</code> 。</p>

<p>给定三个整数 <code>n</code>、<code>k</code> 和 <code>target</code>，请返回投掷骰子的所有可能得到的结果（共有 <code>k<sup>n</sup></code> 种方式），使得骰子面朝上的数字总和等于 <code>target</code>。</p>

<p>由于答案可能很大，你需要对 <code>10<sup>9</sup> + 7</code> <strong>取模</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1, k = 6, target = 3
<strong>输出：</strong>1
<strong>解释：</strong>你掷了一个有 6 个面的骰子。
得到总和为 3 的结果的方式只有一种。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, k = 6, target = 7
<strong>输出：</strong>6
<strong>解释：</strong>你掷了两个骰子，每个骰子有 6 个面。
有 6 种方式得到总和为 7 的结果: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 30, k = 30, target = 500
<strong>输出：</strong>222616187
<strong>解释：</strong>返回的结果必须对 10<sup>9</sup> + 7 取模。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, k &lt;= 30</code></li>
	<li><code>1 &lt;= target &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> $n$ 个 $k$ 面骰子组成 $\textit{target}$，枚举每个骰子朝向为 $k^n$。令 $f[i][j]$ 为 $i$ 个骰子组成 $j$ 的方案数，第 $i$ 个骰子点数 $h$ 时由 $f[i-1][j-h]$ 转移。空骰子组成 $0$ 为 $1$ 种，取模防止溢出。

我们定义 $f[i][j]$ 表示使用 $i$ 个骰子，和为 $j$ 的方案数。那么我们可以得到状态转移方程：

$$
f[i][j] = \sum_{h=1}^{\min(j, k)} f[i-1][j-h]
$$

其中 $h$ 表示第 $i$ 个骰子的点数。

初始时 $f[0][0] = 1$，最终的答案即为 $f[n][\textit{target}]$。

时间复杂度 $O(nk \textit{target})$，空间复杂度 $O(n \textit{target})$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Naively assigning $n$ $k$-faced dice to sum to $\textit{target}$ is $k^n$. Let $f[i][j]$ be the ways for $i$ dice to sum to $j$; face $h$ on the last die comes from $f[i-1][j-h]$. One way uses zero dice to make $0$. Reduce modulo $10^9+7$.

We define $f[i][j]$ as the number of ways to get a sum of $j$ using $i$ dice. Then, we can obtain the following state transition equation:

$$
f[i][j] = \sum_{h=1}^{\min(j, k)} f[i-1][j-h]
$$

where $h$ represents the number of points on the $i$-th die.

Initially, we have $f[0][0] = 1$, and the final answer is $f[n][\textit{target}]$.

The time complexity is $O(nk \textit{target})$, and the space complexity is $O(n \textit{target})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入骰子数 n, 面数 k 与 target"]) --> A["初始化 DP 表 f[n+1][target+1], f[0][0]=1"]
    A --> B["枚举骰子数 i ∈ [1, n] 与目标和 j"]
    B --> C["枚举当前骰子点数 h ∈ [1, min(j, k)]"]
    C --> D["累加转移 f[i][j] += f[i-1][j-h] 并取模"]
    D --> E{"所有状态转移完成?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 f[n][target]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1155 Number of Dice Rolls With Target Sum.js](./1155%20Number%20of%20Dice%20Rolls%20With%20Target%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number} target
 * @return {number}
 */
function numRollsToTarget(n, k, target) {
    const f = Array.from({
        length: n + 1
    }, ()=>Array(target + 1).fill(0));
    f[0][0] = 1;
    const mod = 1e9 + 7;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= Math.min(i * k, target); ++j){
            for(let h = 1; h <= Math.min(j, k); ++h){
                f[i][j] = (f[i][j] + f[i - 1][j - h]) % mod;
            }
        }
    }
    return f[n][target];
}
```

### Go

> 源码：[1155 Number of Dice Rolls With Target Sum.go](./1155%20Number%20of%20Dice%20Rolls%20With%20Target%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/description/

func numRollsToTarget(n int, k int, target int) int {
	const mod int = 1e9 + 7
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, target+1)
	}
	f[0][0] = 1
	for i := 1; i <= n; i++ {
		for j := 1; j <= min(target, i*k); j++ {
			for h := 1; h <= min(j, k); h++ {
				f[i][j] = (f[i][j] + f[i-1][j-h]) % mod
			}
		}
	}
	return f[n][target]
}
```

### Rust

> 源码：[1155 Number of Dice Rolls With Target Sum.rs](./1155%20Number%20of%20Dice%20Rolls%20With%20Target%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/description/

impl Solution {
    pub fn num_rolls_to_target(n: i32, k: i32, target: i32) -> i32 {
        let _mod = 1_000_000_007;
        let n = n as usize;
        let k = k as usize;
        let target = target as usize;
        let mut f = vec![vec![0; target + 1]; n + 1];
        f[0][0] = 1;

        for i in 1..=n {
            for j in 1..=target.min(i * k) {
                for h in 1..=j.min(k) {
                    f[i][j] = (f[i][j] + f[i - 1][j - h]) % _mod;
                }
            }
        }

        f[n][target]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1155](https://leetcode.cn/problems/number-of-dice-rolls-with-target-sum/description/) · [LeetCode #1155](https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/description/)。
