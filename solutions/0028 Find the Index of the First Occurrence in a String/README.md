# [28. 找出字符串中第一个匹配项的下标 (Find the Index of the First Occurrence in a String)](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`字符串匹配`、`KMP 算法`、`Boyer–Moore 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/description/) | 源码：[JavaScript](./28%20Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String.js) · [Go](./28%20Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String.go) · [Rust](./28%20Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>haystack</code> 和 <code>needle</code> ，请你在 <code>haystack</code> 字符串中找出 <code>needle</code> 字符串的第一个匹配项的下标（下标从 0 开始）。如果&nbsp;<code>needle</code> 不是 <code>haystack</code> 的一部分，则返回&nbsp; <code>-1</code><strong> </strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>haystack = "sadbutsad", needle = "sad"
<strong>输出：</strong>0
<strong>解释：</strong>"sad" 在下标 0 和 6 处匹配。
第一个匹配项的下标是 0 ，所以返回 0 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>haystack = "leetcode", needle = "leeto"
<strong>输出：</strong>-1
<strong>解释：</strong>"leeto" 没有在 "leetcode" 中出现，所以返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= haystack.length, needle.length &lt;= 10<sup>4</sup></code></li>
	<li><code>haystack</code> 和 <code>needle</code> 仅由小写英文字符组成</li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 若以 $\textit{haystack}$ 的每个位置 $i$ 为起点，检查长度为 $m$ 的子串是否等于 $\textit{needle}$，时间复杂度为 $O((n-m)m)$。在 $n,m \le 10^4$ 的数据范围下可以接受。
>
> 我们只关心第一次出现的下标，因此一旦某起点匹配成功即可返回；失配则换下一个 $i$，不必收集全部出现位置。窗口之间不复用比较结果，直接比对即可，额外空间 $O(1)$。

以字符串 $\textit{haystack}$ 的每一个字符为起点与字符串 $\textit{needle}$ 进行比较，若发现能够匹配的索引，直接返回即可。

假设字符串 $\textit{haystack}$ 长度为 $n$，字符串 $\textit{needle}$ 长度为 $m$，则时间复杂度为 $O((n-m)m)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> The first idea is to try every start $i$ in $\textit{haystack}$ and test whether the length-$m$ slice equals $\textit{needle}$. With $n,m \le 10^4$, the worst case $O((n-m)m)$ is about $10^8$ and usually passes.
>
> The bottleneck is paying $m$ character comparisons at many near-matches. Smarter matchers amortize toward linear time, but this size does not force them yet.
>
> We only need the first hit; a mismatch just moves on to the next $i$.
>
> So scan $i$ from $0$ to $n-m$, return $i$ on equality, else $-1$. Extra space is $O(1)$.

We compare the string $\textit{needle}$ with each character of the string $\textit{haystack}$ as the starting point. If we find a matching index, we return it directly.

Assuming the length of the string $\textit{haystack}$ is $n$ and the length of the string $\textit{needle}$ is $m$, the time complexity is $O((n-m)m)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 haystack 与 needle"]) --> A["枚举起点 i 从 0 到 n - m"]
    A --> B["从 j = 0 逐位比较 haystack[i+j] 与 needle[j]"]
    B --> C{"全部 m 位字符均匹配?"}
    C -->|"是"| D(["返回首个匹配起点 i"])
    C -->|"否"| E["起点右移 i++"]
    E --> A
    A -->|"枚举完仍未匹配"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[28 Find the Index of the First Occurrence in a String.js](./28%20Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/description/
 */

/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
  return haystack.indexOf(needle);
};
```

### Go

> 源码：[28 Find the Index of the First Occurrence in a String.go](./28%20Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/description/

func strStr(haystack string, needle string) int {
	n, m := len(haystack), len(needle)
	for i := 0; i <= n-m; i++ {
		if haystack[i:i+m] == needle {
			return i
		}
	}
	return -1
}
```

### Rust

> 源码：[28 Find the Index of the First Occurrence in a String.rs](./28%20Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/description/

impl Solution {
    pub fn str_str(haystack: String, needle: String) -> i32 {
        let n = haystack.len();
        let m = needle.len();
        if m > n {
            return -1;
        }
        for i in 0..=n - m {
            if &haystack[i..i + m] == needle {
                return i as i32;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #28](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/description/) · [LeetCode #28](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/description/)。
