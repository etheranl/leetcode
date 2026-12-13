# [67. 二进制求和 (Add Binary)](https://leetcode.cn/problems/add-binary/description/)

> **难度**：简单 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/add-binary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-binary/description/) | 源码：[JavaScript](./67%20Add%20Binary.js) · [Go](./67%20Add%20Binary.go) · [Rust](./67%20Add%20Binary.rs)

## 题目描述

<p>给你两个二进制字符串 <code>a</code> 和 <code>b</code> ，以二进制字符串的形式返回它们的和。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入:</strong>a = "11", b = "1"
<strong>输出：</strong>"100"</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>a = "1010", b = "1011"
<strong>输出：</strong>"10101"</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a.length, b.length &lt;= 10<sup>4</sup></code></li>
	<li><code>a</code> 和 <code>b</code> 仅由字符 <code>'0'</code> 或 <code>'1'</code> 组成</li>
	<li>字符串如果不是 <code>"0"</code> ，就不含前导零</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 二进制串长度可达 $10^4$，不能转换成普通整数再相加。
>
> 两串长度可能不同，最高位仍可能再产生进位，这与十进制竖式相同。为此从低位对齐向高位累加，用 $\textit{carry}$ 记录进位；两个指针自末尾同步前移，缺位视为 $0$，循环条件同时包含 $\textit{carry}$，使最后多出的进位也会写入答案。

我们用一个变量 $\textit{carry}$ 记录当前的进位，用两个指针 $i$ 和 $j$ 分别指向 $a$ 和 $b$ 的末尾，从末尾到开头逐位相加即可。

时间复杂度 $O(\max(m, n))$，空间复杂度 $O(\max(m, n))$。其中 $m$ 和 $n$ 分别为字符串 $a$ 和 $b$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The first idea is to convert both binary strings to integers, add, and convert back. Lengths go up to $10^4$, which overflows ordinary integer types.
>
> The bottleneck is unequal lengths and a possible extra high carry. This is the same grade-school addition as in decimal: align from the low end and keep a $\textit{carry}$.
>
> Two pointers walk from the tails; a missing bit is $0$. The loop must continue while $\textit{carry}$ remains, or a final $1$ such as `"1"+"1"` would be dropped.

We use a variable $\textit{carry}$ to record the current carry, and two pointers $i$ and $j$ to point to the end of $a$ and $b$ respectively, and add them bit by bit from the end to the beginning.

The time complexity is $O(\max(m, n))$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of strings $a$ and $b$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 a 与 b"]) --> A["指针 i, j 指向两串末尾, carry = 0"]
    A --> B{"i ≥ 0 或 j ≥ 0 或 carry ≠ 0?"}
    B -->|"是"| C["计算当前位之和 sum = bitA + bitB + carry"]
    C --> D["写入结果位 sum % 2 并更新进位 carry"]
    D --> E["指针 i--, j-- 同步前移"]
    E --> B
    B -->|"否"| Z(["逆序拼接结果位并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[67 Add Binary.js](./67%20Add%20Binary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-binary/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @return {string}
 */
var addBinary = function (a, b) {
  let i = a.length - 1, j = b.length - 1, carry = 0;
  const digits = [];
  while (i >= 0 || j >= 0 || carry) {
    const sum = (i >= 0 ? a.charCodeAt(i--) - 48 : 0) + (j >= 0 ? b.charCodeAt(j--) - 48 : 0) + carry;
    digits.push(sum & 1);
    carry = sum >> 1;
  }
  return digits.reverse().join('');
};
```

### Go

> 源码：[67 Add Binary.go](./67%20Add%20Binary.go)

```go
// @desc see:https://leetcode.com/problems/add-binary/description/

func addBinary(a string, b string) string {
	i, j := len(a)-1, len(b)-1
	ans := []byte{}
	for carry := 0; i >= 0 || j >= 0 || carry > 0; i, j = i-1, j-1 {
		if i >= 0 {
			carry += int(a[i] - '0')
		}
		if j >= 0 {
			carry += int(b[j] - '0')
		}
		ans = append(ans, byte(carry%2+'0'))
		carry /= 2
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return string(ans)
}
```

### Rust

> 源码：[67 Add Binary.rs](./67%20Add%20Binary.rs)

```rust
// @desc see:https://leetcode.com/problems/add-binary/description/

impl Solution {
    pub fn add_binary(a: String, b: String) -> String {
        let mut i = (a.len() as i32) - 1;
        let mut j = (b.len() as i32) - 1;
        let mut carry = 0;
        let mut ans = String::new();
        let a = a.as_bytes();
        let b = b.as_bytes();
        while i >= 0 || j >= 0 || carry > 0 {
            if i >= 0 {
                carry += a[i as usize] - b'0';
                i -= 1;
            }
            if j >= 0 {
                carry += b[j as usize] - b'0';
                j -= 1;
            }
            ans.push_str(&(carry % 2).to_string());
            carry /= 2;
        }
        ans.chars().rev().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #67](https://leetcode.cn/problems/add-binary/description/) · [LeetCode #67](https://leetcode.com/problems/add-binary/description/)。
