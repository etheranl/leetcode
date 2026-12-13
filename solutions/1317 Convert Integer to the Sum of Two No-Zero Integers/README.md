# [1317. 将整数转换为两个无零整数的和 (Convert Integer to the Sum of Two No-Zero Integers)](https://leetcode.cn/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/) | 源码：[JavaScript](./1317%20Convert%20Integer%20to%20the%20Sum%20of%20Two%20No-Zero%20Integers.js) · [Go](./1317%20Convert%20Integer%20to%20the%20Sum%20of%20Two%20No-Zero%20Integers.go) · [Rust](./1317%20Convert%20Integer%20to%20the%20Sum%20of%20Two%20No-Zero%20Integers.rs)

## 题目描述

<p>「无零整数」是十进制表示中 <strong>不含任何 0</strong>&nbsp;的正整数。</p>

<p>给你一个整数&nbsp;<code>n</code>，请你返回一个 <strong>由两个整数组成的列表</strong> <code>[a, b]</code>，满足：</p>

<ul>
	<li><code>a</code> 和 <code>b</code>&nbsp;都是无零整数</li>
	<li><code>a + b = n</code></li>
</ul>

<p>题目数据保证至少有一个有效的解决方案。</p>

<p>如果存在多个有效解决方案，你可以返回其中任意一个。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>[1,1]
<strong>解释：</strong>a = 1, b = 1。a + b = n 并且 a 和 b 的十进制表示形式都不包含任何 0。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 11
<strong>输出：</strong>[2,9]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 10000
<strong>输出：</strong>[1,9999]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>n = 69
<strong>输出：</strong>[1,68]
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>n = 1010
<strong>输出：</strong>[11,999]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：直接枚举

> **思考**
>
> $n \le 10^4$，满足 $a+b=n$ 且十进制均不含 $0$ 的拆分一定存在。从 $a=1$ 递增，令 $b=n-a$，把两数拼成字符串检查是否出现 `'0'`，第一次命中即可返回。

从 $1$ 开始枚举 $a$，那么 $b = n - a$。对于每个 $a$ 和 $b$，我们将它们转换为字符串并且连接起来，然后判断是否包含字符 `'0'`，如果不包含，那么就找到了答案，返回 $[a, b]$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Direct Enumeration

> **Thinking**
>
> For $n \le 10^4$ a split $a+b=n$ with no zero digits always exists. Increment $a$ from $1$, set $b=n-a$, and test the concatenation of their decimal forms for a `'0'`. The first hit is a valid pair.

Starting from $1$, we enumerate $a$, then $b = n - a$. For each $a$ and $b$, we convert them to strings and concatenate them, then check if they contain the character '0'. If they do not contain '0', we have found the answer and return $[a, b]$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["从 a = 1 开始递增枚举"]
    A --> B["令 b = n - a"]
    B --> C{"a 与 b 十进制串都不含 0?"}
    C -->|"是"| Z(["返回 [a, b]"])
    C -->|"否"| A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1317 Convert Integer to the Sum of Two No-Zero Integers.js](./1317%20Convert%20Integer%20to%20the%20Sum%20of%20Two%20No-Zero%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
function getNoZeroIntegers(n) {
    for(let a = 1;; ++a){
        const b = n - a;
        if (!`${a}${b}`.includes('0')) {
            return [
                a,
                b
            ];
        }
    }
}
```

### Go

> 源码：[1317 Convert Integer to the Sum of Two No-Zero Integers.go](./1317%20Convert%20Integer%20to%20the%20Sum%20of%20Two%20No-Zero%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/

func getNoZeroIntegers(n int) []int {
	for a := 1; ; a++ {
		b := n - a
		if !strings.Contains(strconv.Itoa(a)+strconv.Itoa(b), "0") {
			return []int{a, b}
		}
	}
}
```

### Rust

> 源码：[1317 Convert Integer to the Sum of Two No-Zero Integers.rs](./1317%20Convert%20Integer%20to%20the%20Sum%20of%20Two%20No-Zero%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/

impl Solution {
    pub fn get_no_zero_integers(n: i32) -> Vec<i32> {
        for a in 1..n {
            let b = n - a;
            if !a.to_string().contains('0') && !b.to_string().contains('0') {
                return vec![a, b];
            }
        }
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1317](https://leetcode.cn/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/) · [LeetCode #1317](https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/)。
