# [263. 丑数 (Ugly Number)](https://leetcode.cn/problems/ugly-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/ugly-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ugly-number/description/) | 源码：[JavaScript](./263%20Ugly%20Number.js) · [Go](./263%20Ugly%20Number.go) · [Rust](./263%20Ugly%20Number.rs)

## 题目描述

<p><strong>丑数 </strong>就是只包含质因数&nbsp;<code>2</code>、<code>3</code> 和 <code>5</code>&nbsp;的&nbsp;<em>正&nbsp;</em>整数。</p>

<p>给你一个整数 <code>n</code> ，请你判断 <code>n</code> 是否为 <strong>丑数</strong> 。如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 6
<strong>输出：</strong>true
<strong>解释：</strong>6 = 2 × 3</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>true
<strong>解释：</strong>1 没有质因数。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 14
<strong>输出：</strong>false
<strong>解释：</strong>14 不是丑数，因为它包含了另外一个质因数&nbsp;<code>7 </code>。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 丑数的质因子只能是 $2,3,5$。非正数直接否决；否则不断除掉这三个因子，最后剩 $1$ 则为丑数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An ugly number’s prime factors are only $2,3,5$. Reject non-positives; otherwise divide out those three primes and test whether $1$ remains.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A{"n ≤ 0 ?"}
    A -->|"是"| F(["返回 false"])
    A -->|"否"| B["依次用质因子 2, 3, 5 循环整除 n"]
    B --> C{"最终剩余 n 等于 1 ?"}
    C -->|"是"| Z(["返回 true"])
    C -->|"否"| F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[263 Ugly Number.js](./263%20Ugly%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ugly-number/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var isUgly = function (n) {
  if (n <= 0) return false;
  for (const p of [2, 3, 5]) while (n % p === 0) n /= p;
  return n === 1;
};
```

### Go

> 源码：[263 Ugly Number.go](./263%20Ugly%20Number.go)

```go
// @desc see:https://leetcode.com/problems/ugly-number/description/

func isUgly(n int) bool {
	if n < 1 {
		return false
	}
	for _, x := range []int{2, 3, 5} {
		for n%x == 0 {
			n /= x
		}
	}
	return n == 1
}
```

### Rust

> 源码：[263 Ugly Number.rs](./263%20Ugly%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/ugly-number/description/

impl Solution {
    pub fn is_ugly(num: i32) -> bool {
        if num <= 0 {
            false
        } else {
            let mut num = num;

            while num % 2 == 0 {
                num /= 2;
            }

            while num % 3 == 0 {
                num /= 3;
            }

            while num % 5 == 0 {
                num /= 5;
            }

            num == 1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #263](https://leetcode.cn/problems/ugly-number/description/) · [LeetCode #263](https://leetcode.com/problems/ugly-number/description/)。
