# [1765. 地图中的最高点 (Map of Highest Peak)](https://leetcode.cn/problems/map-of-highest-peak/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/map-of-highest-peak/description/) · [LeetCode 英文题面](https://leetcode.com/problems/map-of-highest-peak/description/) | 源码：[JavaScript](./1765%20Map%20of%20Highest%20Peak.js) · [Go](./1765%20Map%20of%20Highest%20Peak.go) · [Rust](./1765%20Map%20of%20Highest%20Peak.rs)

## 题目描述

<p>给你一个大小为&nbsp;<code>m x n</code>&nbsp;的整数矩阵&nbsp;<code>isWater</code>&nbsp;，它代表了一个由 <strong>陆地</strong>&nbsp;和 <strong>水域</strong>&nbsp;单元格组成的地图。</p>

<ul>
	<li>如果&nbsp;<code>isWater[i][j] == 0</code>&nbsp;，格子&nbsp;<code>(i, j)</code>&nbsp;是一个 <strong>陆地</strong>&nbsp;格子。</li>
	<li>如果&nbsp;<code>isWater[i][j] == 1</code>&nbsp;，格子&nbsp;<code>(i, j)</code>&nbsp;是一个 <strong>水域</strong>&nbsp;格子。</li>
</ul>

<p>你需要按照如下规则给每个单元格安排高度：</p>

<ul>
	<li>每个格子的高度都必须是非负的。</li>
	<li>如果一个格子是 <strong>水域</strong>&nbsp;，那么它的高度必须为 <code>0</code>&nbsp;。</li>
	<li>任意相邻的格子高度差 <strong>至多</strong>&nbsp;为 <code>1</code>&nbsp;。当两个格子在正东、南、西、北方向上相互紧挨着，就称它们为相邻的格子。（也就是说它们有一条公共边）</li>
</ul>

<p>找到一种安排高度的方案，使得矩阵中的最高高度值&nbsp;<strong>最大</strong>&nbsp;。</p>

<p>请你返回一个大小为&nbsp;<code>m x n</code>&nbsp;的整数矩阵 <code>height</code>&nbsp;，其中 <code>height[i][j]</code>&nbsp;是格子 <code>(i, j)</code>&nbsp;的高度。如果有多种解法，请返回&nbsp;<strong>任意一个</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/screenshot-2021-01-11-at-82045-am.png" style="width: 220px; height: 219px;" /></strong></p>

<pre>
<b>输入：</b>isWater = [[0,1],[0,0]]
<b>输出：</b>[[1,0],[2,1]]
<b>解释：</b>上图展示了给各个格子安排的高度。
蓝色格子是水域格，绿色格子是陆地格。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/screenshot-2021-01-11-at-82050-am.png" style="width: 300px; height: 296px;" /></strong></p>

<pre>
<b>输入：</b>isWater = [[0,0,1],[1,0,0],[0,0,0]]
<b>输出：</b>[[1,1,0],[0,1,1],[1,2,2]]
<b>解释：</b>所有安排方案中，最高可行高度为 2 。
任意安排方案中，只要最高高度为 2 且符合上述规则的，都为可行方案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == isWater.length</code></li>
	<li><code>n == isWater[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>isWater[i][j]</code>&nbsp;要么是&nbsp;<code>0</code>&nbsp;，要么是&nbsp;<code>1</code>&nbsp;。</li>
	<li>至少有 <strong>1</strong>&nbsp;个水域格子。</li>
</ul>
<strong>注意：</strong>本题与 <a href="https://leetcode.cn/problems/01-matrix/">542</a> 题相同。

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 水域高度必须为 $0$，相邻高度差至多为 $1$，且希望陆地点尽量高。高度实际上是到最近水域的距离。
>
> 多源 BFS：所有水域入队并置 $0$，弹出时把未访问邻格设为当前高度加一。距离场即为所求高度图。

根据题目描述，水域的高度必须是 $0$，而任意相邻格子的高度差至多为 $1$。因此，我们可以从所有水域格子出发，用 BFS 搜索相邻且未访问过的格子，将其高度置为当前格子的高度再加一。

最后返回结果矩阵即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是整数矩阵 $\textit{isWater}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Water cells must be height $0$, adjacent heights differ by at most $1$, and land should be as high as possible. The height is the distance to the nearest water.
>
> Multi-source BFS: enqueue every water cell at $0$, and set each unseen neighbour to the current height plus one. The distance field is the height map.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入水域矩阵 isWater"]) --> A["初始化高度矩阵 ans 全 -1，队列 q"]
    A --> B["所有水域格子置 0 并入队 q"]
    B --> C{"队列 q 非空?"}
    C -->|"是"| D["弹出队首 (x, y)，枚举四邻域 (nx, ny)"]
    D --> E{"(nx, ny) 在界内且未访问?"}
    E -->|"是"| F["ans[nx][ny] = ans[x][y] + 1 并入队"]
    E -->|"否"| C
    F --> C
    C -->|"否"| Z(["返回高度矩阵 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1765 Map of Highest Peak.js](./1765%20Map%20of%20Highest%20Peak.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/map-of-highest-peak/description/
 */

/**
 * @param {number[][]} isWater
 * @return {number[][]}
 */
function highestPeak(isWater) {
    const m = isWater.length;
    const n = isWater[0].length;
    let ans = [];
    let q = [];
    for(let i = 0; i < m; ++i){
        ans.push(new Array(n).fill(-1));
        for(let j = 0; j < n; ++j){
            if (isWater[i][j]) {
                q.push([
                    i,
                    j
                ]);
                ans[i][j] = 0;
            }
        }
    }
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    while(q.length){
        let tq = [];
        for (const [i, j] of q){
            for(let k = 0; k < 4; k++){
                const [x, y] = [
                    i + dirs[k],
                    j + dirs[k + 1]
                ];
                if (x >= 0 && x < m && y >= 0 && y < n && ans[x][y] == -1) {
                    tq.push([
                        x,
                        y
                    ]);
                    ans[x][y] = ans[i][j] + 1;
                }
            }
        }
        q = tq;
    }
    return ans;
}
```

### Go

> 源码：[1765 Map of Highest Peak.go](./1765%20Map%20of%20Highest%20Peak.go)

```go
// @desc see:https://leetcode.com/problems/map-of-highest-peak/description/

func highestPeak(isWater [][]int) [][]int {
	m, n := len(isWater), len(isWater[0])
	ans := make([][]int, m)
	type pair struct{ i, j int }
	q := []pair{}
	for i, row := range isWater {
		ans[i] = make([]int, n)
		for j, v := range row {
			ans[i][j] = v - 1
			if v == 1 {
				q = append(q, pair{i, j})
			}
		}
	}
	dirs := []int{-1, 0, 1, 0, -1}
	for len(q) > 0 {
		p := q[0]
		q = q[1:]
		i, j := p.i, p.j
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && ans[x][y] == -1 {
				ans[x][y] = ans[i][j] + 1
				q = append(q, pair{x, y})
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1765 Map of Highest Peak.rs](./1765%20Map%20of%20Highest%20Peak.rs)

```rust
// @desc see:https://leetcode.com/problems/map-of-highest-peak/description/

use std::collections::VecDeque;

impl Solution {
    #[allow(dead_code)]
    pub fn highest_peak(is_water: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = is_water.len();
        let m = is_water[0].len();
        let mut ret_vec = vec![vec![-1; m]; n];
        let mut q: VecDeque<(usize, usize)> = VecDeque::new();
        let vis_pair: Vec<(i32, i32)> = vec![(-1, 0), (1, 0), (0, -1), (0, 1)];

        // Initialize the return vector
        for i in 0..n {
            for j in 0..m {
                if is_water[i][j] == 1 {
                    // This cell is water, the height of which must be 0
                    ret_vec[i][j] = 0;
                    q.push_back((i, j));
                }
            }
        }

        while !q.is_empty() {
            // Get the front X-Y Coordinates
            let (x, y) = q.front().unwrap().clone();
            q.pop_front();
            // Traverse through the vis pair
            for d in &vis_pair {
                let (dx, dy) = *d;
                if Self::check_bounds((x as i32) + dx, (y as i32) + dy, n as i32, m as i32) {
                    if ret_vec[((x as i32) + dx) as usize][((y as i32) + dy) as usize] == -1 {
                        // This cell hasn't been visited, update its height
                        ret_vec[((x as i32) + dx) as usize][((y as i32) + dy) as usize] =
                            ret_vec[x][y] + 1;
                        // Enqueue the current cell
                        q.push_back((((x as i32) + dx) as usize, ((y as i32) + dy) as usize));
                    }
                }
            }
        }

        ret_vec
    }

    #[allow(dead_code)]
    fn check_bounds(i: i32, j: i32, n: i32, m: i32) -> bool {
        i >= 0 && i < n && j >= 0 && j < m
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1765](https://leetcode.cn/problems/map-of-highest-peak/description/) · [LeetCode #1765](https://leetcode.com/problems/map-of-highest-peak/description/)。
