# [2177. 找到和为给定整数的三个连续整数 (Find Three Consecutive Integers That Sum to a Given Number)](https://leetcode.cn/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/) | 源码：[JavaScript](./2177%20Find%20Three%20Consecutive%20Integers%20That%20Sum%20to%20a%20Given%20Number.js) · [Go](./2177%20Find%20Three%20Consecutive%20Integers%20That%20Sum%20to%20a%20Given%20Number.go) · [Rust](./2177%20Find%20Three%20Consecutive%20Integers%20That%20Sum%20to%20a%20Given%20Number.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>num</code>&nbsp;，请你返回三个连续的整数，它们的&nbsp;<strong>和</strong>&nbsp;为<em>&nbsp;</em><code>num</code>&nbsp;。如果&nbsp;<code>num</code>&nbsp;无法被表示成三个连续整数的和，请你返回一个 <strong>空</strong>&nbsp;数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>num = 33
<b>输出：</b>[10,11,12]
<b>解释：</b>33 可以表示为 10 + 11 + 12 = 33 。
10, 11, 12 是 3 个连续整数，所以返回 [10, 11, 12] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>num = 4
<b>输出：</b>[]
<b>解释：</b>没有办法将 4 表示成 3 个连续整数的和。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 三个连续整数之和为 $3x$，故 $\textit{num}$ 必须是 $3$ 的倍数，此时中间数为 $\textit{num}/3$。
>
> 整除则返回 $[x-1,x,x+1]$，否则空数组。
>
> 判断与构造均为常数时间。

我们假设三个连续的整数分别为 $x-1$, $x$, $x+1$，则它们的和为 $3x$，因此 $\textit{num}$ 必须是 $3$ 的倍数。如果 $\textit{num}$ 不是 $3$ 的倍数，则无法表示成三个连续整数的和，返回空数组。否则，令 $x = \frac{\textit{num}}{3}$，则 $x-1$, $x$, $x+1$ 就是三个连续整数，它们的和为 $\textit{num}$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Three consecutive integers sum to $3x$, so $\textit{num}$ must be a multiple of $3$, and the middle value is $\textit{num}/3$.
>
> On a zero remainder return $[x-1,x,x+1]$; otherwise return an empty list.
>
> The test and the construction are $O(1)$.

Assume the three consecutive integers are $x-1$, $x$, and $x+1$. Their sum is $3x$, so $\textit{num}$ must be a multiple of $3$. If $\textit{num}$ is not a multiple of $3$, it cannot be represented as the sum of three consecutive integers, and we return an empty array. Otherwise, let $x = \frac{\textit{num}}{3}$, then $x-1$, $x$, and $x+1$ are the three consecutive integers whose sum is $\textit{num}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num"]) --> A{"num mod 3 = 0?"}
    A -->|"否"| B(["返回空数组 []"])
    A -->|"是"| C["计算中间数 x = num / 3"]
    C --> D["构造三连整数 [x - 1, x, x + 1]"]
    D --> Z(["返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2177 Find Three Consecutive Integers That Sum to a Given Number.js](./2177%20Find%20Three%20Consecutive%20Integers%20That%20Sum%20to%20a%20Given%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/
 */

/**
 * @param {number} num
 * @return {number[]}
 */
var sumOfThree = function (num) {
    if (num % 3) {
        return [];
    }
    const x = Math.floor(num / 3);
    return [x - 1, x, x + 1];
};
```

### Go

> 源码：[2177 Find Three Consecutive Integers That Sum to a Given Number.go](./2177%20Find%20Three%20Consecutive%20Integers%20That%20Sum%20to%20a%20Given%20Number.go)

```go
// @desc see:https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/

func sumOfThree(num int64) []int64 {
	if num%3 != 0 {
		return []int64{}
	}
	x := num / 3
	return []int64{x - 1, x, x + 1}
}
```

### Rust

> 源码：[2177 Find Three Consecutive Integers That Sum to a Given Number.rs](./2177%20Find%20Three%20Consecutive%20Integers%20That%20Sum%20to%20a%20Given%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/

impl Solution {
    pub fn sum_of_three(num: i64) -> Vec<i64> {
        if num % 3 != 0 {
            return Vec::new();
        }
        let x = num / 3;
        vec![x - 1, x, x + 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2177](https://leetcode.cn/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/) · [LeetCode #2177](https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/)。
