# [886. 可能的二分法 (Possible Bipartition)](https://leetcode.cn/problems/possible-bipartition/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`图的着色`、`二分图`
>
> [力扣中文题面](https://leetcode.cn/problems/possible-bipartition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/possible-bipartition/description/) | 源码：[JavaScript](./886%20Possible%20Bipartition.js) · [Go](./886%20Possible%20Bipartition.go) · [Rust](./886%20Possible%20Bipartition.rs)

## 题目描述

<p>给定一组&nbsp;<code>n</code>&nbsp;人（编号为&nbsp;<code>1, 2, ..., n</code>），&nbsp;我们想把每个人分进<strong>任意</strong>大小的两组。每个人都可能不喜欢其他人，那么他们不应该属于同一组。</p>

<p>给定整数 <code>n</code>&nbsp;和数组 <code>dislikes</code>&nbsp;，其中&nbsp;<code>dislikes[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;，表示不允许将编号为 <code>a<sub>i</sub></code>&nbsp;和&nbsp;&nbsp;<code>b<sub>i</sub></code>的人归入同一组。当可以用这种方法将所有人分进两组时，返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 4, dislikes = [[1,2],[1,3],[2,4]]
<strong>输出：</strong>true
<strong>解释：</strong>group1 [1,4], group2 [2,3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, dislikes = [[1,2],[1,3],[2,3]]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 5, dislikes = [[1,2],[2,3],[3,4],[4,5],[1,5]]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2000</code></li>
	<li><code>0 &lt;= dislikes.length &lt;= 10<sup>4</sup></code></li>
	<li><code>dislikes[i].length == 2</code></li>
	<li><code>1 &lt;= dislikes[i][j] &lt;= n</code></li>
	<li><code>a<sub>i</sub>&nbsp;&lt; b<sub>i</sub></code></li>
	<li><code>dislikes</code>&nbsp;中每一组都 <strong>不同</strong></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：染色法

> **思考**
>
> 互讨厌的人不能同组，即嫌恶图是否二分。 $n\le 2000$，染色 DFS 即可：相邻必须异色，遇同色则失败。
>
> 对每个未染色点染成 $1$，沿边染成 $3-c$。全部连通块都成功则可以划分。

我们用两种颜色对图进行染色，如果可以完成染色，那么就说明可以将所有人分进两组。

具体的染色方法如下：

- 初始化所有人的颜色为 $0$，表示还没有染色。
- 遍历所有人，如果当前人没有染色，那么就用颜色 $1$ 对其进行染色，然后将其所有不喜欢的人用颜色 $2$ 进行染色。如果染色过程中出现了冲突，那么就说明无法将所有人分进两组，返回 `false`。
- 如果所有人都染色成功，那么就说明可以将所有人分进两组，返回 `true`。

时间复杂度 $O(n + m)$。其中 $n$, $m$ 分别是人数和不喜欢的关系数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> People who dislike each other cannot share a group, i.e. the dislike graph must be bipartite. $n\le 2000$, so a coloring DFS is enough: neighbors get opposite colors.
>
> Color each unseen node $1$ and recurse with $3-c$. If every component succeeds, a partition exists.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数 n 与讨厌关系 dislikes"]) --> A["建无向邻接表 g，初始化颜色数组 color = 0"]
    A --> B["遍历节点 i，若 color[i] == 0 则调用 dfs(i, 1)"]
    B --> C["染色 color[i] = v，遍历邻居 j"]
    C --> D{"color[j] == v 或子树染色冲突?"}
    D -->|"是"| F(["出现同色冲突，返回 false"])
    D -->|"否"| E["若 color[j] == 0 则递归 dfs(j, 3 - v)"]
    E --> C
    E -->|"全图无冲突"| Z(["二分成功，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[886 Possible Bipartition.js](./886%20Possible%20Bipartition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/possible-bipartition/description/
 */

/**
 * @param {number} n
 * @param {number[][]} dislikes
 * @return {boolean}
 */
function possibleBipartition(n, dislikes) {
    const color = new Array(n + 1).fill(0);
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    const dfs = (i, v)=>{
        color[i] = v;
        for (const j of g[i]){
            if (color[j] === color[i] || color[j] === 0 && dfs(j, 3 ^ v)) {
                return true;
            }
        }
        return false;
    };
    for (const [a, b] of dislikes){
        g[a].push(b);
        g[b].push(a);
    }
    for(let i = 1; i <= n; i++){
        if (color[i] === 0 && dfs(i, 1)) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[886 Possible Bipartition.go](./886%20Possible%20Bipartition.go)

```go
// @desc see:https://leetcode.com/problems/possible-bipartition/description/

func possibleBipartition(n int, dislikes [][]int) bool {
	g := make([][]int, n)
	for _, e := range dislikes {
		a, b := e[0]-1, e[1]-1
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	color := make([]int, n)
	var dfs func(int, int) bool
	dfs = func(i, c int) bool {
		color[i] = c
		for _, j := range g[i] {
			if color[j] == c {
				return false
			}
			if color[j] == 0 && !dfs(j, 3-c) {
				return false
			}
		}
		return true
	}
	for i, c := range color {
		if c == 0 && !dfs(i, 1) {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[886 Possible Bipartition.rs](./886%20Possible%20Bipartition.rs)

```rust
// @desc see:https://leetcode.com/problems/possible-bipartition/description/

impl Solution {
    fn dfs(i: usize, v: usize, color: &mut Vec<usize>, g: &Vec<Vec<usize>>) -> bool {
        color[i] = v;
        for &j in (*g[i]).iter() {
            if color[j] == color[i] || (color[j] == 0 && Self::dfs(j, v ^ 3, color, g)) {
                return true;
            }
        }
        false
    }

    pub fn possible_bipartition(n: i32, dislikes: Vec<Vec<i32>>) -> bool {
        let n = n as usize;
        let mut color = vec![0; n + 1];
        let mut g = vec![Vec::new(); n + 1];
        for d in dislikes.iter() {
            let (i, j) = (d[0] as usize, d[1] as usize);
            g[i].push(j);
            g[j].push(i);
        }
        for i in 1..=n {
            if color[i] == 0 && Self::dfs(i, 1, &mut color, &g) {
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
- 题目来源：[力扣中文 #886](https://leetcode.cn/problems/possible-bipartition/description/) · [LeetCode #886](https://leetcode.com/problems/possible-bipartition/description/)。
