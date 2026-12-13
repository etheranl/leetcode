# [2049. 统计最高分的节点数目 (Count Nodes With the Highest Score)](https://leetcode.cn/problems/count-nodes-with-the-highest-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`二叉树`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/count-nodes-with-the-highest-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-nodes-with-the-highest-score/description/) | 源码：[JavaScript](./2049%20Count%20Nodes%20With%20the%20Highest%20Score.js) · [Go](./2049%20Count%20Nodes%20With%20the%20Highest%20Score.go) · [Rust](./2049%20Count%20Nodes%20With%20the%20Highest%20Score.rs)

## 题目描述

<p>给你一棵根节点为 <code>0</code> 的&nbsp;<strong>二叉树</strong>&nbsp;，它总共有 <code>n</code>&nbsp;个节点，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。同时给你一个下标从&nbsp;<strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>parents</code>&nbsp;表示这棵树，其中&nbsp;<code>parents[i]</code>&nbsp;是节点 <code>i</code>&nbsp;的父节点。由于节点 <code>0</code>&nbsp;是根，所以&nbsp;<code>parents[0] == -1</code>&nbsp;。</p>

<p>一个子树的 <strong>大小</strong>&nbsp;为这个子树内节点的数目。每个节点都有一个与之关联的&nbsp;<strong>分数</strong>&nbsp;。求出某个节点分数的方法是，将这个节点和与它相连的边全部 <strong>删除</strong>&nbsp;，剩余部分是若干个 <strong>非空</strong>&nbsp;子树，这个节点的 <strong>分数</strong>&nbsp;为所有这些子树 <strong>大小的乘积</strong>&nbsp;。</p>

<p>请你返回有 <strong>最高得分</strong>&nbsp;节点的 <strong>数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<p><img alt="example-1" src="./images/example-1.png" style="width: 604px; height: 266px;"></p>

<pre><b>输入：</b>parents = [-1,2,0,2,0]
<b>输出：</b>3
<strong>解释：</strong>
- 节点 0 的分数为：3 * 1 = 3
- 节点 1 的分数为：4 = 4
- 节点 2 的分数为：1 * 1 * 2 = 2
- 节点 3 的分数为：4 = 4
- 节点 4 的分数为：4 = 4
最高得分为 4 ，有三个节点得分为 4 （分别是节点 1，3 和 4 ）。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="example-2" src="./images/example-2.png" style="width: 95px; height: 143px;"></p>

<pre><b>输入：</b>parents = [-1,2,0]
<b>输出：</b>2
<strong>解释：</strong>
- 节点 0 的分数为：2 = 2
- 节点 1 的分数为：2 = 2
- 节点 2 的分数为：1 * 1 = 1
最高分数为 2 ，有两个节点分数为 2 （分别为节点 0 和 1 ）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == parents.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>parents[0] == -1</code></li>
	<li>对于&nbsp;<code>i != 0</code>&nbsp;，有&nbsp;<code>0 &lt;= parents[i] &lt;= n - 1</code></li>
	<li><code>parents</code>&nbsp;表示一棵二叉树。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 去掉结点后，分数为各连通块大小之积。 $n \le 10^5$，需一次遍历得到所有分数。子树大小在 DFS 回溯时可知，补集大小为 $n-\textit{cnt}$。
>
> 建出孩子邻接表，从根 DFS：把各孩子子树大小相乘，若还有上方块再乘 $n-\textit{cnt}$。同步维护最高分及其出现次数。

我们先根据给定的父节点数组 `parents` 构建图 $g$，其中 $g[i]$ 表示节点 $i$ 的所有子节点。定义变量 $\textit{ans}$ 表示最高得分的节点数目，变量 $mx$ 表示最高得分。

然后，我们设计一个函数 $\textit{dfs}(i, fa)$，它的作用是计算节点 $i$ 的分数，并返回以节点 $i$ 为根的子树的节点数目。

函数 $\textit{dfs}(i, fa)$ 的计算过程如下：

我们首先初始化变量 $\textit{cnt} = 1$，表示以节点 $i$ 为根的子树的节点数目；变量 $\textit{score} = 1$，表示以节点 $i$ 初始分数。

接下来，我们遍历节点 $i$ 的所有子节点 $j$，如果 $j$ 不是节点 $i$ 的父节点 $fa$，那么我们递归调用 $\textit{dfs}(j, i)$，并将返回值累乘到 $\textit{score}$ 中，同时将返回值累加到 $\textit{cnt}$ 中。

遍历完子节点后，如果 $n - \textit{cnt} > 0$，那么我们将 $n - \textit{cnt}$ 累乘到 $\textit{score}$ 中。

然后，我们判断 $mx$ 是否小于 $\textit{score}$，如果小于，那么我们将 $mx$ 更新为 $\textit{score}$，并将 $\textit{ans}$ 更新为 $1$；如果等于，那么我们将 $\textit{ans}$ 更新为 $\textit{ans} + 1$。

最后，我们返回 $\textit{cnt}$。

最终，我们调用 $\textit{dfs}(0, -1)$，并返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是节点数目。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Removing a node scores the product of component sizes. With $n \le 10^5$ we need all scores in one walk. Subtree sizes appear on the DFS unwind; the complement is $n-\textit{cnt}$.
>
> Build child lists and DFS from the root: multiply child sizes, then $n-\textit{cnt}$ if nonzero. Track the maximum score and its multiplicity.

First, we construct a graph $g$ based on the given parent array `parents`, where $g[i]$ represents all child nodes of node $i$. We define a variable $\textit{ans}$ to represent the number of nodes with the highest score, and a variable $mx$ to represent the highest score.

Then, we design a function `dfs(i, fa)` to calculate the score of node $i$ and return the number of nodes in the subtree rooted at node $i$.

The calculation process of the function `dfs(i, fa)` is as follows:

We first initialize a variable $\textit{cnt} = 1$, representing the number of nodes in the subtree rooted at node $i$; a variable $\textit{score} = 1$, representing the initial score of node $i$.

Next, we traverse all child nodes $j$ of node $i$. If $j$ is not the parent node $fa$ of node $i$, then we recursively call `dfs(j, i)`, and multiply the return value into $\textit{score}$, and add the return value to $\textit{cnt}$.

After traversing the child nodes, if $n - \textit{cnt} > 0$, then we multiply $n - \textit{cnt}$ into $\textit{score}$.

Then, we check whether $mx$ is less than $\textit{score}$. If it is less, then we update $mx$ to $\textit{score}$, and update $\textit{ans}$ to $1$; if it is equal, then we update $\textit{ans}$ to $\textit{ans} + 1$.

Finally, we return $\textit{cnt}$.

In the end, we call `dfs(0, -1)` and return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入父节点数组 parents"]) --> A["构建子节点邻接表 g, 初始化 mx 与计数 ans"]
    A --> B["从根节点 0 开始 DFS 计算子树大小 cnt"]
    B --> C["将各子节点子树大小及上方剩余 n - cnt 相乘得 score"]
    C --> D{"score 与当前最高分 mx 比较"}
    D -->|"score 大于 mx"| E["更新 mx = score 并重置 ans = 1"]
    D -->|"score == mx"| F["累加计数 ans 加 1"]
    E --> B
    F --> B
    B -->|"遍历结束"| Z(["返回最高分节点数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2049 Count Nodes With the Highest Score.js](./2049%20Count%20Nodes%20With%20the%20Highest%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-nodes-with-the-highest-score/description/
 */

/**
 * @param {number[]} parents
 * @return {number}
 */
function countHighestScoreNodes(parents) {
    const n = parents.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; i++){
        g[parents[i]].push(i);
    }
    let [ans, mx] = [
        0,
        0
    ];
    const dfs = (i, fa)=>{
        let [cnt, score] = [
            1,
            1
        ];
        for (const j of g[i]){
            if (j !== fa) {
                const t = dfs(j, i);
                cnt += t;
                score *= t;
            }
        }
        if (n - cnt) {
            score *= n - cnt;
        }
        if (mx < score) {
            mx = score;
            ans = 1;
        } else if (mx === score) {
            ans++;
        }
        return cnt;
    };
    dfs(0, -1);
    return ans;
}
```

### Go

> 源码：[2049 Count Nodes With the Highest Score.go](./2049%20Count%20Nodes%20With%20the%20Highest%20Score.go)

```go
// @desc see:https://leetcode.com/problems/count-nodes-with-the-highest-score/description/

func countHighestScoreNodes(parents []int) (ans int) {
	n := len(parents)
	g := make([][]int, n)
	for i := 1; i < n; i++ {
		g[parents[i]] = append(g[parents[i]], i)
	}
	mx := 0
	var dfs func(i, fa int) int
	dfs = func(i, fa int) int {
		cnt, score := 1, 1
		for _, j := range g[i] {
			if j != fa {
				t := dfs(j, i)
				cnt += t
				score *= t
			}
		}
		if n-cnt > 0 {
			score *= n - cnt
		}
		if mx < score {
			mx = score
			ans = 1
		} else if mx == score {
			ans++
		}
		return cnt
	}
	dfs(0, -1)
	return
}
```

### Rust

> 源码：[2049 Count Nodes With the Highest Score.rs](./2049%20Count%20Nodes%20With%20the%20Highest%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/count-nodes-with-the-highest-score/description/

use std::cmp::Ordering;

struct Context<'a> {
    graph: &'a [(u32, u32)],
    max_score: u64,
    max_score_count: u32,
}

impl Context<'_> {
    fn update_score(&mut self, score: u64) {
        match score.cmp(&self.max_score) {
            Ordering::Less => {}
            Ordering::Equal => self.max_score_count += 1,
            Ordering::Greater => {
                self.max_score = score;
                self.max_score_count = 1;
            }
        }
    }
}

impl Solution {
    fn dfs(context: &mut Context, node: u32) -> u32 {
        let n = context.graph.len() as u32;
        let (left, right) = context.graph[node as usize];
        let mut count = 1;

        let score = if left == 0 {
            u64::from(n - 1)
        } else {
            let left_nodes = Self::dfs(context, left);

            count += left_nodes;

            if right == 0 {
                u64::from(n - 1 - left_nodes) * u64::from(left_nodes)
            } else {
                let right_nodes = Self::dfs(context, right);

                count += right_nodes;

                u64::from(n - 1 - left_nodes - right_nodes) * u64::from(left_nodes) * u64::from(right_nodes)
            }
        };

        context.update_score(score);

        count
    }

    pub fn count_highest_score_nodes(parents: Vec<i32>) -> i32 {
        let mut graph = vec![(0_u32, 0_u32); parents.len()].into_boxed_slice();

        for (node, &parent) in (1..).zip(&parents[1..]) {
            let parent = &mut graph[parent.cast_unsigned() as usize];

            if parent.0 == 0 {
                parent.0 = node;
            } else {
                parent.1 = node;
            }
        }

        drop(parents);

        let mut context = Context {
            graph: &graph,
            max_score: 0,
            max_score_count: 0,
        };

        let (left, right) = graph[0];
        let left_count = Self::dfs(&mut context, left);
        let mut score = u64::from(left_count);

        if right != 0 {
            score *= u64::from(Self::dfs(&mut context, right));
        }

        context.update_score(score);

        context.max_score_count as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2049](https://leetcode.cn/problems/count-nodes-with-the-highest-score/description/) · [LeetCode #2049](https://leetcode.com/problems/count-nodes-with-the-highest-score/description/)。
