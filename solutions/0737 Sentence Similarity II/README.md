# [737. 句子相似性 II (Sentence Similarity II) 🔒](https://leetcode.cn/problems/sentence-similarity-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/sentence-similarity-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sentence-similarity-ii/description/) | 源码：[JavaScript](./737%20Sentence%20Similarity%20II.js) · [Go](./737%20Sentence%20Similarity%20II.go) · [Rust](./737%20Sentence%20Similarity%20II.rs)

## 题目描述

<p>我们可以将一个句子表示为一个单词数组，例如，句子 <code>I am happy with leetcode"</code>可以表示为&nbsp;<code>arr = ["I","am",happy","with","leetcode"]</code></p>

<p>给定两个句子 <code>sentence1</code> 和 <code>sentence2</code> 分别表示为一个字符串数组，并给定一个字符串对 <code>similarPairs</code> ，其中&nbsp;<code>similarPairs[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示两个单词&nbsp;<code>x<sub>i</sub></code>&nbsp;和&nbsp;<code>y<sub>i</sub></code>&nbsp;是相似的。</p>

<p>如果 <code>sentence1</code> 和 <code>sentence2</code> 相似则返回 <code>true</code> ，如果不相似则返回 <code>false</code> 。</p>

<p>两个句子是相似的，如果:</p>

<ul>
	<li>它们具有 <strong>相同的长度</strong> (即相同的词数)</li>
	<li><code>sentence1[i]</code>&nbsp;和&nbsp;<code>sentence2[i]</code>&nbsp;是相似的</li>
</ul>

<p>请注意，一个词总是与它自己相似，也请注意，相似关系是可传递的。例如，如果单词 <code>a</code> 和 <code>b</code> 是相似的，单词&nbsp;<code>b</code> 和 <code>c</code> 也是相似的，那么 <code>a</code> 和 <code>c</code> 也是 <strong>相似</strong> 的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> sentence1 = ["great","acting","skills"], sentence2 = ["fine","drama","talent"], similarPairs = [["great","good"],["fine","good"],["drama","acting"],["skills","talent"]]
<strong>输出:</strong> true
<strong>解释:</strong> 这两个句子长度相同，每个单词都相似。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> sentence1 = ["I","love","leetcode"], sentence2 = ["I","love","onepiece"], similarPairs = [["manga","onepiece"],["platform","anime"],["leetcode","platform"],["anime","manga"]]
<strong>输出:</strong> true
<strong>解释:</strong> "leetcode" --&gt; "platform" --&gt; "anime" --&gt; "manga" --&gt; "onepiece".
因为“leetcode”和“onepiece”相似，而且前两个单词是相同的，所以这两句话是相似的。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> sentence1 = ["I","love","leetcode"], sentence2 = ["I","love","onepiece"], similarPairs = [["manga","hunterXhunter"],["platform","anime"],["leetcode","platform"],["anime","manga"]]
<strong>输出:</strong> false
<strong>解释: </strong>“leetcode”和“onepiece”不相似。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= sentence1.length, sentence2.length &lt;= 1000</code></li>
	<li><code>1 &lt;= sentence1[i].length, sentence2[i].length &lt;= 20</code></li>
	<li><code>sentence1[i]</code>&nbsp;和&nbsp;<code>sentence2[i]</code>&nbsp;只包含大小写英文字母</li>
	<li><code>0 &lt;= similarPairs.length &lt;= 2000</code></li>
	<li><code>similarPairs[i].length == 2</code></li>
	<li><code>1 &lt;= x<sub>i</sub>.length, y<sub>i</sub>.length &lt;= 20</code></li>
	<li><code>x<sub>i</sub></code>&nbsp;和&nbsp;<code>y<sub>i</sub></code>&nbsp;只含英文字母</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与「句子相似性」不同，相似关系可传递。直接存边对不够，需要知道两词是否落在同一连通分量。词数由相似对规模限制，并查集合适。
>
> 先给出现过的词编号，相似对做一次合并。比较句子时，相同词通过；否则两者都必须出现在并查集中且根相同。
>
> 长度不同直接失败。查找带路径压缩，总时间与词数及句长近线性。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Unlike Sentence Similarity I, similarity is transitive. Pair lookup is not enough; we need connected components. Union-find on the words in $\textit{similarPairs}$ fits.
>
> Assign ids, union each pair, then compare sentences: equal words pass; otherwise both must be known and share a root.
>
> Unequal lengths fail immediately. Path compression keeps the cost nearly linear.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两句子与相似词对"]) --> A{"两句子长度相等?"}
    A -->|"否"| B(["返回 false"])
    A -->|"是"| C["为词编号并用并查集合并所有相似对"]
    C --> D["逐位比较两词 w1 与 w2"]
    D --> E{"w1 等于 w2 或并查集同根?"}
    E -->|"否"| B
    E -->|"是"| F(["全部位置连通则返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[737 Sentence Similarity II.js](./737%20Sentence%20Similarity%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sentence-similarity-ii/description/
 */

/**
 * @param {string[]} sentence1
 * @param {string[]} sentence2
 * @param {string[][]} similarPairs
 * @return {boolean}
 */
var areSentencesSimilarTwo = function(sentence1, sentence2, similarPairs) {
  if (sentence1.length !== sentence2.length) {
    return false;
  }

  const graph = new Map();
  for (const [word1, word2] of similarPairs) {
    if (!graph.has(word1)) graph.set(word1, new Set());
    if (!graph.has(word2)) graph.set(word2, new Set());
    graph.get(word1).add(word2);
    graph.get(word2).add(word1);
  }

  for (let i = 0; i < sentence1.length; i++) {
    if (!areSimilar(sentence1[i], sentence2[i])) {
      return false;
    }
  }

  return true;

  function areSimilar(start, target) {
    if (start === target) return true;
    const visited = new Set();
    const queue = [start];
    visited.add(start);

    while (queue.length) {
      const word = queue.shift();
      for (const neighbor of graph.get(word) || []) {
        if (neighbor === target) return true;
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    return false;
  }
};
```

### Go

> 源码：[737 Sentence Similarity II.go](./737%20Sentence%20Similarity%20II.go)

```go
// @desc see:https://leetcode.com/problems/sentence-similarity-ii/description/

var p []int

func areSentencesSimilarTwo(sentence1 []string, sentence2 []string, similarPairs [][]string) bool {
	if len(sentence1) != len(sentence2) {
		return false
	}
	n := len(similarPairs)
	p = make([]int, (n<<1)+10)
	for i := 0; i < len(p); i++ {
		p[i] = i
	}
	words := make(map[string]int)
	idx := 1
	for _, e := range similarPairs {
		a, b := e[0], e[1]
		if words[a] == 0 {
			words[a] = idx
			idx++
		}
		if words[b] == 0 {
			words[b] = idx
			idx++
		}
		p[find(words[a])] = find(words[b])
	}
	for i := 0; i < len(sentence1); i++ {
		if sentence1[i] == sentence2[i] {
			continue
		}
		if words[sentence1[i]] == 0 || words[sentence2[i]] == 0 || find(words[sentence1[i]]) != find(words[sentence2[i]]) {
			return false
		}
	}
	return true
}

func find(x int) int {
	if p[x] != x {
		p[x] = find(p[x])
	}
	return p[x]
}
```

### Rust

> 源码：[737 Sentence Similarity II.rs](./737%20Sentence%20Similarity%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/sentence-similarity-ii/description/

use std::collections::HashMap;

struct UnionFind {
    parent: Vec<usize>,
    n: usize,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        let parent = (0..n).collect();
        UnionFind { parent, n }
    }

    fn find(&mut self, i: usize) -> usize {
        let j = self.parent[i];
        if i == j {
            j
        } else {
            let k = self.find(j);
            self.parent[i] = k;
            k
        }
    }

    fn union(&mut self, i: usize, j: usize) {
        let i = self.find(i);
        let j = self.find(j);
        if i != j {
            self.parent[i] = j;
            self.n -= 1;
        }
    }
}

impl Solution {
    pub fn are_sentences_similar_two(
        words1: Vec<String>,
        words2: Vec<String>,
        pairs: Vec<Vec<String>>,
    ) -> bool {
        if words1.len() != words2.len() {
            return false;
        }
        let mut id: HashMap<String, usize> = HashMap::new();
        for w in &words1 {
            id.insert(w.to_string(), 0);
        }
        for w in &words2 {
            id.insert(w.to_string(), 0);
        }
        for pair in &pairs {
            id.insert(pair[0].to_string(), 0);
            id.insert(pair[1].to_string(), 0);
        }
        for (i, (_, v)) in id.iter_mut().enumerate() {
            *v = i;
        }
        let n = id.len();
        let mut uf = UnionFind::new(n);
        for pair in &pairs {
            uf.union(id[&pair[0]], id[&pair[1]]);
        }
        for (w1, w2) in words1.into_iter().zip(words2.into_iter()) {
            if uf.find(id[&w1]) != uf.find(id[&w2]) {
                return false;
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #737](https://leetcode.cn/problems/sentence-similarity-ii/description/) · [LeetCode #737](https://leetcode.com/problems/sentence-similarity-ii/description/)。
