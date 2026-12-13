# [2416. 字符串的前缀分数和 (Sum of Prefix Scores of Strings)](https://leetcode.cn/problems/sum-of-prefix-scores-of-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-prefix-scores-of-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-prefix-scores-of-strings/description/) | 源码：[JavaScript](./2416%20Sum%20of%20Prefix%20Scores%20of%20Strings.js) · [Go](./2416%20Sum%20of%20Prefix%20Scores%20of%20Strings.go) · [Rust](./2416%20Sum%20of%20Prefix%20Scores%20of%20Strings.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的数组 <code>words</code> ，该数组由 <strong>非空</strong> 字符串组成。</p>

<p>定义字符串 <code>term</code> 的 <strong>分数</strong> 等于以 <code>term</code> 作为 <strong>前缀</strong> 的 <code>words[i]</code> 的数目。</p>

<ul>
	<li>例如，如果 <code>words = ["a", "ab", "abc", "cab"]</code> ，那么 <code>"ab"</code> 的分数是 <code>2</code> ，因为 <code>"ab"</code> 是 <code>"ab"</code> 和 <code>"abc"</code> 的一个前缀。</li>
</ul>

<p>返回一个长度为<em> </em><code>n</code> 的数组<em> </em><code>answer</code><em> </em>，其中<em> </em><code>answer[i]</code><em> </em>是<em>&nbsp;</em><code>words[i]</code> 的每个非空前缀的分数 <strong>总和</strong> <em>。</em></p>

<p><strong>注意：</strong>字符串视作它自身的一个前缀。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["abc","ab","bc","b"]
<strong>输出：</strong>[5,4,3,2]
<strong>解释：</strong>对应每个字符串的答案如下：
- "abc" 有 3 个前缀："a"、"ab" 和 "abc" 。
- 2 个字符串的前缀为 "a" ，2 个字符串的前缀为 "ab" ，1 个字符串的前缀为 "abc" 。
总计 answer[0] = 2 + 2 + 1 = 5 。
- "ab" 有 2 个前缀："a" 和 "ab" 。
- 2 个字符串的前缀为 "a" ，2 个字符串的前缀为 "ab" 。
总计 answer[1] = 2 + 2 = 4 。
- "bc" 有 2 个前缀："b" 和 "bc" 。
- 2 个字符串的前缀为 "b" ，1 个字符串的前缀为 "bc" 。 
总计 answer[2] = 2 + 1 = 3 。
- "b" 有 1 个前缀："b"。
- 2 个字符串的前缀为 "b" 。
总计 answer[3] = 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["abcd"]
<strong>输出：</strong>[4]
<strong>解释：</strong>
"abcd" 有 4 个前缀 "a"、"ab"、"abc" 和 "abcd"。
每个前缀的分数都是 1 ，总计 answer[0] = 1 + 1 + 1 + 1 = 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 1000</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 每个单词的得分是其所有前缀在数组中出现次数之和。若对每个前缀扫描全部单词， $L \le 10^6$ 时偏慢。同一前缀被多个单词共享，适合压到一棵树上计数。
>
> 把全部单词插入前缀树，途经节点的 $\textit{cnt}$ 加一。再对每个单词沿路径累加 $\textit{cnt}$，即为该词的前缀得分。总时间与所有字符数成正比。

我们可以用前缀树来维护所有字符串的前缀以及每个前缀出现的次数。

定义前缀树节点结构体 `Trie`，包含两个属性：

- `children`：长度为 26 的数组，用于存储当前节点的子节点。
- $\textit{cnt}$：当前节点的出现次数。

定义前缀树的两个方法：

- `insert`：插入一个字符串，将其前缀插入前缀树。
- `search`：搜索一个字符串，返回其前缀的出现次数。

我们遍历所有字符串，将每个字符串插入前缀树中。然后再遍历所有字符串，对每个字符串调用 `search` 方法，累加每个前缀的出现次数即可。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 是所有字符串的总长度。

## Solution Explanation (English)

### Solution 1: Prefix Tree

> **Thinking**
>
> A word's score is the sum of occurrence counts of all its prefixes. Scanning every word for every prefix is heavy when the total length reaches $10^6$. Shared prefixes belong on a trie.
>
> Insert every word, incrementing $\textit{cnt}$ on each node. Then walk each word again and sum $\textit{cnt}$. Time is linear in the total number of characters.

We can use a prefix tree to maintain all prefixes of the strings and count the occurrences of each prefix.

Define the prefix tree node structure `Trie`, which includes two properties:

- `children`: An array of length 26 used to store the current node's children.
- $\textit{cnt}$: The occurrence count of the current node.

Define two methods for the prefix tree:

- `insert`: Inserts a string, adding its prefixes into the prefix tree.
- `search`: Searches for a string and returns the occurrence count of its prefixes.

We traverse all strings, inserting each string into the prefix tree. Then we traverse all strings again, calling the `search` method for each string and summing up the occurrence counts of each prefix.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the total length of all strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["构建 Trie 字典树，将所有单词逐字符插入"]
    A --> B["插入路径上每个 Trie 节点的计数 cnt 自增 1"]
    B --> C["再次遍历每个单词，沿 Trie 路径向下查找"]
    C --> D["累加沿途节点的前缀出现次数 cnt"]
    D --> E{"所有单词是否统计完毕?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回各单词前缀分数和数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2416 Sum of Prefix Scores of Strings.js](./2416%20Sum%20of%20Prefix%20Scores%20of%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-prefix-scores-of-strings/description/
 */

class Trie {
    constructor() {
        this.children = {};
        this.cnt = 0;
    }

    insert(w) {
        let node = this;
        for (const c of w) {
            if (!node.children[c]) {
                node.children[c] = new Trie();
            }
            node = node.children[c];
            node.cnt++;
        }
    }

    search(w) {
        let node = this;
        let ans = 0;
        for (const c of w) {
            if (!node.children[c]) {
                return ans;
            }
            node = node.children[c];
            ans += node.cnt;
        }
        return ans;
    }
}

/**
 * @param {string[]} words
 * @return {number[]}
 */
var sumPrefixScores = function (words) {
    const trie = new Trie();
    for (const w of words) {
        trie.insert(w);
    }
    return words.map(w => trie.search(w));
};
```

### Go

> 源码：[2416 Sum of Prefix Scores of Strings.go](./2416%20Sum%20of%20Prefix%20Scores%20of%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-prefix-scores-of-strings/description/

type Trie struct {
	children [26]*Trie
	cnt      int
}

func newTrie() *Trie {
	return &Trie{}
}
func (this *Trie) insert(w string) {
	node := this
	for _, c := range w {
		c -= 'a'
		if node.children[c] == nil {
			node.children[c] = newTrie()
		}
		node = node.children[c]
		node.cnt++
	}
}

func (this *Trie) search(word string) int {
	node := this
	ans := 0
	for _, c := range word {
		c -= 'a'
		if node.children[c] == nil {
			return ans
		}
		node = node.children[c]
		ans += node.cnt
	}
	return ans
}

func sumPrefixScores(words []string) []int {
	trie := newTrie()
	for _, w := range words {
		trie.insert(w)
	}
	ans := make([]int, len(words))
	for i, w := range words {
		ans[i] = trie.search(w)
	}
	return ans
}
```

### Rust

> 源码：[2416 Sum of Prefix Scores of Strings.rs](./2416%20Sum%20of%20Prefix%20Scores%20of%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-prefix-scores-of-strings/description/

struct Node {
    count: u32,
    children: [u32; 26],
}

impl Solution {
    pub fn sum_prefix_scores(words: Vec<String>) -> Vec<i32> {
        let mut allocator = Vec::<Node>::with_capacity(words.len() * 2);
        let mut allocator_len = 0;
        let mut root = [u32::MAX; 26];

        for word in &words {
            let mut node = &mut root;

            for c in word.bytes() {
                let c = usize::from(c - b'a');
                let mut child_index = node[c] as usize;

                if child_index < allocator_len {
                    allocator[child_index].count += 1;
                } else {
                    node[c] = allocator_len as _;
                    child_index = allocator_len;

                    allocator.push(Node {
                        count: 1,
                        children: [u32::MAX; 26],
                    });

                    allocator_len += 1;
                }

                node = &mut allocator[child_index].children;
            }
        }

        words
            .into_iter()
            .map(|word| {
                let mut count = 0;
                let mut node = &root;

                for c in word.into_bytes() {
                    let child = &allocator[node[usize::from(c) - usize::from(b'a')] as usize];

                    count += child.count;
                    node = &child.children;
                }

                count as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2416](https://leetcode.cn/problems/sum-of-prefix-scores-of-strings/description/) · [LeetCode #2416](https://leetcode.com/problems/sum-of-prefix-scores-of-strings/description/)。
