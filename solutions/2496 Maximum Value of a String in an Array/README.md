# [2496. 数组中字符串的最大值 (Maximum Value of a String in an Array)](https://leetcode.cn/problems/maximum-value-of-a-string-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-of-a-string-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/description/) | 源码：[JavaScript](./2496%20Maximum%20Value%20of%20a%20String%20in%20an%20Array.js) · [Go](./2496%20Maximum%20Value%20of%20a%20String%20in%20an%20Array.go) · [Rust](./2496%20Maximum%20Value%20of%20a%20String%20in%20an%20Array.rs)

## 题目描述

<p>一个由字母和数字组成的字符串的 <strong>值</strong>&nbsp;定义如下：</p>

<ul>
	<li>如果字符串 <strong>只</strong> 包含数字，那么值为该字符串在 <code>10</code>&nbsp;进制下的所表示的数字。</li>
	<li>否则，值为字符串的 <strong>长度&nbsp;</strong>。</li>
</ul>

<p>给你一个字符串数组&nbsp;<code>strs</code>&nbsp;，每个字符串都只由字母和数字组成，请你返回 <code>strs</code>&nbsp;中字符串的 <strong>最大值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>strs = ["alic3","bob","3","4","00000"]
<b>输出：</b>5
<b>解释：</b>
- "alic3" 包含字母和数字，所以值为长度 5 。
- "bob" 只包含字母，所以值为长度 3 。
- "3" 只包含数字，所以值为 3 。
- "4" 只包含数字，所以值为 4 。
- "00000" 只包含数字，所以值为 0 。
所以最大的值为 5 ，是字符串 "alic3" 的值。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>strs = ["1","01","001","0001"]
<b>输出：</b>1
<b>解释：</b>
数组中所有字符串的值都是 1 ，所以我们返回 1 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= strs.length &lt;= 100</code></li>
	<li><code>1 &lt;= strs[i].length &lt;= 9</code></li>
	<li><code>strs[i]</code>&nbsp;只包含小写英文字母和数字。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 字符串要么是十进制数值，要么含字母则取其长度。长度至多 $9$，对每个串判断是否全为数字后取 $\textit{int}$ 或 $\textit{len}$，再求最大。

我们定义一个函数 $f(s)$，用于计算字符串 $s$ 的值。如果 $s$ 只包含数字，那么 $f(s)$ 就是 $s$ 在十进制下的值；否则 $f(s)$ 就是 $s$ 的长度。

答案为 $\max\limits_{s \in \textit{strs}} f(s)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{strs}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A string is either its decimal value or, if it contains a letter, its length. Lengths are at most $9$. Test $\textit{isdigit}$ then take $\textit{int}$ or $\textit{len}$, and keep the maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 strs"]) --> A["遍历每个字符串 s"]
    A --> B{"s 是否仅包含数字字符?"}
    B -->|"是"| C["将 s 解析为十进制整数值"]
    B -->|"否"| D["取字符串长度 s.length"]
    C --> E["更新全局最大值 ans"]
    D --> E
    E -->|"继续遍历"| A
    A -->|"遍历结束"| Z(["返回最大值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2496 Maximum Value of a String in an Array.js](./2496%20Maximum%20Value%20of%20a%20String%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/description/
 */

/**
 * @param {string[]} strs
 * @return {number}
 */
function maximumValue(strs) {
    const f = (s)=>Number.isNaN(Number(s)) ? s.length : Number(s);
    return Math.max(...strs.map(f));
}
```

### Go

> 源码：[2496 Maximum Value of a String in an Array.go](./2496%20Maximum%20Value%20of%20a%20String%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/description/

func maximumValue(strs []string) (ans int) {
	f := func(s string) (x int) {
		for _, c := range s {
			if c >= 'a' && c <= 'z' {
				return len(s)
			}
			x = x*10 + int(c-'0')
		}
		return
	}
	for _, s := range strs {
		if x := f(s); ans < x {
			ans = x
		}
	}
	return
}
```

### Rust

> 源码：[2496 Maximum Value of a String in an Array.rs](./2496%20Maximum%20Value%20of%20a%20String%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/description/

impl Solution {
    pub fn maximum_value(strs: Vec<String>) -> i32 {
        let mut ans = 0;
        for s in strs.iter() {
            let num = s.parse().unwrap_or(s.len());
            ans = ans.max(num);
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2496](https://leetcode.cn/problems/maximum-value-of-a-string-in-an-array/description/) · [LeetCode #2496](https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/description/)。
