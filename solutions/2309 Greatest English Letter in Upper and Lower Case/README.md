# [2309. 兼具大小写的最好英文字母 (Greatest English Letter in Upper and Lower Case)](https://leetcode.cn/problems/greatest-english-letter-in-upper-and-lower-case/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/greatest-english-letter-in-upper-and-lower-case/description/) · [LeetCode 英文题面](https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/description/) | 源码：[JavaScript](./2309%20Greatest%20English%20Letter%20in%20Upper%20and%20Lower%20Case.js) · [Go](./2309%20Greatest%20English%20Letter%20in%20Upper%20and%20Lower%20Case.go) · [Rust](./2309%20Greatest%20English%20Letter%20in%20Upper%20and%20Lower%20Case.rs)

## 题目描述

<p>给你一个由英文字母组成的字符串 <code>s</code> ，请你找出并返回 <code>s</code> 中的 <strong>最好</strong> 英文字母。返回的字母必须为大写形式。如果不存在满足条件的字母，则返回一个空字符串。</p>

<p><strong>最好</strong> 英文字母的大写和小写形式必须 <strong>都</strong> 在 <code>s</code> 中出现。</p>

<p>英文字母 <code>b</code> 比另一个英文字母&nbsp;<code>a</code>&nbsp;<strong>更好</strong> 的前提是：英文字母表中，<code>b</code> 在 <code>a</code> 之 <strong>后</strong> 出现。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "l<em><strong>Ee</strong></em>TcOd<em><strong>E</strong></em>"
<strong>输出：</strong>"E"
<strong>解释：</strong>
字母 'E' 是唯一一个大写和小写形式都出现的字母。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "a<em><strong>rR</strong></em>AzFif"
<strong>输出：</strong>"R"
<strong>解释：</strong>
字母 'R' 是大写和小写形式都出现的最好英文字母。
注意 'A' 和 'F' 的大写和小写形式也都出现了，但是 'R' 比 'F' 和 'A' 更好。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "AbCdEfGhIjK"
<strong>输出：</strong>""
<strong>解释：</strong>
不存在大写和小写形式都出现的字母。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 由小写和大写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> $s$ 长度不超过 $1000$，需要同时出现大小写的最大字母。将出现过的字符放入集合后，从 $Z$ 到 $A$ 检查即可，第一次命中便是答案。
>
> 集合保证大小写各一次哈希查询。若都不存在，返回空串。

我们先用哈希表 $ss$ 记录字符串 $s$ 中出现的所有字母，然后从大写字母表的最后一个字母开始枚举，如果当前字母的大写和小写形式都在 $ss$ 中，则返回该字母。

枚举结束后，如果没有找到符合条件的字母，则返回空字符串。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 和 $C$ 分别是字符串 $s$ 的长度和字符集的大小。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> $s$ has length at most $1000$; we need the greatest letter that appears in both cases. Put every character in a set, then scan $Z$ down to $A$. The first hit is the answer.
>
> The set answers each case check in expected constant time. If none succeed, return the empty string.

First, we use a hash table $ss$ to record all the letters that appear in the string $s$. Then we start enumerating from the last letter of the uppercase alphabet. If both the uppercase and lowercase forms of the current letter are in $ss$, we return that letter.

At the end of the enumeration, if no letter that meets the conditions is found, we return an empty string.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ and $C$ are the length of the string $s$ and the size of the character set, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["布尔数组或集合 ss 标记出现过的字符"]
    A --> B["从大写字母 Z 到 A 倒序枚举"]
    B --> C{"该字母的大写与小写均在 ss 中?"}
    C -->|"是"| Z1(["立即返回该大写字母"])
    C -->|"否"| B
    B -->|"枚举结束均未命中"| Z2(["返回空字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2309 Greatest English Letter in Upper and Lower Case.js](./2309%20Greatest%20English%20Letter%20in%20Upper%20and%20Lower%20Case.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var greatestLetter = function (s) {
    const ss = new Array(128).fill(false);
    for (const c of s) {
        ss[c.charCodeAt(0)] = true;
    }
    for (let i = 90; i >= 65; --i) {
        if (ss[i] && ss[i + 32]) {
            return String.fromCharCode(i);
        }
    }
    return '';
};
```

### Go

> 源码：[2309 Greatest English Letter in Upper and Lower Case.go](./2309%20Greatest%20English%20Letter%20in%20Upper%20and%20Lower%20Case.go)

```go
// @desc see:https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/description/

func greatestLetter(s string) string {
	ss := map[rune]bool{}
	for _, c := range s {
		ss[c] = true
	}
	for c := 'Z'; c >= 'A'; c-- {
		if ss[c] && ss[rune(c+32)] {
			return string(c)
		}
	}
	return ""
}
```

### Rust

> 源码：[2309 Greatest English Letter in Upper and Lower Case.rs](./2309%20Greatest%20English%20Letter%20in%20Upper%20and%20Lower%20Case.rs)

```rust
// @desc see:https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/description/

impl Solution {
    pub fn greatest_letter(s: String) -> String {
        let mut arr = [0; 26];
        for &c in s.as_bytes().iter() {
            if c >= b'a' {
                arr[(c - b'a') as usize] |= 1;
            } else {
                arr[(c - b'A') as usize] |= 2;
            }
        }
        for i in (0..26).rev() {
            if arr[i] == 3 {
                return char::from(b'A' + (i as u8)).to_string();
            }
        }
        "".to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2309](https://leetcode.cn/problems/greatest-english-letter-in-upper-and-lower-case/description/) · [LeetCode #2309](https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/description/)。
