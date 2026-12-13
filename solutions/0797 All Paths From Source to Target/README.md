# [797. 所有可能的路径 (All Paths From Source to Target)](https://leetcode.cn/problems/all-paths-from-source-to-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`回溯`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/all-paths-from-source-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-paths-from-source-to-target/description/) | 源码：[JavaScript](./797%20All%20Paths%20From%20Source%20to%20Target.js) · [Go](./797%20All%20Paths%20From%20Source%20to%20Target.go) · [Rust](./797%20All%20Paths%20From%20Source%20to%20Target.rs)

## 题目描述

<p>给你一个有&nbsp;<code>n</code>&nbsp;个节点的 <strong>有向无环图（DAG）</strong>，请你找出从节点 <code>0</code>&nbsp;到节点 <code>n-1</code>&nbsp;的所有路径并输出（<strong>不要求按特定顺序</strong>）</p>

<p><meta charset="UTF-8" />&nbsp;<code>graph[i]</code>&nbsp;是一个从节点 <code>i</code> 可以访问的所有节点的列表（即从节点 <code>i</code> 到节点&nbsp;<code>graph[i][j]</code>存在一条有向边）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/all_1.jpg" /></p>

<pre>
<strong>输入：</strong>graph = [[1,2],[3],[3],[]]
<strong>输出：</strong>[[0,1,3],[0,2,3]]
<strong>解释：</strong>有两条路径 0 -&gt; 1 -&gt; 3 和 0 -&gt; 2 -&gt; 3
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/all_2.jpg" /></p>

<pre>
<strong>输入：</strong>graph = [[4,3,1],[3,2,4],[3],[4],[]]
<strong>输出：</strong>[[0,4],[0,3,4],[0,1,3,4],[0,1,2,3,4],[0,1,4]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == graph.length</code></li>
	<li><code>2 &lt;= n &lt;= 15</code></li>
	<li><code>0 &lt;= graph[i][j] &lt; n</code></li>
	<li><code>graph[i][j] != i</code>（即不存在自环）</li>
	<li><code>graph[i]</code> 中的所有元素 <strong>互不相同</strong></li>
	<li>保证输入为 <strong>有向无环图（DAG）</strong></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 有向无环图上枚举 $0$ 到 $n-1$ 的全部路径。 $n\le 15$，路径数可到指数级，但必须全部输出，广搜或深搜都可以。
>
> 队列保存整条路径，弹出后若终点则收入答案，否则把每个后继接在后面再入队。

从结点 $0$ 出发，用队列保存路径，到达 $n-1$ 时记入答案。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> List every path from $0$ to $n-1$ in a DAG. $n\le 15$; all paths must be reported.
>
> BFS stores full paths; a finished path is recorded, otherwise each neighbor is appended and enqueued.

Start from node $0$, keep paths in a queue, and record a path when it reaches $n-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 DAG 邻接表 graph"]) --> A["初始化路径 path = [0] 与结果数组 ans"]
    A --> B{"路径末尾节点 cur == n - 1?"}
    B -->|"是"| C["将 path 拷贝收入 ans 并回溯"]
    B -->|"否"| D["枚举 cur 的所有出边后继 v"]
    D --> E["将 v 加入 path 递归，返回后弹出 v"]
    E --> B
    C --> Z(["搜索结束后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[797 All Paths From Source to Target.js](./797%20All%20Paths%20From%20Source%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-paths-from-source-to-target/description/
 */

/**
 * @param {number[][]} graph
 * @return {number[][]}
 */
var allPathsSourceTarget = function (graph) {
    const ans = [];
    const t = [0];

    const dfs = t => {
        const cur = t[t.length - 1];
        if (cur == graph.length - 1) {
            ans.push([...t]);
            return;
        }
        for (const v of graph[cur]) {
            t.push(v);
            dfs(t);
            t.pop();
        }
    };

    dfs(t);
    return ans;
};
```

### Go

> 源码：[797 All Paths From Source to Target.go](./797%20All%20Paths%20From%20Source%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/all-paths-from-source-to-target/description/

func allPathsSourceTarget(graph [][]int) [][]int {
	var path []int
	path = append(path, 0)
	var ans [][]int

	var dfs func(i int)
	dfs = func(i int) {
		if i == len(graph)-1 {
			ans = append(ans, append([]int(nil), path...))
			return
		}
		for _, j := range graph[i] {
			path = append(path, j)
			dfs(j)
			path = path[:len(path)-1]
		}
	}

	dfs(0)
	return ans
}
```

### Rust

> 源码：[797 All Paths From Source to Target.rs](./797%20All%20Paths%20From%20Source%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/all-paths-from-source-to-target/description/

impl Solution {
    fn dfs(i: usize, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>, graph: &Vec<Vec<i32>>) {
        path.push(i as i32);
        if i == graph.len() - 1 {
            res.push(path.clone());
        }
        for j in graph[i].iter() {
            Self::dfs(*j as usize, path, res, graph);
        }
        path.pop();
    }

    pub fn all_paths_source_target(graph: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut res = Vec::new();
        Self::dfs(0, &mut vec![], &mut res, &graph);
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #797](https://leetcode.cn/problems/all-paths-from-source-to-target/description/) · [LeetCode #797](https://leetcode.com/problems/all-paths-from-source-to-target/description/)。
