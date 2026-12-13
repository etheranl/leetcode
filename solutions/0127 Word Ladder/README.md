# [127. 单词接龙 (Word Ladder)](https://leetcode.cn/problems/word-ladder/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`哈希表`、`字符串`、`双向搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/word-ladder/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-ladder/description/) | 源码：[JavaScript](./127%20Word%20Ladder.js) · [Go](./127%20Word%20Ladder.go) · [Rust](./127%20Word%20Ladder.rs)

## 题目描述

<p>字典&nbsp;<code>wordList</code> 中从单词 <code>beginWord</code><em>&nbsp;</em>到&nbsp;<code>endWord</code> 的 <strong>转换序列 </strong>是一个按下述规格形成的序列<meta charset="UTF-8" />&nbsp;<code>beginWord -&gt; s<sub>1</sub>&nbsp;-&gt; s<sub>2</sub>&nbsp;-&gt; ... -&gt; s<sub>k</sub></code>：</p>

<ul>
	<li>每一对相邻的单词只差一个字母。</li>
	<li><meta charset="UTF-8" />&nbsp;对于&nbsp;<code>1 &lt;= i &lt;= k</code>&nbsp;时，每个<meta charset="UTF-8" />&nbsp;<code>s<sub>i</sub></code>&nbsp;都在<meta charset="UTF-8" />&nbsp;<code>wordList</code>&nbsp;中。注意， <code>beginWord</code><em>&nbsp;</em>不需要在<meta charset="UTF-8" />&nbsp;<code>wordList</code>&nbsp;中。<meta charset="UTF-8" /></li>
	<li><code>s<sub>k</sub>&nbsp;== endWord</code></li>
</ul>

<p>给你两个单词<em> </em><code>beginWord</code><em>&nbsp;</em>和 <code>endWord</code> 和一个字典 <code>wordList</code> ，返回 <em>从&nbsp;<code>beginWord</code> 到&nbsp;<code>endWord</code> 的 <strong>最短转换序列</strong> 中的 <strong>单词数目</strong></em> 。如果不存在这样的转换序列，返回 <code>0</code> 。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
<strong>输出：</strong>5
<strong>解释：</strong>一个最短转换序列是 "hit" -&gt; "hot" -&gt; "dot" -&gt; "dog" -&gt; "cog", 返回它的长度 5。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
<strong>输出：</strong>0
<strong>解释：</strong>endWord "cog" 不在字典中，所以无法进行转换。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= beginWord.length &lt;= 10</code></li>
	<li><code>endWord.length == beginWord.length</code></li>
	<li><code>1 &lt;= wordList.length &lt;= 5000</code></li>
	<li><code>wordList[i].length == beginWord.length</code></li>
	<li><code>beginWord</code>、<code>endWord</code> 和 <code>wordList[i]</code> 由小写英文字母组成</li>
	<li><code>beginWord != endWord</code></li>
	<li><code>wordList</code> 中的所有字符串 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 求最短变换长度，每次只改一个字母且必须在词表中。词表可达 $5000$、词长 $10$，枚举全部路径不可行。无权图的最短路用 BFS：对当前词的每个位置试 $26$ 个字母，命中词表则入队并删除，避免重复入队。

BFS 最小步数模型。本题可以用朴素 BFS，也可以用双向 BFS 优化搜索空间，从而提升效率。

双向 BFS 是 BFS 常见的一个优化方法，主要实现思路如下：

1. 创建两个队列 q1, q2 分别用于“起点 -> 终点”、“终点 -> 起点”两个方向的搜索；
2. 创建两个哈希表 m1, m2 分别记录访问过的节点以及对应的扩展次数（步数）；
3. 每次搜索时，优先选择元素数量较少的队列进行搜索扩展，如果在扩展过程中，搜索到另一个方向已经访问过的节点，说明找到了最短路径；
4. 只要其中一个队列为空，说明当前方向的搜索已经进行不下去了，说明起点到终点不连通，无需继续搜索。

```python
while q1 and q2:
    if len(q1) <= len(q2):
        # 优先选择较少元素的队列进行扩展
        extend(m1, m2, q1)
    else:
        extend(m2, m1, q2)

def extend(m1, m2, q):
    # 新一轮扩展
    for _ in range(len(q)):
        p = q.popleft()
        step = m1[p]
        for t in next(p):
            if t in m1:
                # 此前已经访问过
                continue
            if t in m2:
                # 另一个方向已经搜索过，说明找到了一条最短的连通路径
                return step + 1 + m2[t]
            q.append(t)
            m1[t] = step + 1
```

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Find the shortest transformation; each step changes one letter and must stay in the word list. With up to $5000$ words of length $10$, enumerating paths is impossible. Unweighted shortest paths are BFS: try $26$ letters at each position, enqueue hits, and remove them from the set so they are not visited twice.

BFS minimum step model. This problem can be solved with naive BFS, or it can be optimized with bidirectional BFS to reduce the search space and improve efficiency.

Bidirectional BFS is a common optimization method for BFS, with the main implementation ideas as follows:

1. Create two queues, q1 and q2, for "start -> end" and "end -> start" search directions, respectively.
2. Create two hash maps, m1 and m2, to record the visited nodes and their corresponding expansion times (steps).
3. During each search, prioritize the queue with fewer elements for search expansion. If a node visited from the other direction is found during the expansion, it means the shortest path has been found.
4. If one of the queues is empty, it means that the search in the current direction cannot continue, indicating that the start and end points are not connected, and there is no need to continue the search.

```python
while q1 and q2:
    if len(q1) <= len(q2):
        # Prioritize the queue with fewer elements for expansion
        extend(m1, m2, q1)
    else:
        extend(m2, m1, q2)

def extend(m1, m2, q):
    # New round of expansion
    for _ in range(len(q)):
        p = q.popleft()
        step = m1[p]
        for t in next(p):
            if t in m1:
                # Already visited before
                continue
            if t in m2:
                # The other direction has been searched, indicating that a shortest path has been found
                return step + 1 + m2[t]
            q.append(t)
            m1[t] = step + 1
```

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 beginWord, endWord 与词表"]) --> A["词表入 Set 若不含 endWord 则返回 0"]
    A --> B["beginWord 入队并置步数 steps = 1"]
    B --> C["枚举队中词每位替换为 'a' 到 'z'"]
    C --> D{"新词等于 endWord?"}
    D -->|"是"| Z(["返回 steps + 1"])
    D -->|"否"| E{"新词存在于 Set?"}
    E -->|"是"| F["新词入队并从 Set 删除防重"]
    E -->|"否"| C
    F --> C
    C -->|"本层结束且队列空"| G(["返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[127 Word Ladder.js](./127%20Word%20Ladder.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-ladder/description/
 */

/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {number}
 */
var ladderLength = function (beginWord, endWord, wordList) {
  const words = new Set(wordList);
  if (!words.has(endWord)) return 0;
  let level = [beginWord], steps = 1;
  while (level.length) {
    const next = [];
    for (const word of level) {
      if (word === endWord) return steps;
      const chars = word.split('');
      for (let i = 0; i < chars.length; i++) {
        const original = chars[i];
        for (let c = 97; c <= 122; c++) {
          chars[i] = String.fromCharCode(c);
          const candidate = chars.join('');
          if (words.has(candidate)) {
            words.delete(candidate);
            next.push(candidate);
          }
        }
        chars[i] = original;
      }
    }
    level = next;
    steps++;
  }
  return 0;
};
```

### Go

> 源码：[127 Word Ladder.go](./127%20Word%20Ladder.go)

```go
// @desc see:https://leetcode.com/problems/word-ladder/description/

func ladderLength(beginWord string, endWord string, wordList []string) int {
	words := make(map[string]bool)
	for _, word := range wordList {
		words[word] = true
	}
	q := []string{beginWord}
	ans := 1
	for len(q) > 0 {
		ans++
		for i := len(q); i > 0; i-- {
			s := q[0]
			q = q[1:]
			chars := []byte(s)
			for j := 0; j < len(chars); j++ {
				ch := chars[j]
				for k := 'a'; k <= 'z'; k++ {
					chars[j] = byte(k)
					t := string(chars)
					if !words[t] {
						continue
					}
					if t == endWord {
						return ans
					}
					q = append(q, t)
					words[t] = false
				}
				chars[j] = ch
			}
		}
	}
	return 0
}
```

### Rust

> 源码：[127 Word Ladder.rs](./127%20Word%20Ladder.rs)

```rust
// @desc see:https://leetcode.com/problems/word-ladder/description/

use std::collections::hash_map::Entry;
use std::collections::{HashMap, HashSet, VecDeque};
use std::iter;

impl Solution {
    pub fn ladder_length(begin_word: String, end_word: String, word_list: Vec<String>) -> i32 {
        let mut graph = HashMap::new();

        // Build graph.

        for word in word_list.iter().map(String::as_bytes) {
            for i in 0..word.len() {
                let key = (&word[..i], &word[i + 1..]);

                match graph.entry(key) {
                    Entry::Vacant(entry) => {
                        entry.insert(vec![word]);
                    }
                    Entry::Occupied(entry) => {
                        entry.into_mut().push(word);
                    }
                }
            }
        }

        // BFS.

        let mut queue = iter::once(begin_word.as_bytes()).collect::<VecDeque<_>>();
        let mut visited = iter::once(begin_word.as_bytes()).collect::<HashSet<_>>();
        let mut length = 1;

        loop {
            for _ in 0..queue.len() {
                let current = queue.pop_front().unwrap();

                if current == end_word.as_bytes() {
                    return length;
                }

                for i in 0..current.len() {
                    if let Some(nexts) = graph.get(&(&current[..i], &current[i + 1..])) {
                        for next in nexts {
                            if visited.insert(next) {
                                queue.push_back(next);
                            }
                        }
                    }
                }
            }

            if queue.is_empty() {
                break;
            }

            length += 1;
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #127](https://leetcode.cn/problems/word-ladder/description/) · [LeetCode #127](https://leetcode.com/problems/word-ladder/description/)。
