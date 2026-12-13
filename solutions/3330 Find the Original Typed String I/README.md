# [3330. 找到初始输入字符串 I (Find the Original Typed String I)](https://leetcode.cn/problems/find-the-original-typed-string-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-original-typed-string-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-original-typed-string-i/description/) | 源码：[JavaScript](./3330%20Find%20the%20Original%20Typed%20String%20I.js) · [Go](./3330%20Find%20the%20Original%20Typed%20String%20I.go) · [Rust](./3330%20Find%20the%20Original%20Typed%20String%20I.rs)

## 题目描述

<p>Alice 正在她的电脑上输入一个字符串。但是她打字技术比较笨拙，她&nbsp;<strong>可能</strong>&nbsp;在一个按键上按太久，导致一个字符被输入&nbsp;<strong>多次</strong>&nbsp;。</p>

<p>尽管 Alice 尽可能集中注意力，她仍然可能会犯错 <strong>至多</strong>&nbsp;一次。</p>

<p>给你一个字符串&nbsp;<code>word</code> ，它表示 <strong>最终</strong>&nbsp;显示在 Alice 显示屏上的结果。</p>

<p>请你返回 Alice 一开始可能想要输入字符串的总方案数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word = "abbcccc"</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>可能的字符串包括：<code>"abbcccc"</code>&nbsp;，<code>"abbccc"</code>&nbsp;，<code>"abbcc"</code>&nbsp;，<code>"abbc"</code>&nbsp;和&nbsp;<code>"abcccc"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word = "abcd"</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>唯一可能的字符串是&nbsp;<code>"abcd"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word = "aaaa"</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>word</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> Alice 至多有一处「长按」，因此可能的原串要么是 $\textit{word}$ 本身，要么是某段连续相同字符少按一次。
>
> $n \le 100$，扫描相邻相等位置即可。每一对相邻相同字符对应一次可缩短的长按。
>
> 故答案为相邻相等对数加 $1$（全部不缩短的那一种）。

根据题目描述，如果所有相邻字符都不相同，那么只有 1 种可能的输入字符串；如果有 1 对相邻字符相同，例如 "abbc"，那么可能的输入字符串有 2 种："abc" 和 "abbc"。

依此类推，如果有 $k$ 对相邻字符相同，那么可能的输入字符串有 $k + 1$ 种。

因此，我们只需要遍历字符串，统计相邻字符相同的对数再加 1 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> Alice held at most one key, so the original string is either $\textit{word}$ itself or $\textit{word}$ with one run shortened by one.
>
> With $n \le 100$ we only need adjacent equal pairs. Each such pair is a place where a long press could have been shorter.
>
> The answer is one plus the number of adjacent equal pairs.

According to the problem description, if all adjacent characters are different, there is only 1 possible original input string. If there is 1 pair of adjacent identical characters, such as "abbc", then there are 2 possible original strings: "abc" and "abbc".

By analogy, if there are $k$ pairs of adjacent identical characters, then there are $k + 1$ possible original input strings.

Therefore, we just need to traverse the string, count the number of pairs of adjacent identical characters, and add 1.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["初始化可能原串数 f = 1（代表全程无长按）"]
    A --> B["从下标 i = 1 遍历 word 到末尾"]
    B --> C{"word[i] = word[i - 1]?"}
    C -->|"是"| D["该相邻位置可少按一次，f 加 1"]
    C -->|"否"| B
    D --> B
    B --> Z(["返回总可能数 f"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3330 Find the Original Typed String I.js](./3330%20Find%20the%20Original%20Typed%20String%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-original-typed-string-i/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function possibleStringCount(word) {
    let f = 1;
    for(let i = 1; i < word.length; ++i){
        f += word[i] === word[i - 1] ? 1 : 0;
    }
    return f;
}
```

### Go

> 源码：[3330 Find the Original Typed String I.go](./3330%20Find%20the%20Original%20Typed%20String%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-the-original-typed-string-i/description/

func possibleStringCount(word string) int {
	f := 1
	for i := 1; i < len(word); i++ {
		if word[i] == word[i-1] {
			f++
		}
	}
	return f
}
```

### Rust

> 源码：[3330 Find the Original Typed String I.rs](./3330%20Find%20the%20Original%20Typed%20String%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-original-typed-string-i/description/

impl Solution {
    pub fn possible_string_count(word: String) -> i32 {
        1 + word.as_bytes().windows(2).filter(|w| w[0] == w[1]).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3330](https://leetcode.cn/problems/find-the-original-typed-string-i/description/) · [LeetCode #3330](https://leetcode.com/problems/find-the-original-typed-string-i/description/)。
