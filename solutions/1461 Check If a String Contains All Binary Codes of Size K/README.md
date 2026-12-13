# [1461. 检查一个字符串是否包含所有长度为 K 的二进制子串 (Check If a String Contains All Binary Codes of Size K)](https://leetcode.cn/problems/check-if-a-string-contains-all-binary-codes-of-size-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`有向无环图`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-a-string-contains-all-binary-codes-of-size-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/description/) | 源码：[JavaScript](./1461%20Check%20If%20a%20String%20Contains%20All%20Binary%20Codes%20of%20Size%20K.js) · [Go](./1461%20Check%20If%20a%20String%20Contains%20All%20Binary%20Codes%20of%20Size%20K.go) · [Rust](./1461%20Check%20If%20a%20String%20Contains%20All%20Binary%20Codes%20of%20Size%20K.rs)

## 题目描述

<p>给你一个二进制字符串&nbsp;<code>s</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。如果所有长度为 <code>k</code>&nbsp;的二进制字符串都是 <code>s</code>&nbsp;的子串，请返回 <code>true</code> ，否则请返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "00110110", k = 2
<strong>输出：</strong>true
<strong>解释：</strong>长度为 2 的二进制串包括 "00"，"01"，"10" 和 "11"。它们分别是 s 中下标为 0，1，3，2 开始的长度为 2 的子串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "0110", k = 1
<strong>输出：</strong>true
<strong>解释：</strong>长度为 1 的二进制串包括 "0" 和 "1"，显然它们都是 s 的子串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "0110", k = 2
<strong>输出：</strong>false
<strong>解释：</strong>长度为 2 的二进制串 "00" 没有出现在 s 中。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 不是<code>'0'</code> 就是 <code>'1'</code></li>
	<li><code>1 &lt;= k &lt;= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 长度为 $k$ 的二进制串共 $2^k$ 种， $k\le 20$。若 $s$ 的 $k$ 子串个数不足 $2^k$，直接失败；否则把所有子串放入集合，看是否凑满。

首先，对于一个长度为 $n$ 的字符串 $s$，长度为 $k$ 的子串的个数为 $n - k + 1$，如果 $n - k + 1 < 2^k$，则一定存在长度为 $k$ 的二进制串不是 $s$ 的子串，返回 `false`。

接下来，我们遍历字符串 $s$，将所有长度为 $k$ 的子串存入集合 $ss$，最后判断集合 $ss$ 的大小是否等于 $2^k$。

时间复杂度 $O(nk)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> There are $2^k$ binary strings of length $k$, and $k\le 20$. If $s$ has fewer than $2^k$ windows, fail; otherwise collect every length-$k$ substring and test the set size.

First, for a string $s$ of length $n$, the number of substrings of length $k$ is $n - k + 1$. If $n - k + 1 < 2^k$, then there must exist a binary string of length $k$ that is not a substring of $s$, so we return `false`.

Next, we traverse the string $s$ and store all substrings of length $k$ in a set $ss$. Finally, we check if the size of the set $ss$ is equal to $2^k$.

The time complexity is $O(nk)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与长度 k"]) --> A{"子串总位置 n - k + 1 小于 2^k?"}
    A -->|"是"| B(["不可能集齐全部编码，返回 false"])
    A -->|"否"| C["滑窗截取全部长度为 k 的子串存入哈希集合 ss"]
    C --> D{"集合大小 ss.size 等于 2^k?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1461 Check If a String Contains All Binary Codes of Size K.js](./1461%20Check%20If%20a%20String%20Contains%20All%20Binary%20Codes%20of%20Size%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
function hasAllCodes(s, k) {
    const n = s.length;
    const m = 1 << k;
    if (n - k + 1 < m) {
        return false;
    }
    const ss = new Set();
    for(let i = 0; i + k <= n; ++i){
        ss.add(s.slice(i, i + k));
    }
    return ss.size === m;
}
```

### Go

> 源码：[1461 Check If a String Contains All Binary Codes of Size K.go](./1461%20Check%20If%20a%20String%20Contains%20All%20Binary%20Codes%20of%20Size%20K.go)

```go
// @desc see:https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/description/

func hasAllCodes(s string, k int) bool {
	n, m := len(s), 1<<k
	if n-k+1 < m {
		return false
	}
	ss := map[string]bool{}
	for i := 0; i+k <= n; i++ {
		ss[s[i:i+k]] = true
	}
	return len(ss) == m
}
```

### Rust

> 源码：[1461 Check If a String Contains All Binary Codes of Size K.rs](./1461%20Check%20If%20a%20String%20Contains%20All%20Binary%20Codes%20of%20Size%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/description/

impl Solution {
    pub fn has_all_codes(s: String, k: i32) -> bool {
        let k = k as usize;
        let total_numbers = 1_usize << k;
        let required_length = total_numbers + (k - 1);

        if s.len() >= required_length {
            let mut states = vec![false; required_length];
            let mut required = total_numbers;
            let (left, right) = s.as_bytes().split_at(k);
            let mut value = 0_u32;

            for &c in left {
                value = (value << 1) | u32::from(c - b'0');
            }

            let mask = (1_u32 << k) - 1;

            states[value as usize] = true;
            required -= 1;

            for &c in right {
                value = ((value << 1) | u32::from(c - b'0')) & mask;

                let state = &mut states[value as usize];

                if !*state {
                    *state = true;

                    required -= 1;
                }

                if required == 0 {
                    return true;
                }
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1461](https://leetcode.cn/problems/check-if-a-string-contains-all-binary-codes-of-size-k/description/) · [LeetCode #1461](https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/description/)。
