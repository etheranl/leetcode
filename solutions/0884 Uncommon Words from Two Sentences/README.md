# [884. 两句话中的不常见单词 (Uncommon Words from Two Sentences)](https://leetcode.cn/problems/uncommon-words-from-two-sentences/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/uncommon-words-from-two-sentences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/uncommon-words-from-two-sentences/description/) | 源码：[JavaScript](./884%20Uncommon%20Words%20from%20Two%20Sentences.js) · [Go](./884%20Uncommon%20Words%20from%20Two%20Sentences.go) · [Rust](./884%20Uncommon%20Words%20from%20Two%20Sentences.rs)

## 题目描述

<p><strong>句子</strong> 是一串由空格分隔的单词。每个 <strong>单词</strong><em> </em>仅由小写字母组成。</p>

<p>如果某个单词在其中一个句子中恰好出现一次，在另一个句子中却 <strong>没有出现</strong> ，那么这个单词就是 <strong>不常见的</strong><em> </em>。</p>

<p>给你两个 <strong>句子</strong> <code>s1</code> 和 <code>s2</code> ，返回所有 <strong>不常用单词</strong> 的列表。返回列表中单词可以按 <strong>任意顺序</strong> 组织。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s1 = "this apple is sweet", s2 = "this apple is sour"
<strong>输出：</strong>["sweet","sour"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s1 = "apple apple", s2 = "banana"
<strong>输出：</strong>["banana"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length &lt;= 200</code></li>
	<li><code>s1</code> 和 <code>s2</code> 由小写英文字母和空格组成</li>
	<li><code>s1</code> 和 <code>s2</code> 都不含前导或尾随空格</li>
	<li><code>s1</code> 和 <code>s2</code> 中的所有单词间均由单个空格分隔</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 只在一句中出现一次、且另一句中不出现的单词。句子很短，合并计数后筛出频次为 $1$ 的词即可。
>
> 两句拆词后加到同一个计数器，值为 $1$ 的键即答案。

根据题目描述，只要单词出现一次，就符合题目要求。因此，我们用哈希表 $\textit{cnt}$ 记录所有单词以及出现的次数。

然后遍历哈希表，取出所有出现次数为 $1$ 的字符串即可。

时间复杂度 $O(m + n)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{s1}$ 和 $\textit{s2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A word is uncommon if it appears once across both sentences. The sentences are short, so a combined counter is enough.
>
> Split both sentences into one counter; keys with count $1$ are the answer.

According to the problem description, as long as a word appears once, it meets the requirements of the problem. Therefore, we use a hash table `cnt` to record all words and their occurrence counts.

Then we traverse the hash table, and take out all strings that appear only once.

The time complexity is $O(m + n)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the lengths of strings $\textit{s1}$ and $\textit{s2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子 s1 与 s2"]) --> A["按空格拆分两句单词并存入同一计数表 cnt"]
    A --> B["遍历哈希表 cnt 中的每个条目 (word, freq)"]
    B --> C{"freq == 1?"}
    C -->|"是"| D["将 word 加入结果列表 ans"]
    C -->|"否"| B
    D --> Z(["遍历结束，返回不常见单词列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[884 Uncommon Words from Two Sentences.js](./884%20Uncommon%20Words%20from%20Two%20Sentences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/uncommon-words-from-two-sentences/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[]}
 */
var uncommonFromSentences = function (s1, s2) {
    const cnt = new Map();
    for (const s of [...s1.split(' '), ...s2.split(' ')]) {
        cnt.set(s, (cnt.get(s) || 0) + 1);
    }
    const ans = [];
    for (const [s, v] of cnt.entries()) {
        if (v == 1) {
            ans.push(s);
        }
    }
    return ans;
};
```

### Go

> 源码：[884 Uncommon Words from Two Sentences.go](./884%20Uncommon%20Words%20from%20Two%20Sentences.go)

```go
// @desc see:https://leetcode.com/problems/uncommon-words-from-two-sentences/description/

func uncommonFromSentences(s1 string, s2 string) (ans []string) {
	cnt := map[string]int{}
	for _, s := range strings.Split(s1, " ") {
		cnt[s]++
	}
	for _, s := range strings.Split(s2, " ") {
		cnt[s]++
	}
	for s, v := range cnt {
		if v == 1 {
			ans = append(ans, s)
		}
	}
	return
}
```

### Rust

> 源码：[884 Uncommon Words from Two Sentences.rs](./884%20Uncommon%20Words%20from%20Two%20Sentences.rs)

```rust
// @desc see:https://leetcode.com/problems/uncommon-words-from-two-sentences/description/

use std::collections::HashMap;

impl Solution {
    pub fn uncommon_from_sentences(s1: String, s2: String) -> Vec<String> {
        let mut map = HashMap::new();
        for s in s1.split(' ') {
            map.insert(s, !map.contains_key(s));
        }
        for s in s2.split(' ') {
            map.insert(s, !map.contains_key(s));
        }
        let mut res = Vec::new();
        for (k, v) in map {
            if v {
                res.push(String::from(k));
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #884](https://leetcode.cn/problems/uncommon-words-from-two-sentences/description/) · [LeetCode #884](https://leetcode.com/problems/uncommon-words-from-two-sentences/description/)。
