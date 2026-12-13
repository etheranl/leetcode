# [3403. 从盒子中找出字典序最大的字符串 I (Find the Lexicographically Largest String From the Box I)](https://leetcode.cn/problems/find-the-lexicographically-largest-string-from-the-box-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-lexicographically-largest-string-from-the-box-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/description/) | 源码：[JavaScript](./3403%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20I.js) · [Go](./3403%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20I.go) · [Rust](./3403%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20I.rs)

## 题目描述

<p>给你一个字符串 <code>word</code> 和一个整数 <code>numFriends</code>。</p>

<p>Alice 正在为她的 <code>numFriends</code> 位朋友组织一个游戏。游戏分为多个回合，在每一回合中：</p>

<ul>
	<li><code>word</code> 被分割成 <code>numFriends</code> 个&nbsp;<strong>非空&nbsp;</strong>字符串，且该分割方式与之前的任意回合所采用的都 <strong>不完全相同&nbsp;</strong>。</li>
	<li>所有分割出的字符串都会被放入一个盒子中。</li>
</ul>

<p>在所有回合结束后，找出盒子中&nbsp;<span data-keyword="lexicographically-smaller-string">字典序最大的&nbsp;</span>字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">word = "dbca", numFriends = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">"dbc"</span></p>

<p><strong>解释:</strong>&nbsp;</p>

<p>所有可能的分割方式为：</p>

<ul>
	<li><code>"d"</code> 和 <code>"bca"</code>。</li>
	<li><code>"db"</code> 和 <code>"ca"</code>。</li>
	<li><code>"dbc"</code> 和 <code>"a"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">word = "gggg", numFriends = 4</span></p>

<p><strong>输出:</strong> <span class="example-io">"g"</span></p>

<p><strong>解释:</strong>&nbsp;</p>

<p>唯一可能的分割方式为：<code>"g"</code>, <code>"g"</code>, <code>"g"</code>, 和 <code>"g"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 5&nbsp;* 10<sup>3</sup></code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= numFriends &lt;= word.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举子串左端点

> **思考**
>
> 需要把 $\textit{word}$ 切成 $\textit{numFriends}$ 段非空子串，并取出其中字典序最大的一段。若 $\textit{numFriends}=1$，整串就是唯一一段。
>
> $n$ 通常不大，枚举所有合法切法会重复比较同一子串。真正决定字典序的是「左端点固定时，更长的子串不会更小」。
>
> 其余朋友至少各占一个字符，故以 $i$ 为左端的一段最长为 $n-(\textit{numFriends}-1)$。枚举左端点，取该长度的切片，再在这些候选中取字典序最大者即可。

如果我们固定子字符串的左端点，那么子字符串越长，字典序越大。假设子字符串左端点为 $i$，剩余子字符串的最小长度为 $\textit{numFriends} - 1$，那么子字符串的右端点可以取到 $\min(n, i + n - (\textit{numFriends} - 1))$，其中 $n$ 为字符串的长度。注意我们说的是左开右闭。

我们枚举所有可能的左端点，取出对应的子字符串，比较字典序，最终得到字典序最大的子字符串。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Enumerate Substring Left Endpoints

> **Thinking**
>
> We split $\textit{word}$ into $\textit{numFriends}$ nonempty pieces and keep the lexicographically largest piece. When $\textit{numFriends}=1$, the whole string is the only piece.
>
> $n$ is modest, but enumerating every partition would compare the same substring many times. For a fixed left endpoint, a longer string is never lexicographically smaller.
>
> The other friends take at least one character each, so a piece starting at $i$ has length at most $n-(\textit{numFriends}-1)$. We enumerate left endpoints, take that slice, and return the maximum among them.

If we fix the left endpoint of the substring, the longer the substring, the larger its lexicographical order. Suppose the left endpoint of the substring is $i$, and the minimum length of the remaining substrings is $\textit{numFriends} - 1$, then the right endpoint of the substring can be up to $\min(n, i + n - (\textit{numFriends} - 1))$, where $n$ is the length of the string. Note that we are talking about left-closed, right-open intervals.

We enumerate all possible left endpoints, extract the corresponding substrings, compare their lexicographical order, and finally obtain the lexicographically largest substring.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word 与朋友数 numFriends"]) --> A{"numFriends 是否等于 1?"}
    A -->|"是"| B(["直接返回原串 word"])
    A -->|"否"| C["确定单段最大长度 limit = n - numFriends + 1"]
    C --> D["遍历每个起点 i 截取最大合法长度子串"]
    D --> E["比较字典序更新最优字符串 ans"]
    E --> Z(["返回字典序最大字符串 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3403 Find the Lexicographically Largest String From the Box I.js](./3403%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/description/
 */

/**
 * @param {string} word
 * @param {number} numFriends
 * @return {string}
 */
function answerString(word, numFriends) {
    if (numFriends === 1) {
        return word;
    }
    const n = word.length;
    let ans = '';
    for(let i = 0; i < n; i++){
        const t = word.slice(i, Math.min(n, i + n - (numFriends - 1)));
        ans = t > ans ? t : ans;
    }
    return ans;
}
```

### Go

> 源码：[3403 Find the Lexicographically Largest String From the Box I.go](./3403%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/description/

func answerString(word string, numFriends int) (ans string) {
	if numFriends == 1 {
		return word
	}
	n := len(word)
	for i := 0; i < n; i++ {
		t := word[i:min(n, i+n-(numFriends-1))]
		ans = max(ans, t)
	}
	return
}
```

### Rust

> 源码：[3403 Find the Lexicographically Largest String From the Box I.rs](./3403%20Find%20the%20Lexicographically%20Largest%20String%20From%20the%20Box%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/description/

use std::cmp::Ordering;

impl Solution {
    pub fn answer_string(word: String, num_friends: i32) -> String {
        let mut word = word;
        let num_friends = num_friends.cast_unsigned() as usize;

        if num_friends > 1 {
            let bytes = word.as_bytes();
            let max_length = bytes.len() - (num_friends - 1);
            let mut best_start = 0;
            let mut start = 1;
            let mut length = 0;

            while let Some(&c) = bytes.get(start + length) {
                match c.cmp(&bytes[best_start + length]) {
                    Ordering::Less => {
                        start += length + 1;
                        length = 0;
                    }
                    Ordering::Equal => length += 1,
                    Ordering::Greater => {
                        best_start = start.max(best_start + length + 1);
                        start = best_start + 1;
                        length = 0;
                    }
                }
            }

            word.truncate(best_start + max_length);
            word.replace_range(..best_start, "");
        }

        word
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3403](https://leetcode.cn/problems/find-the-lexicographically-largest-string-from-the-box-i/description/) · [LeetCode #3403](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/description/)。
