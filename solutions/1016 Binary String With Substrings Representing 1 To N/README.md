# [1016. 子串能表示从 1 到 N 数字的二进制串 (Binary String With Substrings Representing 1 To N)](https://leetcode.cn/problems/binary-string-with-substrings-representing-1-to-n/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-string-with-substrings-representing-1-to-n/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/description/) | 源码：[JavaScript](./1016%20Binary%20String%20With%20Substrings%20Representing%201%20To%20N.js) · [Go](./1016%20Binary%20String%20With%20Substrings%20Representing%201%20To%20N.go) · [Rust](./1016%20Binary%20String%20With%20Substrings%20Representing%201%20To%20N.rs)

## 题目描述

<p>给定一个二进制字符串&nbsp;<code>s</code>&nbsp;和一个正整数&nbsp;<code>n</code>，如果对于&nbsp;<code>[1, n]</code>&nbsp;范围内的每个整数，<em>其二进制表示都是&nbsp;<code>s</code> 的 <strong>子字符串</strong> ，就返回 <code>true</code>，否则返回 <code>false</code>&nbsp;</em>。</p>

<p><strong>子字符串</strong>&nbsp;是字符串中连续的字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "0110", n = 3
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "0110", n = 4
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code>&nbsp;不是&nbsp;<code>'0'</code>&nbsp;就是&nbsp;<code>'1'</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> $n$ 可达 $10^9$，逐个检查 $[1,n]$ 的二进制是否为 $s$ 的子串不可行。 $s$ 长度至多 $1000$，它能提供的互异子串远少于 $10^9$，故 $n>1000$ 时可直接判否。
>
> 若整数 $x$ 的二进制出现在 $s$ 中，则 $\lfloor x/2\rfloor$ 相当于去掉最低位，也一定作为子串出现。因此只需验证较大的一半，即 $[\lfloor n/2\rfloor+1,n]$。
>
> 在 $n\le 1000$ 的前提下对这些值调用子串查找即可。

我们注意到，字符串 $s$ 的长度不超过 $1000$，所以字符串 $s$ 能表示不超过 $1000$ 个 二进制整数，因此，如果 $n \gt 1000$，那么 $s$ 肯定不能表示 $[1,.. n]$ 范围内的所有整数的二进制表示。

另外，对于一个整数 $x$，如果 $x$ 的二进制表示是 $s$ 的子串，那么 $\lfloor x / 2 \rfloor$ 的二进制表示也是 $s$ 的子串。因此，我们只需要判断 $[\lfloor n / 2 \rfloor + 1,.. n]$ 范围内的整数的二进制表示是否是 $s$ 的子串即可。

时间复杂度 $O(m^2 \log m)$，空间复杂度 $O(\log n)$。其中 $m$ 是字符串 $s$ 的长度，而 $n$ 为题目给定的正整数。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> $n$ can be $10^9$, so testing every binary representation in $[1,n]$ is impossible. $s$ has length at most $1000$, so it cannot cover more than a thousand distinct values and $n>1000$ is immediately false.
>
> If the binary form of $x$ occurs in $s$, then $\lfloor x/2\rfloor$ (drop the last bit) occurs as well. It is enough to check the upper half $[\lfloor n/2\rfloor+1,n]$.
>
> Under $n\le 1000$ we test those integers with ordinary substring search.

We observe that the length of string $s$ does not exceed $1000$, so string $s$ can represent at most $1000$ binary integers. Therefore, if $n \gt 1000$, then $s$ definitely cannot represent the binary representation of all integers in the range $[1,.. n]$.

Additionally, for an integer $x$, if the binary representation of $x$ is a substring of $s$, then the binary representation of $\lfloor x / 2 \rfloor$ is also a substring of $s$. Therefore, we only need to check whether the binary representations of integers in the range $[\lfloor n / 2 \rfloor + 1,.. n]$ are substrings of $s$.

The time complexity is $O(m^2 \log m)$, and the space complexity is $O(\log n)$, where $m$ is the length of string $s$ and $n$ is the positive integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与 n"]) --> A{"n 大于 1000?"}
    A -->|"是"| B(["子串数量不足直接返回 false"])
    A -->|"否"| C["从 n 降序枚举到 floor(n / 2) + 1"]
    C --> D{"i 的二进制串存在于 s 中?"}
    D -->|"否"| E(["返回 false"])
    D -->|"是"| C
    C -->|"全部命中"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1016 Binary String With Substrings Representing 1 To N.js](./1016%20Binary%20String%20With%20Substrings%20Representing%201%20To%20N.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/description/
 */

/**
 * @param {string} s
 * @param {number} n
 * @return {boolean}
 */
function queryString(s, n) {
    if (n > 1000) {
        return false;
    }
    for(let i = n; i > n / 2; --i){
        if (s.indexOf(i.toString(2)) === -1) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[1016 Binary String With Substrings Representing 1 To N.go](./1016%20Binary%20String%20With%20Substrings%20Representing%201%20To%20N.go)

```go
// @desc see:https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/description/

func queryString(s string, n int) bool {
	if n > 1000 {
		return false
	}
	for i := n; i > n/2; i-- {
		if !strings.Contains(s, strconv.FormatInt(int64(i), 2)) {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1016 Binary String With Substrings Representing 1 To N.rs](./1016%20Binary%20String%20With%20Substrings%20Representing%201%20To%20N.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/description/

impl Solution {
    pub fn query_string(s: String, n: i32) -> bool {
        if n > 1000 {
            return false;
        }
        for i in (n / 2 + 1..=n).rev() {
            if !s.contains(&format!("{:b}", i)) {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1016](https://leetcode.cn/problems/binary-string-with-substrings-representing-1-to-n/description/) · [LeetCode #1016](https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/description/)。
