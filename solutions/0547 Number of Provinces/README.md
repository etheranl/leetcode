# [547. 省份数量 (Number of Provinces)](https://leetcode.cn/problems/number-of-provinces/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-provinces/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-provinces/description/) | 源码：[JavaScript](./547%20Number%20of%20Provinces.js) · [Go](./547%20Number%20of%20Provinces.go) · [Rust](./547%20Number%20of%20Provinces.rs)

## 题目描述

<div class="original__bRMd">
<div>
<p>有 <code>n</code> 个城市，其中一些彼此相连，另一些没有相连。如果城市 <code>a</code> 与城市 <code>b</code> 直接相连，且城市 <code>b</code> 与城市 <code>c</code> 直接相连，那么城市 <code>a</code> 与城市 <code>c</code> 间接相连。</p>

<p><strong>省份</strong> 是一组直接或间接相连的城市，组内不含其他没有相连的城市。</p>

<p>给你一个 <code>n x n</code> 的矩阵 <code>isConnected</code> ，其中 <code>isConnected[i][j] = 1</code> 表示第 <code>i</code> 个城市和第 <code>j</code> 个城市直接相连，而 <code>isConnected[i][j] = 0</code> 表示二者不直接相连。</p>

<p>返回矩阵中 <strong>省份</strong> 的数量。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/graph1.jpg" style="width: 222px; height: 142px;" />
<pre>
<strong>输入：</strong>isConnected = [[1,1,0],[1,1,0],[0,0,1]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/graph2.jpg" style="width: 222px; height: 142px;" />
<pre>
<strong>输入：</strong>isConnected = [[1,0,0],[0,1,0],[0,0,1]]
<strong>输出：</strong>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 200</code></li>
	<li><code>n == isConnected.length</code></li>
	<li><code>n == isConnected[i].length</code></li>
	<li><code>isConnected[i][j]</code> 为 <code>1</code> 或 <code>0</code></li>
	<li><code>isConnected[i][i] == 1</code></li>
	<li><code>isConnected[i][j] == isConnected[j][i]</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 省份是连通块。邻接矩阵给出城市之间是否直接相连，从每个未访问城市 DFS/BFS 即可染完一块。
>
> 扫一遍城市，遇到未访问的起点就开一次 DFS 并把答案加一。访问数组保证每个城市只进入一次。

我们创建一个数组 $\textit{vis}$，用于记录每个城市是否被访问过。

接下来，遍历每个城市 $i$，如果该城市未被访问过，则从该城市开始深度优先搜索，通过矩阵 $\textit{isConnected}$ 得到与该城市直接相连的城市有哪些，这些城市和该城市属于同一个省，然后对这些城市继续深度优先搜索，直到同一个省的所有城市都被访问到，即可得到一个省，将答案 $\textit{ans}$ 加 $1$，然后遍历下一个未被访问过的城市，直到遍历完所有的城市。

最后返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是城市的数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A province is a connected component. The matrix tells which cities share an edge, so DFS or BFS from each unseen city paints one component.
>
> Scan cities, start a DFS at every unvisited index, and increment the answer. The visited array visits each city once.

We create an array $\textit{vis}$ to record whether each city has been visited.

Next, we traverse each city $i$. If the city has not been visited, we start a depth-first search from that city. Using the matrix $\textit{isConnected}$, we find the cities directly connected to this city. These cities and the current city belong to the same province. We continue the depth-first search for these cities until all cities in the same province have been visited. This counts as one province, so we increment the answer $\textit{ans}$ by $1$. Then, we move to the next unvisited city and repeat the process until all cities have been traversed.

Finally, return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of cities.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入邻接矩阵 isConnected"]) --> A["初始化访问标记数组 seen 与省份计数 provinces = 0"]
    A --> B["依次枚举城市 i = 0 到 n - 1"]
    B --> C{"城市 i 是否已访问?"}
    C -->|"是"| B
    C -->|"否"| D["provinces 加 1, 从 i 启动 DFS/BFS 染色整个连通块"]
    D --> B
    B --> Z(["全部城市扫描完毕返回 provinces"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[547 Number of Provinces.js](./547%20Number%20of%20Provinces.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-provinces/description/
 */

/**
 * @param {number[][]} isConnected
 * @return {number}
 */
var findCircleNum = function (isConnected) {
  const n = isConnected.length, seen = new Array(n).fill(false);
  let provinces = 0;
  for (let i = 0; i < n; i++) {
    if (seen[i]) continue;
    provinces++;
    seen[i] = true;
    const stack = [i];
    while (stack.length) {
      const city = stack.pop();
      for (let j = 0; j < n; j++) {
        if (!isConnected[city][j] || seen[j]) continue;
        seen[j] = true;
        stack.push(j);
      }
    }
  }
  return provinces;
};
```

### Go

> 源码：[547 Number of Provinces.go](./547%20Number%20of%20Provinces.go)

```go
// @desc see:https://leetcode.com/problems/number-of-provinces/description/

func findCircleNum(isConnected [][]int) (ans int) {
	n := len(isConnected)
	vis := make([]bool, n)
	var dfs func(int)
	dfs = func(i int) {
		vis[i] = true
		for j, x := range isConnected[i] {
			if !vis[j] && x == 1 {
				dfs(j)
			}
		}
	}
	for i, v := range vis {
		if !v {
			ans++
			dfs(i)
		}
	}
	return
}
```

### Rust

> 源码：[547 Number of Provinces.rs](./547%20Number%20of%20Provinces.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-provinces/description/

impl Solution {
    fn dfs(is_connected: &mut Vec<Vec<i32>>, vis: &mut Vec<bool>, i: usize) {
        vis[i] = true;
        for j in 0..is_connected.len() {
            if vis[j] || is_connected[i][j] == 0 {
                continue;
            }
            Self::dfs(is_connected, vis, j);
        }
    }

    pub fn find_circle_num(mut is_connected: Vec<Vec<i32>>) -> i32 {
        let n = is_connected.len();
        let mut vis = vec![false; n];
        let mut res = 0;
        for i in 0..n {
            if vis[i] {
                continue;
            }
            res += 1;
            Self::dfs(&mut is_connected, &mut vis, i);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #547](https://leetcode.cn/problems/number-of-provinces/description/) · [LeetCode #547](https://leetcode.com/problems/number-of-provinces/description/)。
