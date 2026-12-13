# [2124. 检查是否所有 A 都在 B 之前 (Check if All A's Appears Before All B's)](https://leetcode.cn/problems/check-if-all-as-appears-before-all-bs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-all-as-appears-before-all-bs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/description/) | 源码：[JavaScript](./2124%20Check%20if%20All%20A's%20Appears%20Before%20All%20B's.js) · [Go](./2124%20Check%20if%20All%20A's%20Appears%20Before%20All%20B's.go) · [Rust](./2124%20Check%20if%20All%20A's%20Appears%20Before%20All%20B's.rs)

## 题目描述

<p>给你一个 <strong>仅</strong> 由字符 <code>'a'</code> 和 <code>'b'</code> 组成的字符串&nbsp; <code>s</code> 。如果字符串中 <strong>每个</strong> <em> </em><code>'a'</code> 都出现在 <strong>每个</strong><em> </em><code>'b'</code><em> </em>之前，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "aaabbb"
<strong>输出：</strong>true
<strong>解释：</strong>
'a' 位于下标 0、1 和 2 ；而 'b' 位于下标 3、4 和 5 。
因此，每个 'a' 都出现在每个 'b' 之前，所以返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "abab"
<strong>输出：</strong>false
<strong>解释：</strong>
存在一个 'a' 位于下标 2 ，而一个 'b' 位于下标 1 。
因此，不能满足每个 'a' 都出现在每个 'b' 之前，所以返回 false 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = "bbb"
<strong>输出：</strong>true
<strong>解释：</strong>
不存在 'a' ，因此可以视作每个 'a' 都出现在每个 'b' 之前，所以返回 true 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s[i]</code> 为 <code>'a'</code> 或 <code>'b'</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 串只含 `a` 与 `b`，所有 `a` 都在所有 `b` 之前，当且仅当不存在某个 `b` 后面还出现 `a`，也即不出现子串 `ba`。
>
> 线性扫描或直接做子串判定即可在 $O(n)$ 内得出结论。
>
> 因此返回 `"ba"` 是否不在 $s$ 中。

根据题意，字符串 $s$ 仅由字符 `a`, `b` 组成。

要使得所有 `a` 都在 `b` 之前出现，需要满足 `b` 之后不会出现 `a`，也就是说，字符串 "ba" 不是字符串 $s$ 的子串，条件才能成立。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> The string contains only `a` and `b`. All `a`s precede all `b`s iff no `a` appears after a `b`, i.e., the substring `ba` is absent.
>
> A linear scan or a substring test decides this in $O(n)$.
>
> Return whether `"ba"` does not occur in $s$.

According to the problem statement, the string $s$ consists only of characters `a` and `b`.

To ensure that all `a`s appear before all `b`s, the condition that must be met is that `b` should not appear before `a`. In other words, the substring "ba" should not be present in the string $s$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入仅含 a 与 b 的字符串 s"]) --> A["扫描字符串检索子串 ba"]
    A --> B{"s 中是否出现子串 ba?"}
    B -->|"是"| C(["存在 b 之后出现 a, 返回 false"])
    B -->|"否"| D(["所有 a 均位于 b 之前, 返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2124 Check if All A's Appears Before All B's.js](./2124%20Check%20if%20All%20A's%20Appears%20Before%20All%20B's.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function checkString(s) {
    return !s.includes('ba');
}
```

### Go

> 源码：[2124 Check if All A's Appears Before All B's.go](./2124%20Check%20if%20All%20A's%20Appears%20Before%20All%20B's.go)

```go
// @desc see:https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/description/

func checkString(s string) bool {
	return !strings.Contains(s, "ba")
}
```

### Rust

> 源码：[2124 Check if All A's Appears Before All B's.rs](./2124%20Check%20if%20All%20A's%20Appears%20Before%20All%20B's.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/description/

impl Solution {
    pub fn check_string(s: String) -> bool {
        !s.contains("ba")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2124](https://leetcode.cn/problems/check-if-all-as-appears-before-all-bs/description/) · [LeetCode #2124](https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/description/)。
