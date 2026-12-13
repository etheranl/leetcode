# [2944. 购买水果需要的最少金币数 (Minimum Number of Coins for Fruits)](https://leetcode.cn/problems/minimum-number-of-coins-for-fruits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`动态规划`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-coins-for-fruits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-coins-for-fruits/description/) | 源码：[JavaScript](./2944%20Minimum%20Number%20of%20Coins%20for%20Fruits.js) · [Go](./2944%20Minimum%20Number%20of%20Coins%20for%20Fruits.go) · [Rust](./2944%20Minimum%20Number%20of%20Coins%20for%20Fruits.rs)

## 题目描述

<p>给你一个 <strong>下标从 0&nbsp;开始的</strong> 整数数组&nbsp;<code>prices</code>&nbsp;，其中&nbsp;<code>prices[i]</code>&nbsp;表示你购买第 <code>i + 1</code>&nbsp;个水果需要花费的金币数目。</p>

<p>水果超市有如下促销活动：</p>

<ul>
	<li>如果你花费 <code>prices[i]</code>&nbsp;购买了下标为&nbsp;<code>i + 1</code>&nbsp;的水果，那么你可以免费获得下标范围在&nbsp;<code>[i + 1, i + i]</code>&nbsp;的水果。</li>
</ul>

<p><strong>注意</strong>&nbsp;，即使你&nbsp;<strong>可以</strong>&nbsp;免费获得水果&nbsp;<code>j</code>&nbsp;，你仍然可以花费&nbsp;<code>prices[j - 1]</code>&nbsp;个金币去购买它以获得它的奖励。</p>

<p>请你返回获得所有水果所需要的 <strong>最少</strong>&nbsp;金币数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">prices = [3,1,2]</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>用&nbsp;<code>prices[0] = 3</code>&nbsp;个金币购买第 1 个水果，你可以免费获得第 2 个水果。</li>
	<li>用&nbsp;<code>prices[1] = 1</code>&nbsp;个金币购买第 2 个水果，你可以免费获得第 3 个水果。</li>
	<li>免费获得第 3 个水果。</li>
</ul>

<p>请注意，即使您可以免费获得第 2 个水果作为购买第 1 个水果的奖励，但您购买它是为了获得其奖励，这是更优化的。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">prices = [1,10,1,1]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>用&nbsp;<code>prices[0] = 1</code> 个金币购买第 1 个水果，你可以免费获得第 2 个水果。</li>
	<li>免费获得第 2 个水果。</li>
	<li>用&nbsp;<code>prices[2] = 1</code> 个金币购买第 3 个水果，你可以免费获得第 4 个水果。</li>
	<li>免费获得第 4 个水果。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">prices = [26,18,6,12,49,7,45,45]</span></p>

<p><strong>输出：</strong><span class="example-io">39</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>用&nbsp;<code>prices[0] = 26</code> 个金币购买第 1 个水果，你可以免费获得第 2 个水果。</li>
	<li>免费获得第 2 个水果。</li>
	<li>用&nbsp;<code>prices[2] = 6</code> 个金币购买第 3 个水果，你可以免费获得第 4，5，6（接下来的三个）水果。</li>
	<li>免费获得第 4 个水果。</li>
	<li>免费获得第 5&nbsp;个水果。</li>
	<li>用&nbsp;<code>prices[5] = 7</code>&nbsp;个金币购买第 6 个水果，你可以免费获得第 7 和 第 8 个水果。</li>
	<li>免费获得第 7&nbsp;个水果。</li>
	<li>免费获得第 8&nbsp;个水果。</li>
</ul>

<p>请注意，即使您可以免费获得第 6 个水果作为购买第 3 个水果的奖励，但您购买它是为了获得其奖励，这是更优化的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 1000</code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 买下标 $i$（从 $1$ 计）可免费获得其后 $i$ 个水果，求买完全部的最少代价。 $n \le 1000$，从位置 $i$ 出发，下一步必须在 $i+1 \ldots 2i+1$ 中选一个再买，区间长度 $O(i)$。
>
> $\textit{dfs}(i)$ 记忆化该后继最小值；当 $2i \ge n$ 时买当前即可覆盖尾部。从 $1$ 调用。

我们定义一个函数 $\textit{dfs}(i)$，表示从第 $i$ 个水果开始购买所有水果所需要的最少金币数。那么答案就是 $\textit{dfs}(1)$。

函数 $\textit{dfs}(i)$ 的执行逻辑如下：

- 如果 $i \times 2 \geq n$，说明只要买第 $i - 1$ 个水果即可，剩余的水果都可以免费获得，所以返回 $\textit{prices}[i - 1]$。
- 否则，我们可以购买水果 $i$，然后在接下来的 $i + 1$ 到 $2i + 1$ 个水果中选择一个水果 $j$ 开始购买，那么 $\textit{dfs}(i) = \textit{prices}[i - 1] + \min_{i + 1 \le j \le 2i + 1} \textit{dfs}(j)$。

为了避免重复计算，我们使用记忆化搜索的方法，将已经计算过的结果保存起来，下次遇到相同的情况时，直接返回结果即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Buying 1-based index $i$ unlocks the next $i$ fruits for free. $n \le 1000$. From $i$, the next purchase is some $j \in [i+1,2i+1]$.
>
> $\textit{dfs}(i)$ memoizes that minimum; when $2i \ge n$, buying $i$ covers the tail. Start at $1$.

We define a function $\textit{dfs}(i)$ to represent the minimum number of coins needed to buy all the fruits starting from the $i$-th fruit. The answer is $\textit{dfs}(1)$.

The execution logic of the function $\textit{dfs}(i)$ is as follows:

- If $i \times 2 \geq n$, it means that buying the $(i - 1)$-th fruit is sufficient, and the remaining fruits can be obtained for free, so return $\textit{prices}[i - 1]$.
- Otherwise, we can buy fruit $i$, and then choose a fruit $j$ to start buying from the next $i + 1$ to $2i + 1$ fruits. Thus, $\textit{dfs}(i) = \textit{prices}[i - 1] + \min_{i + 1 \le j \le 2i + 1} \textit{dfs}(j)$.

To avoid redundant calculations, we use memoization to store the results that have already been computed. When encountering the same situation again, we directly return the result.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{prices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices，长度 n，初始化记忆数组 f"]) --> A["调用 dfs(1)"]
    A --> B{"2i ≥ n?"}
    B -->|"是"| C(["返回 prices[i-1]"])
    B -->|"否"| D{"f[i] 已记忆?"}
    D -->|"是"| E(["直接返回 f[i]"])
    D -->|"否"| F["枚举 j∈[i+1, 2i+1] 取 prices[i-1]+dfs(j) 最小值存入 f[i]"]
    F --> E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2944 Minimum Number of Coins for Fruits.js](./2944%20Minimum%20Number%20of%20Coins%20for%20Fruits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits/description/
 */

/**
 * @param {number[]} prices
 * @return {number}
 */
function minimumCoins(prices) {
    const n = prices.length;
    const f = Array(n + 1).fill(0);
    const dfs = (i)=>{
        if (i * 2 >= n) {
            return prices[i - 1];
        }
        if (f[i] === 0) {
            f[i] = 1 << 30;
            for(let j = i + 1; j <= i * 2 + 1; ++j){
                f[i] = Math.min(f[i], prices[i - 1] + dfs(j));
            }
        }
        return f[i];
    };
    return dfs(1);
}
```

### Go

> 源码：[2944 Minimum Number of Coins for Fruits.go](./2944%20Minimum%20Number%20of%20Coins%20for%20Fruits.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits/description/

func minimumCoins(prices []int) int {
	n := len(prices)
	f := make([]int, n+1)
	var dfs func(int) int
	dfs = func(i int) int {
		if i*2 >= n {
			return prices[i-1]
		}
		if f[i] == 0 {
			f[i] = 1 << 30
			for j := i + 1; j <= i*2+1; j++ {
				f[i] = min(f[i], dfs(j)+prices[i-1])
			}
		}
		return f[i]
	}
	return dfs(1)
}
```

### Rust

> 源码：[2944 Minimum Number of Coins for Fruits.rs](./2944%20Minimum%20Number%20of%20Coins%20for%20Fruits.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits/description/

impl Solution {
    pub fn minimum_coins(prices: Vec<i32>) -> i32 {
        let n = prices.len();
        let mut f = vec![0i32; n + 1];
        for i in (1..=n).rev() {
            if i * 2 >= n {
                f[i] = prices[i - 1];
            } else {
                let mut mn = i32::MAX;
                for j in (i + 1)..=(i * 2 + 1) {
                    mn = mn.min(f[j]);
                }
                f[i] = prices[i - 1] + mn;
            }
        }
        f[1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2944](https://leetcode.cn/problems/minimum-number-of-coins-for-fruits/description/) · [LeetCode #2944](https://leetcode.com/problems/minimum-number-of-coins-for-fruits/description/)。
