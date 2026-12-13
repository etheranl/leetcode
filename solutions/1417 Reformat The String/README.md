# [1417. 重新格式化字符串 (Reformat The String)](https://leetcode.cn/problems/reformat-the-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reformat-the-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reformat-the-string/description/) | 源码：[JavaScript](./1417%20Reformat%20The%20String.js) · [Go](./1417%20Reformat%20The%20String.go) · [Rust](./1417%20Reformat%20The%20String.rs)

## 题目描述

<p>给你一个混合了数字和字母的字符串 <code>s</code>，其中的字母均为小写英文字母。</p>

<p>请你将该字符串重新格式化，使得任意两个相邻字符的类型都不同。也就是说，字母后面应该跟着数字，而数字后面应该跟着字母。</p>

<p>请你返回 <strong>重新格式化后</strong> 的字符串；如果无法按要求重新格式化，则返回一个 <strong>空字符串</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;a0b1c2&quot;
<strong>输出：</strong>&quot;0a1b2c&quot;
<strong>解释：</strong>&quot;0a1b2c&quot; 中任意两个相邻字符的类型都不同。 &quot;a0b1c2&quot;, &quot;0a1b2c&quot;, &quot;0c2a1b&quot; 也是满足题目要求的答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;leetcode&quot;
<strong>输出：</strong>&quot;&quot;
<strong>解释：</strong>&quot;leetcode&quot; 中只有字母，所以无法满足重新格式化的条件。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;1229857369&quot;
<strong>输出：</strong>&quot;&quot;
<strong>解释：</strong>&quot;1229857369&quot; 中只有数字，所以无法满足重新格式化的条件。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = &quot;covid2019&quot;
<strong>输出：</strong>&quot;c2o0v1i9d&quot;
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>s = &quot;ab123&quot;
<strong>输出：</strong>&quot;1a2b3&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 500</code></li>
	<li><code>s</code> 仅由小写英文字母和/或数字组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 要求字母与数字严格交错。先把两类字符分开，若数量之差超过 $1$，不可能排成目标串。
>
> 让较长的一类放在奇数位置（下标从 $0$ 的偶数位），两两拼接，多出的一个字符接在末尾。 $n\le 500$，线性扫描即可。

将字符串 $s$ 中的所有字符分成“数字”、“字母”两类，分别放入 $a$, $b$ 两个数组中。

比较 $a$, $b$ 两个数组的长度，若 $a$ 长度小于 $b$，则交换 $a$, $b$。接着判断两个数组长度差，若超过 $1$，则返回空字符串。

接着同时遍历两个数组，依次添加 $a$, $b$ 中对应字符到答案中。遍历结束，若 $a$ 长度大于 $b$，则添加 $a$ 的最后一个字符到答案中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Letters and digits must alternate. Split the two kinds; if their counts differ by more than $1$, no layout exists.
>
> Put the longer kind first, zip the two lists, and append the leftover character. $n\le 500$, so a linear scan suffices.

We classify all characters in string $s$ into two categories: "digits" and "letters", and put them into arrays $a$ and $b$ respectively.

Compare the lengths of $a$ and $b$. If the length of $a$ is less than $b$, swap $a$ and $b$. Then check the difference in lengths; if it exceeds $1$, return an empty string.

Next, iterate through both arrays simultaneously, appending characters from $a$ and $b$ alternately to the answer. After the iteration, if $a$ is longer than $b$, append the last character of $a$ to the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["分离字母数组 a 与数字数组 b"]
    A --> B{"|len(a) - len(b)| 大于 1?"}
    B -->|"是"| C(["无法交错，返回空串"])
    B -->|"否"| D["若 len(a) 小于 len(b) 则交换 a 与 b"]
    D --> E["交替追加 a[i] 与 b[i]"]
    E --> F["若 a 多出一个字符则补到末尾"]
    F --> Z(["拼接返回重排后字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1417 Reformat The String.js](./1417%20Reformat%20The%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reformat-the-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function reformat(s) {
    let a = [];
    let b = [];
    for (const c of s){
        if (c >= 'a' && c <= 'z') a.push(c);
        else if (c >= '0' && c <= '9') b.push(c);
    }
    if (Math.abs(a.length - b.length) > 1) {
        return '';
    }
    if (a.length < b.length) {
        [a, b] = [
            b,
            a
        ];
    }
    const ans = [];
    for(let i = 0; i < b.length; i++){
        ans.push(a[i] + b[i]);
    }
    if (a.length > b.length) {
        ans.push(a[a.length - 1]);
    }
    return ans.join('');
}
```

### Go

> 源码：[1417 Reformat The String.go](./1417%20Reformat%20The%20String.go)

```go
// @desc see:https://leetcode.com/problems/reformat-the-string/description/

func reformat(s string) string {
	a := []byte{}
	b := []byte{}
	for _, c := range s {
		if unicode.IsLetter(c) {
			a = append(a, byte(c))
		} else {
			b = append(b, byte(c))
		}
	}
	if len(a) < len(b) {
		a, b = b, a
	}
	if len(a)-len(b) > 1 {
		return ""
	}
	var ans strings.Builder
	for i := range b {
		ans.WriteByte(a[i])
		ans.WriteByte(b[i])
	}
	if len(a) > len(b) {
		ans.WriteByte(a[len(a)-1])
	}
	return ans.String()
}
```

### Rust

> 源码：[1417 Reformat The String.rs](./1417%20Reformat%20The%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/reformat-the-string/description/

impl Solution {
    pub fn reformat(s: String) -> String {
        let mut a: Vec<char> = Vec::new();
        let mut b: Vec<char> = Vec::new();

        for c in s.chars() {
            if c.is_ascii_lowercase() {
                a.push(c);
            } else if c.is_ascii_digit() {
                b.push(c);
            }
        }

        if (a.len() as i32 - b.len() as i32).abs() > 1 {
            return String::new();
        }

        if a.len() < b.len() {
            std::mem::swap(&mut a, &mut b);
        }

        let mut ans = String::new();

        for i in 0..b.len() {
            ans.push(a[i]);
            ans.push(b[i]);
        }

        if a.len() > b.len() {
            ans.push(a[a.len() - 1]);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1417](https://leetcode.cn/problems/reformat-the-string/description/) · [LeetCode #1417](https://leetcode.com/problems/reformat-the-string/description/)。
