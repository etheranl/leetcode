# [686. 重复叠加字符串匹配 (Repeated String Match)](https://leetcode.cn/problems/repeated-string-match/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`字符串匹配`、`KMP 算法`、`Boyer–Moore 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/repeated-string-match/description/) · [LeetCode 英文题面](https://leetcode.com/problems/repeated-string-match/description/) | 源码：[JavaScript](./686%20Repeated%20String%20Match.js) · [Go](./686%20Repeated%20String%20Match.go) · [Rust](./686%20Repeated%20String%20Match.rs)

## 题目描述

<p>给定两个由小写英文字母组成的字符串&nbsp;<code>a</code> 和 <code>b</code>。</p>

<p>返回重复字符串 <code>a</code> 的 <strong>最小</strong> 次数，使得字符串 <code>b</code> 成为它的子字符串。如果 <code>b</code> 无法成为 <code>a</code> 的子字符串，则返回 -1。</p>

<p><strong>注意：</strong>字符串 <code>"abc"</code>&nbsp;重复叠加 0 次是 <code>""</code>，重复叠加 1 次是&nbsp;<code>"abc"</code>，重复叠加 2 次是&nbsp;<code>"abcabc"</code>。</p>

<p><strong>子数组</strong> 是数组中连续的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>a = "abcd", b = "cdabcdab"
<strong>输出：</strong>3
<strong>解释：</strong>a 重复叠加三遍后为 "ab<strong>cdabcdab</strong>cd", 此时 b 是其子串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>a = "a", b = "aa"
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>a = "a", b = "a"
<strong>输出：</strong>1
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>a = "abc", b = "wxyz"
<strong>输出：</strong>-1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= b.length &lt;= 10<sup>4</sup></code></li>
	<li><code>a</code> 和 <code>b</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $a$ 重复若干次后要包含 $b$。次数下界是 $\lceil |b|/|a|\rceil$，再多两三次即可覆盖跨边界的匹配； $|a|,|b|$ 不大，直接拼接判断即可。
>
> 从该下界起至多再追加 $3$ 个 $a$，若 `b in t` 则返回次数，否则无法构成。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $b$ must appear inside some repetition of $a$. At least $\lceil |b|/|a|\rceil$ copies are required, and a few extra copies cover a wrap-around match.
>
> Start from that lower bound and append $a$ at most three more times. If `b` is a substring, return the count; otherwise $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 a 与目标串 b"]) --> A["计算最小重复次数 ans = ceil(len(b) / len(a))"]
    A --> B["构造初始拼接串 t = a 重复 ans 次"]
    B --> C{"循环检查至多 3 次：t 包含子串 b?"}
    C -->|"是"| T(["返回当前重复次数 ans"])
    C -->|"否"| D["追加一个 a 到 t，ans 加 1"]
    D --> C
    C -->|"3 次仍不包含"| F(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[686 Repeated String Match.js](./686%20Repeated%20String%20Match.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/repeated-string-match/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
function repeatedStringMatch(a, b) {
    const m = a.length, n = b.length;
    let ans = Math.ceil(n / m);
    let t = a.repeat(ans);
    for(let i = 0; i < 3; i++){
        if (t.includes(b)) {
            return ans;
        }
        ans++;
        t += a;
    }
    return -1;
}
```

### Go

> 源码：[686 Repeated String Match.go](./686%20Repeated%20String%20Match.go)

```go
// @desc see:https://leetcode.com/problems/repeated-string-match/description/

func repeatedStringMatch(a string, b string) int {
	m, n := len(a), len(b)
	ans := (n + m - 1) / m
	t := strings.Repeat(a, ans)
	for i := 0; i < 3; i++ {
		if strings.Contains(t, b) {
			return ans
		}
		ans++
		t += a
	}
	return -1
}
```

### Rust

> 源码：[686 Repeated String Match.rs](./686%20Repeated%20String%20Match.rs)

```rust
// @desc see:https://leetcode.com/problems/repeated-string-match/description/

impl Solution {
    pub fn repeated_string_match(a: String, b: String) -> i32 {
        let max_repeats = (a.len() * 2 + b.len() - 2) / a.len();
        let s = a.repeat(max_repeats);

        s.find(b.as_str()).map_or(-1, |i| (i + b.len()).div_ceil(a.len()) as _)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #686](https://leetcode.cn/problems/repeated-string-match/description/) · [LeetCode #686](https://leetcode.com/problems/repeated-string-match/description/)。
