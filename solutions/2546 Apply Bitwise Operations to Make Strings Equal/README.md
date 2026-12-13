# [2546. 执行逐位运算使字符串相等 (Apply Bitwise Operations to Make Strings Equal)](https://leetcode.cn/problems/apply-bitwise-operations-to-make-strings-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-bitwise-operations-to-make-strings-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/description/) | 源码：[JavaScript](./2546%20Apply%20Bitwise%20Operations%20to%20Make%20Strings%20Equal.js) · [Go](./2546%20Apply%20Bitwise%20Operations%20to%20Make%20Strings%20Equal.go) · [Rust](./2546%20Apply%20Bitwise%20Operations%20to%20Make%20Strings%20Equal.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的 <strong>二元</strong> 字符串 <code>s</code> 和 <code>target</code> ，两个字符串的长度均为 <code>n</code> 。你可以对 <code>s</code> 执行下述操作 <strong>任意</strong> 次：</p>

<ul>
	<li>选择两个 <strong>不同</strong> 的下标 <code>i</code> 和 <code>j</code> ，其中 <code>0 &lt;= i, j &lt; n</code> 。</li>
	<li>同时，将 <code>s[i]</code> 替换为 (<code>s[i]</code> <strong>OR</strong> <code>s[j]</code>) ，<code>s[j]</code> 替换为 (<code>s[i]</code> <strong>XOR</strong> <code>s[j]</code>) 。</li>
</ul>

<p>例如，如果 <code>s = "0110"</code> ，你可以选择 <code>i = 0</code> 和 <code>j = 2</code>，然后同时将 <code>s[0]</code> 替换为 (<code>s[0]</code> <strong>OR</strong> <code>s[2]</code> = <code>0</code> <strong>OR</strong> <code>1</code> = <code>1</code>)，并将 <code>s[2]</code> 替换为 (<code>s[0]</code> <strong>XOR</strong> <code>s[2]</code> = <code>0</code> <strong>XOR</strong> <code>1</code> = <code>1</code>)，最终得到 <code>s = "1110"</code> 。</p>

<p>如果可以使 <code>s</code> 等于 <code>target</code> ，返回 <code>true</code> ，否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "1010", target = "0110"
<strong>输出：</strong>true
<strong>解释：</strong>可以执行下述操作：
- 选择 i = 2 和 j = 0 ，得到 s = "<em><strong>0</strong></em>0<em><strong>1</strong></em>0".
- 选择 i = 2 和 j = 1 ，得到 s = "0<em><strong>11</strong></em>0".
可以使 s 等于 target ，返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "11", target = "00"
<strong>输出：</strong>false
<strong>解释：</strong>执行任意次操作都无法使 s 等于 target 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == s.length == target.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和 <code>target</code> 仅由数字 <code>0</code> 和 <code>1</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 允许的操作为 $s[i]\lor s[j]$ 与 $s[i]\oplus s[j]$ 写回其中一位。 $0$ 与 $0$ 无法变出 $1$，而只要存在一个 $1$，就可以把它复制到任意位置或与另一位异或成 $0$。
>
> 因此 $s$ 与 $\textit{target}$ 能互相转化，当且仅当二者同时含 $1$ 或同时不含 $1$。

我们注意到 $1$ 其实是数字转换的“工具”，因此只要两个字符串中都有 $1$ 或者都没有 $1$，那么就可以通过操作使得两个字符串相等。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Lateral Thinking

> **Thinking**
>
> Allowed writes are $s[i]\lor s[j]$ and $s[i]\oplus s[j]$ into one of the two bits. Two zeros cannot create a one, but a single one can be copied anywhere or XOR-ed into a zero.
>
> Hence $s$ and $\textit{target}$ are convertible iff they both contain a $1$ or both contain none.

We notice that $1$ is actually a "tool" for number conversion. Therefore, as long as both strings either have $1$ or neither have $1$, we can make the two strings equal through operations.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与 target"]) --> A["分析逐位 OR 与 XOR 对字符 1 的转化能力"]
    A --> B["检查串 s 中是否包含字符 1"]
    B --> C["检查串 target 中是否包含字符 1"]
    C --> D{"两串是否同含 1 或同时全为 0?"}
    D -->|"是"| Z1(["可以互化，返回 true"])
    D -->|"否"| Z2(["无法互化，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2546 Apply Bitwise Operations to Make Strings Equal.js](./2546%20Apply%20Bitwise%20Operations%20to%20Make%20Strings%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/description/
 */

/**
 * @param {string} s
 * @param {string} target
 * @return {boolean}
 */
function makeStringsEqual(s, target) {
    return s.includes('1') === target.includes('1');
}
```

### Go

> 源码：[2546 Apply Bitwise Operations to Make Strings Equal.go](./2546%20Apply%20Bitwise%20Operations%20to%20Make%20Strings%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/description/

func makeStringsEqual(s string, target string) bool {
	return strings.Contains(s, "1") == strings.Contains(target, "1")
}
```

### Rust

> 源码：[2546 Apply Bitwise Operations to Make Strings Equal.rs](./2546%20Apply%20Bitwise%20Operations%20to%20Make%20Strings%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/description/

impl Solution {
    pub fn make_strings_equal(s: String, target: String) -> bool {
        s.contains('1') == target.contains('1')
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2546](https://leetcode.cn/problems/apply-bitwise-operations-to-make-strings-equal/description/) · [LeetCode #2546](https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/description/)。
