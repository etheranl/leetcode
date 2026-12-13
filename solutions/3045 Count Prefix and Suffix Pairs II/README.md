# [3045. 统计前后缀下标对 II (Count Prefix and Suffix Pairs II)](https://leetcode.cn/problems/count-prefix-and-suffix-pairs-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`、`字符串匹配`、`哈希函数`、`滚动哈希`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/count-prefix-and-suffix-pairs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/description/) | 源码：[JavaScript](./3045%20Count%20Prefix%20and%20Suffix%20Pairs%20II.js) · [Go](./3045%20Count%20Prefix%20and%20Suffix%20Pairs%20II.go) · [Rust](./3045%20Count%20Prefix%20and%20Suffix%20Pairs%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串数组 <code>words</code> 。</p>

<p>定义一个 <strong>布尔 </strong>函数 <code>isPrefixAndSuffix</code> ，它接受两个字符串参数 <code>str1</code> 和 <code>str2</code> ：</p>

<ul>
	<li>当 <code>str1</code> 同时是 <code>str2</code> 的前缀（<span data-keyword="string-prefix">prefix</span>）和后缀（<span data-keyword="string-suffix">suffix</span>）时，<code>isPrefixAndSuffix(str1, str2)</code> 返回 <code>true</code>，否则返回 <code>false</code>。</li>
</ul>

<p>例如，<code>isPrefixAndSuffix("aba", "ababa")</code> 返回 <code>true</code>，因为 <code>"aba"</code> 既是 <code>"ababa"</code> 的前缀，也是 <code>"ababa"</code> 的后缀，但是 <code>isPrefixAndSuffix("abc", "abcd")</code> 返回<code> false</code>。</p>

<p>以整数形式，返回满足 <code>i &lt; j</code> 且 <code>isPrefixAndSuffix(words[i], words[j])</code> 为 <code>true</code> 的下标对 <code>(i, j)</code> 的<strong> 数量 </strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["a","aba","ababa","aa"]
<strong>输出：</strong>4
<strong>解释：</strong>在本示例中，计数的下标对包括：
i = 0 且 j = 1 ，因为 isPrefixAndSuffix("a", "aba") 为 true 。
i = 0 且 j = 2 ，因为 isPrefixAndSuffix("a", "ababa") 为 true 。
i = 0 且 j = 3 ，因为 isPrefixAndSuffix("a", "aa") 为 true 。
i = 1 且 j = 2 ，因为 isPrefixAndSuffix("aba", "ababa") 为 true 。
因此，答案是 4 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["pa","papa","ma","mama"]
<strong>输出：</strong>2
<strong>解释：</strong>在本示例中，计数的下标对包括：
i = 0 且 j = 1 ，因为 isPrefixAndSuffix("pa", "papa") 为 true 。
i = 2 且 j = 3 ，因为 isPrefixAndSuffix("ma", "mama") 为 true 。
因此，答案是 2 。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["abab","ab"]
<strong>输出：</strong>0
<strong>解释：</strong>在本示例中，唯一有效的下标对是 i = 0 且 j = 1 ，但是 isPrefixAndSuffix("abab", "ab") 为 false 。
因此，答案是 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
	<li>所有 <code>words[i]</code> 的长度之和不超过 <code>5 * 10<sup>5</sup></code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：字典树

> **思考**
>
> $n$ 与总长升至 $10^5$ 量级，I 的双重枚举不可用，必须采用 I 中的字典树思路。
>
> 将 $(s[i], s[m-1-i])$ 作为边，按输入顺序插入；路径上已有结点的计数正是当前串作为更早串的前缀后缀对的个数。
>
> 走到末尾后再把该结点计数加一，保证只统计 $i<j$。

我们可以把字符串数组中的每个字符串 $s$ 当作一个字符对的列表，其中每个字符对 $(s[i], s[m - i - 1])$ 表示字符串 $s$ 的前缀和后缀的第 $i$ 个字符对。

我们可以使用字典树来存储所有的字符对，然后对于每个字符串 $s$，我们在字典树中查找所有的字符对 $(s[i], s[m - i - 1])$，并将其计数加到答案中。

时间复杂度 $O(nm)$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别为 $\textit{words}$ 的长度和字符串的最大长度。

## Solution Explanation (English)

### Solution 1: Trie

> **Thinking**
>
> $n$ and the total length reach $10^5$, so part I’s double loop is gone and the trie from its second method is required.
>
> Pairs $(s[i], s[m-1-i])$ are the edges. Inserting in input order, the counts already on the path are earlier strings for which the current one is a prefix and a suffix.
>
> We increment the terminal node afterwards so that only pairs with $i<j$ are counted.

We can treat each string $s$ in the string array as a list of character pairs, where each character pair $(s[i], s[m - i - 1])$ represents the $i$th character pair of the prefix and suffix of string $s$.

We can use a trie to store all the character pairs, and then for each string $s$, we search for all the character pairs $(s[i], s[m - i - 1])$ in the trie, and add their counts to the answer.

The time complexity is $O(nm)$, and the space complexity is $O(nm)$, where $n$ and $m$ are the lengths of $\textit{words}$ and the maximum length of the strings, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["初始化字典树根节点, 计数 ans = 0"]
    A --> B["顺序遍历每个字符串 s (长度为 m)"]
    B --> C["按 i = 0..m-1 生成首尾字符对 (s[i], s[m-1-i])"]
    C --> D["沿字符对在字典树向下移动, 累加节点 cnt 至 ans"]
    D --> E["到达 s 末尾节点, 将该节点 cnt 加 1"]
    E --> F{"还有下一个字符串?"}
    F -->|"是"| B
    F -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3045 Count Prefix and Suffix Pairs II.js](./3045%20Count%20Prefix%20and%20Suffix%20Pairs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/description/
 */

class Node {
    children = new Map();
    cnt = 0;
}
/**
 * @param {string[]} words
 * @return {number}
 */
function countPrefixSuffixPairs(words) {
    let ans = 0;
    const trie = new Node();
    for (const s of words){
        let node = trie;
        const m = s.length;
        for(let i = 0; i < m; ++i){
            const p = s.charCodeAt(i) * 32 + s.charCodeAt(m - i - 1);
            if (!node.children.has(p)) {
                node.children.set(p, new Node());
            }
            node = node.children.get(p);
            ans += node.cnt;
        }
        ++node.cnt;
    }
    return ans;
}
```

### Go

> 源码：[3045 Count Prefix and Suffix Pairs II.go](./3045%20Count%20Prefix%20and%20Suffix%20Pairs%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/description/

type Node struct {
	children map[int]*Node
	cnt      int
}

func countPrefixSuffixPairs(words []string) (ans int64) {
	trie := &Node{children: make(map[int]*Node)}
	for _, s := range words {
		node := trie
		m := len(s)
		for i := 0; i < m; i++ {
			p := int(s[i])*32 + int(s[m-i-1])
			if _, ok := node.children[p]; !ok {
				node.children[p] = &Node{children: make(map[int]*Node)}
			}
			node = node.children[p]
			ans += int64(node.cnt)
		}
		node.cnt++
	}
	return
}
```

### Rust

> 源码：[3045 Count Prefix and Suffix Pairs II.rs](./3045%20Count%20Prefix%20and%20Suffix%20Pairs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/description/

use std::collections::HashMap;

#[derive(Default)]
struct TrieNode {
    children: HashMap<(u8, u8), usize>,
    cnt: i64,
}

impl Solution {
    pub fn count_prefix_suffix_pairs(words: Vec<String>) -> i64 {
        let mut nodes = vec![TrieNode::default()];
        let mut ans = 0i64;
        for s in words {
            let b = s.as_bytes();
            let m = b.len();
            let mut cur = 0usize;
            for i in 0..m {
                let key = (b[i], b[m - 1 - i]);
                let nxt = if let Some(&id) = nodes[cur].children.get(&key) {
                    id
                } else {
                    let id = nodes.len();
                    nodes.push(TrieNode::default());
                    nodes[cur].children.insert(key, id);
                    id
                };
                cur = nxt;
                ans += nodes[cur].cnt;
            }
            nodes[cur].cnt += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3045](https://leetcode.cn/problems/count-prefix-and-suffix-pairs-ii/description/) · [LeetCode #3045](https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/description/)。
