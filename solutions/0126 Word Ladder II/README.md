# [126. 单词接龙 II (Word Ladder II)](https://leetcode.cn/problems/word-ladder-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`哈希表`、`字符串`、`回溯`、`双向搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/word-ladder-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-ladder-ii/description/) | 源码：[JavaScript](./126%20Word%20Ladder%20II.js) · [Go](./126%20Word%20Ladder%20II.go) · [Rust](./126%20Word%20Ladder%20II.rs)

## 题目描述

<p>按字典&nbsp;<code>wordList</code> 完成从单词 <code>beginWord</code> 到单词 <code>endWord</code> 转化，一个表示此过程的 <strong>转换序列</strong> 是形式上像 <code>beginWord -&gt; s<sub>1</sub> -&gt; s<sub>2</sub> -&gt; ... -&gt; s<sub>k</sub></code> 这样的单词序列，并满足：</p>

<div class="original__bRMd">
<div>
<ul>
	<li>每对相邻的单词之间仅有单个字母不同。</li>
	<li>转换过程中的每个单词 <code>s<sub>i</sub></code>（<code>1 &lt;= i &lt;= k</code>）必须是字典&nbsp;<code>wordList</code> 中的单词。注意，<code>beginWord</code> 不必是字典 <code>wordList</code> 中的单词。</li>
	<li><code>s<sub>k</sub> == endWord</code></li>
</ul>

<p>给你两个单词 <code>beginWord</code> 和 <code>endWord</code> ，以及一个字典 <code>wordList</code> 。请你找出并返回所有从 <code>beginWord</code> 到 <code>endWord</code> 的 <strong>最短转换序列</strong> ，如果不存在这样的转换序列，返回一个空列表。每个序列都应该以单词列表<em> </em><code>[beginWord, s<sub>1</sub>, s<sub>2</sub>, ..., s<sub>k</sub>]</code> 的形式返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
<strong>输出：</strong>[["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]
<strong>解释：</strong>存在 2 种最短的转换序列：
"hit" -&gt; "hot" -&gt; "dot" -&gt; "dog" -&gt; "cog"
"hit" -&gt; "hot" -&gt; "lot" -&gt; "log" -&gt; "cog"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
<strong>输出：</strong>[]
<strong>解释：</strong>endWord "cog" 不在字典 wordList 中，所以不存在符合要求的转换序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= beginWord.length &lt;= 5</code></li>
	<li><code>endWord.length == beginWord.length</code></li>
	<li><code>1 &lt;= wordList.length &lt;= 500</code></li>
	<li><code>wordList[i].length == beginWord.length</code></li>
	<li><code>beginWord</code>、<code>endWord</code> 和 <code>wordList[i]</code> 由小写英文字母组成</li>
	<li><code>beginWord != endWord</code></li>
	<li><code>wordList</code> 中的所有单词 <strong>互不相同</strong></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 不但要最短变换序列，还要列出全部最短路径。单词最长 $5$，词表不超过 $500$，最短路层数有限，但路径条数可能很多。
>
> 单向 BFS 按层扩展，同时记下每个词的前驱集合：只有与当前层距离相等的边才收入，以保证路径最短。到达终点后，从终点沿前驱回溯即可还原所有最短序列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need every shortest transformation, not just the length. Words have length at most $5$ and the list at most $500$, so the BFS depth is small, but the number of paths can be large.
>
> Unidirectional BFS expands level by level and records each word's predecessors. Only edges that keep the current distance are stored, so every recorded path is shortest. After the end word is reached, walk the predecessor sets backward to list them all.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 beginWord, endWord 与词表"]) --> A["初始化词集 words 与前驱映射 parents"]
    A --> B["BFS 按层扩展并只记录最短层前驱边"]
    B --> C{"本层首次触达 endWord 或队列空?"}
    C -->|"队列空未达"| F(["返回空列表"])
    C -->|"继续下层"| B
    C -->|"已触达"| D["从 endWord 沿 parents 回溯还原路径"]
    D --> Z(["返回全部最短转换序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[126 Word Ladder II.js](./126%20Word%20Ladder%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-ladder-ii/description/
 */

/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {string[][]}
 */
var findLadders = function (beginWord, endWord, wordList) {
  const words = new Set(wordList);
  if (!words.has(endWord)) return [];
  const parents = new Map();
  let level = new Set([beginWord]), found = false;
  while (level.size && !found) {
    const next = new Set();
    for (const word of level) words.delete(word);
    for (const word of level) {
      const chars = word.split('');
      for (let i = 0; i < chars.length; i++) {
        const original = chars[i];
        for (let c = 97; c <= 122; c++) {
          chars[i] = String.fromCharCode(c);
          const candidate = chars.join('');
          if (!words.has(candidate)) continue;
          if (candidate === endWord) found = true;
          next.add(candidate);
          if (!parents.has(candidate)) parents.set(candidate, []);
          parents.get(candidate).push(word);
        }
        chars[i] = original;
      }
    }
    level = next;
  }
  if (!found) return [];
  const result = [], path = [endWord];
  const backtrack = (word) => {
    if (word === beginWord) {
      result.push(path.slice().reverse());
      return;
    }
    for (const parent of parents.get(word)) {
      path.push(parent);
      backtrack(parent);
      path.pop();
    }
  };
  backtrack(endWord);
  return result;
};
```

### Go

> 源码：[126 Word Ladder II.go](./126%20Word%20Ladder%20II.go)

```go
// @desc see:https://leetcode.com/problems/word-ladder-ii/description/

func findLadders(beginWord string, endWord string, wordList []string) [][]string {
	var ans [][]string
	words := make(map[string]bool)
	for _, word := range wordList {
		words[word] = true
	}
	if !words[endWord] {
		return ans
	}
	words[beginWord] = false
	dist := map[string]int{beginWord: 0}
	prev := map[string]map[string]bool{}
	q := []string{beginWord}
	found := false
	step := 0
	for len(q) > 0 && !found {
		step++
		for i := len(q); i > 0; i-- {
			p := q[0]
			q = q[1:]
			chars := []byte(p)
			for j := 0; j < len(chars); j++ {
				ch := chars[j]
				for k := 'a'; k <= 'z'; k++ {
					chars[j] = byte(k)
					t := string(chars)
					if v, ok := dist[t]; ok {
						if v == step {
							prev[t][p] = true
						}
					}
					if !words[t] {
						continue
					}
					if len(prev[t]) == 0 {
						prev[t] = make(map[string]bool)
					}
					prev[t][p] = true
					words[t] = false
					q = append(q, t)
					dist[t] = step
					if endWord == t {
						found = true
					}
				}
				chars[j] = ch
			}
		}
	}
	var dfs func(path []string, begin, cur string)
	dfs = func(path []string, begin, cur string) {
		if cur == beginWord {
			cp := make([]string, len(path))
			copy(cp, path)
			ans = append(ans, cp)
			return
		}
		for k := range prev[cur] {
			path = append([]string{k}, path...)
			dfs(path, beginWord, k)
			path = path[1:]
		}
	}
	if found {
		path := []string{endWord}
		dfs(path, beginWord, endWord)
	}
	return ans
}
```

### Rust

> 源码：[126 Word Ladder II.rs](./126%20Word%20Ladder%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/word-ladder-ii/description/

use std::collections::{HashMap, HashSet};
use std::{iter, mem};

type ConnectionKey<'a> = (&'a [u8], &'a [u8]);

impl Solution {
    fn build_connection_table(word_list: &[String]) -> HashMap<ConnectionKey<'_>, Vec<&[u8]>> {
        let mut connections = HashMap::<ConnectionKey, Vec<&[u8]>>::new();

        for word in word_list.iter().map(String::as_bytes) {
            for i in 0..word.len() {
                connections
                    .entry((&word[..i], &word[i + 1..]))
                    .and_modify(|words| words.push(word))
                    .or_insert_with(|| vec![word]);
            }
        }

        connections
    }

    fn build_connection_graph<'a>(
        begin_word: &'a [u8],
        end_word: &'a [u8],
        connections: &HashMap<ConnectionKey<'a>, Vec<&'a [u8]>>,
    ) -> HashMap<&'a [u8], Vec<&'a [u8]>> {
        let mut graph = HashMap::new();
        let mut forward_level = iter::once(begin_word).collect::<HashSet<_>>();
        let mut forward_visited = iter::once(begin_word).collect::<HashSet<_>>();
        let mut backward_level = iter::once(end_word).collect::<HashSet<_>>();
        let mut backward_visited = iter::once(end_word).collect::<HashSet<_>>();
        let mut temp_level = HashSet::new();

        loop {
            let mut connected = false;

            // Forward pass.

            for current in forward_level.drain() {
                let next_slots = graph.entry(current).or_insert_with(Vec::new);

                for i in 0..current.len() {
                    if let Some(nexts) = connections.get(&(&current[..i], &current[i + 1..])) {
                        for &next in nexts {
                            if backward_visited.contains(next) {
                                connected = true;
                            }

                            if !forward_visited.contains(next) {
                                next_slots.push(next);
                                temp_level.insert(next);
                            }
                        }
                    }
                }
            }

            if temp_level.is_empty() || connected {
                break;
            }

            forward_visited.extend(temp_level.iter().copied());

            mem::swap(&mut forward_level, &mut temp_level);

            // Backward pass.

            for current in backward_level.drain() {
                for i in 0..current.len() {
                    for &previous in &connections[&(&current[..i], &current[i + 1..])] {
                        if forward_visited.contains(previous) {
                            connected = true;
                        }

                        if !backward_visited.contains(previous) {
                            graph.entry(previous).or_insert_with(Vec::new).push(current);
                            temp_level.insert(previous);
                        }
                    }
                }
            }

            if temp_level.is_empty() || connected {
                break;
            }

            backward_visited.extend(temp_level.iter().copied());

            mem::swap(&mut backward_level, &mut temp_level);
        }

        graph
    }

    fn get_paths<'a>(
        begin_word: &'a [u8],
        end_word: &[u8],
        graph: &HashMap<&[u8], Vec<&'a [u8]>>,
        base: &mut Vec<&'a [u8]>,
        result: &mut Vec<Vec<String>>,
    ) {
        base.push(begin_word);

        if begin_word == end_word {
            result.push(
                base.iter()
                    .map(|component| String::from_utf8(component.to_vec()).unwrap())
                    .collect(),
            );
        } else if let Some(nexts) = graph.get(begin_word) {
            for next in nexts {
                Self::get_paths(next, end_word, graph, base, result);
            }
        }

        base.pop();
    }

    pub fn find_ladders(begin_word: String, end_word: String, word_list: Vec<String>) -> Vec<Vec<String>> {
        let mut result = Vec::new();

        if word_list.contains(&end_word) {
            let begin_word = begin_word.as_bytes();
            let end_word = end_word.as_bytes();
            let connections = Self::build_connection_table(&word_list);
            let graph = Self::build_connection_graph(begin_word, end_word, &connections);
            let mut base = Vec::new();

            Self::get_paths(begin_word, end_word, &graph, &mut base, &mut result);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #126](https://leetcode.cn/problems/word-ladder-ii/description/) · [LeetCode #126](https://leetcode.com/problems/word-ladder-ii/description/)。
