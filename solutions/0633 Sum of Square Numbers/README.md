# [633. 平方数之和 (Sum of Square Numbers)](https://leetcode.cn/problems/sum-of-square-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`双指针`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-square-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-square-numbers/description/) | 源码：[JavaScript](./633%20Sum%20of%20Square%20Numbers.js) · [Go](./633%20Sum%20of%20Square%20Numbers.go) · [Rust](./633%20Sum%20of%20Square%20Numbers.rs)

## 题目描述

<p>给定一个非负整数&nbsp;<code>c</code>&nbsp;，你要判断是否存在两个整数 <code>a</code> 和 <code>b</code>，使得&nbsp;<code>a<sup>2</sup> + b<sup>2</sup> = c</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>c = 5
<strong>输出：</strong>true
<strong>解释：</strong>1 * 1 + 2 * 2 = 5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>c = 3
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= c &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 双指针

> **思考**
>
> 判断是否存在 $a^2+b^2=c$。对每个 $a$ 再开方检查 $c-a^2$ 需要多次开方。 $c$ 可达 $2^{31}-1$，从 $0$ 与 $\sqrt{c}$ 两端相向移动即可。
>
> 和偏小则增大 $a$，偏大则减小 $b$。平方关于指针单调，不会漏解。

我们可以使用双指针的方法来解决这个问题，定义两个指针 $a$ 和 $b$，分别指向 $0$ 和 $\sqrt{c}$。在每一步中，我们会计算 $s = a^2 + b^2$ 的值，然后比较 $s$ 与 $c$ 的大小。如果 $s = c$，我们就找到了两个整数 $a$ 和 $b$，使得 $a^2 + b^2 = c$。如果 $s < c$，我们将 $a$ 的值增加 $1$，如果 $s > c$，我们将 $b$ 的值减小 $1$。我们不断进行这个过程直到找到答案，或者 $a$ 的值大于 $b$ 的值，返回 `false`。

时间复杂度 $O(\sqrt{c})$，空间复杂度 $O(1)$。其中 $c$ 是给定的非负整数。

## Solution Explanation (English)

### Solution 1: Mathematics + Two Pointers

> **Thinking**
>
> We ask whether $c=a^2+b^2$. Checking a square root for every $a$ repeats similar work. $c$ is at most $2^{31}-1$, so two pointers from $0$ and $\sqrt{c}$ suffice.
>
> Increase $a$ when the sum is short, decrease $b$ when it overshoots. Squares are monotone in each pointer, so no pair is missed.

We can use the two-pointer method to solve this problem. Define two pointers $a$ and $b$, pointing to $0$ and $\sqrt{c}$ respectively. In each step, we calculate the value of $s = a^2 + b^2$, and then compare the size of $s$ and $c$. If $s = c$, we have found two integers $a$ and $b$ such that $a^2 + b^2 = c$. If $s < c$, we increase the value of $a$ by $1$. If $s > c$, we decrease the value of $b$ by $1$. We continue this process until we find the answer, or the value of $a$ is greater than the value of $b$, and return `false`.

The time complexity is $O(\sqrt{c})$, and the space complexity is $O(1)$, where $c$ is the given non-negative integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 c"]) --> A["初始化双指针 a = 0, b = floor(sqrt(c))"]
    A --> B{"a ≤ b?"}
    B -->|"否"| F(["返回 false"])
    B -->|"是"| C["计算 s = a×a + b×b"]
    C --> D{"s 与 c 大小关系?"}
    D -->|"s == c"| T(["返回 true"])
    D -->|"s 小于 c"| E["a 加 1 增大平方和"]
    D -->|"s 大于 c"| G["b 减 1 减小平方和"]
    E --> B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[633 Sum of Square Numbers.js](./633%20Sum%20of%20Square%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-square-numbers/description/
 */

/**
 * @param {number} c
 * @return {boolean}
 */
function judgeSquareSum(c) {
    let [a, b] = [
        0,
        Math.floor(Math.sqrt(c))
    ];
    while(a <= b){
        const s = a * a + b * b;
        if (s === c) {
            return true;
        }
        if (s < c) {
            ++a;
        } else {
            --b;
        }
    }
    return false;
}
```

### Go

> 源码：[633 Sum of Square Numbers.go](./633%20Sum%20of%20Square%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-square-numbers/description/

func judgeSquareSum(c int) bool {
	a, b := 0, int(math.Sqrt(float64(c)))
	for a <= b {
		s := a*a + b*b
		if s == c {
			return true
		}
		if s < c {
			a++
		} else {
			b--
		}
	}
	return false
}
```

### Rust

> 源码：[633 Sum of Square Numbers.rs](./633%20Sum%20of%20Square%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-square-numbers/description/

use std::cmp::Ordering;

impl Solution {
    pub fn judge_square_sum(c: i32) -> bool {
        let mut a: i64 = 0;
        let mut b: i64 = (c as f64).sqrt() as i64;
        while a <= b {
            let s = a * a + b * b;
            match s.cmp(&(c as i64)) {
                Ordering::Equal => {
                    return true;
                }
                Ordering::Less => {
                    a += 1;
                }
                Ordering::Greater => {
                    b -= 1;
                }
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #633](https://leetcode.cn/problems/sum-of-square-numbers/description/) · [LeetCode #633](https://leetcode.com/problems/sum-of-square-numbers/description/)。
