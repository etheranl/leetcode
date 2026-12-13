# [1049. 最后一块石头的重量 II (Last Stone Weight II)](https://leetcode.cn/problems/last-stone-weight-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`0-1 背包`
>
> [力扣中文题面](https://leetcode.cn/problems/last-stone-weight-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/last-stone-weight-ii/description/) | 源码：[JavaScript](./1049%20Last%20Stone%20Weight%20II.js) · [Go](./1049%20Last%20Stone%20Weight%20II.go) · [Rust](./1049%20Last%20Stone%20Weight%20II.rs)

## 题目描述

<p>有一堆石头，用整数数组&nbsp;<code>stones</code> 表示。其中&nbsp;<code>stones[i]</code> 表示第 <code>i</code> 块石头的重量。</p>

<p>每一回合，从中选出<strong>任意两块石头</strong>，然后将它们一起粉碎。假设石头的重量分别为&nbsp;<code>x</code> 和&nbsp;<code>y</code>，且&nbsp;<code>x &lt;= y</code>。那么粉碎的可能结果如下：</p>

<ul>
	<li>如果&nbsp;<code>x == y</code>，那么两块石头都会被完全粉碎；</li>
	<li>如果&nbsp;<code>x != y</code>，那么重量为&nbsp;<code>x</code>&nbsp;的石头将会完全粉碎，而重量为&nbsp;<code>y</code>&nbsp;的石头新重量为&nbsp;<code>y-x</code>。</li>
</ul>

<p>最后，<strong>最多只会剩下一块 </strong>石头。返回此石头 <strong>最小的可能重量 </strong>。如果没有石头剩下，就返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>stones = [2,7,4,1,8,1]
<strong>输出：</strong>1
<strong>解释：</strong>
组合 2 和 4，得到 2，所以数组转化为 [2,7,1,8,1]，
组合 7 和 8，得到 1，所以数组转化为 [2,1,1,1]，
组合 2 和 1，得到 1，所以数组转化为 [1,1,1]，
组合 1 和 1，得到 0，所以数组转化为 [1]，这就是最优值。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>stones = [31,26,33,21,40]
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= stones.length &lt;= 30</code></li>
	<li><code>1 &lt;= stones[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每次粉碎两块石头等价于给它们相反的符号后求和，最终剩余是把石子分成两堆后的差的绝对值。 $n\le 30$ 但总和只有几千，可转化为容量 $\lfloor s/2\rfloor$ 的 $0$-$1$ 背包：一堆尽量接近一半。
>
> $dp[i][j]$ 表示前 $i$ 块能否（或最大地）凑出不超过 $j$ 的重量。转移选或不选第 $i$ 块。
>
> 答案为 $s-2\cdotdp[n][\lfloor s/2\rfloor]$。

**两个**石头的重量越接近，粉碎后的新重量就越小。同样的，**两堆**石头的重量越接近，它们粉碎后的新重量也越小。

所以本题可以转换为，计算容量为 `sum / 2` 的背包最多能装多少重量的石头。

定义 `dp[i][j]` 表示从前 i 个石头中选出若干个，使得所选石头重量之和为不超过 j 的最大重量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each smash assigns opposite signs to two stones, so the remainder is the absolute difference of two subset sums. $n\le 30$ but the total is only a few thousand, which is a $0$-$1$ knapsack of capacity $\lfloor s/2\rfloor$: pack as close to half as possible.
>
> $dp[i][j]$ is the best weight of the first $i$ stones that does not exceed $j$, taking or skipping stone $i$.
>
> The answer is $s-2\cdotdp[n][\lfloor s/2\rfloor]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石头重量数组 stones"]) --> A["求总重量 s, 设背包容量 n = floor(s / 2)"]
    A --> B["初始化 0-1 背包数组 dp[m+1][n+1]"]
    B --> C["枚举石头与容量 j: 选或不选当前石头更新最大重量"]
    C --> D["取最大可凑重量 half = dp[m][n]"]
    D --> Z(["返回最小剩余重量 s - 2 * half"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1049 Last Stone Weight II.js](./1049%20Last%20Stone%20Weight%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/last-stone-weight-ii/description/
 */

/**
 * @param {number[]} stones
 * @return {number}
 */
var lastStoneWeightII = function (stones) {
    let s = 0;
    for (const v of stones) {
        s += v;
    }
    const m = stones.length;
    const n = s >> 1;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; ++i) {
        for (let j = 0; j <= n; ++j) {
            dp[i][j] = dp[i - 1][j];
            if (stones[i - 1] <= j) {
                dp[i][j] = Math.max(dp[i][j], dp[i - 1][j - stones[i - 1]] + stones[i - 1]);
            }
        }
    }
    return s - dp[m][n] * 2;
};
```

### Go

> 源码：[1049 Last Stone Weight II.go](./1049%20Last%20Stone%20Weight%20II.go)

```go
// @desc see:https://leetcode.com/problems/last-stone-weight-ii/description/

func lastStoneWeightII(stones []int) int {
	s := 0
	for _, v := range stones {
		s += v
	}
	m, n := len(stones), s>>1
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 0; j <= n; j++ {
			dp[i][j] = dp[i-1][j]
			if stones[i-1] <= j {
				dp[i][j] = max(dp[i][j], dp[i-1][j-stones[i-1]]+stones[i-1])
			}
		}
	}
	return s - dp[m][n]*2
}
```

### Rust

> 源码：[1049 Last Stone Weight II.rs](./1049%20Last%20Stone%20Weight%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/last-stone-weight-ii/description/

impl Solution {
    #[allow(dead_code)]
    pub fn last_stone_weight_ii(stones: Vec<i32>) -> i32 {
        let n = stones.len();
        let mut sum = 0;

        for e in &stones {
            sum += *e;
        }

        let m = (sum / 2) as usize;
        let mut dp: Vec<Vec<i32>> = vec![vec![0; m + 1]; n + 1];

        // Begin the actual dp process
        for i in 1..=n {
            for j in 1..=m {
                dp[i][j] = if stones[i - 1] > (j as i32) {
                    dp[i - 1][j]
                } else {
                    std::cmp::max(
                        dp[i - 1][j],
                        dp[i - 1][j - (stones[i - 1] as usize)] + stones[i - 1],
                    )
                };
            }
        }

        sum - 2 * dp[n][m]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1049](https://leetcode.cn/problems/last-stone-weight-ii/description/) · [LeetCode #1049](https://leetcode.com/problems/last-stone-weight-ii/description/)。
