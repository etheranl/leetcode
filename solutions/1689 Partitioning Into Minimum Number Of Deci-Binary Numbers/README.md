# [1689. 十-二进制数的最少数目 (Partitioning Into Minimum Number Of Deci-Binary Numbers)](https://leetcode.cn/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/) | 源码：[JavaScript](./1689%20Partitioning%20Into%20Minimum%20Number%20Of%20Deci-Binary%20Numbers.js) · [Go](./1689%20Partitioning%20Into%20Minimum%20Number%20Of%20Deci-Binary%20Numbers.go) · [Rust](./1689%20Partitioning%20Into%20Minimum%20Number%20Of%20Deci-Binary%20Numbers.rs)

## 题目描述

<p>如果一个十进制数字不含任何前导零，且每一位上的数字不是 <code>0</code> 就是 <code>1</code> ，那么该数字就是一个 <strong>十-二进制数</strong> 。例如，<code>101</code> 和 <code>1100</code> 都是 <strong>十-二进制数</strong>，而 <code>112</code> 和 <code>3001</code> 不是。</p>

<p>给你一个表示十进制整数的字符串 <code>n</code> ，返回和为 <code>n</code> 的 <strong>十-二进制数 </strong>的最少数目。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = "32"
<strong>输出：</strong>3
<strong>解释：</strong>10 + 11 + 11 = 32
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = "82734"
<strong>输出：</strong>8
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = "27346209830709182346"
<strong>输出：</strong>9
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n.length &lt;= 10<sup>5</sup></code></li>
	<li><code>n</code> 仅由数字组成</li>
	<li><code>n</code> 不含任何前导零并总是表示正整数</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 十进制二进制数每位只能是 $0$ 或 $1$，把它们相加得到 $n$ 时，某一位为 $d$ 至少需要 $d$ 个数在该位为 $1$。因此答案就是 $n$ 各位数字的最大值。

题目等价于找字符串中的最大数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> A deci-binary digit is only $0$ or $1$. Summing them to $n$ requires at least $d$ ones in a position whose digit is $d$. The answer is therefore the maximum digit of $n$.

The problem is equivalent to finding the maximum number in the string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入十进制数字字符串 n"]) --> A["分析十-二进制数每位仅能为 0 或 1"]
    A --> B["某数位为 d 至少需 d 个数在该位贡献 1"]
    B --> C["遍历字符串寻找各位数字最大值"]
    C --> Z(["返回最大数字"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1689 Partitioning Into Minimum Number Of Deci-Binary Numbers.js](./1689%20Partitioning%20Into%20Minimum%20Number%20Of%20Deci-Binary%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/
 */

/**
 * @param {string} n
 * @return {number}
 */
function minPartitions(n) {
    return Math.max(...n.split('').map(Number));
}
```

### Go

> 源码：[1689 Partitioning Into Minimum Number Of Deci-Binary Numbers.go](./1689%20Partitioning%20Into%20Minimum%20Number%20Of%20Deci-Binary%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/

func minPartitions(n string) (ans int) {
	for _, c := range n {
		ans = max(ans, int(c-'0'))
	}
	return
}
```

### Rust

> 源码：[1689 Partitioning Into Minimum Number Of Deci-Binary Numbers.rs](./1689%20Partitioning%20Into%20Minimum%20Number%20Of%20Deci-Binary%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/

impl Solution {
    pub fn min_partitions(n: String) -> i32 {
        n.as_bytes()
            .iter()
            .fold(0, |ans, &c| ans.max((c - b'0') as i32))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1689](https://leetcode.cn/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/) · [LeetCode #1689](https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/)。
