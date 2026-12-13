# [2600. K 件物品的最大和 (K Items With the Maximum Sum)](https://leetcode.cn/problems/k-items-with-the-maximum-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/k-items-with-the-maximum-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-items-with-the-maximum-sum/description/) | 源码：[JavaScript](./2600%20K%20Items%20With%20the%20Maximum%20Sum.js) · [Go](./2600%20K%20Items%20With%20the%20Maximum%20Sum.go) · [Rust](./2600%20K%20Items%20With%20the%20Maximum%20Sum.rs)

## 题目描述

<p>袋子中装有一些物品，每个物品上都标记着数字 <code>1</code> 、<code>0</code> 或 <code>-1</code> 。</p>

<p>给你四个非负整数 <code>numOnes</code> 、<code>numZeros</code> 、<code>numNegOnes</code> 和 <code>k</code> 。</p>

<p>袋子最初包含：</p>

<ul>
	<li><code>numOnes</code> 件标记为 <code>1</code> 的物品。</li>
	<li><code>numZeros</code> 件标记为 <code>0</code> 的物品。</li>
	<li><code>numNegOnes</code> 件标记为 <code>-1</code> 的物品。</li>
</ul>

<p>现计划从这些物品中恰好选出 <code>k</code> 件物品。返回所有可行方案中，物品上所标记数字之和的最大值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>numOnes = 3, numZeros = 2, numNegOnes = 0, k = 2
<strong>输出：</strong>2
<strong>解释：</strong>袋子中的物品分别标记为 {1, 1, 1, 0, 0} 。取 2 件标记为 1 的物品，得到的数字之和为 2 。
可以证明 2 是所有可行方案中的最大值。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>numOnes = 3, numZeros = 2, numNegOnes = 0, k = 4
<strong>输出：</strong>3
<strong>解释：</strong>袋子中的物品分别标记为 {1, 1, 1, 0, 0} 。取 3 件标记为 1 的物品，1 件标记为 0 的物品，得到的数字之和为 3 。
可以证明 3 是所有可行方案中的最大值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= numOnes, numZeros, numNegOnes &lt;= 50</code></li>
	<li><code>0 &lt;= k &lt;= numOnes + numZeros + numNegOnes</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 三种标记的取值固定，若枚举取了几件 $1$、几件 $0$、几件 $-1$，组合数随 $k$ 线性增长。题目要求恰好取 $k$ 件且和最大，而 $k$ 与各计数均不超过 $50$，穷举可行，但并无必要。
>
> 和由 $1$、 $0$、 $-1$ 线性叠加，多取一件 $1$ 严格优于多取一件 $0$，多取一件 $0$ 又优于多取一件 $-1$。因此最优策略唯一：先取尽 $1$，不足再取 $0$，仍不足才取 $-1$。
>
> 比较 $k$ 与 $\textit{numOnes}$、 $\textit{numZeros}$ 即可在常数时间内落到上述三段之一，无需真正构造选取方案。

根据题目描述，我们应该尽可能多地取标记为 $1$ 的物品，然后取标记为 $0$ 的物品，最后取标记为 $-1$ 的物品。

因此：

- 如果袋子中的物品标记为 $1$ 的数量大于等于 $k$，那么取 $k$ 件物品，数字之和为 $k$；
- 如果袋子中的物品标记为 $1$ 的数量小于 $k$，那么取 $\textit{numOnes}$ 件物品，数字之和为 $\textit{numOnes}$；如果标记为 $0$ 的物品数量大于等于 $k - \textit{numOnes}$，那么再取 $k - \textit{numOnes}$ 件物品，数字之和还是 $\textit{numOnes}$；
- 否则，我们再从标记为 $-1$ 的物品中取 $k - \textit{numOnes} - \textit{numZeros}$ 件物品，数字之和为 $\textit{numOnes} - (k - \textit{numOnes} - \textit{numZeros})$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The three labels are fixed. Enumerating how many $1$s, $0$s, and $-1$s we take grows linearly with $k$. The counts are at most $50$, so brute force would pass, but it is unnecessary.
>
> The sum is a linear combination of $1$, $0$, and $-1$: taking one more $1$ is strictly better than taking one more $0$, which is better than taking one more $-1$. The unique optimum is therefore to take all $1$s first, then $0$s, and only then $-1$s.
>
> Comparing $k$ with $\textit{numOnes}$ and $\textit{numZeros}$ places us in one of those three cases in constant time, without constructing the selection.

According to the problem description, we should take as many items marked as $1$ as possible, then take items marked as $0$, and finally take items marked as $-1$.

Thus:

- If the number of items marked as $1$ in the bag is greater than or equal to $k$, we take $k$ items, and the sum of the numbers is $k$.
- If the number of items marked as $1$ is less than $k$, we take $\textit{numOnes}$ items, resulting in a sum of $\textit{numOnes}$. If the number of items marked as $0$ is greater than or equal to $k - \textit{numOnes}$, we take $k - \textit{numOnes}$ more items, keeping the sum at $\textit{numOnes}$.
- Otherwise, we take $k - \textit{numOnes} - \textit{numZeros}$ items from those marked as $-1$, resulting in a sum of $\textit{numOnes} - (k - \textit{numOnes} - \textit{numZeros})$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 numOnes, numZeros, numNegOnes, k"]) --> A{"numOnes ≥ k?"}
    A -->|"是"| B(["全取 1 并返回 k"])
    A -->|"否"| C{"numOnes + numZeros ≥ k?"}
    C -->|"是"| D(["取尽 1 与部分 0 并返回 numOnes"])
    C -->|"否"| E(["返回 numOnes - (k - numOnes - numZeros)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2600 K Items With the Maximum Sum.js](./2600%20K%20Items%20With%20the%20Maximum%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-items-with-the-maximum-sum/description/
 */

/**
 * @param {number} numOnes
 * @param {number} numZeros
 * @param {number} numNegOnes
 * @param {number} k
 * @return {number}
 */
function kItemsWithMaximumSum(numOnes, numZeros, numNegOnes, k) {
    if (numOnes >= k) {
        return k;
    }
    if (numZeros >= k - numOnes) {
        return numOnes;
    }
    return numOnes - (k - numOnes - numZeros);
}
```

### Go

> 源码：[2600 K Items With the Maximum Sum.go](./2600%20K%20Items%20With%20the%20Maximum%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/k-items-with-the-maximum-sum/description/

func kItemsWithMaximumSum(numOnes int, numZeros int, numNegOnes int, k int) int {
	if numOnes >= k {
		return k
	}
	if numZeros >= k-numOnes {
		return numOnes
	}
	return numOnes - (k - numOnes - numZeros)
}
```

### Rust

> 源码：[2600 K Items With the Maximum Sum.rs](./2600%20K%20Items%20With%20the%20Maximum%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/k-items-with-the-maximum-sum/description/

impl Solution {
    pub fn k_items_with_maximum_sum(
        num_ones: i32,
        num_zeros: i32,
        num_neg_ones: i32,
        k: i32,
    ) -> i32 {
        if num_ones > k {
            return k;
        }

        if num_ones + num_zeros > k {
            return num_ones;
        }

        num_ones - (k - num_ones - num_zeros)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2600](https://leetcode.cn/problems/k-items-with-the-maximum-sum/description/) · [LeetCode #2600](https://leetcode.com/problems/k-items-with-the-maximum-sum/description/)。
