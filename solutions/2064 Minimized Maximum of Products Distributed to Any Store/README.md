# [2064. 分配给商店的最多商品的最小值 (Minimized Maximum of Products Distributed to Any Store)](https://leetcode.cn/problems/minimized-maximum-of-products-distributed-to-any-store/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimized-maximum-of-products-distributed-to-any-store/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/description/) | 源码：[JavaScript](./2064%20Minimized%20Maximum%20of%20Products%20Distributed%20to%20Any%20Store.js) · [Go](./2064%20Minimized%20Maximum%20of%20Products%20Distributed%20to%20Any%20Store.go) · [Rust](./2064%20Minimized%20Maximum%20of%20Products%20Distributed%20to%20Any%20Store.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，表示有&nbsp;<code>n</code>&nbsp;间零售商店。总共有&nbsp;<code>m</code>&nbsp;种商品，每种商品的数目用一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>quantities</code>&nbsp;表示，其中&nbsp;<code>quantities[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;种商品的数目。</p>

<p>你需要将 <strong>所有商品</strong>&nbsp;分配到零售商店，并遵守这些规则：</p>

<ul>
	<li>一间商店 <strong>至多</strong>&nbsp;只能有 <strong>一种商品</strong> ，但一间商店拥有的商品数目可以为&nbsp;<strong>任意</strong>&nbsp;件。</li>
	<li>分配后，每间商店都会被分配一定数目的商品（可能为 <code>0</code>&nbsp;件）。用&nbsp;<code>x</code>&nbsp;表示所有商店中分配商品数目的最大值，你希望 <code>x</code>&nbsp;越小越好。也就是说，你想 <strong>最小化</strong>&nbsp;分配给任意商店商品数目的 <strong>最大值</strong>&nbsp;。</li>
</ul>

<p>请你返回最小的可能的&nbsp;<code>x</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 6, quantities = [11,6]
<b>输出：</b>3
<strong>解释： </strong>一种最优方案为：
- 11 件种类为 0 的商品被分配到前 4 间商店，分配数目分别为：2，3，3，3 。
- 6 件种类为 1 的商品被分配到另外 2 间商店，分配数目分别为：3，3 。
分配给所有商店的最大商品数目为 max(2, 3, 3, 3, 3, 3) = 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 7, quantities = [15,10,10]
<b>输出：</b>5
<b>解释：</b>一种最优方案为：
- 15 件种类为 0 的商品被分配到前 3 间商店，分配数目为：5，5，5 。
- 10 件种类为 1 的商品被分配到接下来 2 间商店，数目为：5，5 。
- 10 件种类为 2 的商品被分配到最后 2 间商店，数目为：5，5 。
分配给所有商店的最大商品数目为 max(5, 5, 5, 5, 5, 5, 5) = 5 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>n = 1, quantities = [100000]
<b>输出：</b>100000
<b>解释：</b>唯一一种最优方案为：
- 所有 100000 件商品 0 都分配到唯一的商店中。
分配给所有商店的最大商品数目为 max(100000) = 100000 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == quantities.length</code></li>
	<li><code>1 &lt;= m &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= quantities[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 把各类商品分给 $n$ 家店，最小化单店件数上限 $x$。 $x$ 越大越容易分完，具有单调性。种类与 $n$ 均为 $10^5$，须 $O(m)$ 检验。
>
> 给定 $x$，第 $i$ 类需要 $\lceil q_i/x \rceil$ 家店，总和 $\le n$ 则可行。二分最小可行 $x$。

我们注意到，如果分配给任意商店商品数目的最大值为 $x$，且满足题目要求，那么 $x+1$ 也一定满足题目要求，这存在着单调性。因此我们可以通过二分查找，找到一个最小的 $x$，使得 $x$ 满足题目要求。

我们定义二分查找的左边界 $\textit{left}=1$，右边界 $\textit{right}=10^5$。对于二分查找的每一步，我们取中间值 $\textit{mid}$，判断是否存在一个分配方案，使得分配给任意商店商品数目的最大值为 $\textit{mid}$，如果存在，那么我们将右边界 $\textit{right}$ 移动到 $\textit{mid}$，否则将左边界 $\textit{left}$ 移动到 $\textit{mid}+1$。

二分查找结束后，答案即为 $\textit{left}$。

时间复杂度 $O(m \log M)$，空间复杂度 $O(1)$。其中 $m$ 为商品种类数，而 $M$ 为商品数目的最大值，本题中 $M \leq 10^5$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Distribute each product type to stores while minimizing the per-store cap $x$. Larger $x$ is always easier, so the predicate is monotone. Both $m$ and $n$ reach $10^5$, so a check must be $O(m)$.
>
> Type $i$ needs $\lceil q_i/x \rceil$ stores; feasibility is their sum $\le n$. Binary-search the least such $x$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入商店数 n 与商品数组 quantities"]) --> A["确定二分范围 [1, max(quantities)]"]
    A --> B["取中点上限 mid, 累加各品类所需商店数 ceil(q / mid)"]
    B --> C{"总需商店数 ≤ n?"}
    C -->|"是"| D["可行, 令 right = mid 尝试更小上限"]
    C -->|"否"| E["不可行, 令 left = mid + 1"]
    D --> A
    E --> A
    A -->|"left == right"| Z(["返回最小化最大值 left"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2064 Minimized Maximum of Products Distributed to Any Store.js](./2064%20Minimized%20Maximum%20of%20Products%20Distributed%20to%20Any%20Store.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/description/
 */

/**
 * @param {number} n
 * @param {number[]} quantities
 * @return {number}
 */
function minimizedMaximum(n, quantities) {
    let left = 1;
    let right = 1e5;
    while(left < right){
        const mid = left + right >> 1;
        let cnt = 0;
        for (const v of quantities){
            cnt += Math.ceil(v / mid);
        }
        if (cnt <= n) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

### Go

> 源码：[2064 Minimized Maximum of Products Distributed to Any Store.go](./2064%20Minimized%20Maximum%20of%20Products%20Distributed%20to%20Any%20Store.go)

```go
// @desc see:https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/description/

func minimizedMaximum(n int, quantities []int) int {
	return 1 + sort.Search(1e5, func(x int) bool {
		x++
		cnt := 0
		for _, v := range quantities {
			cnt += (v + x - 1) / x
		}
		return cnt <= n
	})
}
```

### Rust

> 源码：[2064 Minimized Maximum of Products Distributed to Any Store.rs](./2064%20Minimized%20Maximum%20of%20Products%20Distributed%20to%20Any%20Store.rs)

```rust
// @desc see:https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/description/

use std::num::NonZeroU32;

impl Solution {
    fn check(mut n: u32, quantities: &[i32], limit: NonZeroU32) -> bool {
        for &quantity in quantities {
            let required = (quantity.cast_unsigned() + limit.get() - 1) / limit;

            if n < required {
                return false;
            }

            n -= required;
        }

        true
    }

    pub fn minimized_maximum(n: i32, quantities: Vec<i32>) -> i32 {
        let n = n.cast_unsigned();
        let quantities = quantities.as_slice();
        let mut left = 1;
        let mut right = quantities.iter().copied().map(i32::cast_unsigned).max().unwrap();

        while left < right {
            let middle = u32::midpoint(left, right);

            if Self::check(n, quantities, NonZeroU32::new(middle).unwrap()) {
                right = middle;
            } else {
                left = middle + 1;
            }
        }

        left as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2064](https://leetcode.cn/problems/minimized-maximum-of-products-distributed-to-any-store/description/) · [LeetCode #2064](https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/description/)。
