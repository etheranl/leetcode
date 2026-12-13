# [2586. 统计范围内的元音字符串数 (Count the Number of Vowel Strings in Range)](https://leetcode.cn/problems/count-the-number-of-vowel-strings-in-range/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-vowel-strings-in-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/description/) | 源码：[JavaScript](./2586%20Count%20the%20Number%20of%20Vowel%20Strings%20in%20Range.js) · [Go](./2586%20Count%20the%20Number%20of%20Vowel%20Strings%20in%20Range.go) · [Rust](./2586%20Count%20the%20Number%20of%20Vowel%20Strings%20in%20Range.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串数组 <code>words</code> 和两个整数：<code>left</code> 和 <code>right</code> 。</p>

<p>如果字符串以元音字母开头并以元音字母结尾，那么该字符串就是一个 <strong>元音字符串</strong> ，其中元音字母是 <code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code>、<code>'u'</code> 。</p>

<p>返回<em> </em><code>words[i]</code> 是元音字符串的数目，其中<em> </em><code>i</code> 在闭区间 <code>[left, right]</code> 内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["are","amy","u"], left = 0, right = 2
<strong>输出：</strong>2
<strong>解释：</strong>
- "are" 是一个元音字符串，因为它以 'a' 开头并以 'e' 结尾。
- "amy" 不是元音字符串，因为它没有以元音字母结尾。
- "u" 是一个元音字符串，因为它以 'u' 开头并以 'u' 结尾。
在上述范围中的元音字符串数目为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["hey","aeo","mu","ooo","artro"], left = 1, right = 4
<strong>输出：</strong>3
<strong>解释：</strong>
- "aeo" 是一个元音字符串，因为它以 'a' 开头并以 'o' 结尾。
- "mu" 不是元音字符串，因为它没有以元音字母开头。
- "ooo" 是一个元音字符串，因为它以 'o' 开头并以 'o' 结尾。
- "artro" 是一个元音字符串，因为它以 'a' 开头并以 'o' 结尾。
在上述范围中的元音字符串数目为 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成</li>
	<li><code>0 &lt;= left &lt;= right &lt; words.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 统计下标落在 $[\textit{left},\textit{right}]$ 且首尾都是元音的单词。区间长度与 $n$ 同阶，直接切片判断即可，无需前缀和。

我们只需要遍历区间 $[left,.. right]$ 内的字符串，判断其是否以元音字母开头和结尾即可。若是，则答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(m)$，空间复杂度 $O(1)$。其中 $m = \textit{right} - \textit{left} + 1$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Count words whose indices lie in $[\textit{left},\textit{right}]$ and that start and end with a vowel. The range is $O(n)$, so testing the slice is enough; a prefix sum is unnecessary.

We just need to traverse the string in the interval $[left,.. right]$, and check if it starts and ends with a vowel. If so, the answer plus one.

After the traversal, return the answer.

The time complexity is $O(m)$, and the space complexity is $O(1)$, where $m = \textit{right} - \textit{left} + 1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words 与下标区间 [left, right]"]) --> A["定义元音集合 {a, e, i, o, u} 与计数 ans=0"]
    A --> B["从 left 到 right 遍历下标 i"]
    B --> C{"words[i] 首字符与尾字符皆为元音?"}
    C -->|"是"| D["满足条件，计数 ans 加 1"]
    C -->|"否"| E["跳过当前字符串"]
    D --> B
    E --> B
    B --> Z(["遍历结束后返回元音字符串数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2586 Count the Number of Vowel Strings in Range.js](./2586%20Count%20the%20Number%20of%20Vowel%20Strings%20in%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/description/
 */

/**
 * @param {string[]} words
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
function vowelStrings(words, left, right) {
    let ans = 0;
    const check = [
        'a',
        'e',
        'i',
        'o',
        'u'
    ];
    for(let i = left; i <= right; ++i){
        const w = words[i];
        if (check.includes(w[0]) && check.includes(w.at(-1))) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2586 Count the Number of Vowel Strings in Range.go](./2586%20Count%20the%20Number%20of%20Vowel%20Strings%20in%20Range.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/description/

func vowelStrings(words []string, left int, right int) (ans int) {
	check := func(c byte) bool {
		return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'
	}
	for _, w := range words[left : right+1] {
		if check(w[0]) && check(w[len(w)-1]) {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2586 Count the Number of Vowel Strings in Range.rs](./2586%20Count%20the%20Number%20of%20Vowel%20Strings%20in%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/description/

impl Solution {
    pub fn vowel_strings(words: Vec<String>, left: i32, right: i32) -> i32 {
        let check =
            |c: u8| -> bool { c == b'a' || c == b'e' || c == b'i' || c == b'o' || c == b'u' };

        let mut ans = 0;
        for i in left..=right {
            let w = words[i as usize].as_bytes();
            if check(w[0]) && check(w[w.len() - 1]) {
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2586](https://leetcode.cn/problems/count-the-number-of-vowel-strings-in-range/description/) · [LeetCode #2586](https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/description/)。
