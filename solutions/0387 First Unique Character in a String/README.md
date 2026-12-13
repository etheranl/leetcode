# [387. 字符串中的第一个唯一字符 (First Unique Character in a String)](https://leetcode.cn/problems/first-unique-character-in-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`队列`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/first-unique-character-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-unique-character-in-a-string/description/) | 源码：[JavaScript](./387%20First%20Unique%20Character%20in%20a%20String.js) · [Go](./387%20First%20Unique%20Character%20in%20a%20String.go) · [Rust](./387%20First%20Unique%20Character%20in%20a%20String.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>s</code>&nbsp;，找到 <em>它的第一个不重复的字符，并返回它的索引</em> 。如果不存在，则返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> s = "leetcode"
<strong>输出:</strong> 0
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "loveleetcode"
<strong>输出:</strong> 2
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> s = "aabb"
<strong>输出:</strong> -1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 第一个只出现一次的字符下标。一次扫描无法同时知道后面是否还会出现。
>
> 先计数，再从左找频次为 $1$ 的位置；没有则 $-1$。两遍线性，空间为字母表大小。

我们用一个哈希表或者一个长度为 $26$ 的数组 $\textit{cnt}$ 来存储每个字符出现的次数，然后从头开始遍历每个字符 $s[i]$，如果 $\textit{cnt}[s[i]]$ 为 $1$，则返回 $i$。

遍历结束后，如果没有找到符合条件的字符，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $\Sigma$ 是字符集，本题中字符集为小写字母，所以 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Index of the first unique character. One left-to-right pass cannot know about later repeats.
>
> Count, then scan for frequency $1$; else $-1$. Two linear passes, alphabet space.

We use a hash table or an array of length $26$ $\textit{cnt}$ to store the frequency of each character. Then, we traverse each character $s[i]$ from the beginning. If $\textit{cnt}[s[i]]$ is $1$, we return $i$.

If no such character is found after the traversal, we return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $\Sigma$ is the character set. In this problem, the character set consists of lowercase letters, so $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小写字母字符串 s"]) --> A["遍历字符串统计每个字母出现次数 cnt"]
    A --> B["从左到右再次遍历下标 i"]
    B --> C{"cnt[s[i]] == 1?"}
    C -->|"是"| D(["返回首个唯一字符下标 i"])
    C -->|"否"| E{"是否到达字符串末尾?"}
    E -->|"否"| B
    E -->|"是"| Z(["不存在唯一字符返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[387 First Unique Character in a String.js](./387%20First%20Unique%20Character%20in%20a%20String.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/first-unique-character-in-a-string/description/
*/

/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function (s) {
  for (let i = 0; i < s.length; i++) {
    let item = s[i];
    if (s.lastIndexOf(item) === s.indexOf(item)){
      return i;
    }
  }
  return -1;
};

console.log(firstUniqChar('leetcode'));
```

### Go

> 源码：[387 First Unique Character in a String.go](./387%20First%20Unique%20Character%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/first-unique-character-in-a-string/description/

func firstUniqChar(s string) int {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	for i, c := range s {
		if cnt[c-'a'] == 1 {
			return i
		}
	}
	return -1
}
```

### Rust

> 源码：[387 First Unique Character in a String.rs](./387%20First%20Unique%20Character%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/first-unique-character-in-a-string/description/

impl Solution {
    pub fn first_uniq_char(s: String) -> i32 {
        let mut states = [0_u8; 26];

        for byte in s.bytes() {
            match &mut states[usize::from(byte - b'a')] {
                state @ 0 => *state = 1,
                state @ 1 => *state = 2,
                _ => {}
            }
        }

        s.bytes()
            .position(|byte| states[usize::from(byte - b'a')] == 1)
            .map_or(-1, |i| i as _)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #387](https://leetcode.cn/problems/first-unique-character-in-a-string/description/) · [LeetCode #387](https://leetcode.com/problems/first-unique-character-in-a-string/description/)。
