# [2591. 将钱分给最多的儿童 (Distribute Money to Maximum Children)](https://leetcode.cn/problems/distribute-money-to-maximum-children/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-money-to-maximum-children/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-money-to-maximum-children/description/) | 源码：[JavaScript](./2591%20Distribute%20Money%20to%20Maximum%20Children.js) · [Go](./2591%20Distribute%20Money%20to%20Maximum%20Children.go) · [Rust](./2591%20Distribute%20Money%20to%20Maximum%20Children.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>money</code>&nbsp;，表示你总共有的钱数（单位为美元）和另一个整数&nbsp;<code>children</code>&nbsp;，表示你要将钱分配给多少个儿童。</p>

<p>你需要按照如下规则分配：</p>

<ul>
	<li>所有的钱都必须被分配。</li>
	<li>每个儿童至少获得&nbsp;<code>1</code>&nbsp;美元。</li>
	<li>没有人获得 <code>4</code>&nbsp;美元。</li>
</ul>

<p>请你按照上述规则分配金钱，并返回 <strong>最多</strong>&nbsp;有多少个儿童获得 <strong>恰好</strong><em>&nbsp;</em><code>8</code>&nbsp;美元。如果没有任何分配方案，返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>money = 20, children = 3
<b>输出：</b>1
<b>解释：</b>
最多获得 8 美元的儿童数为 1 。一种分配方案为：
- 给第一个儿童分配 8 美元。
- 给第二个儿童分配 9 美元。
- 给第三个儿童分配 3 美元。
没有分配方案能让获得 8 美元的儿童数超过 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>money = 16, children = 2
<b>输出：</b>2
<b>解释：</b>每个儿童都可以获得 8 美元。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= money &lt;= 200</code></li>
	<li><code>2 &lt;= children &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 每人至少 $1$ 美元，得到 $8$ 美元的人数尽量多，且不能有人恰好得到 $4$ 美元。钱不够每人 $1$ 美元则无解。
>
> 总额超过 $8\times \textit{children}$ 时必须有人多于 $8$，最多只能让 $\textit{children}-1$ 人拿满 $8$。总额恰为 $8n-4$ 时，若已有 $n-1$ 人拿 $8$，剩下的人会拿到 $4$，故再少一人。其余情形每人先拿 $1$，剩余每 $7$ 美元可多造一个 $8$，即 $\lfloor(\textit{money}-\textit{children})/7\rfloor$。

如果 $\textit{money} \lt \textit{children}$，那么一定存在儿童没有分到钱，返回 $-1$。

如果 $\textit{money} \gt 8 \times \textit{children}$，那么有 $\textit{children}-1$ 个儿童获得了 $8$ 美元，剩下的一个儿童获得了 $\textit{money} - 8 \times (\textit{children}-1)$ 美元，返回 $\textit{children}-1$。

如果 $\textit{money} = 8 \times \textit{children} - 4$，那么有 $\textit{children}-2$ 个儿童获得了 $8$ 美元，剩下的两个儿童分摊剩下的 $12$ 美元（只要不是 $4$, $8$ 美元就行），返回 $\textit{children}-2$。

如果，我们假设有 $x$ 个儿童获得了 $8$ 美元，那么剩下的钱为 $\textit{money}- 8 \times x$，只要保证大于等于剩下的儿童数 $\textit{children}-x$，就可以满足题意。因此，我们只需要求出 $x$ 的最大值，即为答案。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case analysis

> **Thinking**
>
> Everyone gets at least $1$, as many as possible get exactly $8$, and nobody may get $4$. Less than one dollar per child is impossible.
>
> More than $8\times \textit{children}$ forces someone above $8$, so at most $\textit{children}-1$ eights. Exactly $8n-4$ would leave a $4$ if $n-1$ people already have $8$, so drop one more. Otherwise give everyone $1$ first; each leftover $7$ creates one eight, i.e. $\lfloor(\textit{money}-\textit{children})/7\rfloor$.

If $\textit{money} \lt \textit{children}$, then there must be a child who did not receive money, return $-1$.

If $\textit{money} \gt 8 \times \textit{children}$, then there are $\textit{children}-1$ children who received $8$ dollars, and the remaining child received $\textit{money} - 8 \times (\textit{children}-1)$ dollars, return $\textit{children}-1$.

If $\textit{money} = 8 \times \textit{children} - 4$, then there are $\textit{children}-2$ children who received $8$ dollars, and the remaining two children shared the remaining $12$ dollars (as long as it is not $4$, $8$ dollars is fine), return $\textit{children}-2$.

If we assume that there are $x$ children who received $8$ dollars, then the remaining money is $\textit{money}- 8 \times x$, as long as it is greater than or equal to the number of remaining children $\textit{children}-x$, it can meet the requirements. Therefore, we only need to find the maximum value of $x$, which is the answer.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 money 与 children"]) --> A{"money 小于 children?"}
    A -->|"是"| B(["返回 -1"])
    A -->|"否"| C{"money 大于 8 × children?"}
    C -->|"是"| D(["返回 children - 1"])
    C -->|"否"| E{"money 等于 8 × children - 4?"}
    E -->|"是"| F(["返回 children - 2"])
    E -->|"否"| G(["返回 floor((money - children) / 7)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2591 Distribute Money to Maximum Children.js](./2591%20Distribute%20Money%20to%20Maximum%20Children.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-money-to-maximum-children/description/
 */

/**
 * @param {number} money
 * @param {number} children
 * @return {number}
 */
function distMoney(money, children) {
    if (money < children) {
        return -1;
    }
    if (money > 8 * children) {
        return children - 1;
    }
    if (money === 8 * children - 4) {
        return children - 2;
    }
    return Math.floor((money - children) / 7);
}
```

### Go

> 源码：[2591 Distribute Money to Maximum Children.go](./2591%20Distribute%20Money%20to%20Maximum%20Children.go)

```go
// @desc see:https://leetcode.com/problems/distribute-money-to-maximum-children/description/

func distMoney(money int, children int) int {
	if money < children {
		return -1
	}
	if money > 8*children {
		return children - 1
	}
	if money == 8*children-4 {
		return children - 2
	}
	// money-8x >= children-x, x <= (money-children)/7
	return (money - children) / 7
}
```

### Rust

> 源码：[2591 Distribute Money to Maximum Children.rs](./2591%20Distribute%20Money%20to%20Maximum%20Children.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-money-to-maximum-children/description/

impl Solution {
    pub fn dist_money(money: i32, children: i32) -> i32 {
        if money < children {
            return -1;
        }

        if money > children * 8 {
            return children - 1;
        }

        if money == children * 8 - 4 {
            return children - 2;
        }

        (money - children) / 7
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2591](https://leetcode.cn/problems/distribute-money-to-maximum-children/description/) · [LeetCode #2591](https://leetcode.com/problems/distribute-money-to-maximum-children/description/)。
