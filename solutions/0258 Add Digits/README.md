# [258. 各位相加 (Add Digits)](https://leetcode.cn/problems/add-digits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/add-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-digits/description/) | 源码：[JavaScript](./258%20Add%20Digits.js) · [Go](./258%20Add%20Digits.go) · [Rust](./258%20Add%20Digits.rs)

## 题目描述

<p>给定一个非负整数 <code>num</code>，反复将各个位上的数字相加，直到结果为一位数。返回这个结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> num =<strong> </strong><code>38</code>
<strong>输出:</strong> 2 
<strong>解释: </strong>各位相加的过程为<strong>：
</strong>38 --&gt; 3 + 8 --&gt; 11
11 --&gt; 1 + 1 --&gt; 2
由于&nbsp;<code>2</code> 是一位数，所以返回 2。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> num =<strong> </strong>0
<strong>输出:</strong> 0</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以不使用循环或者递归，在 <code>O(1)</code> 时间复杂度内解决这个问题吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 反复求各位和最终得到一位数，即数根。对非负整数有闭式： $\textit{num}=0$ 时为 $0$，否则为 $(\textit{num}-1)\bmod 9+1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Repeated digit sums yield the digital root. For a non-negative integer it is $0$ when $\textit{num}=0$, and $(\textit{num}-1)\bmod 9+1$ otherwise.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入非负整数 num"]) --> A{"num 等于 0 ?"}
    A -->|"是"| B(["返回数根 0"])
    A -->|"否"| C["按同余性质计算 (num - 1) % 9 + 1"]
    C --> Z(["返回最终一位数字"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[258 Add Digits.js](./258%20Add%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-digits/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
var addDigits = function (num) {
  return num === 0 ? 0 : 1 + ((num - 1) % 9);
};
```

### Go

> 源码：[258 Add Digits.go](./258%20Add%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/add-digits/description/

func addDigits(num int) int {
	if num == 0 {
		return 0
	}
	return (num-1)%9 + 1
}
```

### Rust

> 源码：[258 Add Digits.rs](./258%20Add%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/add-digits/description/

impl Solution {
    pub fn add_digits(mut num: i32) -> i32 {
        ((num - 1) % 9) + 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #258](https://leetcode.cn/problems/add-digits/description/) · [LeetCode #258](https://leetcode.com/problems/add-digits/description/)。
