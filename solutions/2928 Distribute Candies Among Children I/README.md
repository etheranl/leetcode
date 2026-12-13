# [2928. 给小朋友们分糖果 I (Distribute Candies Among Children I)](https://leetcode.cn/problems/distribute-candies-among-children-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`组合数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-candies-among-children-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-candies-among-children-i/description/) | 源码：[JavaScript](./2928%20Distribute%20Candies%20Among%20Children%20I.js) · [Go](./2928%20Distribute%20Candies%20Among%20Children%20I.go) · [Rust](./2928%20Distribute%20Candies%20Among%20Children%20I.rs)

## 题目描述

<p>给你两个正整数&nbsp;<code>n</code> 和&nbsp;<code>limit</code>&nbsp;。</p>

<p>请你将 <code>n</code>&nbsp;颗糖果分给 <code>3</code>&nbsp;位小朋友，确保没有任何小朋友得到超过 <code>limit</code>&nbsp;颗糖果，请你返回满足此条件下的&nbsp;<strong>总方案数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>n = 5, limit = 2
<b>输出：</b>3
<b>解释：</b>总共有 3 种方法分配 5 颗糖果，且每位小朋友的糖果数不超过 2 ：(1, 2, 2) ，(2, 1, 2) 和 (2, 2, 1) 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 3, limit = 3
<b>输出：</b>10
<b>解释：</b>总共有 10 种方法分配 3 颗糖果，且每位小朋友的糖果数不超过 3 ：(0, 0, 3) ，(0, 1, 2) ，(0, 2, 1) ，(0, 3, 0) ，(1, 0, 2) ，(1, 1, 1) ，(1, 2, 0) ，(2, 0, 1) ，(2, 1, 0) 和 (3, 0, 0) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>1 &lt;= limit &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：组合数学 + 容斥原理

> **思考**
>
> 与 III 相同的三点分配，仅 $n,\textit{limit} \le 50$。三重枚举可行，但隔板加容斥仍是闭式： $C_{n+2}^{2}$ 减去三个「某人超过 $\textit{limit}$」的情形，再加回两人同时越界。
>
> $n>3\cdot \textit{limit}$ 时无解。约束很小，公式与较大数据版本共用，避免两套逻辑。

根据题目描述，我们需要将 $n$ 个糖果分给 $3$ 个小孩，每个小孩分到的糖果数在 $[0, \textit{limit}]$ 之间。

这实际上等价于把 $n$ 个球放入 $3$ 个盒子中。由于盒子可以为空，我们可以再增加 $3$ 个虚拟球，然后再利用隔板法，即一共有 $n + 3$ 个球，我们在其中 $n + 3 - 1$ 个位置插入 $2$ 个隔板，从而将实际的 $n$ 个球分成 $3$ 组，并且允许盒子为空，因此初始方案数为 $C_{n + 2}^2$。

我们需要在这些方案中，排除掉存在盒子分到的小球数超过 $\textit{limit}$ 的方案。考虑其中有一个盒子分到的小球数超过 $\textit{limit}$，那么剩下的球（包括虚拟球）最多有 $n + 3 - (\textit{limit} + 1) = n - \textit{limit} + 2$ 个，位置数为 $n - \textit{limit} + 1$，因此方案数为 $C_{n - \textit{limit} + 1}^2$。由于存在 $3$ 个盒子，因此这样的方案数为 $3 \times C_{n - \textit{limit} + 1}^2$。这样子算，我们会多排除掉同时存在两个盒子分到的小球数超过 $\textit{limit}$ 的方案，因此我们需要再加上这样的方案数，即 $3 \times C_{n - 2 \times \textit{limit}}^2$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Combinatorial Mathematics + Principle of Inclusion-Exclusion

> **Thinking**
>
> The same three-way split as part III, with $n,\textit{limit} \le 50$. A triple loop would pass, yet stars and bars plus inclusion-exclusion still give a closed form: $C_{n+2}^{2}$ minus the three overflow cases, plus the two-variable overflows.
>
> There is no solution when $n>3\cdot \textit{limit}$. The tiny bounds still share the same formula as the large-data variants.

According to the problem description, we need to distribute $n$ candies to $3$ children, with each child receiving between $[0, \textit{limit}]$ candies.

This is equivalent to placing $n$ balls into $3$ boxes. Since the boxes can be empty, we can add $3$ virtual balls, and then use the method of inserting partitions, i.e., there are a total of $n + 3$ balls, and we insert $2$ partitions among the $n + 3 - 1$ positions, thus dividing the actual $n$ balls into $3$ groups, and allowing the boxes to be empty. Therefore, the initial number of schemes is $C_{n + 2}^2$.

We need to exclude the schemes where the number of balls in a box exceeds $\textit{limit}$. Consider that there is a box where the number of balls exceeds $\textit{limit}$, then the remaining balls (including virtual balls) have at most $n + 3 - (\textit{limit} + 1) = n - \textit{limit} + 2$, and the number of positions is $n - \textit{limit} + 1$, so the number of schemes is $C_{n - \textit{limit} + 1}^2$. Since there are $3$ boxes, the number of such schemes is $3 \times C_{n - \textit{limit} + 1}^2$. In this way, we will exclude too many schemes where the number of balls in two boxes exceeds $\textit{limit}$ at the same time, so we need to add the number of such schemes, i.e., $3 \times C_{n - 2 \times \textit{limit}}^2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小规模 n 与 limit"]) --> A{"n 大于 3 * limit?"}
    A -->|"是"| Z1(["无合法分配直接返回 0"])
    A -->|"否"| B["套用 O(1) 组合数 comb2 算总方案"]
    B --> C["容斥扣减至少一人超限的 3 种情形"]
    C --> D["容斥加回至少两人超限的 3 种情形"]
    D --> Z2(["返回最终分配方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2928 Distribute Candies Among Children I.js](./2928%20Distribute%20Candies%20Among%20Children%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-candies-among-children-i/description/
 */

/**
 * @param {number} n
 * @param {number} limit
 * @return {number}
 */
function distributeCandies(n, limit) {
    const comb2 = (n)=>n * (n - 1) / 2;
    if (n > 3 * limit) {
        return 0;
    }
    let ans = comb2(n + 2);
    if (n > limit) {
        ans -= 3 * comb2(n - limit + 1);
    }
    if (n - 2 >= 2 * limit) {
        ans += 3 * comb2(n - 2 * limit);
    }
    return ans;
}
```

### Go

> 源码：[2928 Distribute Candies Among Children I.go](./2928%20Distribute%20Candies%20Among%20Children%20I.go)

```go
// @desc see:https://leetcode.com/problems/distribute-candies-among-children-i/description/

func distributeCandies(n int, limit int) int {
	comb2 := func(n int) int {
		return n * (n - 1) / 2
	}
	if n > 3*limit {
		return 0
	}
	ans := comb2(n + 2)
	if n > limit {
		ans -= 3 * comb2(n-limit+1)
	}
	if n-2 >= 2*limit {
		ans += 3 * comb2(n-2*limit)
	}
	return ans
}
```

### Rust

> 源码：[2928 Distribute Candies Among Children I.rs](./2928%20Distribute%20Candies%20Among%20Children%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-candies-among-children-i/description/

impl Solution {
    pub fn distribute_candies(n: i32, limit: i32) -> i32 {
        const fn c2(x: u32) -> u32 {
            x * x.wrapping_sub(1) / 2
        }

        let n = n.cast_unsigned();
        let limit = limit.cast_unsigned();
        let mut x = n + 2;
        let mut result = c2(x);

        x = x.saturating_sub(limit + 1);
        result -= 3 * c2(x);

        x = x.saturating_sub(limit + 1);
        result += 3 * c2(x);

        x = x.saturating_sub(limit + 1);
        result -= c2(x);

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2928](https://leetcode.cn/problems/distribute-candies-among-children-i/description/) · [LeetCode #2928](https://leetcode.com/problems/distribute-candies-among-children-i/description/)。
