# [3789. 采购的最小花费 (Minimum Cost to Acquire Required Items)](https://leetcode.cn/problems/minimum-cost-to-acquire-required-items/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-acquire-required-items/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-acquire-required-items/description/) | 源码：[JavaScript](./3789%20Minimum%20Cost%20to%20Acquire%20Required%20Items.js) · [Go](./3789%20Minimum%20Cost%20to%20Acquire%20Required%20Items.go) · [Rust](./3789%20Minimum%20Cost%20to%20Acquire%20Required%20Items.rs)

## 题目描述

<p>给你五个整数 <code>cost1</code>, <code>cost2</code>, <code>costBoth</code>, <code>need1</code> 和 <code>need2</code>。</p>

<p>有三种类型的物品可以购买：</p>

<ul>
	<li><strong>类型 1</strong> 的物品花费 <code>cost1</code>，并仅满足类型 1 的需求 1 个单位。</li>
	<li><strong>类型 2</strong> 的物品花费 <code>cost2</code>，并仅满足类型 2 的需求 1 个单位。</li>
	<li><strong>类型 3</strong> 的物品花费 <code>costBoth</code>，同时满足类型 1 和类型 2 的需求各 1 个单位。</li>
</ul>

<p>你需要购买足够的物品，使得：</p>

<ul>
	<li>满足类型 1 的总需求&nbsp;<strong>至少</strong>&nbsp;为 <code>need1</code>。</li>
	<li>满足类型 2 的总需求<strong>&nbsp;至少</strong>&nbsp;为 <code>need2</code>。</li>
</ul>

<p>返回满足这些需求的&nbsp;<strong>最小&nbsp;</strong>可能总花费。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">cost1 = 3, cost2 = 2, costBoth = 1, need1 = 3, need2 = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>购买 3 个类型 3 的物品，总花费为 <code>3 * 1 = 3</code>，此时类型 1 的总需求满足 3（<code>&gt;= need1 = 3</code>），类型 2 的总需求满足 3（<code>&gt;= need2 = 2</code>）。<br />
任何其他有效的购买方案都会花费更多，因此最小总花费为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">cost1 = 5, cost2 = 4, costBoth = 15, need1 = 2, need2 = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">22</span></p>

<p><strong>解释：</strong></p>

<p>购买 <code>need1 = 2</code> 个类型 1 的物品和 <code>need2 = 3</code> 个类型 2 的物品，总花费为 <code>2 * 5 + 3 * 4 = 10 + 12 = 22</code>。<br />
任何其他有效的购买方案都会花费更多，因此最小总花费为 22。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">cost1 = 5, cost2 = 4, costBoth = 15, need1 = 0, need2 = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>由于不需要任何物品（<code>need1 = need2 = 0</code>），因此无需购买，总花费为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= cost1, cost2, costBoth &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= need1, need2 &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> 两种需求可用单品或捆绑满足， $\textit{need}$ 很大不能逐件模拟。方案只有三类：全买单品、全买捆绑、先买 $\min(\textit{need1},\textit{need2})$ 个捆绑再补单品。三种花费取最小。

我们可以将购买物品的方案分为三种情况：

1. 只购买类型 1 和类型 2 的物品，那么总花费为 $a = \textit{need1} \times \textit{cost1} + \textit{need2} \times \textit{cost2}$。
2. 只购买类型 3 的物品，那么总花费为 $b = \textit{costBoth} \times \max(\textit{need1}, \textit{need2})$。
3. 购买部分类型 3 的物品，剩余的需求分别购买类型 1 和类型 2 的物品。设 $mn = \min(\textit{need1}, \textit{need2})$，那么总花费为 $c = \textit{costBoth} \times mn + (\textit{need1} - mn) \times \textit{cost1} + (\textit{need2} - mn) \times \textit{cost2}$。

最后，我们返回三种情况中的最小值 $\min(a, b, c)$ 即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> Each demand can be filled by a single-type item or by a bundle, and the needs are too large to simulate unit by unit. Only three policies matter: buy only singles, buy only bundles, or buy $\min(\textit{need1},\textit{need2})$ bundles and finish with singles. We take the cheapest of the three.

We can divide the purchasing strategy into three cases:

1. Only buy Type 1 and Type 2 items. The total cost is $a = \textit{need1} \times \textit{cost1} + \textit{need2} \times \textit{cost2}$.
2. Only buy Type 3 items. The total cost is $b = \textit{costBoth} \times \max(\textit{need1}, \textit{need2})$.
3. Buy some Type 3 items, and purchase Type 1 and Type 2 items separately for the remaining needs. Let $mn = \min(\textit{need1}, \textit{need2})$, then the total cost is $c = \textit{costBoth} \times mn + (\textit{need1} - mn) \times \textit{cost1} + (\textit{need2} - mn) \times \textit{cost2}$.

Finally, we return the minimum value among the three cases, $\min(a, b, c)$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单价 cost1, cost2, costBoth 与需求 need1, need2"]) --> A["计算全买单品花费 a = need1*cost1 + need2*cost2"]
    A --> B["计算全买捆绑花费 b = max(need1, need2) * costBoth"]
    B --> C["取公共量 mn = min(need1, need2) 先买捆绑"]
    C --> D["补买剩余差额单品得方案花费 c"]
    D --> Z(["返回 min(a, b, c)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3789 Minimum Cost to Acquire Required Items.js](./3789%20Minimum%20Cost%20to%20Acquire%20Required%20Items.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-acquire-required-items/description/
 */

/**
 * @param {number} cost1
 * @param {number} cost2
 * @param {number} costBoth
 * @param {number} need1
 * @param {number} need2
 * @return {number}
 */
function minimumCost(cost1, cost2, costBoth, need1, need2) {
    const a = need1 * cost1 + need2 * cost2;
    const b = costBoth * Math.max(need1, need2);
    const mn = Math.min(need1, need2);
    const c = costBoth * mn + (need1 - mn) * cost1 + (need2 - mn) * cost2;
    return Math.min(a, b, c);
}
```

### Go

> 源码：[3789 Minimum Cost to Acquire Required Items.go](./3789%20Minimum%20Cost%20to%20Acquire%20Required%20Items.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-acquire-required-items/description/

func minimumCost(cost1 int, cost2 int, costBoth int, need1 int, need2 int) int64 {
	a := int64(need1)*int64(cost1) + int64(need2)*int64(cost2)
	b := int64(costBoth) * int64(max(need1, need2))
	mn := min(need1, need2)
	c := int64(costBoth)*int64(mn) +
		int64(need1-mn)*int64(cost1) +
		int64(need2-mn)*int64(cost2)
	return min(a, min(b, c))
}
```

### Rust

> 源码：[3789 Minimum Cost to Acquire Required Items.rs](./3789%20Minimum%20Cost%20to%20Acquire%20Required%20Items.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-acquire-required-items/description/

impl Solution {
    pub fn minimum_cost(cost1: i32, cost2: i32, cost_both: i32, need1: i32, need2: i32) -> i64 {
        let (c1, c2, cb) = (cost1 as i64, cost2 as i64, cost_both as i64);
        let (n1, n2) = (need1 as i64, need2 as i64);
        let a = n1 * c1 + n2 * c2;
        let b = cb * n1.max(n2);
        let mn = n1.min(n2);
        let c = cb * mn + (n1 - mn) * c1 + (n2 - mn) * c2;
        a.min(b).min(c)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3789](https://leetcode.cn/problems/minimum-cost-to-acquire-required-items/description/) · [LeetCode #3789](https://leetcode.com/problems/minimum-cost-to-acquire-required-items/description/)。
