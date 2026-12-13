# [1754. 构造字典序最大的合并字符串 (Largest Merge Of Two Strings)](https://leetcode.cn/problems/largest-merge-of-two-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-merge-of-two-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-merge-of-two-strings/description/) | 源码：[JavaScript](./1754%20Largest%20Merge%20Of%20Two%20Strings.js) · [Go](./1754%20Largest%20Merge%20Of%20Two%20Strings.go) · [Rust](./1754%20Largest%20Merge%20Of%20Two%20Strings.rs)

## 题目描述

<p>给你两个字符串 <code>word1</code> 和 <code>word2</code> 。你需要按下述方式构造一个新字符串 <code>merge</code> ：如果 <code>word1</code> 或 <code>word2</code> 非空，选择 <strong>下面选项之一</strong> 继续操作：</p>

<ul>
	<li>如果 <code>word1</code> 非空，将 <code>word1</code> 中的第一个字符附加到 <code>merge</code> 的末尾，并将其从 <code>word1</code> 中移除。
    <ul>
    	<li>例如，<code>word1 = "abc" </code>且 <code>merge = "dv"</code> ，在执行此选项操作之后，<code>word1 = "bc"</code> ，同时 <code>merge = "dva"</code> 。</li>
    </ul>
    </li>
    <li>如果 <code>word2</code> 非空，将 <code>word2</code> 中的第一个字符附加到 <code>merge</code> 的末尾，并将其从 <code>word2</code> 中移除。
    <ul>
    	<li>例如，<code>word2 = "abc" </code>且 <code>merge = ""</code> ，在执行此选项操作之后，<code>word2 = "bc"</code> ，同时 <code>merge = "a"</code> 。</li>
    </ul>
    </li>
</ul>

<p>返回你可以构造的字典序 <strong>最大</strong> 的合并字符串<em> </em><code>merge</code><em> 。</em></p>

<p>长度相同的两个字符串 <code>a</code> 和 <code>b</code> 比较字典序大小，如果在 <code>a</code> 和 <code>b</code> 出现不同的第一个位置，<code>a</code> 中字符在字母表中的出现顺序位于 <code>b</code> 中相应字符之后，就认为字符串 <code>a</code> 按字典序比字符串 <code>b</code> 更大。例如，<code>"abcd"</code> 按字典序比 <code>"abcc"</code> 更大，因为两个字符串出现不同的第一个位置是第四个字符，而 <code>d</code> 在字母表中的出现顺序位于 <code>c</code> 之后。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word1 = "cabaa", word2 = "bcaaa"
<strong>输出：</strong>"cbcabaaaaa"
<strong>解释：</strong>构造字典序最大的合并字符串，可行的一种方法如下所示：
- 从 word1 中取第一个字符：merge = "c"，word1 = "abaa"，word2 = "bcaaa"
- 从 word2 中取第一个字符：merge = "cb"，word1 = "abaa"，word2 = "caaa"
- 从 word2 中取第一个字符：merge = "cbc"，word1 = "abaa"，word2 = "aaa"
- 从 word1 中取第一个字符：merge = "cbca"，word1 = "baa"，word2 = "aaa"
- 从 word1 中取第一个字符：merge = "cbcab"，word1 = "aa"，word2 = "aaa"
- 将 word1 和 word2 中剩下的 5 个 a 附加到 merge 的末尾。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word1 = "abcabc", word2 = "abdcaba"
<strong>输出：</strong>"abdcabcabcaba"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= word1.length, word2.length <= 3000</code></li>
	<li><code>word1</code> 和 <code>word2</code> 仅由小写英文组成</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 每次只能取某个串的首字符。字典序最大意味着当前应取「剩余串」更大的那一侧的首字符，而不是只比较单个字符。
>
> 双指针比较 $\textit{word1}[i:]$ 与 $\textit{word2}[j:]$，取较大者的首字符，直到一侧耗尽再拼接剩余。

我们用指针 $i$ 和 $j$ 分别指向字符串 $\textit{word1}$ 和 $\textit{word2}$ 的第一个字符。然后循环，每次比较 $\textit{word1}[i:]$ 和 $\textit{word2}[j:]$ 的大小，如果 $\textit{word1}[i:]$ 比 $\textit{word2}[j:]$ 大，那么我们就将 $\textit{word1}[i]$ 加入答案，否则我们就将 $\textit{word2}[j]$ 加入答案。循环，直至 $i$ 到达字符串 $\textit{word1}$ 的末尾，或者 $j$ 到达字符串 $\textit{word2}$ 的末尾。

然后我们将剩余的字符串加入答案即可。

时间复杂度 $O(n^2)$。其中 $n$ 是字符串 $\textit{word1}$ 和 $\textit{word2}$ 的长度之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each step takes the first character of one string. The lexicographically largest merge chooses the side whose remaining suffix is larger, not merely the larger next character.
>
> Two pointers compare $\textit{word1}[i:]$ and $\textit{word2}[j:]$, append the winner's first character, and concatenate whatever remains.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word1 与 word2"]) --> A["初始化指针 i = 0, j = 0, ans = 空"]
    A --> B{"i 小于 m 且 j 小于 n?"}
    B -->|"是"| C{"后缀 word1[i:] 大于 word2[j:]?"}
    C -->|"是"| D["ans 追加 word1[i]，i 加 1"]
    C -->|"否"| E["ans 追加 word2[j]，j 加 1"]
    D --> B
    E --> B
    B -->|"否"| Z(["拼接两串剩余部分并返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1754 Largest Merge Of Two Strings.js](./1754%20Largest%20Merge%20Of%20Two%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-merge-of-two-strings/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
function largestMerge(word1, word2) {
    const m = word1.length;
    const n = word2.length;
    let ans = '';
    let i = 0;
    let j = 0;
    while(i < m && j < n){
        ans += word1.slice(i) > word2.slice(j) ? word1[i++] : word2[j++];
    }
    ans += word1.slice(i);
    ans += word2.slice(j);
    return ans;
}
```

### Go

> 源码：[1754 Largest Merge Of Two Strings.go](./1754%20Largest%20Merge%20Of%20Two%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/largest-merge-of-two-strings/description/

func largestMerge(word1 string, word2 string) string {
	m, n := len(word1), len(word2)
	i, j := 0, 0
	var ans strings.Builder
	for i < m && j < n {
		if word1[i:] > word2[j:] {
			ans.WriteByte(word1[i])
			i++
		} else {
			ans.WriteByte(word2[j])
			j++
		}
	}
	ans.WriteString(word1[i:])
	ans.WriteString(word2[j:])
	return ans.String()
}
```

### Rust

> 源码：[1754 Largest Merge Of Two Strings.rs](./1754%20Largest%20Merge%20Of%20Two%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-merge-of-two-strings/description/

impl Solution {
    pub fn largest_merge(word1: String, word2: String) -> String {
        let word1 = word1.as_bytes();
        let word2 = word2.as_bytes();
        let m = word1.len();
        let n = word2.len();
        let mut ans = String::new();
        let mut i = 0;
        let mut j = 0;
        while i < m && j < n {
            if word1[i..] > word2[j..] {
                ans.push(word1[i] as char);
                i += 1;
            } else {
                ans.push(word2[j] as char);
                j += 1;
            }
        }
        word1[i..].iter().for_each(|c| ans.push(*c as char));
        word2[j..].iter().for_each(|c| ans.push(*c as char));
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1754](https://leetcode.cn/problems/largest-merge-of-two-strings/description/) · [LeetCode #1754](https://leetcode.com/problems/largest-merge-of-two-strings/description/)。
