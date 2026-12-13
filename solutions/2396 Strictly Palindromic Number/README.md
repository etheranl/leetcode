# [2396. 严格回文的数字 (Strictly Palindromic Number)](https://leetcode.cn/problems/strictly-palindromic-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数学`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/strictly-palindromic-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strictly-palindromic-number/description/) | 源码：[JavaScript](./2396%20Strictly%20Palindromic%20Number.js) · [Go](./2396%20Strictly%20Palindromic%20Number.go) · [Rust](./2396%20Strictly%20Palindromic%20Number.rs)

## 题目描述

<p>如果一个整数 <code>n</code>&nbsp;在 <code>b</code>&nbsp;进制下（<code>b</code>&nbsp;为 <code>2</code>&nbsp;到 <code>n - 2</code>&nbsp;之间的所有整数）对应的字符串&nbsp;<strong>全部</strong>&nbsp;都是 <strong>回文的</strong>&nbsp;，那么我们称这个数&nbsp;<code>n</code>&nbsp;是 <strong>严格回文</strong>&nbsp;的。</p>

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，如果 <code>n</code>&nbsp;是 <strong>严格回文</strong>&nbsp;的，请返回&nbsp;<code>true</code> ，否则返回<em>&nbsp;</em><code>false</code>&nbsp;。</p>

<p>如果一个字符串从前往后读和从后往前读完全相同，那么这个字符串是 <strong>回文的</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 9
<b>输出：</b>false
<b>解释：</b>在 2 进制下：9 = 1001 ，是回文的。
在 3 进制下：9 = 100 ，不是回文的。
所以，9 不是严格回文数字，我们返回 false 。
注意在 4, 5, 6 和 7 进制下，n = 9 都不是回文的。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 4
<b>输出：</b>false
<b>解释：</b>我们只考虑 2 进制：4 = 100 ，不是回文的。
所以我们返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 要求 $n$ 在每一个 $2..n-2$ 进制下都是回文。 $n \ge 4$，可先看特殊进制而非真的转换所有进制。
>
> $n=4$ 的二进制为 $100$； $n>4$ 时 $n-2$ 进制为 $12$。两者都不是回文，因此恒为假。

当 $n = 4$ 时，二进制表示为 $100$，不是回文串；

当 $n \gt 4$ 时，此时 $n - 2$ 进制表示为 $12$，不是回文串。

因此，我们可以直接返回 `false`。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> $n$ must be a palindrome in every base from $2$ to $n-2$. $n \ge 4$, so inspect particular bases instead of converting all of them.
>
> For $n=4$ the binary form is $100$; for $n>4$ the base $n-2$ form is $12$. Neither is a palindrome, so the answer is always false.

When $n = 4$, its binary representation is $100$, which is not a palindrome;

When $n \gt 4$, its $(n - 2)$-ary representation is $12$, which is not a palindrome.

Therefore, we can directly return `false`.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n (n ≥ 4)"]) --> A{"判断 n 是否等于 4?"}
    A -->|"是"| B["n = 4 的 2 进制为 100，非回文"]
    A -->|"否"| C["n 大于 4 时，n - 2 进制固定为 12，非回文"]
    B --> D["无法满足 2 到 n - 2 进制全部回文"]
    C --> D
    D --> Z(["恒不成立，直接返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2396 Strictly Palindromic Number.js](./2396%20Strictly%20Palindromic%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strictly-palindromic-number/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function isStrictlyPalindromic(n) {
    return false;
}
```

### Go

> 源码：[2396 Strictly Palindromic Number.go](./2396%20Strictly%20Palindromic%20Number.go)

```go
// @desc see:https://leetcode.com/problems/strictly-palindromic-number/description/

func isStrictlyPalindromic(n int) bool {
	return false
}
```

### Rust

> 源码：[2396 Strictly Palindromic Number.rs](./2396%20Strictly%20Palindromic%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/strictly-palindromic-number/description/

impl Solution {
    pub fn is_strictly_palindromic(n: i32) -> bool {
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2396](https://leetcode.cn/problems/strictly-palindromic-number/description/) · [LeetCode #2396](https://leetcode.com/problems/strictly-palindromic-number/description/)。
