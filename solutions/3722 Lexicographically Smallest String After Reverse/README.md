# [3722. 反转后字典序最小的字符串 (Lexicographically Smallest String After Reverse)](https://leetcode.cn/problems/lexicographically-smallest-string-after-reverse/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`二分查找`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-string-after-reverse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/description/) | 源码：[JavaScript](./3722%20Lexicographically%20Smallest%20String%20After%20Reverse.js) · [Go](./3722%20Lexicographically%20Smallest%20String%20After%20Reverse.go) · [Rust](./3722%20Lexicographically%20Smallest%20String%20After%20Reverse.rs)

## 题目描述

<p>给你一个由小写英文字母组成的、长度为 <code>n</code> 的字符串 <code>s</code>。</p>

<p>你 必须执行 <strong>恰好&nbsp;</strong>一次操作：选择一个整数 <code>k</code>，满足 <code>1 &lt;= k &lt;= n</code>，然后执行以下两个选项之一：</p>

<ul>
	<li>反转 <code>s</code> 的 <strong>前</strong>&nbsp;<code>k</code> 个字符，或</li>
	<li>反转 <code>s</code> 的&nbsp;<strong>后</strong>&nbsp;<code>k</code> 个字符。</li>
</ul>

<p>返回在 <strong>恰好</strong>&nbsp;执行一次此类操作后可以获得的 <strong>字典序最小&nbsp;</strong>的字符串。</p>

<p>如果字符串 <code>a</code> 和字符串 <code>b</code> 在第一个不同的位置上，<code>a</code> 中的字母在字母表中比 <code>b</code> 中对应的字母出现得更早，则称字符串 <code>a</code>&nbsp;<strong>字典序小于&nbsp;</strong>字符串 <code>b</code>。如果前 <code>min(a.length, b.length)</code> 个字符都相同，则较短的字符串字典序较小。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "dcab"</span></p>

<p><strong>输出:</strong> <span class="example-io">"acdb"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择 <code>k = 3</code>，反转前 3 个字符。</li>
	<li>将 <code>"dca"</code> 反转为 <code>"acd"</code>，得到的字符串 <code>s = "acdb"</code>，这是可获得的字典序最小的字符串。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abba"</span></p>

<p><strong>输出:</strong> <span class="example-io">"aabb"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择 <code>k = 3</code>，反转后 3 个字符。</li>
	<li>将 <code>"bba"</code> 反转为 <code>"abb"</code>，得到的字符串是 <code>"aabb"</code>，这是可获得的字典序最小的字符串。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "zxy"</span></p>

<p><strong>输出:</strong> <span class="example-io">"xzy"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择 <code>k = 2</code>，反转前 2 个字符。</li>
	<li>将 <code>"zx"</code> 反转为 <code>"xz"</code>，得到的字符串是 <code>"xzy"</code>，这是可获得的字典序最小的字符串。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 1000</code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 必须恰好反转一段前缀或后缀， $k$ 只有 $n$ 种。 $n$ 不大时枚举每个 $k$，分别构造两种结果并取字典序最小者。

我们可以枚举所有可能的 $k$ 值（ $1 \leq k \leq n$），对于每个 $k$，我们计算反转前 $k$ 个字符和反转后 $k$ 个字符所得到的字符串，然后取其中字典序最小的字符串作为最终答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We must reverse exactly one prefix or suffix, so there are only $n$ choices of $k$. Enumerating each $k$, building both candidates, and taking the lexicographically smallest string is enough.

We can enumerate all possible values of $k$ ($1 \leq k \leq n$). For each $k$, we compute the string obtained by reversing the first $k$ characters and the string obtained by reversing the last $k$ characters, then take the lexicographically smallest string among them as the final answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 ans = s，枚举长度 k = 1..n"]
    A --> B["构造 t1: 反转前 k 个字符拼后缀"]
    B --> C["构造 t2: 前缀拼反转后 k 个字符"]
    C --> D["取 ans, t1, t2 中字典序最小者更新 ans"]
    D --> A
    A -->|"枚举结束"| Z(["返回最小字典序字符串 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3722 Lexicographically Smallest String After Reverse.js](./3722%20Lexicographically%20Smallest%20String%20After%20Reverse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function lexSmallest(s) {
    let ans = s;
    const n = s.length;
    for(let k = 1; k <= n; ++k){
        const t1 = reverse(s.slice(0, k)) + s.slice(k);
        const t2 = s.slice(0, n - k) + reverse(s.slice(n - k));
        ans = [
            ans,
            t1,
            t2
        ].sort()[0];
    }
    return ans;
}
function reverse(s) {
    return s.split('').reverse().join('');
}
```

### Go

> 源码：[3722 Lexicographically Smallest String After Reverse.go](./3722%20Lexicographically%20Smallest%20String%20After%20Reverse.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/description/

func lexSmallest(s string) string {
	ans := s
	n := len(s)
	for k := 1; k <= n; k++ {
		t1r := []rune(s[:k])
		slices.Reverse(t1r)
		t1 := string(t1r) + s[k:]

		t2r := []rune(s[n-k:])
		slices.Reverse(t2r)
		t2 := s[:n-k] + string(t2r)

		ans = min(ans, t1, t2)
	}
	return ans
}
```

### Rust

> 源码：[3722 Lexicographically Smallest String After Reverse.rs](./3722%20Lexicographically%20Smallest%20String%20After%20Reverse.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/description/

impl Solution {
    pub fn lex_smallest(s: String) -> String {
        let b = s.as_bytes();
        let n = b.len();
        let mut ans = b.to_vec();
        let mut buf = Vec::with_capacity(n);

        for k in 1..=n {
            buf.clear();
            buf.extend(b[..k].iter().rev().copied());
            buf.extend_from_slice(&b[k..]);
            if buf < ans {
                ans.copy_from_slice(&buf);
            }

            buf.clear();
            buf.extend_from_slice(&b[..n - k]);
            buf.extend(b[n - k..].iter().rev().copied());
            if buf < ans {
                ans.copy_from_slice(&buf);
            }
        }
        String::from_utf8(ans).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3722](https://leetcode.cn/problems/lexicographically-smallest-string-after-reverse/description/) · [LeetCode #3722](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/description/)。
