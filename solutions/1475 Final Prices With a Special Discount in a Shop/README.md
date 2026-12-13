# [1475. 商品折扣后的最终价格 (Final Prices With a Special Discount in a Shop)](https://leetcode.cn/problems/final-prices-with-a-special-discount-in-a-shop/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/final-prices-with-a-special-discount-in-a-shop/description/) · [LeetCode 英文题面](https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/description/) | 源码：[JavaScript](./1475%20Final%20Prices%20With%20a%20Special%20Discount%20in%20a%20Shop.js) · [Go](./1475%20Final%20Prices%20With%20a%20Special%20Discount%20in%20a%20Shop.go) · [Rust](./1475%20Final%20Prices%20With%20a%20Special%20Discount%20in%20a%20Shop.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>prices</code>&nbsp;，其中&nbsp;<code>prices[i]</code>&nbsp;是商店里第&nbsp;<code>i</code>&nbsp;件商品的价格。</p>

<p>商店里正在进行促销活动，如果你要买第&nbsp;<code>i</code>&nbsp;件商品，那么你可以得到与 <code>prices[j]</code> 相等的折扣，其中&nbsp;<code>j</code>&nbsp;是满足&nbsp;<code>j &gt; i</code>&nbsp;且&nbsp;<code>prices[j] &lt;= prices[i]</code>&nbsp;的&nbsp;<strong>最小下标</strong>&nbsp;，如果没有满足条件的&nbsp;<code>j</code>&nbsp;，你将没有任何折扣。</p>

<p>请你返回一个数组，数组中第&nbsp;<code>i</code>&nbsp;个元素是折扣后你购买商品 <code>i</code>&nbsp;最终需要支付的价格。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>prices = [8,4,6,2,3]
<strong>输出：</strong>[4,2,4,2,3]
<strong>解释：</strong>
商品 0 的价格为 price[0]=8 ，你将得到 prices[1]=4 的折扣，所以最终价格为 8 - 4 = 4 。
商品 1 的价格为 price[1]=4 ，你将得到 prices[3]=2 的折扣，所以最终价格为 4 - 2 = 2 。
商品 2 的价格为 price[2]=6 ，你将得到 prices[3]=2 的折扣，所以最终价格为 6 - 2 = 4 。
商品 3 和 4 都没有折扣。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>prices = [1,2,3,4,5]
<strong>输出：</strong>[1,2,3,4,5]
<strong>解释：</strong>在这个例子中，所有商品都没有折扣。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>prices = [10,1,1,6]
<strong>输出：</strong>[9,0,1,6]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 500</code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10^3</code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 折扣是右侧第一个不超过当前价格的值。 $n\le 500$ 可双重循环，单调栈可在线性时间内找「下一个更小或相等」。从右往左维护递增栈，栈顶即折扣，就地改写。

题目实际上是求每个元素右侧第一个比它小的元素，可以使用单调栈来解决。

我们逆序遍历数组 $\textit{prices}$，利用单调栈找出左侧最近一个比当前元素小的元素，然后计算折扣。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> The discount is the next price to the right that is at most the current one. $n\le 500$ would allow a double loop; a monotonic stack finds the next smaller-or-equal in linear time. Scan right to left on an increasing stack and subtract in place.

The problem is essentially to find the first element on the right side that is smaller than each element. We can use a monotonic stack to solve this.

We traverse the array $\textit{prices}$ in reverse order, using the monotonic stack to find the nearest smaller element on the left side of the current element, and then calculate the discount.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{prices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices 数组"]) --> A["初始化单调递增栈 stk，从右向左遍历"]
    A --> B{"栈非空且栈顶 大于 prices[i]?"}
    B -->|"是"| C["弹出栈顶元素"]
    C --> B
    B -->|"否"| D["若栈非空则 prices[i] 减去栈顶，原价入栈"]
    D --> E{"是否还有左侧元素?"}
    E -->|"是"| A
    E -->|"否"| Z(["返回折扣后的 prices"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1475 Final Prices With a Special Discount in a Shop.js](./1475%20Final%20Prices%20With%20a%20Special%20Discount%20in%20a%20Shop.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/description/
 */

/**
 * @param {number[]} prices
 * @return {number[]}
 */
var finalPrices = function (prices) {
    const stk = [];
    for (let i = prices.length - 1; ~i; --i) {
        const x = prices[i];
        while (stk.length && stk.at(-1) > x) {
            stk.pop();
        }
        prices[i] -= stk.at(-1) || 0;
        stk.push(x);
    }
    return prices;
};
```

### Go

> 源码：[1475 Final Prices With a Special Discount in a Shop.go](./1475%20Final%20Prices%20With%20a%20Special%20Discount%20in%20a%20Shop.go)

```go
// @desc see:https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/description/

func finalPrices(prices []int) []int {
	stk := []int{}
	for i := len(prices) - 1; i >= 0; i-- {
		x := prices[i]
		for len(stk) > 0 && stk[len(stk)-1] > x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			prices[i] -= stk[len(stk)-1]
		}
		stk = append(stk, x)
	}
	return prices
}
```

### Rust

> 源码：[1475 Final Prices With a Special Discount in a Shop.rs](./1475%20Final%20Prices%20With%20a%20Special%20Discount%20in%20a%20Shop.rs)

```rust
// @desc see:https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/description/

impl Solution {
    pub fn final_prices(mut prices: Vec<i32>) -> Vec<i32> {
        let mut stk: Vec<i32> = Vec::new();
        for i in (0..prices.len()).rev() {
            let x = prices[i];
            while !stk.is_empty() && x < *stk.last().unwrap() {
                stk.pop();
            }
            if let Some(&top) = stk.last() {
                prices[i] -= top;
            }
            stk.push(x);
        }
        prices
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1475](https://leetcode.cn/problems/final-prices-with-a-special-discount-in-a-shop/description/) · [LeetCode #1475](https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/description/)。
