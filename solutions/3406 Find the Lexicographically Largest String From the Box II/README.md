# [3406. 从盒子中找出字典序最大的字符串 II (Find the Lexicographically Largest String From the Box II) 🔒](https://leetcode.cn/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/) | 源码：[JavaScript](./3406%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20II.js) · [Go](./3406%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20II.go) · [Rust](./3406%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20II.rs)

## 题目描述

<p>给你一个字符串 <code>word</code> 和一个整数 <code>numFriends</code>。</p>

<p>Alice 正在为她的 <code>numFriends</code> 位朋友组织一个游戏。游戏分为多个回合，在每一回合中：</p>

<ul>
	<li><code>word</code> 被分割成 <code>numFriends</code> 个&nbsp;<strong>非空&nbsp;</strong>字符串，且该分割方式与之前的任意回合所采用的都 <strong>不完全相同&nbsp;</strong>。</li>
	<li>所有分割出的字符串都会被放入一个盒子中。</li>
</ul>

<p>在所有回合结束后，找出盒子中&nbsp;<strong>字典序最大的&nbsp;</strong>字符串。</p>

<p>字符串 <code>a</code> 的字典序&nbsp;<strong>小于&nbsp;</strong>字符串 <code>b</code> 的前提是：在两个字符串上第一处不同的位置上，<code>a</code> 的字母在字母表中的顺序早于 <code>b</code> 中对应的字母。<br />
如果前 <code>min(a.length, b.length)</code> 个字符都相同，那么较短的字符串字典序更小。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> word = "dbca", numFriends = 2</p>

<p><strong>输出:</strong> "dbc"</p>

<p><strong>解释:</strong>&nbsp;</p>

<p>所有可能的分割方式为：</p>

<ul>
	<li><code>"d"</code> 和 <code>"bca"</code>。</li>
	<li><code>"db"</code> 和 <code>"ca"</code>。</li>
	<li><code>"dbc"</code> 和 <code>"a"</code>。</li>
</ul>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> word = "gggg", numFriends = 4</p>

<p><strong>输出:</strong> "g"</p>

<p><strong>解释:</strong>&nbsp;</p>

<p>唯一可能的分割方式为：<code>"g"</code>, <code>"g"</code>, <code>"g"</code>, 和 <code>"g"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 2&nbsp;* 10<sup>5</sup></code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= numFriends &lt;= word.length</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与「盒子 I」相同，字典序最大的一段必是某个后缀的前缀，且长度不超过 $n-\textit{numFriends}+1$。若仍枚举所有左端点再两两比较，在更紧的时限下常数偏大。
>
> 整串的字典序最大后缀一旦确定，以其为起点、截到允许的最大长度，即为所求。
>
> 为此用双指针求 $\textit{lastSubstring}$：维护当前最优起点 $i$ 与挑战起点 $j$，按最长公共前缀推进；失配时丢弃已不可能更优的一段。 $\textit{numFriends}=1$ 时仍直接返回原串。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> As in Box I, the lexicographically largest piece is a prefix of some suffix, of length at most $n-\textit{numFriends}+1$. Comparing every left endpoint pairwise is the same idea with a worse constant.
>
> Once the lexicographically largest suffix of the whole string is known, its prefix of the allowed length is the answer.
>
> We therefore compute $\textit{lastSubstring}$ with two pointers: the current best start $i$ and a challenger $j$, advancing over the shared prefix and discarding the weaker side on a mismatch. If $\textit{numFriends}=1$, we still return the original word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word 与 numFriends"]) --> A{"numFriends 是否等于 1?"}
    A -->|"是"| B(["直接返回原串 word"])
    A -->|"否"| C["双指针 i, j 比较偏移 k 寻最大字典序后缀"]
    C --> D{"s[i+k] 与 s[j+k] 大小比较?"}
    D -->|"前者小"| E["i 跳过不可优于 j 的区间，重置 k"]
    D -->|"后者小"| F["j 跳过不可优于 i 的区间，重置 k"]
    E --> Z(["截取最大后缀前 n-numFriends+1 字符返回"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3406 Find the Lexicographically Largest String From the Box II.js](./3406%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/
 */

function answerString(word, numFriends) {
    if (numFriends === 1) {
        return word;
    }
    const s = lastSubstring(word);
    return s.slice(0, word.length - numFriends + 1);
}
function lastSubstring(s) {
    const n = s.length;
    let i = 0;
    for(let j = 1, k = 0; j + k < n;){
        if (s[i + k] === s[j + k]) {
            ++k;
        } else if (s[i + k] < s[j + k]) {
            i += k + 1;
            k = 0;
            if (i >= j) {
                j = i + 1;
            }
        } else {
            j += k + 1;
            k = 0;
        }
    }
    return s.slice(i);
}
```

### Go

> 源码：[3406 Find the Lexicographically Largest String From the Box II.go](./3406%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/

func answerString(word string, numFriends int) string {
	if numFriends == 1 {
		return word
	}
	s := lastSubstring(word)
	return s[:min(len(s), len(word)-numFriends+1)]
}

func lastSubstring(s string) string {
	n := len(s)
	i, j, k := 0, 1, 0
	for j+k < n {
		if s[i+k] == s[j+k] {
			k++
		} else if s[i+k] < s[j+k] {
			i += k + 1
			k = 0
			if i >= j {
				j = i + 1
			}
		} else {
			j += k + 1
			k = 0
		}
	}
	return s[i:]
}
```

### Rust

> 源码：[3406 Find the Lexicographically Largest String From the Box II.rs](./3406%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/

impl Solution {
    pub fn answer_string(word: String, num_friends: i32) -> String {
        if num_friends == 1 {
            return word;
        }
        let s = word.as_bytes();
        let n = s.len();
        let (mut i, mut j, mut k) = (0usize, 1usize, 0usize);
        while j + k < n {
            if s[i + k] == s[j + k] {
                k += 1;
            } else if s[i + k] < s[j + k] {
                i += k + 1;
                k = 0;
                if i >= j {
                    j = i + 1;
                }
            } else {
                j += k + 1;
                k = 0;
            }
        }
        let max_len = n - num_friends as usize + 1;
        let end = n.min(i + max_len);
        word[i..end].to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3406](https://leetcode.cn/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/) · [LeetCode #3406](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/description/)。
