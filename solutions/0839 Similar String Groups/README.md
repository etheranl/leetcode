# [839. 相似字符串组 (Similar String Groups)](https://leetcode.cn/problems/similar-string-groups/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/similar-string-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/similar-string-groups/description/) | 源码：[JavaScript](./839%20Similar%20String%20Groups.js) · [Go](./839%20Similar%20String%20Groups.go) · [Rust](./839%20Similar%20String%20Groups.rs)

## 题目描述

<p>如果交换字符串&nbsp;<code>X</code> 中的两个不同位置的字母，使得它和字符串&nbsp;<code>Y</code> 相等，那么称 <code>X</code> 和 <code>Y</code> 两个字符串相似。如果这两个字符串本身是相等的，那它们也是相似的。</p>

<p>例如，<code>"tars"</code> 和 <code>"rats"</code> 是相似的 (交换 <code>0</code> 与 <code>2</code> 的位置)；&nbsp;<code>"rats"</code> 和 <code>"arts"</code> 也是相似的，但是 <code>"star"</code> 不与 <code>"tars"</code>，<code>"rats"</code>，或 <code>"arts"</code> 相似。</p>

<p>总之，它们通过相似性形成了两个关联组：<code>{"tars", "rats", "arts"}</code> 和 <code>{"star"}</code>。注意，<code>"tars"</code> 和 <code>"arts"</code> 是在同一组中，即使它们并不相似。形式上，对每个组而言，要确定一个单词在组中，只需要这个词和该组中至少一个单词相似。</p>

<p>给你一个字符串列表 <code>strs</code>。列表中的每个字符串都是 <code>strs</code> 中其它所有字符串的一个字母异位词。请问 <code>strs</code> 中有多少个相似字符串组？</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>strs = ["tars","rats","arts","star"]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>strs = ["omv","ovm"]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= strs.length &lt;= 300</code></li>
	<li><code>1 &lt;= strs[i].length &lt;= 300</code></li>
	<li><code>strs[i]</code> 只包含小写字母。</li>
	<li><code>strs</code> 中的所有单词都具有相同的长度，且是彼此的字母异位词。</li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 相似（至多两个位置不同）具有传递性，组数即连通块个数。 $n\le 300$，两两比较并查集合并即可。
>
> 题目保证互为异位词，故只需数不同位置：不超过 $2$ 则连边。每次成功合并使块数减一，最后剩下的块数即答案。

我们可以枚举字符串列表中的任意两个字符串 $s$ 和 $t$，由于 $s$ 和 $t$ 是字母异位词，因此如果 $s$ 和 $t$ 的对应位置字符不同的数量不超过 $2$，那么 $s$ 和 $t$ 是相似的，我们就可以使用并查集将 $s$ 和 $t$ 合并，如果合并成功，那么相似字符串组的数量减少 $1$。

最终相似字符串组的数量就是并查集中连通分量的数量。

时间复杂度 $O(n^2(m + \alpha(n)))$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是字符串列表的长度和字符串的长度，而 $\alpha(n)$ 是 Ackermann 函数的反函数，可以看成是一个很小的常数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Similarity (at most two mismatched positions) is transitive, so the answer is the number of connected components. $n\le 300$ allows pairwise checks plus union-find.
>
> Strings are anagrams of each other, so we only count mismatches: at most two means an edge. Each successful union decreases the component count.

We can enumerate any two strings $s$ and $t$ in the list of strings. Since $s$ and $t$ are anagrams, if the number of differing characters at corresponding positions between $s$ and $t$ does not exceed $2$, then $s$ and $t$ are similar. We can use the union-find data structure to merge $s$ and $t$. If the merge is successful, the number of similar string groups decreases by $1$.

The final number of similar string groups is the number of connected components in the union-find structure.

The time complexity is $O(n^2(m + \alpha(n)))$, and the space complexity is $O(n)$, where $n$ and $m$ are the length of the list of strings and the length of the strings, respectively, and $\alpha(n)$ is the inverse Ackermann function, which can be considered a very small constant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 strs"]) --> A["初始化 n 元并查集，初始组数 ans = n"]
    A --> B["枚举每对字符串 (strs[i], strs[j])"]
    B --> C["逐位比对统计不同字符个数 diff"]
    C --> D{"diff ≤ 2 (满足相似)?"}
    D -->|"是"| E["合并 i 与 j，若成功合并则 ans - 1"]
    D -->|"否"| F["跳过继续下一对"]
    E --> G{"所有字符串对检查完毕?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回相似字符串组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[839 Similar String Groups.js](./839%20Similar%20String%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/similar-string-groups/description/
 */

class UnionFind {
    p;
    size;
    constructor(n){
        this.p = Array.from({
            length: n
        }, (_, i)=>i);
        this.size = Array(n).fill(1);
    }
    union(a, b) {
        const pa = this.find(a);
        const pb = this.find(b);
        if (pa === pb) {
            return false;
        }
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        return true;
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
}
/**
 * @param {string[]} strs
 * @return {number}
 */
function numSimilarGroups(strs) {
    const n = strs.length;
    const m = strs[0].length;
    const uf = new UnionFind(n);
    let cnt = n;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < i; ++j){
            let diff = 0;
            for(let k = 0; k < m; ++k){
                if (strs[i][k] !== strs[j][k]) {
                    diff++;
                }
            }
            if (diff <= 2 && uf.union(i, j)) {
                cnt--;
            }
        }
    }
    return cnt;
}
```

### Go

> 源码：[839 Similar String Groups.go](./839%20Similar%20String%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/similar-string-groups/description/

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

func (uf *unionFind) union(a, b int) bool {
	pa, pb := uf.find(a), uf.find(b)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	return true
}

func numSimilarGroups(strs []string) int {
	n := len(strs)
	uf := newUnionFind(n)
	for i, s := range strs {
		for j, t := range strs[:i] {
			diff := 0
			for k := range s {
				if s[k] != t[k] {
					diff++
				}
			}
			if diff <= 2 && uf.union(i, j) {
				n--
			}
		}
	}
	return n
}
```

### Rust

> 源码：[839 Similar String Groups.rs](./839%20Similar%20String%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/similar-string-groups/description/

use std::collections::VecDeque;

impl Solution {
    fn is_similar(s: &str, goal: &str) -> bool {
        let mut iter = s.bytes().zip(goal.bytes()).map(|(lhs, rhs)| lhs == rhs);

        while let Some(equal) = iter.next() {
            if !equal {
                loop {
                    if !iter.next().unwrap() {
                        return iter.all(|equal| equal);
                    }
                }
            }
        }

        true
    }

    pub fn num_similar_groups(strs: Vec<String>) -> i32 {
        let n = strs.len();
        let mut graph = vec![Vec::new(); n];

        for (i, lhs) in strs[..n - 1].iter().enumerate() {
            (i + 1..).zip(strs[i + 1..].iter()).for_each(|(j, rhs)| {
                if Self::is_similar(lhs, rhs) {
                    graph[i].push(j);
                    graph[j].push(i);
                }
            });
        }

        let mut result = 0;
        let mut queue = VecDeque::new();
        let mut visited = vec![false; n];

        for mut node in 0..n {
            if let visited_value @ false = &mut visited[node] {
                *visited_value = true;

                loop {
                    for &next in &graph[node] {
                        if let next_visited_value @ false = &mut visited[next] {
                            *next_visited_value = true;

                            queue.push_back(next);
                        }
                    }

                    if let Some(next_node) = queue.pop_front() {
                        node = next_node;
                    } else {
                        break;
                    }
                }

                result += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #839](https://leetcode.cn/problems/similar-string-groups/description/) · [LeetCode #839](https://leetcode.com/problems/similar-string-groups/description/)。
