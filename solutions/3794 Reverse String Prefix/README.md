# [3794. 反转字符串前缀 (Reverse String Prefix)](https://leetcode.cn/problems/reverse-string-prefix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-string-prefix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-string-prefix/description/) | 源码：[JavaScript](./3794%20Reverse%20String%20Prefix.js) · [Go](./3794%20Reverse%20String%20Prefix.go) · [Rust](./3794%20Reverse%20String%20Prefix.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>反转 <code>s</code> 的前 <code>k</code> 个字符，并返回结果字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abcd", k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">"bacd"</span></p>

<p><strong>解释:</strong></p>

<p>前 <code>k = 2</code> 个字符 <code>"ab"</code> 反转为 <code>"ba"</code>。最终得到的结果字符串为 <code>"bacd"</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "xyz", k = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">"zyx"</span></p>

<p><strong>解释:</strong></p>

<p>前 <code>k = 3</code> 个字符 <code>"xyz"</code> 反转为 <code>"zyx"</code>。最终得到的结果字符串为 <code>"zyx"</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "hey", k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">"hey"</span></p>

<p><strong>解释:</strong></p>

<p>前 <code>k = 1</code> 个字符 <code>"h"</code> 在反转后保持不变。最终得到的结果字符串为 <code>"hey"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 只需反转前 $k$ 个字符， $k$ 不超过串长。切片取前缀反转再拼回后缀即可。

我们按照题目描述，将字符串的前 $k$ 个字符反转，然后与剩余的字符串拼接即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Only the first $k$ characters are reversed, and $k$ never exceeds the length. We reverse that prefix slice and concatenate the suffix.

We reverse the first $k$ characters of the string according to the problem description, and then concatenate them with the remaining characters.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与整数 k"]) --> A["切片截取前 k 个字符前缀"]
    A --> B["将该前缀字符数组逆序排列"]
    B --> C["切片截取下标 k 起的后缀子串"]
    C --> D["拼接反转后的前缀与原后缀"]
    D --> Z(["返回最终字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3794 Reverse String Prefix.js](./3794%20Reverse%20String%20Prefix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-string-prefix/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function reversePrefix(s, k) {
    return s.slice(0, k).split('').reverse().join('') + s.slice(k);
}
```

### Go

> 源码：[3794 Reverse String Prefix.go](./3794%20Reverse%20String%20Prefix.go)

```go
// @desc see:https://leetcode.com/problems/reverse-string-prefix/description/

func reversePrefix(s string, k int) string {
	t := []byte(s[:k])
	slices.Reverse(t)
	return string(t) + s[k:]
}
```

### Rust

> 源码：[3794 Reverse String Prefix.rs](./3794%20Reverse%20String%20Prefix.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-string-prefix/description/

impl Solution {
    pub fn reverse_prefix(s: String, k: i32) -> String {
        let mut s = s.into_bytes();

        s[..k.cast_unsigned() as usize].reverse();

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3794](https://leetcode.cn/problems/reverse-string-prefix/description/) · [LeetCode #3794](https://leetcode.com/problems/reverse-string-prefix/description/)。
