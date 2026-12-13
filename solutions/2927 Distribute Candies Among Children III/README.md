# [2927. 给小朋友们分糖果 III (Distribute Candies Among Children III) 🔒](https://leetcode.cn/problems/distribute-candies-among-children-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-candies-among-children-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-candies-among-children-iii/description/) | 源码：[JavaScript](./2927%20Distribute%20Candies%20Among%20Children%20III.js) · [Go](./2927%20Distribute%20Candies%20Among%20Children%20III.go) · [Rust](./2927%20Distribute%20Candies%20Among%20Children%20III.rs)

## 题目描述

<p>你被给定两个正整数 <code>n</code> 和 <code>limit</code>。</p>

<p>返回 <em>在每个孩子得到不超过&nbsp;</em><code>limit</code><em> 个糖果的情况下，将</em> <code>n</code> <em>个糖果分发给</em>&nbsp;<code>3</code> <em>个孩子的&nbsp;<strong>总方法数</strong>。</em></p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>n = 5, limit = 2
<b>输出：</b>3
<b>解释：</b>有 3 种方式将 5 个糖果分发给 3 个孩子，使得每个孩子得到不超过 2 个糖果：(1, 2, 2), (2, 1, 2) 和 (2, 2, 1)。
</pre>

<p><b>示例 2:</b></p>

<pre>
<b>输入：</b>n = 3, limit = 3
<b>输出：</b>10
<b>解释：</b>有 10 种方式将 3 个糖果分发给 3 个孩子，使得每个孩子得到不超过 3 个糖果：(0, 0, 3), (0, 1, 2), (0, 2, 1), (0, 3, 0), (1, 0, 2), (1, 1, 1), (1, 2, 0), (2, 0, 1), (2, 1, 0) 和 (3, 0, 0)。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>8</sup></code></li>
	<li><code>1 &lt;= limit &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：组合数学 + 容斥原理

> **思考**
>
> 非负整数解 $x+y+z=n$ 且 $0 \le x,y,z \le \textit{limit}$。 $n$ 可达 $10^{18}$ 量级，三重循环不可用。无上界时隔板法给出 $C_{n+2}^{2}$；再容斥减去某变量至少 $\textit{limit}+1$ 的方案，并加回两个变量同时越界的方案。
>
> 若 $n>3\cdot \textit{limit}$ 则直接为 $0$。实现时对组合数自变量加判断，以免负数阶乘。公式为常数时间。

根据题目描述，我们需要将 $n$ 个糖果分给 $3$ 个小孩，每个小孩分到的糖果数在 $[0, \textit{limit}]$ 之间。

这实际上等价于把 $n$ 个球放入 $3$ 个盒子中。由于盒子可以为空，我们可以再增加 $3$ 个虚拟球，然后再利用隔板法，即一共有 $n + 3$ 个球，我们在其中 $n + 3 - 1$ 个位置插入 $2$ 个隔板，从而将实际的 $n$ 个球分成 $3$ 组，并且允许盒子为空，因此初始方案数为 $C_{n + 2}^2$。

我们需要在这些方案中，排除掉存在盒子分到的小球数超过 $\textit{limit}$ 的方案。考虑其中有一个盒子分到的小球数超过 $\textit{limit}$，那么剩下的球（包括虚拟球）最多有 $n + 3 - (\textit{limit} + 1) = n - \textit{limit} + 2$ 个，位置数为 $n - \textit{limit} + 1$，因此方案数为 $C_{n - \textit{limit} + 1}^2$。由于存在 $3$ 个盒子，因此这样的方案数为 $3 \times C_{n - \textit{limit} + 1}^2$。这样子算，我们会多排除掉同时存在两个盒子分到的小球数超过 $\textit{limit}$ 的方案，因此我们需要再加上这样的方案数，即 $3 \times C_{n - 2 \times \textit{limit}}^2$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Combinatorial Mathematics + Principle of Inclusion-Exclusion

> **Thinking**
>
> We need nonnegative $x+y+z=n$ with each variable at most $\textit{limit}$. $n$ can be huge, so triple loops are impossible. Stars and bars give $C_{n+2}^{2}$ without the cap; inclusion-exclusion subtracts the cases with one variable at least $\textit{limit}+1$ and adds back two simultaneous violations.
>
> If $n>3\cdot \textit{limit}$ the count is $0$. The binomial arguments are guarded so they stay nonnegative. The formula is $O(1)$.

According to the problem description, we need to distribute $n$ candies to $3$ children, with each child receiving between $[0, \textit{limit}]$ candies.

This is equivalent to placing $n$ balls into $3$ boxes. Since the boxes can be empty, we can add $3$ virtual balls, and then use the method of inserting partitions, i.e., there are a total of $n + 3$ balls, and we insert $2$ partitions among the $n + 3 - 1$ positions, thus dividing the actual $n$ balls into $3$ groups, and allowing the boxes to be empty. Therefore, the initial number of schemes is $C_{n + 2}^2$.

We need to exclude the schemes where the number of balls in a box exceeds $\textit{limit}$. Consider that there is a box where the number of balls exceeds $\textit{limit}$, then the remaining balls (including virtual balls) have at most $n + 3 - (\textit{limit} + 1) = n - \textit{limit} + 2$, and the number of positions is $n - \textit{limit} + 1$, so the number of schemes is $C_{n - \textit{limit} + 1}^2$. Since there are $3$ boxes, the number of such schemes is $3 \times C_{n - \textit{limit} + 1}^2$. In this way, we will exclude too many schemes where the number of balls in two boxes exceeds $\textit{limit}$ at the same time, so we need to add the number of such schemes, i.e., $3 \times C_{n - 2 \times \textit{limit}}^2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入糖果数 n 与上限 limit"]) --> A{"n 大于 3 * limit?"}
    A -->|"是"| Z1(["超过总上限直接返回 0"])
    A -->|"否"| B["隔板法算无限制方案 C(n+2, 2)"]
    B --> C["若 n 大于 limit 减去 3 倍单人越界方案"]
    C --> D["若 n-2 ≥ 2*limit 加回 3 倍双人越界"]
    D --> Z2(["返回容斥结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2927 Distribute Candies Among Children III.js](./2927%20Distribute%20Candies%20Among%20Children%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-candies-among-children-iii/description/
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

> 源码：[2927 Distribute Candies Among Children III.go](./2927%20Distribute%20Candies%20Among%20Children%20III.go)

```go
// @desc see:https://leetcode.com/problems/distribute-candies-among-children-iii/description/

func distributeCandies(n int, limit int) int64 {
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
	return int64(ans)
}
```

### Rust

> 源码：[2927 Distribute Candies Among Children III.rs](./2927%20Distribute%20Candies%20Among%20Children%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-candies-among-children-iii/description/

impl Solution {
    pub fn distribute_candies(n: i32, limit: i32) -> i64 {
        let n = n as i64;
        let limit = limit as i64;
        let comb2 = |x: i64| -> i64 { x * (x - 1) / 2 };
        if n > 3 * limit {
            return 0;
        }
        let mut ans = comb2(n + 2);
        if n > limit {
            ans -= 3 * comb2(n - limit + 1);
        }
        if n - 2 >= 2 * limit {
            ans += 3 * comb2(n - 2 * limit);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2927](https://leetcode.cn/problems/distribute-candies-among-children-iii/description/) · [LeetCode #2927](https://leetcode.com/problems/distribute-candies-among-children-iii/description/)。
