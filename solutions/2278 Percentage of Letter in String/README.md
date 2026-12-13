# [2278. 字母在字符串中的百分比 (Percentage of Letter in String)](https://leetcode.cn/problems/percentage-of-letter-in-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/percentage-of-letter-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/percentage-of-letter-in-string/description/) | 源码：[JavaScript](./2278%20Percentage%20of%20Letter%20in%20String.js) · [Go](./2278%20Percentage%20of%20Letter%20in%20String.go) · [Rust](./2278%20Percentage%20of%20Letter%20in%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个字符 <code>letter</code> ，返回在 <code>s</code> 中等于&nbsp;<code>letter</code>&nbsp;字符所占的 <strong>百分比</strong> ，向下取整到最接近的百分比。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "foobar", letter = "o"
<strong>输出：</strong>33
<strong>解释：</strong>
等于字母 'o' 的字符在 s 中占到的百分比是 2 / 6 * 100% = 33% ，向下取整，所以返回 33 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "jjjj", letter = "k"
<strong>输出：</strong>0
<strong>解释：</strong>
等于字母 'k' 的字符在 s 中占到的百分比是 0% ，所以返回 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
	<li><code>letter</code> 是一个小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 求某字母在串中所占百分比的向下取整。长度不超过 $100$，计数后做整数除法即可。
>
> $s.\textit{count}(\textit{letter})\times 100 // |s|$ 避免浮点。

我们可以遍历字符串 $s$，统计其中等于 $\textit{letter}$ 的字符的个数，然后根据公式 $\textit{count} \times 100 \, / \, \textit{len}(s)$ 计算百分比。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We want the floor percentage of a letter in $s$. The length is at most $100$, so a count plus integer division is enough.
>
> $s.\textit{count}(\textit{letter})\times 100 // |s|$ avoids floating point.

We can traverse the string $s$ and count the number of characters that are equal to $\textit{letter}$. Then, we calculate the percentage using the formula $\textit{count} \times 100 \, / \, \textit{len}(s)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与字符 letter"]) --> A["初始化计数 cnt = 0"]
    A --> B["逐一遍历字符串中字符 c"]
    B --> C{"c == letter?"}
    C -->|"是"| D["cnt 加一"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| E["计算整数百分比 floor(100 × cnt / |s|)"]
    E --> Z(["返回百分比整数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2278 Percentage of Letter in String.js](./2278%20Percentage%20of%20Letter%20in%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/percentage-of-letter-in-string/description/
 */

/**
 * @param {string} s
 * @param {character} letter
 * @return {number}
 */
function percentageLetter(s, letter) {
    const count = s.split('').filter((c)=>c === letter).length;
    return Math.floor(100 * count / s.length);
}
```

### Go

> 源码：[2278 Percentage of Letter in String.go](./2278%20Percentage%20of%20Letter%20in%20String.go)

```go
// @desc see:https://leetcode.com/problems/percentage-of-letter-in-string/description/

func percentageLetter(s string, letter byte) int {
	return strings.Count(s, string(letter)) * 100 / len(s)
}
```

### Rust

> 源码：[2278 Percentage of Letter in String.rs](./2278%20Percentage%20of%20Letter%20in%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/percentage-of-letter-in-string/description/

impl Solution {
    pub fn percentage_letter(s: String, letter: char) -> i32 {
        let count = s.chars().filter(|&c| c == letter).count();
        (100 * count as i32 / s.len() as i32) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2278](https://leetcode.cn/problems/percentage-of-letter-in-string/description/) · [LeetCode #2278](https://leetcode.com/problems/percentage-of-letter-in-string/description/)。
