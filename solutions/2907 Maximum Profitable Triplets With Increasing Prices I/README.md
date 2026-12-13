# [2907. 价格递增的最大利润三元组 I (Maximum Profitable Triplets With Increasing Prices I) 🔒](https://leetcode.cn/problems/maximum-profitable-triplets-with-increasing-prices-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-profitable-triplets-with-increasing-prices-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/description/) | 源码：[JavaScript](./2907%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20I.js) · [Go](./2907%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20I.go) · [Rust](./2907%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20I.rs)

## 题目描述

<p>给定两个长度为 <code>n</code> 的 <b>下标从 0 开始</b>&nbsp;的数组 <code>prices</code> 和 <code>profits</code>。商店里有 <code>n</code> 件商品，其中第 <code>i</code> 件商品的价格为 <code>prices[i]</code>，利润为 <code>profits[i]</code>。</p>

<p>我们必须按照以下条件选择三件商品：</p>

<ul>
	<li><code>prices[i] &lt; prices[j] &lt; prices[k]</code>，其中 <code>i &lt; j &lt; k</code>。</li>
</ul>

<p>如果我们选择满足上述条件的索引 <code>i</code>，<code>j</code> 和 <code>k</code> 的商品，那么利润就是 <code>profits[i] + profits[j] + profits[k]</code>。</p>

<p>返回我们能得到的最大利润，如果无法选择三件满足条件的商品，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b> prices = [10,2,3,4], profits = [100,2,7,10]
<b>输出：</b> 19
<b>解释：</b> 我们不能选择索引为 i=0 的商品，因为不存在索引 j 和 k 满足条件。
所以我们能选择的唯一三元组是索引为 1，2 和 3 的商品，这是一个有效的选择，因为 prices[1] &lt; prices[2] &lt; prices[3]。
答案就是它们的利润之和，即 2 + 7 + 10 = 19。</pre>

<p><b>示例 2:</b></p>

<pre>
<b>输入：</b> prices = [1,2,3,4,5], profits = [1,5,3,4,6]
<b>输出：</b> 15
<b>解释：</b> 我们可以选择任意三件商品，因为对于每个索引三元组 i，j 和 k 满足 i &lt; j &lt; k，条件都成立。
因此我们能得到的最大利润就是三件最赚钱的商品，它们的索引分别是 1，3 和 4。
答案就是它们的利润之和，即 5 + 4 + 6 = 15。</pre>

<p><b>示例 3:</b></p>

<pre>
<b>输入：</b> prices = [4,3,2,1], profits = [33,20,19,87]
<b>输出：</b> -1
<b>解释：</b> 我们不能选择任何满足条件的索引三元组，所以我们返回 -1。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>3 &lt;= prices.length == profits.length &lt;= 2000</code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= profits[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举中间元素

> **思考**
>
> 合法三元组要求价格严格递增。枚举中间下标 $j$ 后，左侧只需价格更小的最大利润，右侧只需价格更大的最大利润；两者均可在 $O(n)$ 内扫出。 $n$ 较小时 $O(n^2)$ 足够。
>
> 若左侧或右侧不存在合法元素，则该 $j$ 无效。对所有合法 $j$ 取 $\textit{left}+\textit{profits}[j]+\textit{right}$ 的最大值。

我们可以枚举中间元素 $\textit{profits}[j]$，然后再枚举左边元素 $\textit{profits}[i]$ 和右边元素 $\textit{profits}[k]$。对于每个 $\textit{profits}[j]$，我们需要找到最大的 $\textit{profits}[i]$ 和最大的 $\textit{profits}[k]$，使得 $\textit{prices}[i] < \textit{prices}[j] < \textit{prices}[k]$。我们记 $\textit{left}$ 为 $\textit{profits}[j]$ 左边的最大值，而 $\textit{right}$ 为 $\textit{profits}[j]$ 右边的最大值。如果存在，那么我们更新答案为 $\textit{ans} = \max(\textit{ans}, \textit{left} + \textit{profits}[j] + \textit{right})$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Enumerate the Middle Element

> **Thinking**
>
> A valid triplet needs strictly increasing prices. After fixing the middle index $j$, the left side wants the largest profit among cheaper items and the right side the largest among costlier ones; each side is a linear scan. For modest $n$, $O(n^2)$ suffices.
>
> If either side is empty, $j$ is unusable. The answer is the maximum of $\textit{left}+\textit{profits}[j]+\textit{right}$ over valid $j$.

We can enumerate the middle element $\textit{profits}[j]$, and then enumerate the left element $\textit{profits}[i]$ and the right element $\textit{profits}[k]$. For each $\textit{profits}[j]$, we need to find the maximum $\textit{profits}[i]$ and the maximum $\textit{profits}[k]$ such that $\textit{prices}[i] < \textit{prices}[j] < \textit{prices}[k]$. We define $\textit{left}$ as the maximum value on the left of $\textit{profits}[j]$, and $\textit{right}$ as the maximum value on the right of $\textit{profits}[j]$. If they exist, we update the answer as $\textit{ans} = \max(\textit{ans}, \textit{left} + \textit{profits}[j] + \textit{right})$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices 与 profits"]) --> A["初始化最大利润 ans = -1"]
    A --> B["枚举中间下标 j"]
    B --> C["左扫找更低价格的最大利润 left"]
    C --> D["右扫找更高价格的最大利润 right"]
    D --> E{"left 大于 0 且 right 大于 0?"}
    E -->|"是"| F["更新 ans = max(ans, left+profits[j]+right)"]
    E -->|"否"| G["继续枚举下一个 j"]
    F --> G
    G --> Z(["返回最大利润 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2907 Maximum Profitable Triplets With Increasing Prices I.js](./2907%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/description/
 */

function maxProfit(prices, profits) {
    const n = prices.length;
    let ans = -1;
    for(let j = 0; j < n; ++j){
        let [left, right] = [
            0,
            0
        ];
        for(let i = 0; i < j; ++i){
            if (prices[i] < prices[j]) {
                left = Math.max(left, profits[i]);
            }
        }
        for(let k = j + 1; k < n; ++k){
            if (prices[j] < prices[k]) {
                right = Math.max(right, profits[k]);
            }
        }
        if (left > 0 && right > 0) {
            ans = Math.max(ans, left + profits[j] + right);
        }
    }
    return ans;
}
```

### Go

> 源码：[2907 Maximum Profitable Triplets With Increasing Prices I.go](./2907%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/description/

func maxProfit(prices []int, profits []int) int {
	n := len(prices)
	ans := -1
	for j, x := range profits {
		left, right := 0, 0
		for i := 0; i < j; i++ {
			if prices[i] < prices[j] {
				left = max(left, profits[i])
			}
		}
		for k := j + 1; k < n; k++ {
			if prices[j] < prices[k] {
				right = max(right, profits[k])
			}
		}
		if left > 0 && right > 0 {
			ans = max(ans, left+x+right)
		}
	}
	return ans
}
```

### Rust

> 源码：[2907 Maximum Profitable Triplets With Increasing Prices I.rs](./2907%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>, profits: Vec<i32>) -> i32 {
        let n = prices.len();
        let mut ans = -1;

        for j in 0..n {
            let mut left = 0;
            let mut right = 0;

            for i in 0..j {
                if prices[i] < prices[j] {
                    left = left.max(profits[i]);
                }
            }

            for k in j + 1..n {
                if prices[j] < prices[k] {
                    right = right.max(profits[k]);
                }
            }

            if left > 0 && right > 0 {
                ans = ans.max(left + profits[j] + right);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2907](https://leetcode.cn/problems/maximum-profitable-triplets-with-increasing-prices-i/description/) · [LeetCode #2907](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/description/)。
