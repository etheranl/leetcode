# [2479. 两个不重叠子树的最大异或值 (Maximum XOR of Two Non-Overlapping Subtrees) 🔒](https://leetcode.cn/problems/maximum-xor-of-two-non-overlapping-subtrees/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`图`、`字典树`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-of-two-non-overlapping-subtrees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-of-two-non-overlapping-subtrees/description/) | 源码：[JavaScript](./2479%20Maximum%20XOR%20of%20Two%20Non-Overlapping%20Subtrees.js) · [Go](./2479%20Maximum%20XOR%20of%20Two%20Non-Overlapping%20Subtrees.go) · [Rust](./2479%20Maximum%20XOR%20of%20Two%20Non-Overlapping%20Subtrees.rs)

## 题目描述

<p>有一个无向树，有 <code>n</code> 个节点，节点标记为从 <code>0</code> 到 <code>n - 1</code>。给定整数 <code>n</code> 和一个长度为 <code>n - 1</code> 的 2 维整数数组 <code>edges</code>，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示在树中的节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间有一条边。树的根节点是标记为 <code>0</code> 的节点。</p>

<p data-group="1-1">每个节点都有一个相关联的 <strong>值</strong>。给定一个长度为 n 的数组 <code>values</code>，其中 <code>values[i]</code> 是第 <code>i</code> 个节点的&nbsp;<strong>值</strong>。</p>

<p>选择任意两个&nbsp;<strong>不重叠&nbsp;</strong>的子树。你的&nbsp;<strong>分数&nbsp;</strong>是这些子树中值的和的逐位异或。</p>

<p>返回<em>你能达到的最大分数</em>。<em>如果不可能找到两个不重叠的子树</em>，则返回 <code>0</code>。</p>

<p><strong>注意</strong>：</p>

<ul>
	<li>节点的&nbsp;<strong>子树&nbsp;</strong>是由该节点及其所有子节点组成的树。</li>
	<li>如果两个子树不共享&nbsp;<strong>任何公共&nbsp;</strong>节点，则它们是&nbsp;<strong>不重叠&nbsp;</strong>的。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/treemaxxor.png" style="width: 346px; height: 249px;" />
<pre>
<strong>输入:</strong> n = 6, edges = [[0,1],[0,2],[1,3],[1,4],[2,5]], values = [2,8,3,6,2,5]
<strong>输出:</strong> 24
<strong>解释:</strong> 节点 1 的子树的和值为 16，而节点 2 的子树的和值为 8，因此选择这些节点将得到 16 XOR 8 = 24 的分数。可以证明，这是我们能得到的最大可能分数。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/tree3drawio.png" style="width: 240px; height: 261px;" />
<pre>
<strong>输入:</strong> n = 3, edges = [[0,1],[1,2]], values = [4,6,1]
<strong>输出:</strong> 0
<strong>解释:</strong> 不可能选择两个不重叠的子树，所以我们只返回 0。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>values.length == n</code></li>
	<li><code>1 &lt;= values[i] &lt;= 10<sup>9</sup></code></li>
	<li>保证 <code>edges</code> 代表一个有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一：递归 + 0-1 前缀树

> **思考**
>
> 两棵不重叠子树权和的最大异或。 $n \le 5\times 10^4$，先 DFS 求出每棵子树和 $s[i]$。再按「先查后插」的欧拉序：查询当前子树与已完全访问、且与之不相交的子树之最大异或，回溯后再插入自己，保证不相交。
>
> 权和可达约 $10^{14}$，用 $48$ 位 $0$-$1$ 前缀树按位贪心取相反位。

我们先递归预处理出每个节点的子树和，记录在数组 $s$ 中。

然后使用 0-1 前缀树维护遍历过的子树和，可以方便快速查找下一个子树和与之前的子树和的最大异或值。

由于子树不能重叠，因此，我们先查询最大异或值，递归结束后，再将当前子树和插入到前缀树中。

时间复杂度 $O(n \log M)$。其中 $n$ 为节点个数，而 $M$ 为子树和的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Maximum XOR of two non-overlapping subtree sums; $n\le 5\times 10^4$. First DFS computes $s[i]$. A second walk queries the trie before inserting: the query sees only finished subtrees that do not overlap the current one; the current sum is inserted after the children return.
>
> Sums reach about $10^{14}$, so a $48$-bit binary trie greedy-picks the opposite bit.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与权值 values"]) --> A["首次 DFS 预处理所有节点的子树和 s[u]"]
    A --> B["二次 DFS 遍历节点 u 并初始化 0-1 前缀树"]
    B --> C["先用 s[u] 在 48 位前缀树中按位贪心求最大异或"]
    C --> D["递归访问 u 的所有子节点"]
    D --> E["回溯退出 u 后将 s[u] 插入 0-1 前缀树"]
    E -->|"保证子树不重叠"| B
    B -->|"遍历结束"| Z(["返回最大异或值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2479 Maximum XOR of Two Non-Overlapping Subtrees.js](./2479%20Maximum%20XOR%20of%20Two%20Non-Overlapping%20Subtrees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-of-two-non-overlapping-subtrees/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var maxXor = function(n, edges, values) {
  class TrieNode {
    constructor() {
      this.children = [null, null];
    }
  }

  const graph = Array(n).fill().map(() => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const subtreeSums = new Array(n);

  calculateSubtreeSum(0, -1);
  const root = new TrieNode();

  return Number(findMaxXor(0, -1, root));

  function calculateSubtreeSum(node, parent) {
    subtreeSums[node] = BigInt(values[node]);
    for (const child of graph[node]) {
      if (child !== parent) {
        subtreeSums[node] += calculateSubtreeSum(child, node);
      }
    }
    return subtreeSums[node];
  }

  function insert(root, value) {
    let current = root;
    for (let bit = 44; bit >= 0; bit--) {
      const bitValue = (value >> BigInt(bit)) & 1n;
      const index = Number(bitValue);
      if (!current.children[index]) {
        current.children[index] = new TrieNode();
      }
      current = current.children[index];
    }
  }

  function getMaxValue(root, currentValue) {
    if (!root.children[0] && !root.children[1]) {
      return 0n;
    }

    let result = 0n;
    let current = root;

    for (let bit = 44; bit >= 0; bit--) {
      const currentBit = (currentValue >> BigInt(bit)) & 1n;
      const wantedBit = 1n - currentBit;
      const wantedIndex = Number(wantedBit);
      const currentIndex = Number(currentBit);

      if (current.children[wantedIndex]) {
        result += 1n << BigInt(bit);
        current = current.children[wantedIndex];
      } else {
        current = current.children[currentIndex];
      }
    }

    return result;
  }

  function findMaxXor(node, parent, root) {
    let result = getMaxValue(root, subtreeSums[node]);

    for (const child of graph[node]) {
      if (child !== parent) {
        const childResult = findMaxXor(child, node, root);
        if (childResult > result) {
          result = childResult;
        }
      }
    }

    insert(root, subtreeSums[node]);
    return result;
  }
};
```

### Go

> 源码：[2479 Maximum XOR of Two Non-Overlapping Subtrees.go](./2479%20Maximum%20XOR%20of%20Two%20Non-Overlapping%20Subtrees.go)

```go
// @desc see:https://leetcode.com/problems/maximum-xor-of-two-non-overlapping-subtrees/description/

type Trie struct {
	children [2]*Trie
}

func newTrie() *Trie {
	return &Trie{}
}

func (this *Trie) insert(x int) {
	node := this
	for i := 47; i >= 0; i-- {
		v := (x >> i) & 1
		if node.children[v] == nil {
			node.children[v] = newTrie()
		}
		node = node.children[v]
	}
}

func (this *Trie) search(x int) int {
	node := this
	res := 0
	for i := 47; i >= 0; i-- {
		v := (x >> i) & 1
		if node == nil {
			return res
		}
		if node.children[v^1] != nil {
			res = res<<1 | 1
			node = node.children[v^1]
		} else {
			res <<= 1
			node = node.children[v]
		}
	}
	return res
}

func maxXor(n int, edges [][]int, values []int) int64 {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	s := make([]int, n)
	var dfs1 func(i, fa int) int
	dfs1 = func(i, fa int) int {
		t := values[i]
		for _, j := range g[i] {
			if j != fa {
				t += dfs1(j, i)
			}
		}
		s[i] = t
		return t
	}
	dfs1(0, -1)
	ans := 0
	tree := newTrie()
	var dfs2 func(i, fa int)
	dfs2 = func(i, fa int) {
		ans = max(ans, tree.search(s[i]))
		for _, j := range g[i] {
			if j != fa {
				dfs2(j, i)
			}
		}
		tree.insert(s[i])
	}
	dfs2(0, -1)
	return int64(ans)
}
```

### Rust

> 源码：[2479 Maximum XOR of Two Non-Overlapping Subtrees.rs](./2479%20Maximum%20XOR%20of%20Two%20Non-Overlapping%20Subtrees.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-xor-of-two-non-overlapping-subtrees/description/

impl Solution {
    pub fn max_xor(n: i32, edges: Vec<Vec<i32>>, values: Vec<i32>) -> i64 {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let a = e[0] as usize;
            let b = e[1] as usize;
            g[a].push(b);
            g[b].push(a);
        }

        let mut s = vec![0i64; n];
        fn dfs1(i: usize, fa: usize, g: &[Vec<usize>], values: &[i32], s: &mut [i64]) -> i64 {
            let mut t = values[i] as i64;
            for &j in &g[i] {
                if j != fa {
                    t += dfs1(j, i, g, values, s);
                }
            }
            s[i] = t;
            t
        }
        dfs1(0, usize::MAX, &g, &values, &mut s);

        struct Trie {
            nodes: Vec<[usize; 2]>,
        }
        impl Trie {
            fn new() -> Self {
                Self {
                    nodes: vec![[usize::MAX; 2]],
                }
            }
            fn insert(&mut self, x: i64) {
                let mut cur = 0usize;
                for i in (0..=47).rev() {
                    let v = ((x >> i) & 1) as usize;
                    if self.nodes[cur][v] == usize::MAX {
                        let next = self.nodes.len();
                        self.nodes.push([usize::MAX; 2]);
                        self.nodes[cur][v] = next;
                    }
                    cur = self.nodes[cur][v];
                }
            }
            fn search(&self, x: i64) -> i64 {
                if self.nodes.len() == 1 {
                    return 0;
                }
                let mut cur = 0usize;
                let mut res = 0i64;
                for i in (0..=47).rev() {
                    let v = ((x >> i) & 1) as usize;
                    if self.nodes[cur][v ^ 1] != usize::MAX {
                        res = (res << 1) | 1;
                        cur = self.nodes[cur][v ^ 1];
                    } else if self.nodes[cur][v] != usize::MAX {
                        res <<= 1;
                        cur = self.nodes[cur][v];
                    } else {
                        return res;
                    }
                }
                res
            }
        }

        let mut ans = 0i64;
        let mut tree = Trie::new();
        fn dfs2(
            i: usize,
            fa: usize,
            g: &[Vec<usize>],
            s: &[i64],
            tree: &mut Trie,
            ans: &mut i64,
        ) {
            *ans = (*ans).max(tree.search(s[i]));
            for &j in &g[i] {
                if j != fa {
                    dfs2(j, i, g, s, tree, ans);
                }
            }
            tree.insert(s[i]);
        }
        dfs2(0, usize::MAX, &g, &s, &mut tree, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2479](https://leetcode.cn/problems/maximum-xor-of-two-non-overlapping-subtrees/description/) · [LeetCode #2479](https://leetcode.com/problems/maximum-xor-of-two-non-overlapping-subtrees/description/)。
