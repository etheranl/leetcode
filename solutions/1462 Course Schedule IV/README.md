# [1462. 课程表 IV (Course Schedule IV)](https://leetcode.cn/problems/course-schedule-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`
>
> [力扣中文题面](https://leetcode.cn/problems/course-schedule-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/course-schedule-iv/description/) | 源码：[JavaScript](./1462%20Course%20Schedule%20IV.js) · [Go](./1462%20Course%20Schedule%20IV.go) · [Rust](./1462%20Course%20Schedule%20IV.rs)

## 题目描述

<p>你总共需要上<meta charset="UTF-8" />&nbsp;<code>numCourses</code>&nbsp;门课，课程编号依次为 <code>0</code>&nbsp;到&nbsp;<code>numCourses-1</code>&nbsp;。你会得到一个数组&nbsp;<code>prerequisite</code> ，其中<meta charset="UTF-8" />&nbsp;<code>prerequisites[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示如果你想选<meta charset="UTF-8" />&nbsp;<code>b<sub>i</sub></code> 课程，你<strong> 必须</strong> 先选<meta charset="UTF-8" />&nbsp;<code>a<sub>i</sub></code>&nbsp;课程。</p>

<ul>
	<li>有的课会有直接的先修课程，比如如果想上课程 <code>1</code>&nbsp;，你必须先上课程 <code>0</code>&nbsp;，那么会以 <code>[0,1]</code>&nbsp;数对的形式给出先修课程数对。</li>
</ul>

<p>先决条件也可以是 <strong>间接</strong> 的。如果课程 <code>a</code> 是课程 <code>b</code> 的先决条件，课程 <code>b</code> 是课程 <code>c</code> 的先决条件，那么课程 <code>a</code> 就是课程 <code>c</code> 的先决条件。</p>

<p>你也得到一个数组<meta charset="UTF-8" />&nbsp;<code>queries</code>&nbsp;，其中<meta charset="UTF-8" />&nbsp;<code>queries[j] = [u<sub>j</sub>, v<sub>j</sub>]</code>。对于第 <code>j</code> 个查询，您应该回答课程<meta charset="UTF-8" />&nbsp;<code>u<sub>j</sub></code>&nbsp;是否是课程<meta charset="UTF-8" />&nbsp;<code>v<sub>j</sub></code>&nbsp;的先决条件。</p>

<p>返回一个布尔数组 <code>answer</code> ，其中 <code>answer[j]</code> 是第 <code>j</code> 个查询的答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/courses4-1-graph.jpg" /></p>

<pre>
<strong>输入：</strong>numCourses = 2, prerequisites = [[1,0]], queries = [[0,1],[1,0]]
<strong>输出：</strong>[false,true]
<strong>解释：</strong>[1, 0] 数对表示在你上课程 0 之前必须先上课程 1。
课程 0 不是课程 1 的先修课程，但课程 1 是课程 0 的先修课程。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>numCourses = 2, prerequisites = [], queries = [[1,0],[0,1]]
<strong>输出：</strong>[false,false]
<strong>解释：</strong>没有先修课程对，所以每门课程之间是独立的。
</pre>

<p><strong class="example">示例 3：</strong></p>

<p><img alt="" src="./images/courses4-3-graph.jpg" /></p>

<pre>
<strong>输入：</strong>numCourses = 3, prerequisites = [[1,2],[1,0],[2,0]], queries = [[1,0],[1,2]]
<strong>输出：</strong>[true,true]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>2 &lt;= numCourses &lt;= 100</code></li>
	<li><code>0 &lt;= prerequisites.length &lt;= (numCourses * (numCourses - 1) / 2)</code></li>
	<li><code>prerequisites[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub>&nbsp;&lt;= numCourses - 1</code></li>
	<li><code>a<sub>i</sub>&nbsp;!= b<sub>i</sub></code></li>
	<li>每一对<meta charset="UTF-8" />&nbsp;<code>[a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;都 <strong>不同</strong></li>
	<li>先修课程图中没有环。</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub>&nbsp;&lt;= numCourses - 1</code></li>
	<li><code>u<sub>i</sub>&nbsp;!= v<sub>i</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：Floyd 算法

> **思考**
>
> 查询多组「 $a$ 是否为 $b$ 的先修」，即有向图可达性。课程数通常不大，用布尔邻接矩阵跑 Floyd，枚举中转点闭包全部可达对，查询 $O(1)$。

我们创建一个二维数组 $f$，其中 $f[i][j]$ 表示节点 $i$ 到节点 $j$ 是否可达。

接下来，我们遍历先修课程数组 $\textit{prerequisites}$，对于其中的每一项 $[a, b]$，我们将 $f[a][b]$ 设为 $\textit{true}$。

然后，我们使用 Floyd 算法计算出所有节点对之间的可达性。

具体地，我们使用三重循环，首先枚举中间点 $k$，接下来枚举起点 $i$，最后枚举终点 $j$。对于每一次循环，如果节点 $i$ 到节点 $k$ 可达，且节点 $k$ 到节点 $j$ 可达，那么节点 $i$ 到节点 $j$ 也是可达的，我们将 $f[i][j]$ 设为 $\textit{true}$。

在计算完所有节点对之间的可达性之后，对于每一个查询 $[a, b]$，我们直接返回 $f[a][b]$ 即可。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Floyd's Algorithm

> **Thinking**
>
> Each query asks whether $a$ is a prerequisite of $b$, i.e. reachability. With a modest number of courses, Floyd on a Boolean matrix closes the graph; each query is then $O(1)$.

We create a 2D array $f$, where $f[i][j]$ indicates whether node $i$ can reach node $j$.

Next, we iterate through the prerequisites array $\textit{prerequisites}$. For each item $[a, b]$ in it, we set $f[a][b]$ to $\textit{true}$.

Then, we use Floyd's algorithm to compute the reachability between all pairs of nodes.

Specifically, we use three nested loops: first enumerating the intermediate node $k$, then the starting node $i$, and finally the ending node $j$. For each iteration, if node $i$ can reach node $k$ and node $k$ can reach node $j$, then node $i$ can also reach node $j$, and we set $f[i][j]$ to $\textit{true}$.

After computing the reachability between all pairs of nodes, for each query $[a, b]$, we can directly return $f[a][b]$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入课程数 n、先修边 prerequisites 与 queries"]) --> A["初始化 n×n 布尔可达矩阵 f，置先修边 f[a][b] = true"]
    A --> B["运行 Floyd：三层枚举中转点 k、起点 i、终点 j"]
    B --> C["传递闭包更新 f[i][j] = f[i][j] 或 (f[i][k] 且 f[k][j])"]
    C --> D{"是否完成全部中转点扫描?"}
    D -->|"否"| B
    D -->|"是"| E["遍历 queries[u, v]，直接读取 f[u][v]"]
    E --> Z(["返回所有查询的布尔结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1462 Course Schedule IV.js](./1462%20Course%20Schedule%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/course-schedule-iv/description/
 */

/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @param {number[][]} queries
 * @return {boolean[]}
 */
function checkIfPrerequisite(n, prerequisites, queries) {
    const f = Array.from({
        length: n
    }, ()=>Array(n).fill(false));
    prerequisites.forEach(([a, b])=>f[a][b] = true);
    for(let k = 0; k < n; ++k){
        for(let i = 0; i < n; ++i){
            for(let j = 0; j < n; ++j){
                f[i][j] ||= f[i][k] && f[k][j];
            }
        }
    }
    return queries.map(([a, b])=>f[a][b]);
}
```

### Go

> 源码：[1462 Course Schedule IV.go](./1462%20Course%20Schedule%20IV.go)

```go
// @desc see:https://leetcode.com/problems/course-schedule-iv/description/

func checkIfPrerequisite(n int, prerequisites [][]int, queries [][]int) (ans []bool) {
	f := make([][]bool, n)
	for i := range f {
		f[i] = make([]bool, n)
	}
	for _, p := range prerequisites {
		f[p[0]][p[1]] = true
	}
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			for j := 0; j < n; j++ {
				f[i][j] = f[i][j] || (f[i][k] && f[k][j])
			}
		}
	}
	for _, q := range queries {
		ans = append(ans, f[q[0]][q[1]])
	}
	return
}
```

### Rust

> 源码：[1462 Course Schedule IV.rs](./1462%20Course%20Schedule%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/course-schedule-iv/description/

impl Solution {
    fn unwrap_edge(edge: Vec<i32>) -> (usize, usize) {
        let [from, to] = edge.try_into().ok().unwrap();

        (from.cast_unsigned() as usize, to.cast_unsigned() as usize)
    }

    pub fn check_if_prerequisite(num_courses: i32, prerequisites: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let n = num_courses.cast_unsigned() as usize;
        let mut cache = vec![false; n * n].into_boxed_slice();

        for edge in prerequisites {
            let (from, to) = Self::unwrap_edge(edge);

            cache[n * from + to] = true;
        }

        for target in cache.iter_mut().step_by(n + 1) {
            *target = true;
        }

        for middle in 0..n {
            for start in 0..n {
                for end in 0..n {
                    cache[n * start + end] |= cache[n * start + middle] && cache[n * middle + end];
                }
            }
        }

        queries
            .into_iter()
            .map(|query| {
                let (from, to) = Self::unwrap_edge(query);

                cache[n * from + to]
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1462](https://leetcode.cn/problems/course-schedule-iv/description/) · [LeetCode #1462](https://leetcode.com/problems/course-schedule-iv/description/)。
