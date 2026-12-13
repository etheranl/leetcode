# [392. 判断子序列 (Is Subsequence)](https://leetcode.cn/problems/is-subsequence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/is-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/is-subsequence/description/) | 源码：[JavaScript](./392%20Is%20Subsequence.js) · [Go](./392%20Is%20Subsequence.go) · [Rust](./392%20Is%20Subsequence.rs)

## 题目描述

<p>给定字符串 <strong>s</strong> 和 <strong>t</strong> ，判断 <strong>s</strong> 是否为 <strong>t</strong> 的子序列。</p>

<p>字符串的一个子序列是原始字符串删除一些（也可以不删除）字符而不改变剩余字符相对位置形成的新字符串。（例如，<code>"ace"</code>是<code>"abcde"</code>的一个子序列，而<code>"aec"</code>不是）。</p>

<p><strong>进阶：</strong></p>

<p>如果有大量输入的 S，称作 S1, S2, ... , Sk 其中 k >= 10亿，你需要依次检查它们是否为 T 的子序列。在这种情况下，你会怎样改变代码？</p>

<p><strong>致谢：</strong></p>

<p>特别感谢<strong> </strong><a href="https://leetcode.com/pbrother/">@pbrother </a>添加此问题并且创建所有测试用例。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abc", t = "ahbgdc"
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "axc", t = "ahbgdc"
<strong>输出：</strong>false
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 <= s.length <= 100</code></li>
	<li><code>0 <= t.length <= 10^4</code></li>
	<li>两个字符串都只由小写字符组成。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 判断 $s$ 是否为 $t$ 的子序列。对 $s$ 每个字符在 $t$ 中找下一个出现即可。双指针一次扫描。
>
> $i$ 指向 $s$， $j$ 扫 $t$：相等则 $i$ 前进。 $i$ 走到末尾则是子序列。

我们定义两个指针 $i$ 和 $j$，分别指向字符串 $s$ 和 $t$ 的初始位置。每次我们比较两个指针指向的字符，如果相同，则两个指针同时右移；如果不同，则只有 $j$ 右移。当指针 $i$ 移动到字符串 $s$ 的末尾时，说明 $s$ 是 $t$ 的子序列。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是字符串 $s$ 和 $t$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Is $s$ a subsequence of $t$? Each character of $s$ needs a later match in $t$. Two pointers in one scan.
>
> $i$ walks $s$, $j$ walks $t$; on a match advance $i$. $s$ is a subsequence iff $i$ reaches the end.

We define two pointers $i$ and $j$ to point to the initial position of the string $s$ and $t$ respectively. Each time we compare the two characters pointed to by the two pointers, if they are the same, both pointers move right at the same time; if they are not the same, only $j$ moves right. When the pointer $i$ moves to the end of the string $s$, it means that $s$ is the subsequence of $t$.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the strings $s$ and $t$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入子序列候选 s 与目标串 t"]) --> A["初始化指针 i = 0 指向 s, j = 0 指向 t"]
    A --> B{"i 小于 s.length 且 j 小于 t.length?"}
    B -->|"是"| C{"s[i] == t[j]?"}
    C -->|"是"| D["匹配成功，指针 i 与 j 同时右移"]
    C -->|"否"| E["仅指针 j 右移继续寻找"]
    D --> B
    E --> B
    B -->|"否"| Z(["返回 i 是否等于 s.length"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[392 Is Subsequence.js](./392%20Is%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/is-subsequence/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isSubsequence = function (s, t) {
  let i = 0;
  for (let j = 0; j < t.length && i < s.length; j++) if (s[i] === t[j]) i++;
  return i === s.length;
};
```

### Go

> 源码：[392 Is Subsequence.go](./392%20Is%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/is-subsequence/description/

func isSubsequence(s string, t string) bool {
	i, j, m, n := 0, 0, len(s), len(t)
	for i < m && j < n {
		if s[i] == t[j] {
			i++
		}
		j++
	}
	return i == m
}
```

### Rust

> 源码：[392 Is Subsequence.rs](./392%20Is%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/is-subsequence/description/

impl Solution {
    pub fn is_subsequence(s: String, t: String) -> bool {
        let (s, t) = (s.as_bytes(), t.as_bytes());
        let n = t.len();
        let mut i = 0;
        for &c in s.iter() {
            while i < n && t[i] != c {
                i += 1;
            }
            if i == n {
                return false;
            }
            i += 1;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #392](https://leetcode.cn/problems/is-subsequence/description/) · [LeetCode #392](https://leetcode.com/problems/is-subsequence/description/)。
