# [186. 反转字符串中的单词 II (Reverse Words in a String II) 🔒](https://leetcode.cn/problems/reverse-words-in-a-string-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-words-in-a-string-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-words-in-a-string-ii/description/) | 源码：[JavaScript](./186%20Reverse%20Words%20in%20a%20String%20II.js) · [Go](./186%20Reverse%20Words%20in%20a%20String%20II.go) · [Rust](./186%20Reverse%20Words%20in%20a%20String%20II.rs)

## 题目描述

<p>给你一个字符数组 <code>s</code> ，反转其中 <strong>单词</strong> 的顺序。</p>

<p><strong>单词</strong> 的定义为：单词是一个由非空格字符组成的序列。<code>s</code> 中的单词将会由单个空格分隔。</p>

<div class="original__bRMd">
<div>
<p>必须设计并实现 <strong>原地</strong> 解法来解决此问题，即不分配额外的空间。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = ["t","h","e"," ","s","k","y"," ","i","s"," ","b","l","u","e"]
<strong>输出：</strong>["b","l","u","e"," ","i","s"," ","s","k","y"," ","t","h","e"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = ["a"]
<strong>输出：</strong>["a"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 可以是一个英文字母（大写或小写）、数字、或是空格 <code>' '</code> 。</li>
	<li><code>s</code> 中至少存在一个单词</li>
	<li><code>s</code> 不含前导或尾随空格</li>
	<li>题目数据保证：<code>s</code> 中的每个单词都由单个空格分隔</li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 字符数组上原地反转单词顺序，词间恰有一个空格，无首尾空格。 $n\le 10^5$，额外 $O(1)$ 空间。先反转每个单词，再反转整个数组，单词顺序颠倒而词内字符恢复正向。双指针框住每个词的左右端。

我们可以遍历字符数组 $s$，利用双指针 $i$ 和 $j$ 找到每个单词的起始位置和结束位置，然后反转每个单词，最后再反转整个字符数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符数组 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Reverse the word order in a character array in place; words are separated by a single space. $n\le 10^5$, $O(1)$ extra space. Reverse each word, then reverse the whole array: word order flips and letters inside a word return to normal. Two pointers mark each word.

We can iterate through the character array $s$, using two pointers $i$ and $j$ to find the start and end positions of each word, then reverse each word, and finally reverse the entire character array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the character array $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入原地字符数组 s"]) --> A["双指针 i, j 扫描定位每个单词边界"]
    A --> B{"遇到空格或到达末尾?"}
    B -->|"是"| C["原地双指针翻转该单词区间字符"]
    C --> D["更新下一单词起点 i = j + 1"]
    D --> A
    B -->|"否"| A
    C --> E["全部单词翻转后, 原地翻转整个数组 s"]
    E --> Z(["完成 O(1) 空间单词逆序"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[186 Reverse Words in a String II.js](./186%20Reverse%20Words%20in%20a%20String%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-words-in-a-string-ii/description/
 */

function reverseWords(s) {
    const n = s.length;
    const reverse = (i, j)=>{
        for(; i < j; ++i, --j){
            [s[i], s[j]] = [
                s[j],
                s[i]
            ];
        }
    };
    for(let i = 0, j = 0; j <= n; ++j){
        if (s[j] === ' ') {
            reverse(i, j - 1);
            i = j + 1;
        } else if (j === n - 1) {
            reverse(i, j);
        }
    }
    reverse(0, n - 1);
}
```

### Go

> 源码：[186 Reverse Words in a String II.go](./186%20Reverse%20Words%20in%20a%20String%20II.go)

```go
// @desc see:https://leetcode.com/problems/reverse-words-in-a-string-ii/description/

func reverseWords(s []byte) {
	reverse := func(i, j int) {
		for ; i < j; i, j = i+1, j-1 {
			s[i], s[j] = s[j], s[i]
		}
	}
	i, n := 0, len(s)
	for j, c := range s {
		if c == ' ' {
			reverse(i, j-1)
			i = j + 1
		} else if j == n-1 {
			reverse(i, j)
		}
	}
	reverse(0, n-1)
}
```

### Rust

> 源码：[186 Reverse Words in a String II.rs](./186%20Reverse%20Words%20in%20a%20String%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-words-in-a-string-ii/description/

impl Solution {
    pub fn reverse_words(s: &mut Vec<char>) {
        s.reverse();
        for word in s.split_mut(|&c| c == ' ') {
            word.reverse();
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #186](https://leetcode.cn/problems/reverse-words-in-a-string-ii/description/) · [LeetCode #186](https://leetcode.com/problems/reverse-words-in-a-string-ii/description/)。
