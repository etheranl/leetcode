# [2242. 节点序列的最大得分 (Maximum Score of a Node Sequence)](https://leetcode.cn/problems/maximum-score-of-a-node-sequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-of-a-node-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-of-a-node-sequence/description/) | 源码：[JavaScript](./2242%20Maximum%20Score%20of%20a%20Node%20Sequence.js) · [Go](./2242%20Maximum%20Score%20of%20a%20Node%20Sequence.go) · [Rust](./2242%20Maximum%20Score%20of%20a%20Node%20Sequence.rs)

## 题目描述

<p>给你一个&nbsp;<code>n</code>&nbsp;个节点的&nbsp;<strong>无向图</strong>&nbsp;，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。</p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>scores</code>&nbsp;，其中&nbsp;<code>scores[i]</code>&nbsp;是第 <code>i</code>&nbsp;个节点的分数。同时给你一个二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;，表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条&nbsp;<strong>无向</strong>&nbsp;边。</p>

<p>一个合法的节点序列如果满足以下条件，我们称它是 <strong>合法的</strong>&nbsp;：</p>

<ul>
	<li>序列中每&nbsp;<b>相邻</b>&nbsp;节点之间有边相连。</li>
	<li>序列中没有节点出现超过一次。</li>
</ul>

<p>节点序列的分数定义为序列中节点分数之 <strong>和</strong> 。</p>

<p>请你返回一个长度为 <code>4</code>&nbsp;的合法节点序列的最大分数。如果不存在这样的序列，请你返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1new3.png" style="width: 290px; height: 215px;" /></p>

<pre>
<b>输入：</b>scores = [5,2,9,8,4], edges = [[0,1],[1,2],[2,3],[0,2],[1,3],[2,4]]
<b>输出：</b>24
<b>解释：</b>上图为输入的图，节点序列为 [0,1,2,3] 。
节点序列的分数为 5 + 2 + 9 + 8 = 24 。
观察可知，没有其他节点序列得分和超过 24 。
注意节点序列 [3,1,2,0] 和 [1,0,2,3] 也是合法的，且分数为 24 。
序列 [0,3,2,4] 不是合法的，因为没有边连接节点 0 和 3 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2.png" style="width: 333px; height: 151px;" /></p>

<pre>
<b>输入：</b>scores = [9,20,6,4,11,12], edges = [[0,3],[5,3],[2,4],[1,3]]
<b>输出：</b>-1
<b>解释：</b>上图为输入的图。
没有长度为 4 的合法序列，所以我们返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == scores.length</code></li>
	<li><code>4 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= scores[i] &lt;= 10<sup>8</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>不会有重边。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举中间边

> **思考**
>
> 要在树上选出四个两两相邻的不同点，使分值和最大。 $n \le 5\times 10^4$，枚举所有长为 $3$ 的路径过慢。四元组中间必是一条边 $(a,b)$，两端 $c$、 $d$ 分别是 $a$、 $b$ 的邻居，且四点互异。
>
> 每个点只需保留得分最高的三个邻居：枚举边时， $c$ 与 $d$ 各只有常数个候选，去掉与 $a$、 $b$ 冲突的即可。预处理 $O(n)$，枚举边 $O(m)$。

枚举中间边 $(a, b)$，假设与 $a$ 相邻的点为 $c$，与 $b$ 相邻的点为 $d$。对于相邻点，取分数最大的三个点进行枚举。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want four distinct consecutive vertices with maximum score sum. $n \le 5\times 10^4$ forbids listing every path of length $3$. The middle of the path is some edge $(a,b)$; the ends $c$ and $d$ are neighbors of $a$ and $b$ respectively, all distinct.
>
> Keep only the three highest-scoring neighbors of each vertex. Enumerating an edge then tries a constant number of $(c,d)$ pairs after dropping conflicts with $a$ and $b$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 scores 与 edges"]) --> A["建图并各点仅保留得分前三邻居"]
    A --> B["枚举中间边 (a, b)"]
    B --> C["两层枚举 a 邻居 c 与 b 邻居 d"]
    C --> D{"四点 a, b, c, d 互不相同?"}
    D -->|"是"| E["用四点得分和更新最大答案"]
    D -->|"否"| C
    E --> B
    B -->|"枚举结束"| Z(["返回最大得分或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2242 Maximum Score of a Node Sequence.js](./2242%20Maximum%20Score%20of%20a%20Node%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-of-a-node-sequence/description/
 */

/**
 * @param {number[]} scores
 * @param {number[][]} edges
 * @return {number}
 */
var maximumScore = function(scores, edges) {
  const n = scores.length;
  const graph = new Array(n).fill().map(() => []);

  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }

  for (let i = 0; i < n; i++) {
    graph[i].sort((a, b) => scores[b] - scores[a]);
    if (graph[i].length > 3) {
      graph[i] = graph[i].slice(0, 3);
    }
  }

  let result = -1;
  for (const [a, b] of edges) {
    for (const c of graph[a]) {
      if (c === b) continue;
      for (const d of graph[b]) {
        if (d === a || d === c) continue;
        result = Math.max(result, scores[a] + scores[b] + scores[c] + scores[d]);
      }
    }
  }

  return result;
};
```

### Go

> 源码：[2242 Maximum Score of a Node Sequence.go](./2242%20Maximum%20Score%20of%20a%20Node%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-of-a-node-sequence/description/

func numberOfRightTriangles(grid [][]int) (ans int64) {
	n := len(grid[0])
	colSum := make([]int, n)
	for j := 0; j < n; j++ {
		for _, row := range grid {
			colSum[j] += row[j]
		}
	}
	for _, row := range grid {
		rowSum := -1
		for _, x := range row {
			rowSum += x
		}
		for j, x := range row {
			if x == 1 {
				ans += int64(rowSum * (colSum[j] - 1))
			}
		}
	}
	return
}
```

### Rust

> 源码：[2242 Maximum Score of a Node Sequence.rs](./2242%20Maximum%20Score%20of%20a%20Node%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-of-a-node-sequence/description/

impl Solution {
    fn insert_neighbor((scores, neighbors): &mut ([u32; 3], [u16; 3]), score: u32, neighbor: u16) {
        if score > scores[2] {
            let mut i = 2;

            while i != 0 {
                let next_i = i - 1;

                if score > scores[next_i] {
                    scores[i] = scores[next_i];
                    neighbors[i] = neighbors[next_i];
                    i = next_i;
                } else {
                    break;
                }
            }

            scores[i] = score;
            neighbors[i] = neighbor;
        }
    }

    pub fn maximum_score(scores: Vec<i32>, edges: Vec<Vec<i32>>) -> i32 {
        let n = scores.len();
        let mut nodes = vec![([0_u32; 3], [0_u16; 3]); n].into_boxed_slice();

        let edges = edges
            .into_iter()
            .map(|edge| {
                let [from, to] =
                    <[_; 2]>::map(edge.as_slice().try_into().ok().unwrap(), |x| x.cast_unsigned() as usize);

                Self::insert_neighbor(&mut nodes[from], scores[to].cast_unsigned(), to as _);
                Self::insert_neighbor(&mut nodes[to], scores[from].cast_unsigned(), from as _);

                (from as u16, to as u16)
            })
            .collect::<Box<_>>();

        let mut result = -1;

        for &(from, to) in &*edges {
            let (from_usize, to_usize) = (usize::from(from), usize::from(to));
            let middle_score = scores[from_usize] + scores[to_usize];
            let (from_node, to_node) = (&nodes[from_usize], &nodes[to_usize]);

            for i in 0..3 {
                let from_neighbor_score = from_node.0[i] as i32;

                if from_neighbor_score == 0 {
                    break;
                }

                let from_neighbor = from_node.1[i];

                if from_neighbor != from && from_neighbor != to {
                    for j in 0..3 {
                        let to_neighbor_score = to_node.0[j] as i32;

                        if to_neighbor_score == 0 {
                            break;
                        }

                        let to_neighbor = to_node.1[j];

                        if to_neighbor != to && to_neighbor != from && to_neighbor != from_neighbor {
                            result = result.max(middle_score + from_neighbor_score + to_neighbor_score);
                        }
                    }
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2242](https://leetcode.cn/problems/maximum-score-of-a-node-sequence/description/) · [LeetCode #2242](https://leetcode.com/problems/maximum-score-of-a-node-sequence/description/)。
