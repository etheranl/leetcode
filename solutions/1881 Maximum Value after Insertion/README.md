# [1881. 插入后的最大值 (Maximum Value after Insertion)](https://leetcode.cn/problems/maximum-value-after-insertion/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-after-insertion/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-after-insertion/description/) | 源码：[JavaScript](./1881%20Maximum%20Value%20after%20Insertion.js) · [Go](./1881%20Maximum%20Value%20after%20Insertion.go) · [Rust](./1881%20Maximum%20Value%20after%20Insertion.rs)

## 题目描述

<p>给你一个非常大的整数 <code>n</code> 和一个整数数字 <code>x</code> ，大整数 <code>n</code> 用一个字符串表示。<code>n</code> 中每一位数字和数字 <code>x</code> 都处于闭区间 <code>[1, 9]</code> 中，且 <code>n</code> 可能表示一个 <strong>负数</strong> 。</p>

<p>你打算通过在 <code>n</code> 的十进制表示的任意位置插入 <code>x</code> 来 <strong>最大化</strong> <code>n</code> 的 <strong>数值</strong> ​​​​​​。但 <strong>不能</strong> 在负号的左边插入 <code>x</code> 。</p>

<ul>
	<li>例如，如果 <code>n = 73</code> 且 <code>x = 6</code> ，那么最佳方案是将 <code>6</code> 插入 <code>7</code> 和 <code>3</code> 之间，使 <code>n = 763</code> 。</li>
	<li>如果 <code>n = -55</code> 且 <code>x = 2</code> ，那么最佳方案是将 <code>2</code> 插在第一个 <code>5</code> 之前，使 <code>n = -255</code> 。</li>
</ul>

<p>返回插入操作后，用字符串表示的 <code>n</code> 的最大值。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = "99", x = 9
<strong>输出：</strong>"999"
<strong>解释：</strong>不管在哪里插入 9 ，结果都是相同的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = "-13", x = 2
<strong>输出：</strong>"-123"
<strong>解释：</strong>向 n 中插入 x 可以得到 -213、-123 或者 -132 ，三者中最大的是 -123 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= x <= 9</code></li>
	<li><code>n</code>​​​ 中每一位的数字都在闭区间 <code>[1, 9]</code> 中。</li>
	<li><code>n</code> 代表一个有效的整数。</li>
	<li>当 <code>n</code> 表示负数时，将会以字符 <code>'-'</code> 开始。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 把数字 $x$ 插入十进制串 $n$ 的某一位置，使数值最大。正数应尽早出现更大的高位，负数则相反。
>
> 正数找到第一位小于 $x$ 的位置插入；负数跳过符号后找到第一位大于 $x$ 的位置插入。这样高位按符号方向变得更优。

如果 $n$ 是负数，那么我们要找到第一个大于 $x$ 的位置，然后在这个位置插入 $x$；如果 $n$ 是正数，那么我们要找到第一个小于 $x$ 的位置，然后在这个位置插入 $x$。

时间复杂度 $O(m)$，空间复杂度 $O(1)$。其中 $m$ 为 $n$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Insert digit $x$ into the decimal string $n$ to maximize its value. A positive number wants a larger high digit as early as possible; a negative number wants the opposite.
>
> For a positive $n$, insert before the first digit smaller than $x$; for a negative $n$, skip the sign and insert before the first digit larger than $x$.

If $n$ is negative, we need to find the first position greater than $x$ and insert $x$ at that position. If $n$ is positive, we need to find the first position less than $x$ and insert $x$ at that position.

The time complexity is $O(m)$, and the space complexity is $O(1)$, where $m$ is the length of $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 n 与数字 x"]) --> A{"n 是否为负数 (首字符为 '-')?"}
    A -->|"是"| B["跳过负号向右找首个 大于 x 的位置 i"]
    A -->|"否"| C["从头向右找首个 小于 x 的位置 i"]
    B --> D["在下标 i 处插入字符 x"]
    C --> D
    D --> Z(["返回拼接后的最大数值串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1881 Maximum Value after Insertion.js](./1881%20Maximum%20Value%20after%20Insertion.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-after-insertion/description/
 */

/**
 * @param {string} n
 * @param {number} x
 * @return {string}
 */
var maxValue = function (n, x) {
    let i = 0;
    if (n[0] === '-') {
        i++;
        while (i < n.length && +n[i] <= x) {
            i++;
        }
    } else {
        while (i < n.length && +n[i] >= x) {
            i++;
        }
    }
    return n.slice(0, i) + x + n.slice(i);
};
```

### Go

> 源码：[1881 Maximum Value after Insertion.go](./1881%20Maximum%20Value%20after%20Insertion.go)

```go
// @desc see:https://leetcode.com/problems/maximum-value-after-insertion/description/

func maxValue(n string, x int) string {
	i := 0
	y := byte('0' + x)
	if n[0] == '-' {
		i++
		for i < len(n) && n[i] <= y {
			i++
		}
	} else {
		for i < len(n) && n[i] >= y {
			i++
		}
	}
	return n[:i] + string(y) + n[i:]
}
```

### Rust

> 源码：[1881 Maximum Value after Insertion.rs](./1881%20Maximum%20Value%20after%20Insertion.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-value-after-insertion/description/

impl Solution {
    pub fn max_value(n: String, x: i32) -> String {
        let s = n.as_bytes();
        let mut i = 0;
        if n.starts_with('-') {
            i += 1;
            while i < s.len() && (s[i] - b'0') as i32 <= x {
                i += 1;
            }
        } else {
            while i < s.len() && (s[i] - b'0') as i32 >= x {
                i += 1;
            }
        }
        let mut ans = String::new();
        ans.push_str(&n[0..i]);
        ans.push_str(&x.to_string());
        ans.push_str(&n[i..]);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1881](https://leetcode.cn/problems/maximum-value-after-insertion/description/) · [LeetCode #1881](https://leetcode.com/problems/maximum-value-after-insertion/description/)。
