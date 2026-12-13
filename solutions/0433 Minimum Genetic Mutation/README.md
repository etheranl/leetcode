# [433. 最小基因变化 (Minimum Genetic Mutation)](https://leetcode.cn/problems/minimum-genetic-mutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`哈希表`、`字符串`、`双向搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-genetic-mutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-genetic-mutation/description/) | 源码：[JavaScript](./433%20Minimum%20Genetic%20Mutation.js) · [Go](./433%20Minimum%20Genetic%20Mutation.go) · [Rust](./433%20Minimum%20Genetic%20Mutation.rs)

## 题目描述

<p>基因序列可以表示为一条由 8 个字符组成的字符串，其中每个字符都是 <code>'A'</code>、<code>'C'</code>、<code>'G'</code> 和 <code>'T'</code> 之一。</p>

<p>假设我们需要调查从基因序列&nbsp;<code>start</code> 变为 <code>end</code> 所发生的基因变化。一次基因变化就意味着这个基因序列中的一个字符发生了变化。</p>

<ul>
	<li>例如，<code>"AACCGGTT" --&gt; "AACCGGTA"</code> 就是一次基因变化。</li>
</ul>

<p>另有一个基因库 <code>bank</code> 记录了所有有效的基因变化，只有基因库中的基因才是有效的基因序列。（变化后的基因必须位于基因库 <code>bank</code> 中）</p>

<p>给你两个基因序列 <code>start</code> 和 <code>end</code> ，以及一个基因库 <code>bank</code> ，请你找出并返回能够使&nbsp;<code>start</code> 变化为 <code>end</code> 所需的最少变化次数。如果无法完成此基因变化，返回 <code>-1</code> 。</p>

<p>注意：起始基因序列&nbsp;<code>start</code> 默认是有效的，但是它并不一定会出现在基因库中。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>start = "AACCGGTT", end = "AACCGGTA", bank = ["AACCGGTA"]
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>start = "AACCGGTT", end = "AAACGGTA", bank = ["AACCGGTA","AACCGCTA","AAACGGTA"]
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>start = "AAAAACCC", end = "AACCCCCC", bank = ["AAAACCCC","AAACCCCC","AACCCCCC"]
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>start.length == 8</code></li>
	<li><code>end.length == 8</code></li>
	<li><code>0 &lt;= bank.length &lt;= 10</code></li>
	<li><code>bank[i].length == 8</code></li>
	<li><code>start</code>、<code>end</code> 和 <code>bank[i]</code> 仅由字符 <code>['A', 'C', 'G', 'T']</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 一次突变只改一个字符且必须落在基因库中，求最少步数。这是无权图最短路，深度搜索得不到最小步数。
>
> 从起始基因 BFS，每步扫描库中尚未访问、恰好相差一位的串。第一次到达终点的深度即为答案；队列空则不可达。
>
> 库规模很小，按差一位建边即可，不必枚举四个字母的每一位替换。访问集合避免重复入队。

我们定义一个队列 `q`，用于存储当前基因序列以及变化的次数，定义一个集合 `vis`，用于存储已经访问过的基因序列。初始时，将起始基因序列 `start` 加入队列 `q`，并将其加入集合 `vis`。

然后，我们不断从队列 `q` 中取出一个基因序列，如果该基因序列等于目标基因序列，则返回当前的变化次数。否则，我们遍历基因库 `bank`，计算当前基因序列与基因库中的基因序列的差异值，如果差异值为 $1$，且基因库中的基因序列没有被访问过，则将其加入队列 `q`，并将其加入集合 `vis`。

如果队列 `q` 为空，说明无法完成基因变化，返回 $-1$。

时间复杂度 $O(C \times nm)$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别表示基因序列的长度和基因库的长度，而 $C$ 表示基因序列的字符集大小，本题中 $C = 4$。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> A mutation flips one character and must land in the bank; we want the fewest steps. That is unweighted shortest path, so depth-first search does not give the minimum.
>
> BFS from the start. Each step scans unused bank strings that differ in exactly one position. The first time the end gene is dequeued is the answer; an empty queue means unreachable.
>
> The bank is tiny, so pairwise Hamming distance $1$ is enough. A visited set prevents enqueueing a gene twice.

We define a queue `q` to store the current gene sequence and the number of changes, and a set `vis` to store the visited gene sequences. Initially, we add the starting gene sequence `start` to the queue `q` and the set `vis`.

Then, we continuously take out a gene sequence from the queue `q`. If this gene sequence equals the target gene sequence, we return the current number of changes. Otherwise, we iterate through the gene bank `bank`, calculate the difference value between the current gene sequence and the gene sequence in the gene bank. If the difference value is $1$ and the gene sequence in the gene bank has not been visited, we add it to the queue `q` and the set `vis`.

If the queue `q` is empty, it means that the gene change cannot be completed, so we return $-1$.

The time complexity is $O(C \times nm)$, and the space complexity is $O(nm)$, where $n$ and $m$ are the lengths of the gene sequence and the gene bank respectively, and $C$ is the size of the character set of the gene sequence. In this problem, $C = 4$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startGene endGene 与基因库 bank"]) --> A{"endGene 是否在基因库中?"}
    A -->|"否"| Z(["返回 -1"])
    A -->|"是"| B["将 startGene 放入 BFS 队列且步数设为 0"]
    B --> C["弹出当前层基因并尝试单字符突变或匹配库中串"]
    C --> D{"新基因等于 endGene?"}
    D -->|"是"| E(["返回步数 steps + 1"])
    D -->|"否"| F["若在库中且未访问则入队并从库中移除"]
    F -->|"队列空仍未达"| Z
    F -->|"进入下一层"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[433 Minimum Genetic Mutation.js](./433%20Minimum%20Genetic%20Mutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-genetic-mutation/description/
 */

/**
 * @param {string} startGene
 * @param {string} endGene
 * @param {string[]} bank
 * @return {number}
 */
var minMutation = function (startGene, endGene, bank) {
  const pool = new Set(bank);
  if (!pool.has(endGene)) return -1;
  let level = [startGene], steps = 0;
  while (level.length) {
    const next = [];
    for (const gene of level) {
      if (gene === endGene) return steps;
      for (let i = 0; i < gene.length; i++) {
        for (const ch of 'ACGT') {
          const candidate = gene.slice(0, i) + ch + gene.slice(i + 1);
          if (pool.delete(candidate)) next.push(candidate);
        }
      }
    }
    level = next;
    steps++;
  }
  return -1;
};
```

### Go

> 源码：[433 Minimum Genetic Mutation.go](./433%20Minimum%20Genetic%20Mutation.go)

```go
// @desc see:https://leetcode.com/problems/minimum-genetic-mutation/description/

func minMutation(startGene string, endGene string, bank []string) int {
	type pair struct {
		s     string
		depth int
	}
	q := []pair{pair{startGene, 0}}
	vis := map[string]bool{startGene: true}
	for len(q) > 0 {
		p := q[0]
		q = q[1:]
		if p.s == endGene {
			return p.depth
		}
		for _, next := range bank {
			diff := 0
			for i := 0; i < len(startGene); i++ {
				if p.s[i] != next[i] {
					diff++
				}
			}
			if diff == 1 && !vis[next] {
				vis[next] = true
				q = append(q, pair{next, p.depth + 1})
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[433 Minimum Genetic Mutation.rs](./433%20Minimum%20Genetic%20Mutation.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-genetic-mutation/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn min_mutation(start_gene: String, end_gene: String, bank: Vec<String>) -> i32 {
        let mut q = VecDeque::new();
        q.push_back((start_gene.clone(), 0));
        let mut vis = HashSet::new();
        vis.insert(start_gene);

        while let Some((gene, depth)) = q.pop_front() {
            if gene == end_gene {
                return depth;
            }
            for next in &bank {
                let mut c = 2;
                for k in 0..8 {
                    if gene.as_bytes()[k] != next.as_bytes()[k] {
                        c -= 1;
                    }
                    if c == 0 {
                        break;
                    }
                }
                if c > 0 && !vis.contains(next) {
                    vis.insert(next.clone());
                    q.push_back((next.clone(), depth + 1));
                }
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #433](https://leetcode.cn/problems/minimum-genetic-mutation/description/) · [LeetCode #433](https://leetcode.com/problems/minimum-genetic-mutation/description/)。
