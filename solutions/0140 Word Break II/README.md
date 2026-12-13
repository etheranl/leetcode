# [140. 单词拆分 II (Word Break II)](https://leetcode.cn/problems/word-break-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`记忆化`、`数组`、`哈希表`、`字符串`、`动态规划`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/word-break-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-break-ii/description/) | 源码：[JavaScript](./140%20Word%20Break%20II.js) · [Go](./140%20Word%20Break%20II.go) · [Rust](./140%20Word%20Break%20II.rs)

## 题目描述

<p>给定一个字符串 <code>s</code> 和一个字符串字典<meta charset="UTF-8" />&nbsp;<code>wordDict</code>&nbsp;，在字符串<meta charset="UTF-8" />&nbsp;<code>s</code>&nbsp;中增加空格来构建一个句子，使得句子中所有的单词都在词典中。<strong>以任意顺序</strong> 返回所有这些可能的句子。</p>

<p><strong>注意：</strong>词典中的同一个单词可能在分段中被重复使用多次。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入:</strong>s = "catsanddog", wordDict = ["cat","cats","and","sand","dog"]
<strong>输出:</strong>["cats and dog","cat sand dog"]
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入:</strong>s = "pineapplepenapple", wordDict = ["apple","pen","applepen","pine","pineapple"]
<strong>输出:</strong>["pine apple pen apple","pineapple pen apple","pine applepen apple"]
<strong>解释:</strong> 注意你可以重复使用字典中的单词。
</pre>

<p><strong class="example">示例&nbsp;3：</strong></p>

<pre>
<strong>输入:</strong>s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
<strong>输出:</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 20</code></li>
	<li><code>1 &lt;= wordDict.length &lt;= 1000</code></li>
	<li><code>1 &lt;= wordDict[i].length &lt;= 10</code></li>
	<li><code>s</code>&nbsp;和&nbsp;<code>wordDict[i]</code>&nbsp;仅有小写英文字母组成</li>
	<li><code>wordDict</code>&nbsp;中所有字符串都 <strong>不同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：前缀树 + DFS

> **思考**
>
> 不但要能拆，还要列出全部句子。 $|s|\le 20$，方案数有限。把词插入前缀树后，从当前后缀枚举下一个词结束位置，命中则递归剩余部分，把词序列拼成句子。树用于快速判断前缀是否成词。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must list every sentence, not only decide feasibility. $|s|\le 20$, so the number of partitions is manageable. After inserting words into a trie, try every next word ending in the current suffix; on a hit, recurse on the rest and join the pieces. The trie tests prefixes quickly.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与词典 wordDict"]) --> A["词典入 Set(或建 Trie) 并初始化记忆表 memo"]
    A --> B["调用递归 build(start)"]
    B --> C{"start 到达末尾或已命中 memo?"}
    C -->|"命中"| D(["返回空串列表或缓存结果"])
    C -->|"未命中"| E["枚举结束位置 end 检验 s[start..end) 是否成词"]
    E --> F["成词则递归 build(end) 并拼接句子供记忆"]
    F --> Z(["返回所有合法句子列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[140 Word Break II.js](./140%20Word%20Break%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-break-ii/description/
 */

/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {string[]}
 */
var wordBreak = function (s, wordDict) {
  const words = new Set(wordDict), memo = new Map();
  const build = (start) => {
    if (start === s.length) return [''];
    if (memo.has(start)) return memo.get(start);
    const sentences = [];
    for (let end = start + 1; end <= s.length; end++) {
      const word = s.slice(start, end);
      if (!words.has(word)) continue;
      for (const rest of build(end)) sentences.push(rest ? word + ' ' + rest : word);
    }
    memo.set(start, sentences);
    return sentences;
  };
  return build(0);
};
```

### Go

> 源码：[140 Word Break II.go](./140%20Word%20Break%20II.go)

```go
// @desc see:https://leetcode.com/problems/word-break-ii/description/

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
func (this *Trie) search(word string) bool {
	node := this
	for _, c := range word {
		c -= 'a'
		if node.children[c] == nil {
			return false
		}
		node = node.children[c]
	}
	return node.isEnd
}

func wordBreak(s string, wordDict []string) []string {
	trie := newTrie()
	for _, w := range wordDict {
		trie.insert(w)
	}
	var dfs func(string) [][]string
	dfs = func(s string) [][]string {
		res := [][]string{}
		if len(s) == 0 {
			res = append(res, []string{})
			return res
		}
		for i := 1; i <= len(s); i++ {
			if trie.search(s[:i]) {
				for _, v := range dfs(s[i:]) {
					v = append([]string{s[:i]}, v...)
					res = append(res, v)
				}
			}
		}
		return res
	}
	res := dfs(s)
	ans := []string{}
	for _, v := range res {
		ans = append(ans, strings.Join(v, " "))
	}
	return ans
}
```

### Rust

> 源码：[140 Word Break II.rs](./140%20Word%20Break%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/word-break-ii/description/

use std::str;

#[derive(Default)]
struct Node {
    children: [Option<Box<Self>>; 26],
    has_value: bool,
}

impl Solution {
    fn word_break_helper(s: &[u8], graph: &[Vec<usize>], i: usize, base: &mut Vec<usize>, result: &mut Vec<String>) {
        if i == s.len() {
            let mut item = String::with_capacity(s.len() + base.len() - 1);

            item.push_str(str::from_utf8(&s[..base[0]]).unwrap());

            for (start, end) in base.iter().zip(&base[1..]) {
                item.push(' ');
                item.push_str(str::from_utf8(&s[*start..*end]).unwrap());
            }

            result.push(item);
        } else {
            for &next in &graph[i] {
                base.push(next);

                Self::word_break_helper(s, graph, next, base, result);

                base.pop();
            }
        }
    }

    pub fn word_break(s: String, word_dict: Vec<String>) -> Vec<String> {
        let s = s.into_bytes();
        let mut root = Node::default();

        for word in word_dict {
            let mut node = &mut root;

            for c in word.bytes() {
                node = node.children[usize::from(c - b'a')].get_or_insert_with(Box::default);
            }

            node.has_value = true;
        }

        let mut graph = vec![Vec::new(); s.len()];

        for i in (0..s.len()).rev() {
            let mut trie_node = &root;

            for (j, c) in s.iter().enumerate().skip(i) {
                if let Some(child) = trie_node.children[usize::from(c - b'a')].as_deref() {
                    if child.has_value && graph.get(j + 1).is_none_or(|next| !next.is_empty()) {
                        graph[i].push(j + 1);
                    }

                    trie_node = child;
                } else {
                    break;
                }
            }
        }

        let mut result = Vec::new();

        Self::word_break_helper(&s, &graph, 0, &mut Vec::new(), &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #140](https://leetcode.cn/problems/word-break-ii/description/) · [LeetCode #140](https://leetcode.com/problems/word-break-ii/description/)。
