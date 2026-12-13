# [1790. 仅执行一次字符串交换能否使两个字符串相等 (Check if One String Swap Can Make Strings Equal)](https://leetcode.cn/problems/check-if-one-string-swap-can-make-strings-equal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-one-string-swap-can-make-strings-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/description/) | 源码：[JavaScript](./1790%20Check%20if%20One%20String%20Swap%20Can%20Make%20Strings%20Equal.js) · [Go](./1790%20Check%20if%20One%20String%20Swap%20Can%20Make%20Strings%20Equal.go) · [Rust](./1790%20Check%20if%20One%20String%20Swap%20Can%20Make%20Strings%20Equal.rs)

## 题目描述

<p>给你长度相等的两个字符串 <code>s1</code> 和 <code>s2</code> 。一次<strong> 字符串交换 </strong>操作的步骤如下：选出某个字符串中的两个下标（不必不同），并交换这两个下标所对应的字符。</p>

<p>如果对 <strong>其中一个字符串</strong> 执行 <strong>最多一次字符串交换</strong> 就可以使两个字符串相等，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s1 = "bank", s2 = "kanb"
<strong>输出：</strong>true
<strong>解释：</strong>例如，交换 s2 中的第一个和最后一个字符可以得到 "bank"
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s1 = "attack", s2 = "defend"
<strong>输出：</strong>false
<strong>解释：</strong>一次字符串交换无法使两个字符串相等
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s1 = "kelb", s2 = "kelb"
<strong>输出：</strong>true
<strong>解释：</strong>两个字符串已经相等，所以不需要进行字符串交换
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s1 = "abcd", s2 = "dcba"
<strong>输出：</strong>false
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length &lt;= 100</code></li>
	<li><code>s1.length == s2.length</code></li>
	<li><code>s1</code> 和 <code>s2</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 至多交换 $\textit{s1}$ 中两个位置使其等于 $\textit{s2}$。差异位置只能是 $0$ 个（已相等）或 $2$ 个（正好互换）。
>
> 扫描记下至多两处不同的字符对：超过两处，或第二处不能与第一处对调，则失败。恰好一处不同也无法靠一次交换修复。

我们用变量 $\textit{cnt}$ 记录两个字符串中相同位置字符不同的个数，两个字符串若满足题目要求，那么 $\textit{cnt}$ 一定为 $0$ 或 $2$。另外用两个字符变量 $\textit{c1}$ 和 $\textit{c2}$ 记录两个字符串中相同位置字符不同的字符。

同时遍历两个字符串，对于相同位置的两个字符 $a$ 和 $b$，如果 $a \ne b$，那么 $\textit{cnt}$ 自增 $1$。如果此时 $\textit{cnt}$ 大于 $2$，或者 $\textit{cnt}$ 为 $2$ 且 $a \ne \textit{c2}$ 或 $b \ne \textit{c1}$，那么直接返回 `false`。注意记录一下 $\textit{c1}$ 和 $\textit{c2}$。

遍历结束，若 $\textit{cnt} \neq 1$，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> At most one swap in $\textit{s1}$ should equal $\textit{s2}$. The strings may differ in $0$ places (already equal) or $2$ places (exactly those two swapped).
>
> Record up to two mismatch pairs: fail if there are more than two, or the second pair is not the reverse of the first. A single mismatch cannot be fixed by one swap.

We use a variable $\textit{cnt}$ to record the number of characters at the same position in the two strings that are different. If the two strings meet the requirements of the problem, then $\textit{cnt}$ must be $0$ or $2$. We also use two character variables $\textit{c1}$ and $\textit{c2}$ to record the characters that are different at the same position in the two strings.

While traversing the two strings simultaneously, for two characters $a$ and $b$ at the same position, if $a \ne b$, then $\textit{cnt}$ is incremented by $1$. If at this time $\textit{cnt}$ is greater than $2$, or $\textit{cnt}$ is $2$ and $a \ne \textit{c2}$ or $b \ne \textit{c1}$, then we directly return `false`. Note to record $\textit{c1}$ and $\textit{c2}$.

At the end of the traversal, if $\textit{cnt} \neq 1$, return `true`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s1 与 s2"]) --> A["初始化差异数 cnt = 0 与首处差异字符 c1, c2"]
    A --> B["逐位比较 a = s1[i] 与 b = s2[i]"]
    B --> C{"a ≠ b?"}
    C -->|"是"| D{"cnt+1 大于 2 或次处无法与首处互换?"}
    D -->|"是"| E(["立即返回 false"])
    D -->|"否"| F["cnt 加 1，首处时记录 c1 = a, c2 = b"]
    C -->|"否"| F
    F --> Z(["遍历结束，返回 cnt == 0 或 cnt == 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1790 Check if One String Swap Can Make Strings Equal.js](./1790%20Check%20if%20One%20String%20Swap%20Can%20Make%20Strings%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function areAlmostEqual(s1, s2) {
    let c1, c2;
    let cnt = 0;
    for(let i = 0; i < s1.length; ++i){
        const a = s1.charAt(i);
        const b = s2.charAt(i);
        if (a != b) {
            if (++cnt > 2 || cnt == 2 && (a != c2 || b != c1)) {
                return false;
            }
            c1 = a;
            c2 = b;
        }
    }
    return cnt != 1;
}
```

### Go

> 源码：[1790 Check if One String Swap Can Make Strings Equal.go](./1790%20Check%20if%20One%20String%20Swap%20Can%20Make%20Strings%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/description/

func areAlmostEqual(s1 string, s2 string) bool {
	cnt := 0
	var c1, c2 byte
	for i := range s1 {
		a, b := s1[i], s2[i]
		if a != b {
			cnt++
			if cnt > 2 || (cnt == 2 && (a != c2 || b != c1)) {
				return false
			}
			c1, c2 = a, b
		}
	}
	return cnt != 1
}
```

### Rust

> 源码：[1790 Check if One String Swap Can Make Strings Equal.rs](./1790%20Check%20if%20One%20String%20Swap%20Can%20Make%20Strings%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/description/

impl Solution {
    pub fn are_almost_equal(s1: String, s2: String) -> bool {
        if s1 == s2 {
            return true;
        }
        let (s1, s2) = (s1.as_bytes(), s2.as_bytes());
        let mut idxs = vec![];
        for i in 0..s1.len() {
            if s1[i] != s2[i] {
                idxs.push(i);
            }
        }
        if idxs.len() != 2 {
            return false;
        }
        s1[idxs[0]] == s2[idxs[1]] && s2[idxs[0]] == s1[idxs[1]]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1790](https://leetcode.cn/problems/check-if-one-string-swap-can-make-strings-equal/description/) · [LeetCode #1790](https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/description/)。
