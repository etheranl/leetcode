# [2235. 两整数相加 (Add Two Integers)](https://leetcode.cn/problems/add-two-integers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/add-two-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-two-integers/description/) | 源码：[JavaScript](./2235%20Add%20Two%20Integers.js) · [Go](./2235%20Add%20Two%20Integers.go) · [Rust](./2235%20Add%20Two%20Integers.rs)

## 题目描述

给你两个整数&nbsp;<code>num1</code> 和 <code>num2</code>，返回这两个整数的和。
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num1 = 12, num2 = 5
<strong>输出：</strong>17
<strong>解释：</strong>num1 是 12，num2 是 5 ，它们的和是 12 + 5 = 17 ，因此返回 17 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num1 = -10, num2 = 4
<strong>输出：</strong>-6
<strong>解释：</strong>num1 + num2 = -6 ，因此返回 -6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-100 &lt;= num1, num2 &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：使用加法运算符

> **思考**
>
> 求两整数之和，取值范围只有 $[-100,100]$。直接使用语言提供的加法即可在常数时间得到结果，无需额外处理进位。

我们可以直接使用加法运算符 `+` 来计算两个整数的和。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Add two integers in $[-100,100]$. The language's addition operator already does this in constant time; no carry handling is required.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num1 与 num2"]) --> A["读取两数数值"]
    A --> B["执行加法运算 sum = num1 + num2"]
    B --> C["保存运算结果"]
    C --> Z(["返回两数之和 sum"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2235 Add Two Integers.js](./2235%20Add%20Two%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-two-integers/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
function sum(num1, num2) {
    return num1 + num2;
}
```

### Go

> 源码：[2235 Add Two Integers.go](./2235%20Add%20Two%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/add-two-integers/description/

func sum(num1 int, num2 int) int {
	return num1 + num2
}
```

### Rust

> 源码：[2235 Add Two Integers.rs](./2235%20Add%20Two%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/add-two-integers/description/

impl Solution {
    pub fn sum(num1: i32, num2: i32) -> i32 {
        num1 + num2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2235](https://leetcode.cn/problems/add-two-integers/description/) · [LeetCode #2235](https://leetcode.com/problems/add-two-integers/description/)。
