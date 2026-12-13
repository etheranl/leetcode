# [541. 反转字符串 II (Reverse String II)](https://leetcode.cn/problems/reverse-string-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-string-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-string-ii/description/) | 源码：[JavaScript](./541%20Reverse%20String%20II.js) · [Go](./541%20Reverse%20String%20II.go) · [Rust](./541%20Reverse%20String%20II.rs)

## 题目描述

<p>给定一个字符串 <code>s</code> 和一个整数 <code>k</code>，从字符串开头算起，每计数至 <code>2k</code> 个字符，就反转这 <code>2k</code> 字符中的前 <code>k</code> 个字符，再重新计数。</p>

<ul>
	<li>如果剩余字符少于 <code>k</code> 个，则将剩余字符全部反转。</li>
	<li>如果剩余字符小于 <code>2k</code> 但大于或等于 <code>k</code> 个，则反转前 <code>k</code> 个字符，其余字符保持原样。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcdefg", k = 2
<strong>输出：</strong>"bacdfeg"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd", k = 2
<strong>输出：</strong>"bacd"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 仅由小写英文组成</li>
	<li><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 每 $2k$ 个字符中，只反转前 $k$ 个。直接按块处理即可，无需复杂结构。
>
> 把字符串转成数组，步长 $2k$ 切片反转前 $k$ 个字符。最后一块不足 $k$ 时，切片会自然截断。拼回字符串即得。

我们可以遍历字符串 $s$，每次遍历 $\textit{2k}$ 个字符，然后利用双指针技巧，对这 $\textit{2k}$ 个字符中的前 $k$ 个字符进行反转。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> In every block of $2k$ characters, reverse only the first $k$. A linear pass over blocks is enough.
>
> Convert to a list and, with step $2k$, reverse the slice of length $k$. A short tail reverses only what remains. Join back into a string.

We can traverse the string $s$, iterating over every $\textit{2k}$ characters, and then use the two-pointer technique to reverse the first $k$ characters among these $\textit{2k}$ characters.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与整数 k"]) --> A["将 s 转为字符数组 chars"]
    A --> B["以步长 2k 枚举每段起点 start"]
    B --> C["设双指针 l = start, r = min(start + k, n) - 1"]
    C --> D["双指针向中间逼近并原地交换 chars[l] 与 chars[r]"]
    D --> E(["全部片段处理完拼回字符串返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[541 Reverse String II.js](./541%20Reverse%20String%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-string-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var reverseStr = function (s, k) {
  const chars = s.split('');
  for (let start = 0; start < chars.length; start += 2 * k) {
    for (let l = start, r = Math.min(start + k, chars.length) - 1; l < r; l++, r--) [chars[l], chars[r]] = [chars[r], chars[l]];
  }
  return chars.join('');
};
```

### Go

> 源码：[541 Reverse String II.go](./541%20Reverse%20String%20II.go)

```go
// @desc see:https://leetcode.com/problems/reverse-string-ii/description/

func reverseStr(s string, k int) string {
	cs := []byte(s)
	n := len(cs)
	for i := 0; i < n; i += 2 * k {
		for l, r := i, min(i+k-1, n-1); l < r; l, r = l+1, r-1 {
			cs[l], cs[r] = cs[r], cs[l]
		}
	}
	return string(cs)
}
```

### Rust

> 源码：[541 Reverse String II.rs](./541%20Reverse%20String%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-string-ii/description/

impl Solution {
    pub fn reverse_str(s: String, k: i32) -> String {
        let mut s = s.into_bytes();

        s.chunks_mut(k as usize).step_by(2).for_each(<[_]>::reverse);

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #541](https://leetcode.cn/problems/reverse-string-ii/description/) · [LeetCode #541](https://leetcode.com/problems/reverse-string-ii/description/)。
