# [2144. 打折购买糖果的最小开销 (Minimum Cost of Buying Candies With Discount)](https://leetcode.cn/problems/minimum-cost-of-buying-candies-with-discount/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-of-buying-candies-with-discount/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/description/) | 源码：[JavaScript](./2144%20Minimum%20Cost%20of%20Buying%20Candies%20With%20Discount.js) · [Go](./2144%20Minimum%20Cost%20of%20Buying%20Candies%20With%20Discount.go) · [Rust](./2144%20Minimum%20Cost%20of%20Buying%20Candies%20With%20Discount.rs)

## 题目描述

<p>一家商店正在打折销售糖果。每购买 <strong>两个</strong>&nbsp;糖果，商店会 <strong>免费</strong>&nbsp;送一个糖果。</p>

<p>免费送的糖果唯一的限制是：它的价格需要小于等于购买的两个糖果价格的 <strong>较小值</strong>&nbsp;。</p>

<ul>
	<li>比方说，总共有 <code>4</code>&nbsp;个糖果，价格分别为&nbsp;<code>1</code>&nbsp;，<code>2</code>&nbsp;，<code>3</code>&nbsp;和&nbsp;<code>4</code>&nbsp;，一位顾客买了价格为&nbsp;<code>2</code> 和&nbsp;<code>3</code>&nbsp;的糖果，那么他可以免费获得价格为 <code>1</code>&nbsp;的糖果，但不能获得价格为&nbsp;<code>4</code>&nbsp;的糖果。</li>
</ul>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>cost</code>&nbsp;，其中&nbsp;<code>cost[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个糖果的价格，请你返回获得 <strong>所有</strong>&nbsp;糖果的 <strong>最小</strong>&nbsp;总开销。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>cost = [1,2,3]
<b>输出：</b>5
<b>解释：</b>我们购买价格为 2 和 3 的糖果，然后免费获得价格为 1 的糖果。
总开销为 2 + 3 = 5 。这是开销最小的 <strong>唯一</strong>&nbsp;方案。
注意，我们不能购买价格为 1 和 3 的糖果，并免费获得价格为 2 的糖果。
这是因为免费糖果的价格必须小于等于购买的 2 个糖果价格的较小值。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>cost = [6,5,7,9,2,2]
<b>输出：</b>23
<b>解释：</b>最小总开销购买糖果方案为：
- 购买价格为 9 和 7 的糖果
- 免费获得价格为 6 的糖果
- 购买价格为 5 和 2 的糖果
- 免费获得价格为 2 的最后一个糖果
因此，最小总开销为 9 + 7 + 5 + 2 = 23 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>cost = [5,5]
<b>输出：</b>10
<b>解释：</b>由于只有 2 个糖果，我们需要将它们都购买，而且没有免费糖果。
所以总最小开销为 5 + 5 = 10 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= cost.length &lt;= 100</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每买两颗可免费获得一颗不超过二者较便宜者的糖。为让免费糖尽可能贵，应优先把贵的糖放进付费位置。枚举分组是多余的。
>
> 按价格降序排列后，每三颗中的第三颗免费，总开销为全部价格减去这些位置。
>
> 排序后用切片 $\textit{cost}[2::3]$ 求和并从总和中减去。

我们可以先将糖果按照价格从高到低排序，然后每三个糖果中取两个糖果，这样可以保证免费获得的糖果价格最高，从而使得总开销最小。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是糖果数。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> Every two paid candies grant one free candy that is no more expensive than the cheaper paid one. To maximize the free values we should pay for the expensive candies first. Searching partitions is unnecessary.
>
> After sorting prices descending, every third candy is free, so the cost is the total minus those positions.
>
> Sort and subtract $\textit{cost}[2::3]$ from the sum.

We can first sort the candies by price in descending order, then for every three candies, we take two. This ensures that the candies we get for free are the most expensive, thereby minimizing the total cost.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of candies.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入糖果价格数组 cost, 置 ans = 0"]) --> A["将 cost 升序排序, 指针 i 从末尾 n - 1 开始"]
    A --> B["将当前最贵两颗累加进开销 ans += cost[i] + cost[i-1]"]
    B --> C["跳过第 i - 2 颗免费糖果, 令 i -= 3"]
    C --> D{"指针 i ≥ 0?"}
    D -->|"是"| B
    D -->|"否"| Z(["返回购买全部糖果最小开销 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2144 Minimum Cost of Buying Candies With Discount.js](./2144%20Minimum%20Cost%20of%20Buying%20Candies%20With%20Discount.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/description/
 */

/**
 * @param {number[]} cost
 * @return {number}
 */
function minimumCost(cost) {
    cost.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = cost.length - 1; i >= 0; i -= 3){
        ans += cost[i];
        if (i) {
            ans += cost[i - 1];
        }
    }
    return ans;
}
```

### Go

> 源码：[2144 Minimum Cost of Buying Candies With Discount.go](./2144%20Minimum%20Cost%20of%20Buying%20Candies%20With%20Discount.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/description/

func minimumCost(cost []int) (ans int) {
	sort.Ints(cost)
	for i := len(cost) - 1; i >= 0; i -= 3 {
		ans += cost[i]
		if i > 0 {
			ans += cost[i-1]
		}
	}
	return
}
```

### Rust

> 源码：[2144 Minimum Cost of Buying Candies With Discount.rs](./2144%20Minimum%20Cost%20of%20Buying%20Candies%20With%20Discount.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/description/

impl Solution {
    pub fn minimum_cost(cost: Vec<i32>) -> i32 {
        let mut cost = cost;

        cost.sort_unstable_by(|lhs, rhs| rhs.cmp(lhs));

        let mut result = 0;
        let (chunks, remainder) = cost.as_chunks::<3>();

        for chunk in chunks {
            result += chunk[0] + chunk[1];
        }

        result += remainder.iter().sum::<i32>();

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2144](https://leetcode.cn/problems/minimum-cost-of-buying-candies-with-discount/description/) · [LeetCode #2144](https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/description/)。
