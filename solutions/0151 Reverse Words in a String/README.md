# [151. 反转字符串中的单词 (Reverse Words in a String)](https://leetcode.cn/problems/reverse-words-in-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-words-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-words-in-a-string/description/) | 源码：[JavaScript](./151%20Reverse%20Words%20in%20a%20String.js) · [Go](./151%20Reverse%20Words%20in%20a%20String.go) · [Rust](./151%20Reverse%20Words%20in%20a%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，请你反转字符串中 <strong>单词</strong> 的顺序。</p>

<p><strong>单词</strong> 是由非空格字符组成的字符串。<code>s</code> 中使用至少一个空格将字符串中的 <strong>单词</strong> 分隔开。</p>

<p>返回 <strong>单词</strong> 顺序颠倒且 <strong>单词</strong> 之间用单个空格连接的结果字符串。</p>

<p><strong>注意：</strong>输入字符串 <code>s</code>中可能会存在前导空格、尾随空格或者单词间的多个空格。返回的结果字符串中，单词间应当仅用单个空格分隔，且不包含任何额外的空格。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "the sky is blue"
<strong>输出：</strong>"blue is sky the"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = " &nbsp;hello world &nbsp;"
<strong>输出：</strong>"world hello"
<strong>解释：</strong>反转后的字符串中不能存在前导空格和尾随空格。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "a good &nbsp; example"
<strong>输出：</strong>"example good a"
<strong>解释：</strong>如果两个单词间有多余的空格，反转后的字符串需要将单词间的空格减少到仅有一个。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 包含英文大小写字母、数字和空格 <code>' '</code></li>
	<li><code>s</code> 中 <strong>至少存在一个</strong> 单词</li>
</ul>

<ul>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果字符串在你使用的编程语言中是一种可变数据类型，请尝试使用&nbsp;<code>O(1)</code> 额外空间复杂度的 <strong>原地</strong> 解法。</p>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 要反转单词顺序并挤掉多余空格。 $n\le 10^4$。用双指针扫描，跳过空格后截出每个单词，收集后再整体反转拼接，首尾与词间空格自然消失。

我们可以使用双指针 $i$ 和 $j$，每次找到一个单词，将其添加到结果列表中，最后将结果列表反转，再拼接成字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Reverse the word order and collapse extra spaces. $n\le 10^4$. Two pointers skip spaces, cut out each word, then reverse the list and join. Leading, trailing, and repeated spaces disappear.

We can use two pointers $i$ and $j$ to find each word, add it to the result list, then reverse the result list, and finally concatenate it into a string.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["双指针跳过空格截取每个单词"]
    A --> B{"是否扫描至字符串末尾?"}
    B -->|"否"| C["将当前单词存入列表并继续找下一词"]
    C --> B
    B -->|"是"| D["反转单词列表顺序"]
    D --> E["用单个空格拼接各单词"]
    E --> Z(["返回反转后字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[151 Reverse Words in a String.js](./151%20Reverse%20Words%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-words-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  return s.trim().split(/\s+/).reverse().join(' ');
};
```

### Go

> 源码：[151 Reverse Words in a String.go](./151%20Reverse%20Words%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/reverse-words-in-a-string/description/

func reverseWords(s string) string {
	words := []string{}
	i, n := 0, len(s)
	for i < n {
		for i < n && s[i] == ' ' {
			i++
		}
		if i < n {
			j := i
			t := []byte{}
			for j < n && s[j] != ' ' {
				t = append(t, s[j])
				j++
			}
			words = append(words, string(t))
			i = j
		}
	}
	for i, j := 0, len(words)-1; i < j; i, j = i+1, j-1 {
		words[i], words[j] = words[j], words[i]
	}
	return strings.Join(words, " ")
}
```

### Rust

> 源码：[151 Reverse Words in a String.rs](./151%20Reverse%20Words%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-words-in-a-string/description/

impl Solution {
    pub fn reverse_words(s: String) -> String {
        let mut words = Vec::new();
        let s: Vec<char> = s.chars().collect();
        let mut i = 0;
        let n = s.len();

        while i < n {
            while i < n && s[i] == ' ' {
                i += 1;
            }
            if i < n {
                let mut j = i;
                while j < n && s[j] != ' ' {
                    j += 1;
                }
                words.push(s[i..j].iter().collect::<String>());
                i = j;
            }
        }

        words.reverse();
        words.join(" ")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #151](https://leetcode.cn/problems/reverse-words-in-a-string/description/) · [LeetCode #151](https://leetcode.com/problems/reverse-words-in-a-string/description/)。
