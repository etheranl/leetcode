# [3295. 举报垃圾信息 (Report Spam Message)](https://leetcode.cn/problems/report-spam-message/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/report-spam-message/description/) · [LeetCode 英文题面](https://leetcode.com/problems/report-spam-message/description/) | 源码：[JavaScript](./3295%20Report%20Spam%20Message.js) · [Go](./3295%20Report%20Spam%20Message.go) · [Rust](./3295%20Report%20Spam%20Message.rs)

## 题目描述

<p>给你一个字符串数组 <code>message</code> 和一个字符串数组 <code>bannedWords</code>。</p>

<p>如果数组中 <strong>至少</strong> 存在两个单词与 <code>bannedWords</code> 中的任一单词 <strong>完全相同</strong>，则该数组被视为 <strong>垃圾信息</strong>。</p>

<p>如果数组 <code>message</code> 是垃圾信息，则返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">message = ["hello","world","leetcode"], bannedWords = ["world","hello"]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>message</code> 中的 <code>"hello"</code> 和 <code>"world"</code> 都出现在数组 <code>bannedWords</code> 中。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">message = ["hello","programming","fun"], bannedWords = ["world","programming","leetcode"]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>message</code> 中只有一个单词（<code>"programming"</code>）出现在数组 <code>bannedWords</code> 中。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= message.length, bannedWords.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= message[i].length, bannedWords[i].length &lt;= 15</code></li>
	<li><code>message[i]</code> 和 <code>bannedWords[i]</code> 都只由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 消息中至少两个词落在禁用表则判垃圾。 $n,m\le 10^5$，对每个词扫描禁用表为平方。
>
> 禁用词放入哈希集合，遍历消息统计命中个数，达到 $2$ 即为真。期望线性。

我们用一个哈希表 $s$ 存储 $\textit{bannedWords}$ 中的所有单词，然后遍历 $\textit{message}$ 中的每个单词，如果单词在哈希表 $s$ 中出现，我们就将计数器 $\textit{cnt}$ 加一，如果 $\textit{cnt}$ 大于等于 $2$，我们就返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O((n + m)|w|)$，空间复杂度 $O(m|w|)$。其中 $n$ 是数组 $\textit{message}$ 的长度，而 $m$ 和 $|w|$ 分别是数组 $\textit{bannedWords}$ 的长度和数组中单词的最大长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A message is spam if at least two words lie in the banned list. $n,m\le 10^5$, so scanning the banned list per word is quadratic.
>
> Put banned words in a hash set and count hits in the message; return whether the count is at least $2$. Expected linear time.

We use a hash table $s$ to store all the words in $\textit{bannedWords}$. Then, we traverse each word in $\textit{message}$. If the word appears in the hash table $s$, we increment the counter $\textit{cnt}$ by one. If $\textit{cnt}$ is greater than or equal to $2$, we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O((n + m)|w|)$, and the space complexity is $O(m|w|)$, where $n$ is the length of the array $\textit{message}$, and $m$ and $|w|$ are the length of the array $\textit{bannedWords}$ and the maximum length of the words in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 message 与 bannedWords"]) --> A["将 bannedWords 存入哈希集合 s，置 cnt = 0"]
    A --> B["遍历 message 中的单词 w"]
    B --> C{"w 在集合 s 中?"}
    C -->|"是"| D["cnt 加 1"]
    D --> E{"cnt ≥ 2?"}
    E -->|"是"| Z1(["提前返回 true"])
    E -->|"否"| B
    C -->|"否"| B
    B --> Z2(["遍历结束未达标返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3295 Report Spam Message.js](./3295%20Report%20Spam%20Message.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/report-spam-message/description/
 */

/**
 * @param {string[]} message
 * @param {string[]} bannedWords
 * @return {boolean}
 */
function reportSpam(message, bannedWords) {
    const s = new Set(bannedWords);
    let cnt = 0;
    for (const w of message){
        if (s.has(w) && ++cnt >= 2) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[3295 Report Spam Message.go](./3295%20Report%20Spam%20Message.go)

```go
// @desc see:https://leetcode.com/problems/report-spam-message/description/

func reportSpam(message []string, bannedWords []string) bool {
	s := map[string]bool{}
	for _, w := range bannedWords {
		s[w] = true
	}
	cnt := 0
	for _, w := range message {
		if s[w] {
			cnt++
			if cnt >= 2 {
				return true
			}
		}
	}
	return false
}
```

### Rust

> 源码：[3295 Report Spam Message.rs](./3295%20Report%20Spam%20Message.rs)

```rust
// @desc see:https://leetcode.com/problems/report-spam-message/description/

use std::collections::HashSet;

impl Solution {
    pub fn report_spam(message: Vec<String>, banned_words: Vec<String>) -> bool {
        let banned_words = banned_words.iter().map(String::as_str).collect::<HashSet<_>>();
        let mut message_iter = message.iter().map(String::as_str);
        let mut check = || message_iter.any(|message| banned_words.contains(message));

        check() && check()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3295](https://leetcode.cn/problems/report-spam-message/description/) · [LeetCode #3295](https://leetcode.com/problems/report-spam-message/description/)。
