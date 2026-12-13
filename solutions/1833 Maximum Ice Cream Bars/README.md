# [1833. 雪糕的最大数量 (Maximum Ice Cream Bars)](https://leetcode.cn/problems/maximum-ice-cream-bars/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`计数排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-ice-cream-bars/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-ice-cream-bars/description/) | 源码：[JavaScript](./1833%20Maximum%20Ice%20Cream%20Bars.js) · [Go](./1833%20Maximum%20Ice%20Cream%20Bars.go) · [Rust](./1833%20Maximum%20Ice%20Cream%20Bars.rs)

## 题目描述

<p>夏日炎炎，小男孩 Tony 想买一些雪糕消消暑。</p>

<p>商店中新到 <code>n</code> 支雪糕，用长度为 <code>n</code> 的数组 <code>costs</code> 表示雪糕的定价，其中 <code>costs[i]</code> 表示第 <code>i</code> 支雪糕的现金价格。Tony 一共有 <code>coins</code> 现金可以用于消费，他想要买尽可能多的雪糕。</p>

<p><strong>注意：</strong>Tony 可以按任意顺序购买雪糕。</p>

<p>给你价格数组 <code>costs</code> 和现金量 <code>coins</code> ，请你计算并返回 Tony 用 <code>coins</code> 现金能够买到的雪糕的 <strong>最大数量</strong> 。</p>

<p>你必须使用计数排序解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>costs = [1,3,2,4,1], coins = 7
<strong>输出：</strong>4
<strong>解释：</strong>Tony 可以买下标为 0、1、2、4 的雪糕，总价为 1 + 3 + 2 + 1 = 7
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>costs = [10,6,8,7,7,8], coins = 5
<strong>输出：</strong>0
<strong>解释：</strong>Tony 没有足够的钱买任何一支雪糕。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>costs = [1,6,3,1,2,5], coins = 20
<strong>输出：</strong>6
<strong>解释：</strong>Tony 可以买下所有的雪糕，总价为 1 + 6 + 3 + 1 + 2 + 5 = 18 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>costs.length == n</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= costs[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= coins &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 预算固定，买尽可能多支雪糕，顺序不限。若优先买贵的，数量一定不会更多。
>
> 按价格升序购买，直到下一支超过剩余硬币。排序后一次扫描即得最大支数。

要买尽可能多的雪糕，且可以按任意顺序购买，因此，我们应该优先选择定价小的雪糕。

对数组 `costs` 进行排序，然后从定价最小的雪糕开始，依次购买，直到不能购买为止，返回能购买的雪糕数量。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{costs}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> The budget is fixed and we may buy in any order. Buying expensive bars first cannot increase the count.
>
> Sort by price and buy from cheapest to dearest until the next bar exceeds the remaining coins. One pass after sorting yields the maximum count.

To buy as many ice creams as possible, and they can be purchased in any order, we should prioritize choosing ice creams with lower prices.

Sort the $\textit{costs}$ array, and then start buying from the ice cream with the lowest price, one by one, until it is no longer possible to buy, and return the number of ice creams that can be bought.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the $\textit{costs}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 costs 与 coins"]) --> A["将雪糕价格 costs 升序排序"]
    A --> B["依次遍历第 i 支雪糕"]
    B --> C{"coins 小于 costs[i]?"}
    C -->|"是"| D(["返回已买数量 i"])
    C -->|"否"| E["扣除花费 coins -= costs[i]"]
    E --> B
    B -->|"全部购买"| Z(["返回 n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1833 Maximum Ice Cream Bars.js](./1833%20Maximum%20Ice%20Cream%20Bars.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-ice-cream-bars/description/
 */

/**
 * @param {number[]} costs
 * @param {number} coins
 * @return {number}
 */
var maxIceCream = function (costs, coins) {
    costs.sort((a, b) => a - b);
    const n = costs.length;
    for (let i = 0; i < n; ++i) {
        if (coins < costs[i]) {
            return i;
        }
        coins -= costs[i];
    }
    return n;
};
```

### Go

> 源码：[1833 Maximum Ice Cream Bars.go](./1833%20Maximum%20Ice%20Cream%20Bars.go)

```go
// @desc see:https://leetcode.com/problems/maximum-ice-cream-bars/description/

func maxIceCream(costs []int, coins int) int {
	sort.Ints(costs)
	for i, c := range costs {
		if coins < c {
			return i
		}
		coins -= c
	}
	return len(costs)
}
```

### Rust

> 源码：[1833 Maximum Ice Cream Bars.rs](./1833%20Maximum%20Ice%20Cream%20Bars.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-ice-cream-bars/description/

impl Solution {
    pub fn max_ice_cream(costs: Vec<i32>, coins: i32) -> i32 {
        let costs = costs.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let iter_costs = || costs.iter().copied();
        let min = iter_costs().min().unwrap();

        assert_ne!(min, 0);

        let max = iter_costs().max().unwrap();
        let mut counts = vec![0; (max - min) as usize + 1].into_boxed_slice();

        for cost in costs {
            counts[(cost - min) as usize] += 1;
        }

        let mut coins = coins.cast_unsigned();
        let mut result = 0;

        for (cost, &count) in (min..u32::MAX).zip(&*counts) {
            let total_cost = cost * count;

            if total_cost < coins {
                coins -= total_cost;
                result += count;
            } else {
                result += coins / cost;

                break;
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1833](https://leetcode.cn/problems/maximum-ice-cream-bars/description/) · [LeetCode #1833](https://leetcode.com/problems/maximum-ice-cream-bars/description/)。
