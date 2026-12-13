# [1820. 最多邀请的个数 (Maximum Number of Accepted Invitations) 🔒](https://leetcode.cn/problems/maximum-number-of-accepted-invitations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`数组`、`矩阵`、`二分图`、`最大流`、`图的匹配`、`最大匹配`、`Edmonds–Karp 算法`、`Dinic 算法`、`MPM 算法`、`Push-Relabel 算法`、`网络流`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-accepted-invitations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-accepted-invitations/description/) | 源码：[JavaScript](./1820%20Maximum%20Number%20of%20Accepted%20Invitations.js) · [Go](./1820%20Maximum%20Number%20of%20Accepted%20Invitations.go) · [Rust](./1820%20Maximum%20Number%20of%20Accepted%20Invitations.rs)

## 题目描述

<p>某一个班级有 <code>m</code> 个男孩和 <code>n</code> 个女孩，即将举行一个派对。</p>

<p>给定一个 <code>m x n</code> 的整数矩阵 <code>grid</code> ，其中 <code>grid[i][j]</code> 等于 <code>0</code> 或 <code>1</code> 。 若 <code>grid[i][j] == 1</code> ，则表示第 <code>i</code> 个男孩可以邀请第 <code>j</code> 个女孩参加派对。 一个男孩最多可以邀请<strong>一个女孩</strong>，一个女孩最多可以接受一个男孩的<strong>一个邀请</strong>。</p>

<p>返回可能的最多邀请的个数。</p>

<p> </p>

<p><b>示例 1:</b></p>

<pre><strong>输入:</strong> grid = [[1,1,1],
               [1,0,1],
               [0,0,1]]
<strong>输出:</strong> 3<strong>
解释:</strong> 按下列方式邀请：
- 第 1 个男孩邀请第 2 个女孩。
- 第 2 个男孩邀请第 1 个女孩。
- 第 3 个男孩邀请第 3 个女孩。</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> grid = [[1,0,1,0],
               [1,0,0,0],
               [0,0,1,0],
               [1,1,1,0]]
<strong>输出:</strong> 3
<strong>解释: </strong>按下列方式邀请：
- 第 1 个男孩邀请第 3 个女孩。
- 第 2 个男孩邀请第 1 个女孩。
- 第 3 个男孩未邀请任何人。
- 第 4 个男孩邀请第 2 个女孩。</pre>

<p> </p>

<p><b>提示：</b></p>

<ul>
	<li><code>grid.length == m</code></li>
	<li><code>grid[i].length == n</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>grid[i][j]</code> 是 <code>0</code> 或 <code>1</code> 之一。</li>
</ul>

## 解题思路（中文）

### 方法一：匈牙利算法

> **思考**
>
> 男孩与女孩的邀请关系构成二分图，每人至多配对一次，求最大配对数。若枚举全部匹配方案，状态数为指数级， $m,n\le 200$ 不可行。
>
> 这是经典的二分图最大匹配。匈牙利算法从每个未匹配的左部点寻找增广路：对右侧候选人做 DFS，若对方未匹配或能给其原配再找到新对象，则改写匹配。每个左部点至多尝试一次完整搜索，总时间可接受。

本题属于二分图最大匹配问题，适合用匈牙利算法来求解。

匈牙利算法的核心思想是，不断地从未匹配的点出发，寻找增广路径，直到没有增广路径为止，就得到了最大匹配。

时间复杂度 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Hungarian Algorithm

> **Thinking**
>
> Boys and girls form a bipartite invitation graph; each person matches at most once. Enumerating matchings is exponential and $m,n\le 200$ forbids it.
>
> This is maximum bipartite matching. The Hungarian algorithm searches an augmenting path from each unmatched left vertex: DFS over unused right vertices, and rematch the previous partner if needed. Each left vertex is searched once, which is fast enough here.

This problem belongs to the maximum matching problem of bipartite graphs, which is suitable for solving with the Hungarian algorithm.

The core idea of the Hungarian algorithm is to continuously start from unmatched points, look for augmenting paths, and stop when there are no augmenting paths. This gives the maximum match.

The time complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入邀请关系矩阵 grid"]) --> A["初始化女孩配对数组 match 全 -1，计数 ans = 0"]
    A --> B["遍历每位男孩 boy，重置本轮访问标记 vis"]
    B --> C["DFS find(boy): 枚举 grid[boy][girl] == 1 且未访问的女孩"]
    C --> D{"女孩未配对或原配能另寻增广路?"}
    D -->|"是"| E["配对成功: match[girl] = boy，返回 true"]
    D -->|"否"| F["尝试下一位心仪女孩或返回 false"]
    E --> G["ans 加 1，继续下一位男孩"]
    F --> Z(["遍历结束返回最多邀请数 ans"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1820 Maximum Number of Accepted Invitations.js](./1820%20Maximum%20Number%20of%20Accepted%20Invitations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-accepted-invitations/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumInvitations = function(grid) {
  const boyCount = grid.length;
  const girlCount = grid[0].length;
  const girlMatched = new Array(girlCount).fill(-1);

  let result = 0;

  for (let boy = 0; boy < boyCount; boy++) {
    const visited = new Array(girlCount).fill(false);
    if (findMatch(boy, visited)) {
      result++;
    }
  }

  return result;

  function findMatch(boy, visited) {
    for (let girl = 0; girl < girlCount; girl++) {
      if (grid[boy][girl] && !visited[girl]) {
        visited[girl] = true;

        if (girlMatched[girl] === -1 || findMatch(girlMatched[girl], visited)) {
          girlMatched[girl] = boy;
          return true;
        }
      }
    }
    return false;
  }
};
```

### Go

> 源码：[1820 Maximum Number of Accepted Invitations.go](./1820%20Maximum%20Number%20of%20Accepted%20Invitations.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-accepted-invitations/description/

func maximumInvitations(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	var vis map[int]bool
	match := make([]int, n)
	for i := range match {
		match[i] = -1
	}
	var find func(i int) bool
	find = func(i int) bool {
		for j, v := range grid[i] {
			if v == 1 && !vis[j] {
				vis[j] = true
				if match[j] == -1 || find(match[j]) {
					match[j] = i
					return true
				}
			}
		}
		return false
	}
	ans := 0
	for i := 0; i < m; i++ {
		vis = map[int]bool{}
		if find(i) {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[1820 Maximum Number of Accepted Invitations.rs](./1820%20Maximum%20Number%20of%20Accepted%20Invitations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-accepted-invitations/description/

use std::collections::VecDeque;

impl Solution {
    pub fn maximum_invitations(grid: Vec<Vec<i32>>) -> i32 {
        let n = grid.len();
        let m = grid[0].len();
        let mut graph: Vec<Vec<i32>> = vec![vec![0; n + m + 2]; n + m + 2];
        for i in 0..n {
            let u = 0;
            let v = 1 + i;
            graph[u][v] = 1;
        }
        for j in 0..m {
            let u = 1 + n + j;
            let v = 1 + n + m;
            graph[u][v] = 1;
        }
        for i in 0..n {
            for j in 0..m {
                let u = 1 + i;
                let v = 1 + n + j;
                if grid[i][j] == 1 {
                    graph[u][v] = 1;
                }
            }
        }
        let mut res = 0;
        while let Some(path) = bfs(&graph) {
            update(&mut graph, path);
            res += 1;
        }
        res
    }
}

fn bfs(graph: &[Vec<i32>]) -> Option<Vec<usize>> {
    let n = graph.len();
    let mut visited = vec![false; n];
    let mut queue: VecDeque<usize> = VecDeque::new();
    queue.push_back(0);
    visited[0] = true;
    let mut res = vec![0; n];
    while let Some(u) = queue.pop_front() {
        for v in 0..n {
            if !visited[v] && graph[u][v] == 1 {
                visited[v] = true;
                queue.push_back(v);
                res[v] = u;
            }
        }
    }
    if visited[n - 1] {
        Some(res)
    } else {
        None
    }
}

fn update(graph: &mut Vec<Vec<i32>>, path: Vec<usize>) {
    let n = graph.len();
    let mut v = n - 1;
    loop {
        let u = path[v];
        graph[u][v] -= 1;
        graph[v][u] += 1;
        v = u;
        if u == 0 {
            break;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1820](https://leetcode.cn/problems/maximum-number-of-accepted-invitations/description/) · [LeetCode #1820](https://leetcode.com/problems/maximum-number-of-accepted-invitations/description/)。
