# [1258. 近义词句子 (Synonymous Sentences) 🔒](https://leetcode.cn/problems/synonymous-sentences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`哈希表`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/synonymous-sentences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/synonymous-sentences/description/) | 源码：[JavaScript](./1258%20Synonymous%20Sentences.js) · [Go](./1258%20Synonymous%20Sentences.go) · [Rust](./1258%20Synonymous%20Sentences.rs)

## 题目描述

<p>给你一个近义词表&nbsp;<code>synonyms</code> 和一个句子&nbsp;<code>text</code>&nbsp;，&nbsp;<code>synonyms</code> 表中是一些近义词对 ，你可以将句子&nbsp;<code>text</code> 中每个单词用它的近义词来替换。</p>

<p>请你找出所有用近义词替换后的句子，按&nbsp;<strong>字典序排序</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：
</strong>synonyms = [[&quot;happy&quot;,&quot;joy&quot;],[&quot;sad&quot;,&quot;sorrow&quot;],[&quot;joy&quot;,&quot;cheerful&quot;]],
text = &quot;I am happy today but was sad yesterday&quot;
<strong>输出：
</strong>[&quot;I am cheerful today but was sad yesterday&quot;,
&quot;I am cheerful today but was sorrow yesterday&quot;,
&quot;I am happy today but was sad yesterday&quot;,
&quot;I am happy today but was sorrow yesterday&quot;,
&quot;I am joy today but was sad yesterday&quot;,
&quot;I am joy today but was sorrow yesterday&quot;]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;=&nbsp;synonyms.length &lt;= 10</code></li>
	<li><code>synonyms[i].length == 2</code></li>
	<li><code>synonyms[0] != synonyms[1]</code></li>
	<li>所有单词仅包含英文字母，且长度最多为&nbsp;<code>10</code> 。</li>
	<li><code>text</code>&nbsp;最多包含&nbsp;<code>10</code> 个单词，且单词间用单个空格分隔开。</li>
</ul>

## 解题思路（中文）

### 方法一：并查集 + DFS

> **思考**
>
> 近义词可传递，同义类是连通分量。单词与近义词均很少，先用并查集合并，再按根收集并按字典序排好。
>
> 生成句子时对每个词位：不在任何类中则原样留下，否则枚举该类所有词继续 DFS。连通分量给出可替换集合，DFS 按位置展开笛卡尔积。

我们可以发现，题目中的近义词是可以传递的，即如果 `a` 和 `b` 是近义词，`b` 和 `c` 是近义词，那么 `a` 和 `c` 也是近义词。因此，我们可以用并查集找出近义词的连通分量，每个连通分量中的单词都是近义词，并且按字典序从小到大排列。

接下来，我们将字符串 `text` 按空格分割成单词数组 `sentence`，对于每个单词 `sentence[i]`，如果它是近义词，那么我们就将它替换成连通分量中的所有单词，否则不替换。这样，我们就可以得到所有的句子。这可以通过 DFS 搜索实现。

我们设计一个函数 $\textit{dfs}(i)$，表示从 `sentence` 的第 $i$ 个单词开始，将其替换成连通分量中的所有单词，然后递归地处理后面的单词。

如果 $i$ 大于等于 `sentence` 的长度，那么说明我们已经处理完了所有的单词，此时将当前的句子加入答案数组中。否则，如果 `sentence[i]` 不是近义词，那么我们不替换它，直接将它加入当前的句子中，然后递归地处理后面的单词。否则，我们将 `sentence[i]` 替换成连通分量中的所有单词，同样递归地处理后面的单词。

最后，返回答案数组即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是单词的数量。

## Solution Explanation (English)

### Solution 1: Union-Find + DFS

> **Thinking**
>
> Synonymy is transitive, so classes are components. There are few words and pairs: union-find merges them, then we group by root and sort lexicographically.
>
> When building a sentence, a word outside every class stays; otherwise we DFS over every word in its class. Components supply the replacements; DFS expands the Cartesian product by position.

We can notice that the synonyms in the problem are transitive, i.e., if `a` and `b` are synonyms, and `b` and `c` are synonyms, then `a` and `c` are also synonyms. Therefore, we can use a union-find set to find the connected components of synonyms, where all the words in each connected component are synonyms and are sorted in lexicographical order.

Next, we split the string `text` into a word array `sentence` by spaces. For each word `sentence[i]`, if it is a synonym, we replace it with all the words in the connected component, otherwise, we do not replace it. In this way, we can get all the sentences. This can be implemented by DFS search.

We design a function $\textit{dfs}(i)$, which represents starting from the $i$th word of `sentence`, replacing it with all the words in the connected component, and then recursively processing the following words.

If $i$ is greater than or equal to the length of `sentence`, it means that we have processed all the words, and at this time, we add the current sentence to the answer array. Otherwise, if `sentence[i]` is not a synonym, we do not replace it, directly add it to the current sentence, and then recursively process the following words. Otherwise, we replace `sentence[i]` with all the words in the connected component, and also recursively process the following words.

Finally, return the answer array.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入近义词对 synonyms 与句子 text"]) --> A["用并查集合并近义词连通分量"]
    A --> B["收集各分量词表并按字典序升序排列"]
    B --> C["按空格拆分 text 并逐词位 DFS 展开"]
    C --> D{"当前词所属近义类存在?"}
    D -->|"是"| E["依次替换为该类所有有序近义词继续递归"]
    D -->|"否"| F["保留原词并递归下一词位"]
    E --> Z(["收集所有组合句子并有序返回"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1258 Synonymous Sentences.js](./1258%20Synonymous%20Sentences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/synonymous-sentences/description/
 */

/**
 * @param {string[][]} synonyms
 * @param {string} text
 * @return {string[]}
 */
var generateSentences = function(synonyms, text) {
  const graph = new Map();

  for (const [word1, word2] of synonyms) {
    if (!graph.has(word1)) graph.set(word1, []);
    if (!graph.has(word2)) graph.set(word2, []);
    graph.get(word1).push(word2);
    graph.get(word2).push(word1);
  }

  const words = text.split(' ');
  const allCombinations = [];
  backtrack(0, []);
  return allCombinations.sort();

  function findSynonyms(word) {
    if (!graph.has(word)) return [word];

    const visited = new Set();
    const queue = [word];
    const synonymGroup = [];

    while (queue.length > 0) {
      const current = queue.shift();
      if (visited.has(current)) continue;

      visited.add(current);
      synonymGroup.push(current);

      for (const neighbor of graph.get(current)) {
        if (!visited.has(neighbor)) {
          queue.push(neighbor);
        }
      }
    }

    return synonymGroup.sort();
  }

  function backtrack(index, currentSentence) {
    if (index === words.length) {
      allCombinations.push(currentSentence.join(' '));
      return;
    }

    const synonyms = findSynonyms(words[index]);
    for (const synonym of synonyms) {
      currentSentence.push(synonym);
      backtrack(index + 1, currentSentence);
      currentSentence.pop();
    }
  }
};
```

### Go

> 源码：[1258 Synonymous Sentences.go](./1258%20Synonymous%20Sentences.go)

```go
// @desc see:https://leetcode.com/problems/synonymous-sentences/description/

type unionFind struct {
	p, size []int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	return &unionFind{p, size}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) {
	pa, pb := uf.find(a), uf.find(b)
	if pa != pb {
		if uf.size[pa] > uf.size[pb] {
			uf.p[pb] = pa
			uf.size[pa] += uf.size[pb]
		} else {
			uf.p[pa] = pb
			uf.size[pb] += uf.size[pa]
		}
	}
}

func generateSentences(synonyms [][]string, text string) (ans []string) {
	ss := map[string]bool{}
	for _, pairs := range synonyms {
		ss[pairs[0]] = true
		ss[pairs[1]] = true
	}
	words := []string{}
	for w := range ss {
		words = append(words, w)
	}
	d := map[string]int{}
	for i, w := range words {
		d[w] = i
	}
	uf := newUnionFind(len(words))
	for _, pairs := range synonyms {
		uf.union(d[pairs[0]], d[pairs[1]])
	}
	g := make([][]int, len(words))
	for i := range g {
		g[uf.find(i)] = append(g[uf.find(i)], i)
	}
	for i := range g {
		sort.Slice(g[i], func(a, b int) bool { return words[g[i][a]] < words[g[i][b]] })
	}
	t := []string{}
	sentences := strings.Split(text, " ")
	var dfs func(int)
	dfs = func(i int) {
		if i >= len(sentences) {
			ans = append(ans, strings.Join(t, " "))
			return
		}
		if _, ok := ss[sentences[i]]; !ok {
			t = append(t, sentences[i])
			dfs(i + 1)
			t = t[:len(t)-1]
			return
		} else {
			for _, j := range g[uf.find(d[sentences[i]])] {
				t = append(t, words[j])
				dfs(i + 1)
				t = t[:len(t)-1]
			}
		}
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[1258 Synonymous Sentences.rs](./1258%20Synonymous%20Sentences.rs)

```rust
// @desc see:https://leetcode.com/problems/synonymous-sentences/description/

use std::collections::BTreeSet;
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

    fn union(&mut self, mut i: usize, mut j: usize) {
        i = self.find(i);
        j = self.find(j);
        if i != j {
            self.parent[i] = j;
        }
    }

    fn groups(&mut self) -> HashMap<usize, Vec<usize>> {
        let mut hm: HashMap<usize, Vec<usize>> = HashMap::new();
        for i in 0..self.n {
            let j = self.find(i);
            hm.entry(j).or_default().push(i);
        }
        hm
    }
}

impl Solution {
    pub fn generate_sentences(synonyms: Vec<Vec<String>>, text: String) -> Vec<String> {
        let mut bts: BTreeSet<String> = BTreeSet::new();
        for ss in &synonyms {
            bts.insert(ss[0].to_string());
            bts.insert(ss[1].to_string());
        }
        for s in text.split_whitespace() {
            bts.insert(s.to_string());
        }
        let n = bts.len();
        let mut uf = UnionFind::new(n);
        let mut words = vec![];
        let mut ids: HashMap<String, usize> = HashMap::new();
        for (i, s) in bts.iter().enumerate() {
            words.push(s.to_string());
            ids.insert(s.to_string(), i);
        }
        for ss in synonyms {
            uf.union(ids[&ss[0]], ids[&ss[1]]);
        }
        let all_groups = uf.groups();
        let mut groups: Vec<Vec<usize>> = vec![];
        for s in text.split_whitespace() {
            let wid = ids[s];
            let gid = uf.find(wid);
            let group = all_groups[&gid].to_vec();
            groups.push(group);
        }
        let m = groups.len();
        let mut res = vec![];
        let mut cur = vec![];
        Self::dfs(0, &mut cur, &mut res, &groups, &words, m);
        res
    }

    fn dfs(
        start: usize,
        cur: &mut Vec<usize>,
        all: &mut Vec<String>,
        groups: &[Vec<usize>],
        words: &[String],
        m: usize,
    ) {
        if start == m {
            let ss: Vec<String> = cur.iter().map(|&i| words[i].to_string()).collect();
            all.push(ss.join(" "));
        } else {
            for &i in &groups[start] {
                cur.push(i);
                Self::dfs(start + 1, cur, all, groups, words, m);
                cur.pop();
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1258](https://leetcode.cn/problems/synonymous-sentences/description/) · [LeetCode #1258](https://leetcode.com/problems/synonymous-sentences/description/)。
