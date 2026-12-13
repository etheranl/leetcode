# [1974. 使用特殊打字机键入单词的最少时间 (Minimum Time to Type Word Using Special Typewriter)](https://leetcode.cn/problems/minimum-time-to-type-word-using-special-typewriter/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-type-word-using-special-typewriter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/description/) | 源码：[JavaScript](./1974%20Minimum%20Time%20to%20Type%20Word%20Using%20Special%20Typewriter.js) · [Go](./1974%20Minimum%20Time%20to%20Type%20Word%20Using%20Special%20Typewriter.go) · [Rust](./1974%20Minimum%20Time%20to%20Type%20Word%20Using%20Special%20Typewriter.rs)

## 题目描述

<p>有一个特殊打字机，它由一个 <strong>圆盘</strong> 和一个 <strong>指针</strong>&nbsp;组成， 圆盘上标有小写英文字母&nbsp;<code>'a'</code> 到&nbsp;<code>'z'</code>。<strong>只有</strong>&nbsp;当指针指向某个字母时，它才能被键入。指针 <strong>初始时</strong>&nbsp;指向字符 <code>'a'</code>&nbsp;。</p>
<img alt="" src="./images/chart.jpg" style="width: 530px; height: 410px;" />
<p>每一秒钟，你可以执行以下操作之一：</p>

<ul>
	<li>将指针 <strong>顺时针</strong>&nbsp;或者 <b>逆时针</b>&nbsp;移动一个字符。</li>
	<li>键入指针 <strong>当前</strong>&nbsp;指向的字符。</li>
</ul>

<p>给你一个字符串&nbsp;<code>word</code>&nbsp;，请你返回键入&nbsp;<code>word</code>&nbsp;所表示单词的 <b>最少</b>&nbsp;秒数&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>word = "abc"
<b>输出：</b>5
<strong>解释：
</strong>单词按如下操作键入：
- 花 1 秒键入字符 'a'，因为指针初始指向 'a' ，故不需移动指针。
- 花 1 秒将指针顺时针移到 'b' 。
- 花 1 秒键入字符 'b' 。
- 花 1 秒将指针顺时针移到 'c' 。
- 花 1 秒键入字符 'c' 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>word = "bza"
<b>输出：</b>7
<strong>解释：
</strong>单词按如下操作键入：
- 花 1 秒将指针顺时针移到 'b' 。
- 花 1 秒键入字符 'b' 。
- 花 2 秒将指针逆时针移到 'z' 。
- 花 1 秒键入字符 'z' 。
- 花 1 秒将指针顺时针移到 'a' 。
- 花 1 秒键入字符 'a' 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>word = "zjpc"
<b>输出：</b>34
<strong>解释：</strong>
单词按如下操作键入：
- 花 1 秒将指针逆时针移到 'z' 。
- 花 1 秒键入字符 'z' 。
- 花 10 秒将指针顺时针移到 'j' 。
- 花 1 秒键入字符 'j' 。
- 花 6 秒将指针顺时针移到 'p' 。
- 花 1 秒键入字符 'p' 。
- 花 13 秒将指针逆时针移到 'c' 。
- 花 1 秒键入字符 'c' 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>word</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 指针在圆环字母表上移动，每个字符还需一秒键入。两点间应走较短弧，不必枚举方向组合。
>
> 从 `'a'` 起对相邻字符取 $|c-a|$ 与 $26-|c-a|$ 的较小者，再加单词长度。

我们初始化答案变量 $\textit{ans}$ 为字符串的长度，表示我们至少需要 $\textit{ans}$ 秒来键入字符串。

接下来，我们遍历字符串，对于每个字符，我们计算当前字符和前一个字符之间的最小距离，将这个距离加到答案中。然后我们更新当前字符为前一个字符，继续遍历。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The pointer moves on a circular alphabet and each letter still costs one second to type. The shorter arc is always better.
>
> From `'a'`, add $\min(|c-a|,26-|c-a|)$ between successive letters, then add the word length.

We initialize the answer variable $\textit{ans}$ to the length of the string, indicating that we need at least $\textit{ans}$ seconds to type the string.

Next, we traverse the string. For each character, we calculate the minimum distance between the current character and the previous character, and add this distance to the answer. Then we update the current character to the previous character and continue traversing.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词 word"]) --> A["初始化指针 a = 'a'，总耗时 ans = len(word)"]
    A --> B["遍历 word 中每个目标字符 c"]
    B --> C["计算顺逆弧距离 d = abs(c - a)"]
    C --> D["ans 加上 min(d, 26 - d)"]
    D --> E["更新指针位置 a = c"]
    E --> B
    B -->|"遍历结束"| Z(["返回最少总时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1974 Minimum Time to Type Word Using Special Typewriter.js](./1974%20Minimum%20Time%20to%20Type%20Word%20Using%20Special%20Typewriter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function minTimeToType(word) {
    let a = 'a'.charCodeAt(0);
    let ans = word.length;
    for (const c of word){
        const d = Math.abs(c.charCodeAt(0) - a);
        ans += Math.min(d, 26 - d);
        a = c.charCodeAt(0);
    }
    return ans;
}
```

### Go

> 源码：[1974 Minimum Time to Type Word Using Special Typewriter.go](./1974%20Minimum%20Time%20to%20Type%20Word%20Using%20Special%20Typewriter.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/description/

func minTimeToType(word string) int {
	ans := len(word)
	a := rune('a')
	for _, c := range word {
		d := int(max(a-c, c-a))
		ans += min(d, 26-d)
		a = c
	}
	return ans
}
```

### Rust

> 源码：[1974 Minimum Time to Type Word Using Special Typewriter.rs](./1974%20Minimum%20Time%20to%20Type%20Word%20Using%20Special%20Typewriter.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/description/

impl Solution {
    pub fn min_time_to_type(word: String) -> i32 {
        let mut current = b'a';
        let mut result = word.len() as u32;

        for c in word.bytes() {
            let (min, max) = if c < current { (c, current) } else { (current, c) };

            result += u32::from((max - min).min(min + 26 - max));

            current = c;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1974](https://leetcode.cn/problems/minimum-time-to-type-word-using-special-typewriter/description/) · [LeetCode #1974](https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/description/)。
