# [2284. 最多单词数的发件人 (Sender With Largest Word Count)](https://leetcode.cn/problems/sender-with-largest-word-count/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/sender-with-largest-word-count/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sender-with-largest-word-count/description/) | 源码：[JavaScript](./2284%20Sender%20With%20Largest%20Word%20Count.js) · [Go](./2284%20Sender%20With%20Largest%20Word%20Count.go) · [Rust](./2284%20Sender%20With%20Largest%20Word%20Count.rs)

## 题目描述

<p>给你一个聊天记录，共包含 <code>n</code>&nbsp;条信息。给你两个字符串数组&nbsp;<code>messages</code> 和&nbsp;<code>senders</code>&nbsp;，其中&nbsp;<code>messages[i]</code>&nbsp;是&nbsp;<code>senders[i]</code>&nbsp;发出的一条&nbsp;<strong>信息</strong>&nbsp;。</p>

<p>一条 <strong>信息</strong>&nbsp;是若干用单个空格连接的 <strong>单词</strong>&nbsp;，信息开头和结尾不会有多余空格。发件人的 <strong>单词计数</strong>&nbsp;是这个发件人总共发出的 <strong>单词数</strong>&nbsp;。注意，一个发件人可能会发出多于一条信息。</p>

<p>请你返回发出单词数 <strong>最多</strong>&nbsp;的发件人名字。如果有多个发件人发出最多单词数，请你返回 <strong>字典序</strong>&nbsp;最大的名字。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>字典序里，大写字母小于小写字母。</li>
	<li><code>"Alice"</code> 和&nbsp;<code>"alice"</code>&nbsp;是不同的名字。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>messages = ["Hello userTwooo","Hi userThree","Wonderful day Alice","Nice day userThree"], senders = ["Alice","userTwo","userThree","Alice"]
<b>输出：</b>"Alice"
<b>解释：</b>Alice 总共发出了 2 + 3 = 5 个单词。
userTwo 发出了 2 个单词。
userThree 发出了 3 个单词。
由于 Alice 发出单词数最多，所以我们返回 "Alice" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>messages = ["How is leetcode for everyone","Leetcode is useful for practice"], senders = ["Bob","Charlie"]
<b>输出：</b>"Charlie"
<b>解释：</b>Bob 总共发出了 5 个单词。
Charlie 总共发出了 5 个单词。
由于最多单词数打平，返回字典序最大的名字，也就是 Charlie 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == messages.length == senders.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= messages[i].length &lt;= 100</code></li>
	<li><code>1 &lt;= senders[i].length &lt;= 10</code></li>
	<li><code>messages[i]</code>&nbsp;包含大写字母、小写字母和&nbsp;<code>' '</code>&nbsp;。</li>
	<li><code>messages[i]</code>&nbsp;中所有单词都由 <strong>单个空格</strong>&nbsp;隔开。</li>
	<li><code>messages[i]</code>&nbsp;不包含前导和后缀空格。</li>
	<li><code>senders[i]</code>&nbsp;只包含大写英文字母和小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 统计每人发出的单词总数，取最大者；并列时取字典序更大的名字。消息数 $10^4$，按空格切分即可，不必建复杂结构。
>
> 单词数等于空格数加一。哈希表累加后遍历，同时用当前最优名字做并列比较。

我们可以用一个哈希表 $\textit{cnt}$ 记录每个发件人的单词数，然后遍历哈希表找到单词数最多的发件人，如果有多个发件人发出最多单词数，我们返回字典序最大的名字。

时间复杂度 $O(n + L)$，空间复杂度 $O(n)$。其中 $n$ 是消息的数量，而 $L$ 是所有消息的总长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> We total words per sender and want the maximum, breaking ties toward the lexicographically larger name. There are $10^4$ messages; splitting on spaces is enough.
>
> The word count is the number of spaces plus one. A hash map accumulates totals; a linear scan keeps the current best name.

We can use a hash table $\textit{cnt}$ to record the word count for each sender. Then, we traverse the hash table to find the sender with the highest word count. If there are multiple senders with the highest word count, we return the name that is lexicographically largest.

The time complexity is $O(n + L)$, and the space complexity is $O(n)$, where $n$ is the number of messages and $L$ is the total length of all messages.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 messages 与 senders"]) --> A["哈希表统计每名发件人总词数（空格数+1）"]
    A --> B["遍历哈希表记录最高词数及发件人"]
    B --> C{"词数严格更大或相等且字典序更大?"}
    C -->|"是"| D["更新最优发件人姓名"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| Z(["返回最优发件人"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2284 Sender With Largest Word Count.js](./2284%20Sender%20With%20Largest%20Word%20Count.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sender-with-largest-word-count/description/
 */

/**
 * @param {string[]} messages
 * @param {string[]} senders
 * @return {string}
 */
function largestWordCount(messages, senders) {
    const cnt = {};
    for(let i = 0; i < messages.length; ++i){
        const v = messages[i].split(' ').length;
        cnt[senders[i]] = (cnt[senders[i]] || 0) + v;
    }
    let ans = senders[0];
    for(const k in cnt){
        if (cnt[ans] < cnt[k] || cnt[ans] === cnt[k] && ans < k) {
            ans = k;
        }
    }
    return ans;
}
```

### Go

> 源码：[2284 Sender With Largest Word Count.go](./2284%20Sender%20With%20Largest%20Word%20Count.go)

```go
// @desc see:https://leetcode.com/problems/sender-with-largest-word-count/description/

func largestWordCount(messages []string, senders []string) string {
	cnt := make(map[string]int)
	for i, message := range messages {
		v := strings.Count(message, " ") + 1
		cnt[senders[i]] += v
	}

	ans := senders[0]
	for k, v := range cnt {
		if cnt[ans] < v || (cnt[ans] == v && ans < k) {
			ans = k
		}
	}
	return ans
}
```

### Rust

> 源码：[2284 Sender With Largest Word Count.rs](./2284%20Sender%20With%20Largest%20Word%20Count.rs)

```rust
// @desc see:https://leetcode.com/problems/sender-with-largest-word-count/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn largest_word_count(messages: Vec<String>, senders: Vec<String>) -> String {
        let mut counts = HashMap::new();

        messages.into_iter().zip(senders).for_each(|(message, sender)| {
            let count = message.bytes().fold(1, |count, c| count + u32::from(c == b' '));

            drop(message);

            match counts.entry(sender) {
                Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += count,
                Entry::Vacant(vacant_entry) => {
                    vacant_entry.insert(count);
                }
            }
        });

        counts
            .into_iter()
            .map(|(sender, count)| (count, sender))
            .max()
            .unwrap()
            .1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2284](https://leetcode.cn/problems/sender-with-largest-word-count/description/) · [LeetCode #2284](https://leetcode.com/problems/sender-with-largest-word-count/description/)。
