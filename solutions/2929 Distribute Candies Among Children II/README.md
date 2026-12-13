# [2929. 给小朋友们分糖果 II (Distribute Candies Among Children II)](https://leetcode.cn/problems/distribute-candies-among-children-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`组合数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-candies-among-children-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-candies-among-children-ii/description/) | 源码：[JavaScript](./2929%20Distribute%20Candies%20Among%20Children%20II.js) · [Go](./2929%20Distribute%20Candies%20Among%20Children%20II.go) · [Rust](./2929%20Distribute%20Candies%20Among%20Children%20II.rs)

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
	<li><code>1 &lt;= n &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= limit &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：组合数学 + 容斥原理

> **思考**
>
> 约束升至 $n,\textit{limit} \le 10^6$，枚举两个变量已达 $O(n)$，在部分语言中偏紧。容斥公式与 I、III 相同，组合数 $C_{m}^{2}=m(m-1)/2$ 可 $O(1)$ 计算。
>
> 因此仍先判 $n>3\cdot \textit{limit}$，再对无约束、单人越界、双人越界三项做加减。无需循环。

根据题目描述，我们需要将 $n$ 个糖果分给 $3$ 个小孩，每个小孩分到的糖果数在 $[0, \textit{limit}]$ 之间。

这实际上等价于把 $n$ 个球放入 $3$ 个盒子中。由于盒子可以为空，我们可以再增加 $3$ 个虚拟球，然后再利用隔板法，即一共有 $n + 3$ 个球，我们在其中 $n + 3 - 1$ 个位置插入 $2$ 个隔板，从而将实际的 $n$ 个球分成 $3$ 组，并且允许盒子为空，因此初始方案数为 $C_{n + 2}^2$。

我们需要在这些方案中，排除掉存在盒子分到的小球数超过 $\textit{limit}$ 的方案。考虑其中有一个盒子分到的小球数超过 $\textit{limit}$，那么剩下的球（包括虚拟球）最多有 $n + 3 - (\textit{limit} + 1) = n - \textit{limit} + 2$ 个，位置数为 $n - \textit{limit} + 1$，因此方案数为 $C_{n - \textit{limit} + 1}^2$。由于存在 $3$ 个盒子，因此这样的方案数为 $3 \times C_{n - \textit{limit} + 1}^2$。这样子算，我们会多排除掉同时存在两个盒子分到的小球数超过 $\textit{limit}$ 的方案，因此我们需要再加上这样的方案数，即 $3 \times C_{n - 2 \times \textit{limit}}^2$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Combinatorial Mathematics + Principle of Inclusion-Exclusion

> **Thinking**
>
> Bounds rise to $10^6$; enumerating two variables is $O(n)$ and tight in some languages. The same inclusion-exclusion as parts I and III applies, and $C_{m}^{2}=m(m-1)/2$ is $O(1)$.
>
> Guard $n>3\cdot \textit{limit}$, then add and subtract the unconstrained, one-overflow, and two-overflow terms. No loop is required.

According to the problem description, we need to distribute $n$ candies to $3$ children, with each child receiving between $[0, \textit{limit}]$ candies.

This is equivalent to placing $n$ balls into $3$ boxes. Since the boxes can be empty, we can add $3$ virtual balls, and then use the method of inserting partitions, i.e., there are a total of $n + 3$ balls, and we insert $2$ partitions among the $n + 3 - 1$ positions, thus dividing the actual $n$ balls into $3$ groups, and allowing the boxes to be empty. Therefore, the initial number of schemes is $C_{n + 2}^2$.

We need to exclude the schemes where the number of balls in a box exceeds $\textit{limit}$. Consider that there is a box where the number of balls exceeds $\textit{limit}$, then the remaining balls (including virtual balls) have at most $n + 3 - (\textit{limit} + 1) = n - \textit{limit} + 2$, and the number of positions is $n - \textit{limit} + 1$, so the number of schemes is $C_{n - \textit{limit} + 1}^2$. Since there are $3$ boxes, the number of such schemes is $3 \times C_{n - \textit{limit} + 1}^2$. In this way, we will exclude too many schemes where the number of balls in two boxes exceeds $\textit{limit}$ at the same time, so we need to add the number of such schemes, i.e., $3 \times C_{n - 2 \times \textit{limit}}^2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入中等规模 n 与 limit"]) --> A{"n 大于 3 * limit?"}
    A -->|"是"| Z1(["直接返回 0 避免枚举超时"])
    A -->|"否"| B["用 O(1) 公式 comb2(n+2) 求总方案"]
    B --> C["按 n 与 limit 关系扣除单人超限"]
    C --> D["按 n 与 2*limit 关系补回双人超限"]
    D --> Z2(["返回常数时间容斥答案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2929 Distribute Candies Among Children II.js](./2929%20Distribute%20Candies%20Among%20Children%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-candies-among-children-ii/description/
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

> 源码：[2929 Distribute Candies Among Children II.go](./2929%20Distribute%20Candies%20Among%20Children%20II.go)

```go
// @desc see:https://leetcode.com/problems/distribute-candies-among-children-ii/description/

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

> 源码：[2929 Distribute Candies Among Children II.rs](./2929%20Distribute%20Candies%20Among%20Children%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-candies-among-children-ii/description/

impl Solution {
    pub fn distribute_candies(n: i32, limit: i32) -> i64 {
        if n > 3 * limit {
            return 0;
        }
        let mut ans = Self::comb2(n + 2);
        if n > limit {
            ans -= 3 * Self::comb2(n - limit + 1);
        }
        if n - 2 >= 2 * limit {
            ans += 3 * Self::comb2(n - 2 * limit);
        }
        ans
    }

    fn comb2(n: i32) -> i64 {
        (n as i64) * (n as i64 - 1) / 2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2929](https://leetcode.cn/problems/distribute-candies-among-children-ii/description/) · [LeetCode #2929](https://leetcode.com/problems/distribute-candies-among-children-ii/description/)。
