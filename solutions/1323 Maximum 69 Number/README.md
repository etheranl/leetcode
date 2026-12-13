# [1323. 6 和 9 组成的最大数字 (Maximum 69 Number)](https://leetcode.cn/problems/maximum-69-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-69-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-69-number/description/) | 源码：[JavaScript](./1323%20Maximum%2069%20Number.js) · [Go](./1323%20Maximum%2069%20Number.go) · [Rust](./1323%20Maximum%2069%20Number.rs)

## 题目描述

<p>给你一个仅由数字 6 和 9 组成的正整数&nbsp;<code>num</code>。</p>

<p>你最多只能翻转一位数字，将 6 变成&nbsp;9，或者把&nbsp;9 变成&nbsp;6 。</p>

<p>请返回你可以得到的最大数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = 9669
<strong>输出：</strong>9969
<strong>解释：</strong>
改变第一位数字可以得到 6669 。
改变第二位数字可以得到 9969 。
改变第三位数字可以得到 9699 。
改变第四位数字可以得到 9666 。
其中最大的数字是 9969 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = 9996
<strong>输出：</strong>9999
<strong>解释：</strong>将最后一位从 6 变到 9，其结果 9999 是最大的数。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>num = 9999
<strong>输出：</strong>9999
<strong>解释：</strong>无需改变就已经是最大的数字了。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10^4</code></li>
	<li><code>num</code>&nbsp;每一位上的数字都是 6 或者&nbsp;9 。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 只能把 $6$ 改成 $9$，改一处后要让数值最大。高位的提升大于低位，因此把最左边的 $6$ 换成 $9$ 即可；若没有 $6$，原数已是最大。字符串上只替换首次出现的 `'6'` 与这一观察一致。

我们将数组转换为字符串，然后从左到右遍历字符串，找到第一个出现的 $6$，将其替换为 $9$，然后返回转换后的字符串对应的整数即可。

时间复杂度 $O(\log \textit{num})$，空间复杂度 $O(\log \textit{num})$。其中 $\textit{num}$ 为给定的整数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> We may change one $6$ into a $9$ and want the largest number. A higher place value outweighs a lower one, so the leftmost $6$ is the unique best edit; if none exists the number is already maximal. Replacing the first `'6'` in the decimal string is that choice.

We convert the number to a string, then traverse the string from left to right to find the first occurrence of $6$, replace it with $9$, and then return the integer corresponding to the converted string.

The time complexity is $O(\log \textit{num})$, and the space complexity is $O(\log \textit{num})$, where $\textit{num}$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入由 6 和 9 组成的整数 num"]) --> A["将 num 转换为十进制字符串"]
    A --> B["从左向右查找首个字符 6"]
    B --> C{"存在字符 6?"}
    C -->|"是"| D["仅将首个 6 替换为 9"]
    C -->|"否"| E["保持原字符串不变"]
    D --> Z(["转回整数并返回结果"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1323 Maximum 69 Number.js](./1323%20Maximum%2069%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-69-number/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function maximum69Number(num) {
    return Number((num + '').replace('6', '9'));
}
```

### Go

> 源码：[1323 Maximum 69 Number.go](./1323%20Maximum%2069%20Number.go)

```go
// @desc see:https://leetcode.com/problems/maximum-69-number/description/

func maximum69Number(num int) int {
	s := strings.Replace(strconv.Itoa(num), "6", "9", 1)
	ans, _ := strconv.Atoi(s)
	return ans
}
```

### Rust

> 源码：[1323 Maximum 69 Number.rs](./1323%20Maximum%2069%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-69-number/description/

impl Solution {
    pub fn maximum69_number(num: i32) -> i32 {
        num.to_string().replacen('6', "9", 1).parse().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1323](https://leetcode.cn/problems/maximum-69-number/description/) · [LeetCode #1323](https://leetcode.com/problems/maximum-69-number/description/)。
