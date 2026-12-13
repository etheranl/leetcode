# [1182. 与目标颜色间的最短距离 (Shortest Distance to Target Color) 🔒](https://leetcode.cn/problems/shortest-distance-to-target-color/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-distance-to-target-color/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-distance-to-target-color/description/) | 源码：[JavaScript](./1182%20Shortest%20Distance%20to%20Target%20Color.js) · [Go](./1182%20Shortest%20Distance%20to%20Target%20Color.go) · [Rust](./1182%20Shortest%20Distance%20to%20Target%20Color.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>colors</code>，里面有&nbsp;&nbsp;<code>1</code>、<code>2</code>、&nbsp;<code>3</code> 三种颜色。</p>

<p>我们需要在&nbsp;<code>colors</code> 上进行一些查询操作 <code>queries</code>，其中每个待查项都由两个整数 <code>i</code> 和 <code>c</code> 组成。</p>

<p>现在请你帮忙设计一个算法，查找从索引&nbsp;<code>i</code>&nbsp;到具有目标颜色&nbsp;<code>c</code>&nbsp;的元素之间的最短距离。</p>

<p>如果不存在解决方案，请返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>colors = [1,1,2,1,3,2,2,3,3], queries = [[1,3],[2,2],[6,1]]
<strong>输出：</strong>[3,0,3]
<strong>解释： </strong>
距离索引 1 最近的颜色 3 位于索引 4（距离为 3）。
距离索引 2 最近的颜色 2 就是它自己（距离为 0）。
距离索引 6 最近的颜色 1 位于索引 3（距离为 3）。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>colors = [1,2], queries = [[0,3]]
<strong>输出：</strong>[-1]
<strong>解释：</strong>colors 中没有颜色 3。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= colors.length &lt;= 5*10^4</code></li>
	<li><code>1 &lt;= colors[i] &lt;= 3</code></li>
	<li><code>1&nbsp;&lt;= queries.length &lt;= 5*10^4</code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= queries[i][0] &lt;&nbsp;colors.length</code></li>
	<li><code>1 &lt;= queries[i][1] &lt;= 3</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理

> **思考**
>
> 每次查询若从 $i$ 向两侧找颜色 $c$，总时间与查询次数、数组长度之积成正比。颜色只有三种，可预处理每个位置左侧、右侧最近的 $1/2/3$ 下标，查询时取两侧距离的较小值；哨兵 $\pm\infty$ 使缺失颜色自然大于 $n$。

我们可以预处理出每个位置到左边最近的颜色 $1$,$2$,$3$ 的距离，以及每个位置到右边最近的颜色 $1$,$2$,$3$ 的距离，记录在数组 $\textit{left}$ 和 $\textit{right}$ 中。初始时 $\textit{left}[0][0] = \textit{left}[0][1] = \textit{left}[0][2] = -\infty$，而 $\textit{right}[n][0] = \textit{right}[n][1] = \textit{right}[n][2] = \infty$，其中 $n$ 是数组 $\textit{colors}$ 的长度。

然后对于每个查询 $(i, c)$，最小距离就是 $d = \min(i - \textit{left}[i + 1][c - 1], \textit{right}[i][c - 1][i] - i)$，如果 $d \gt n$，则不存在解决方案，此次查询的答案为 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{colors}$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing

> **Thinking**
>
> Walking left and right from $i$ for every query costs time proportional to queries times $n$. There are only three colors, so precompute the nearest index of each color on both sides. A query is the min of the two distances; $\pm\infty$ sentinels make a missing color larger than $n$.

We can preprocess the distance from each position to the nearest color $1$, $2$, $3$ on the left, and the distance from each position to the nearest color $1$, $2$, $3$ on the right, and record them in the arrays $\textit{left}$ and $\textit{right}$. Initially, $\textit{left}[0][0] = \textit{left}[0][1] = \textit{left}[0][2] = -\infty$, and $\textit{right}[n][0] = \textit{right}[n][1] = \textit{right}[n][2] = \infty$, where $n$ is the length of the array `colors`.

Then for each query $(i, c)$, the minimum distance is $d = \min(i - \textit{left}[i + 1][c - 1], \textit{right}[i][c - 1] - i)$. If $d > n$, there is no solution, and the answer to this query is $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{colors}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入颜色数组 colors 与 queries"]) --> A["正序扫描预处理各位置左侧最近 1/2/3 下标"]
    A --> B["倒序扫描预处理各位置右侧最近 1/2/3 下标"]
    B --> C["遍历查询 [i, c] 计算左右最近距离较小值"]
    C --> D{"最小距离超过数组长度?"}
    D -->|"是"| E["结果记为 -1"]
    D -->|"否"| F["结果记为最小距离"]
    E --> Z(["返回全部查询距离结果"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1182 Shortest Distance to Target Color.js](./1182%20Shortest%20Distance%20to%20Target%20Color.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-distance-to-target-color/description/
 */

function shortestDistanceColor(colors, queries) {
    const n = colors.length;
    const inf = 1 << 30;
    const right = Array(n + 1).fill(0).map(()=>Array(3).fill(inf));
    const left = Array(n + 1).fill(0).map(()=>Array(3).fill(-inf));
    for(let i = n - 1; i >= 0; --i){
        for(let j = 0; j < 3; ++j){
            right[i][j] = right[i + 1][j];
        }
        right[i][colors[i] - 1] = i;
    }
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j < 3; ++j){
            left[i][j] = left[i - 1][j];
        }
        left[i][colors[i - 1] - 1] = i - 1;
    }
    const ans = [];
    for (const [i, c] of queries){
        const d = Math.min(i - left[i + 1][c - 1], right[i][c - 1] - i);
        ans.push(d > n ? -1 : d);
    }
    return ans;
}
```

### Go

> 源码：[1182 Shortest Distance to Target Color.go](./1182%20Shortest%20Distance%20to%20Target%20Color.go)

```go
// @desc see:https://leetcode.com/problems/shortest-distance-to-target-color/description/

func shortestDistanceColor(colors []int, queries [][]int) (ans []int) {
	n := len(colors)
	const inf = 1 << 30
	right := make([][3]int, n+1)
	left := make([][3]int, n+1)
	right[n] = [3]int{inf, inf, inf}
	left[0] = [3]int{-inf, -inf, -inf}
	for i := n - 1; i >= 0; i-- {
		for j := 0; j < 3; j++ {
			right[i][j] = right[i+1][j]
		}
		right[i][colors[i]-1] = i
	}
	for i := 1; i <= n; i++ {
		for j := 0; j < 3; j++ {
			left[i][j] = left[i-1][j]
		}
		left[i][colors[i-1]-1] = i - 1
	}
	for _, q := range queries {
		i, c := q[0], q[1]-1
		d := min(i-left[i+1][c], right[i][c]-i)
		if d > n {
			d = -1
		}
		ans = append(ans, d)
	}
	return
}
```

### Rust

> 源码：[1182 Shortest Distance to Target Color.rs](./1182%20Shortest%20Distance%20to%20Target%20Color.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-distance-to-target-color/description/

impl Solution {
    pub fn shortest_distance_color(colors: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut res = vec![];
        let n = colors.len();
        let mut color_indexes: Vec<Vec<usize>> = vec![vec![]; 3];
        for i in 0..n {
            let c = colors[i] as usize - 1;
            color_indexes[c].push(i);
        }
        for q in queries {
            let i = q[0] as usize;
            let c = q[1] as usize - 1;
            let indexes = &color_indexes[c];
            match indexes.binary_search(&i) {
                Ok(_) => {
                    res.push(0);
                }
                Err(j) => {
                    let mut min = std::usize::MAX;
                    if j > 0 {
                        min = min.min(i - indexes[j - 1]);
                    }
                    if j < indexes.len() {
                        min = min.min(indexes[j] - i);
                    }
                    if min == std::usize::MAX {
                        res.push(-1);
                    } else {
                        res.push(min as i32);
                    }
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1182](https://leetcode.cn/problems/shortest-distance-to-target-color/description/) · [LeetCode #1182](https://leetcode.com/problems/shortest-distance-to-target-color/description/)。
