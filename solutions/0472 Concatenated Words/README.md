# [472. 连接词 (Concatenated Words)](https://leetcode.cn/problems/concatenated-words/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`字典树`、`数组`、`字符串`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/concatenated-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/concatenated-words/description/) | 源码：[JavaScript](./472%20Concatenated%20Words.js) · [Go](./472%20Concatenated%20Words.go) · [Rust](./472%20Concatenated%20Words.rs)

## 题目描述

<p>给你一个 <strong>不含重复 </strong>单词的字符串数组 <code>words</code> ，请你找出并返回 <code>words</code> 中的所有 <strong>连接词</strong> 。</p>

<p><strong>连接词</strong> 定义为：一个完全由给定数组中的至少两个较短单词（不一定是不同的两个单词）组成的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["cat","cats","catsdogcats","dog","dogcatsdog","hippopotamuses","rat","ratcatdogcat"]
<strong>输出：</strong>["catsdogcats","dogcatsdog","ratcatdogcat"]
<strong>解释：</strong>"catsdogcats" 由 "cats", "dog" 和 "cats" 组成; 
     "dogcatsdog" 由 "dog", "cats" 和 "dog" 组成; 
     "ratcatdogcat" 由 "rat", "cat", "dog" 和 "cat" 组成。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["cat","dog","catdog"]
<strong>输出：</strong>["catdog"]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 30</code></li>
	<li><code>words[i]</code>&nbsp;仅由小写英文字母组成。&nbsp;</li>
	<li><code>words</code>&nbsp;中的所有字符串都是 <strong>唯一</strong> 的。</li>
	<li><code>1 &lt;= sum(words[i].length) &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀树 + DFS

> **思考**
>
> 连接词由至少两个更短的词典单词拼成。对每个词枚举分割点并查集合， $n$ 与长度都会偏大。
>
> 按长度排序后，短词先入前缀树。当前词在树上 DFS：走到单词结尾就对后缀递归；整词能切完则是连接词，否则把自己插入树中。
>
> 连接词不再插入，因为更长的词总可以拆到更短的原子词。空串是递归成功的出口。

判断一个单词是不是连接词，需要判断这个单词是否完全由至少两个给定数组中的更短的非空单词（可以重复）组成。判断更短的单词是否在给定数组中，可以使用字典树实现。

首先将 $\textit{words}$ 按照字符串的长度递增的顺序排序，排序后可以确保当遍历到任意单词时，比该单词短的单词一定都已经遍历过，因此可以根据已经遍历过的全部单词判断当前单词是不是连接词。

在将 $\textit{words}$ 排序之后，遍历 $\textit{words}$，跳过空字符串，对于每个非空单词，判断该单词是不是连接词，如果是连接词则将该单词加入结果数组，如果不是连接词则将该单词加入字典树。

判断一个单词是不是连接词的做法是在字典树中深度优先搜索。从该单词的第一个字符（即下标 $0$ 处的字符）开始，在字典树中依次搜索每个字符对应的结点，可能有以下几种情况：

- 如果一个字符对应的结点是单词的结尾，则找到了一个更短的单词，从该字符的后一个字符开始搜索下一个更短的单词；
- 如果一个字符对应的结点在字典树中不存在，则当前的搜索结果失败，回到上一个单词的结尾继续搜索。

如果找到一个更短的单词且这个更短的单词的最后一个字符是当前单词的最后一个字符，则当前单词是连接词。由于数组 $\textit{words}$ 中没有重复的单词，因此在判断一个单词是不是连接词时，该单词一定没有加入字典树，由此可以确保判断连接词的条件成立。

说明：由于一个连接词由多个更短的非空单词组成，如果存在一个较长的连接词的组成部分之一是一个较短的连接词，则一定可以将这个较短的连接词换成多个更短的非空单词，因此**不需要将连接词加入字典树**。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A concatenated word is at least two shorter dictionary words. Trying every split and a set lookup grows with both $n$ and length.
>
> Sort by length and insert shorter words into a trie first. DFS the current word on the trie: at an end-of-word node recurse on the suffix; if the whole word splits, it is concatenated, otherwise insert it.
>
> Concatenated words stay out of the trie, since a longer word can always fall back to atomic pieces. The empty suffix is the success base case.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["建立词典集合 dict 并遍历每个单词 word"]
    A --> B["建布尔数组 dp[0..n] 且置 dp[0] = true"]
    B --> C["枚举结束位置 i 与切分起点 j 小于 i"]
    C --> D{"dp[j] 为真 且 子串 s[j..i] 在词典中?"}
    D -->|"是"| E["置 dp[i] = true（且整词不直接匹配自身）"]
    D -->|"否"| C
    E -->|"dp[n] 为真"| F["将连接词加入结果集"]
    F --> A
    A -->|"遍历完成"| Z(["返回所有连接词"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[472 Concatenated Words.js](./472%20Concatenated%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/concatenated-words/description/
 */

/**
 * @param {string[]} words
 * @return {string[]}
 */
var findAllConcatenatedWordsInADict = function (words) {
  const dict = new Set(words), result = [];
  const canForm = (word) => {
    const n = word.length, dp = new Array(n + 1).fill(false);
    dp[0] = true;
    for (let i = 1; i <= n; i++) {
      for (let j = i === n ? 1 : 0; j < i; j++) {
        if (dp[j] && dict.has(word.slice(j, i))) {
          dp[i] = true;
          break;
        }
      }
    }
    return dp[n];
  };
  for (const word of words) if (word && canForm(word)) result.push(word);
  return result;
};
```

### Go

> 源码：[472 Concatenated Words.go](./472%20Concatenated%20Words.go)

```go
// @desc see:https://leetcode.com/problems/concatenated-words/description/

type Trie struct {
	children [26]*Trie
	isEnd    bool
}

func newTrie() *Trie {
	return &Trie{}
}
func (this *Trie) insert(word string) {
	node := this
	for _, c := range word {
		c -= 'a'
		if node.children[c] == nil {
			node.children[c] = newTrie()
		}
		node = node.children[c]
	}
	node.isEnd = true
}

func findAllConcatenatedWordsInADict(words []string) (ans []string) {
	sort.Slice(words, func(i, j int) bool { return len(words[i]) < len(words[j]) })
	trie := newTrie()
	var dfs func(string) bool
	dfs = func(w string) bool {
		if w == "" {
			return true
		}
		node := trie
		for i, c := range w {
			c -= 'a'
			if node.children[c] == nil {
				return false
			}
			node = node.children[c]
			if node.isEnd && dfs(w[i+1:]) {
				return true
			}
		}
		return false
	}
	for _, w := range words {
		if dfs(w) {
			ans = append(ans, w)
		} else {
			trie.insert(w)
		}
	}
	return
}
```

### Rust

> 源码：[472 Concatenated Words.rs](./472%20Concatenated%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/concatenated-words/description/

#[derive(Default)]
struct Node {
    has_value: bool,
    children: [Option<Box<Self>>; 26],
}

impl Solution {
    fn trie_contains_word(mut root: &Node, word: &[u8]) -> bool {
        for c in word {
            if let Some(child) = root.children[usize::from(c - b'a')].as_deref() {
                root = child;
            } else {
                return false;
            }
        }

        root.has_value
    }

    fn is_concatenated_word(root: &Node, word: &[u8], cache: &mut Vec<bool>) -> bool {
        if word.len() < 2 {
            false
        } else {
            cache.reserve(word.len() + 1);
            cache.push(true);

            for end in 1..=word.len() {
                cache.push(
                    cache[..end]
                        .iter()
                        .enumerate()
                        .any(|(start, &value)| value && Self::trie_contains_word(root, &word[start..end])),
                );
            }

            let result = *cache.last().unwrap();

            cache.clear();

            result
        }
    }

    fn trie_insert(mut root: &mut Node, word: &[u8]) {
        for c in word {
            root = root.children[usize::from(c - b'a')].get_or_insert_with(Box::default);
        }

        root.has_value = true;
    }

    pub fn find_all_concatenated_words_in_a_dict(words: Vec<String>) -> Vec<String> {
        let mut words = words;

        words.sort_by_key(String::len);

        let mut trie = Node::default();
        let mut cache = Vec::new();

        words.retain(|word| {
            let result = Self::is_concatenated_word(&trie, word.as_bytes(), &mut cache);

            Self::trie_insert(&mut trie, word.as_bytes());

            result
        });

        words
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #472](https://leetcode.cn/problems/concatenated-words/description/) · [LeetCode #472](https://leetcode.com/problems/concatenated-words/description/)。
