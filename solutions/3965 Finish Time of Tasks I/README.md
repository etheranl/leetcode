# [3965. 任务完成时间 I (Finish Time of Tasks I)](https://leetcode.cn/problems/finish-time-of-tasks-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/finish-time-of-tasks-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/finish-time-of-tasks-i/description/) | 源码：[JavaScript](./3965%20Finish%20Time%20of%20Tasks%20I.js) · [Go](./3965%20Finish%20Time%20of%20Tasks%20I.go) · [Rust](./3965%20Finish%20Time%20of%20Tasks%20I.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示项目中的任务数量，编号从 0 到 <code>n - 1</code>。这些任务以任务 0 为根的&nbsp;<strong>树&nbsp;</strong>的形式连接。这由一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示任务 <code>u<sub>i</sub></code> 是任务 <code>v<sub>i</sub></code> 的父节点。</p>

<p>同时给你一个长度为 <code>n</code> 的数组 <code>baseTime</code>，其中 <code>baseTime[i]</code> 表示完成任务 <code>i</code> 所需的时间。</p>

<p>每个任务的 <strong>完成时间</strong> 计算如下：</p>

<ul>
	<li>叶子任务：完成时间为 <code>baseTime[i]</code>。</li>
	<li>非叶子任务：
	<ul>
		<li>令&nbsp;<code>earliest</code> 为其子节点中的 <strong>最小</strong> 完成时间，<code>latest</code> 为其子节点中的 <strong>最大</strong> 完成时间。</li>
		<li>令&nbsp;<code>ownDuration</code> 为 <code>(latest - earliest) + baseTime[i]</code>。</li>
		<li>任务 <code>i</code> 的完成时间为 <code>latest + ownDuration</code>。</li>
	</ul>
	</li>
</ul>

<p>返回根任务 0 的完成时间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], baseTime = [9,5,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">17</span></p>

<p><strong>解释：</strong></p>
<svg height="100" viewbox="0 0 420 140" width="300" xmlns="http://www.w3.org/2000/svg"> <rect fill="white" height="100%" width="100%"></rect> <line stroke="black" stroke-width="2" x1="80" x2="210" y1="60" y2="60"></line> <line stroke="black" stroke-width="2" x1="210" x2="340" y1="60" y2="60"></line> <circle cx="80" cy="60" fill="white" r="24" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="16" text-anchor="middle" x="80" y="65">0</text> <text fill="black" font-size="14" text-anchor="middle" x="80" y="100">9</text> <circle cx="210" cy="60" fill="white" r="24" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="16" text-anchor="middle" x="210" y="65">1</text> <text fill="black" font-size="14" text-anchor="middle" x="210" y="100">5</text> <circle cx="340" cy="60" fill="white" r="24" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="16" text-anchor="middle" x="340" y="65">2</text> <text fill="black" font-size="14" text-anchor="middle" x="340" y="100">3</text> </svg>

<ul>
	<li>任务 2 是叶子节点，因此其完成时间为 <code>baseTime[2] = 3</code>。</li>
	<li>任务 1 有一个子任务 2：
	<ul>
		<li><code>earliest = latest = 3</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[1] = 5</code></li>
		<li>任务 1 的完成时间为 <code>3 + 5 = 8</code></li>
	</ul>
	</li>
	<li>任务 0 有一个完成时间为 8 的子任务：
	<ul>
		<li><code>earliest = latest = 8</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[0] = 9</code></li>
		<li>任务 0 的完成时间为 <code>8 + 9 = 17</code></li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[0,2]], baseTime = [4,7,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>
<svg height="130" viewbox="0 0 420 180" width="300" xmlns="http://www.w3.org/2000/svg"> <rect fill="white" height="100%" width="100%"></rect> <line stroke="black" stroke-width="2" x1="210" x2="110" y1="60" y2="130"></line> <line stroke="black" stroke-width="2" x1="210" x2="310" y1="60" y2="130"></line> <circle cx="210" cy="60" fill="white" r="24" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="16" text-anchor="middle" x="210" y="65">0</text> <text fill="black" font-size="14" text-anchor="middle" x="210" y="100">4</text> <circle cx="110" cy="130" fill="white" r="24" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="16" text-anchor="middle" x="110" y="135">1</text> <text fill="black" font-size="14" text-anchor="middle" x="110" y="170">7</text> <circle cx="310" cy="130" fill="white" r="24" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="16" text-anchor="middle" x="310" y="135">2</text> <text fill="black" font-size="14" text-anchor="middle" x="310" y="170">6</text> </svg>

<ul>
	<li>任务 1 是叶子节点，因此其完成时间为 <code>baseTime[1] = 7</code>。</li>
	<li>任务 2 是叶子节点，因此其完成时间为 <code>baseTime[2] = 6</code>。</li>
	<li>任务 0 有两个子任务，完成时间分别为 7 和 6：
	<ul>
		<li><code>earliest = 6</code>, <code>latest = 7</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[0] = (7 - 6) + 4 = 5</code></li>
		<li>任务 0 的完成时间为 <code>latest + ownDuration = 7 + 5 = 12</code></li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1],[0,2],[2,3]], baseTime = [5,8,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">18</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>任务 1 是叶子节点，因此其完成时间为 <code>baseTime[1] = 8</code>。</li>
	<li>任务 3 是叶子节点，因此其完成时间为 <code>baseTime[3] = 1</code>。</li>
	<li>任务 2 有一个子任务 3：
	<ul>
		<li><code>earliest = latest = 1</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[2] = 0 + 2 = 2</code></li>
		<li>任务 2 的完成时间为 <code>latest + ownDuration = 1 + 2 = 3</code></li>
	</ul>
	</li>
	<li>任务 0 有两个子任务，完成时间分别为 8 和 3：
	<ul>
		<li><code>earliest = 3</code>, <code>latest = 8</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[0] = (8 - 3) + 5 = 10</code></li>
		<li>任务 0 的完成时间为 <code>latest + ownDuration = 8 + 10 = 18</code></li>
	</ul>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length = n - 1</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>i </sub>!= v<sub>i</sub></code></li>
	<li>输入保证 <code>edges</code> 表示一棵有效的树。</li>
	<li><code>baseTime.length == n</code></li>
	<li><code>1 &lt;= baseTime[i] &lt;= 10<sup>5</sup></code></li>
	<li>每个任务的完成时间保证小于&nbsp;<code>2<sup>53</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 树已给定根为任务依赖，完成时间由子结点最早/最晚完成时间与自身 $\textit{baseTime}$ 共同决定，必须先得到全部子结点答案。
>
> 自底向上 DFS：叶子直接返回 $\textit{baseTime}[i]$；内部结点收集子结点完成时间的最小 $\textit{earliest}$ 与最大 $\textit{latest}$，自身耗时为 $\textit{latest}-\textit{earliest}+\textit{baseTime}[i]$，返回 $\textit{latest}$ 加上该耗时。
>
> 树边数为 $n-1$，一次 DFS 即根的完成时间。

首先根据边列表 $\textit{edges}$ 建树，用邻接表 $g$ 存储每个节点的子节点。

接着从根节点 $0$ 开始 DFS。定义函数 $\textit{dfs}(i)$ 返回任务 $i$ 的完成时间：

- 若 $i$ 是叶子节点，直接返回 $\textit{baseTime}[i]$；
- 否则，递归计算所有子节点的完成时间，记最早完成时间为 $\textit{earliest}$，最晚完成时间为 $\textit{latest}$；
- 当前任务的自身耗时为 $\textit{ownDuration} = (\textit{latest} - \textit{earliest}) + \textit{baseTime}[i]$；
- 任务 $i$ 的完成时间为 $\textit{latest} + \textit{ownDuration}$。

答案为 $\textit{dfs}(0)$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> The tree is the dependency graph. A node’s finish time needs every child’s finish time, plus its own $\textit{baseTime}$.
>
> DFS bottom-up: a leaf returns $\textit{baseTime}[i]$; an internal node takes $\textit{earliest}$ and $\textit{latest}$ among children, spends $\textit{latest}-\textit{earliest}+\textit{baseTime}[i]$, and returns $\textit{latest}$ plus that duration.
>
> The tree has $n-1$ edges, so one DFS is the root’s finish time.

First, build the tree from the edge list $\textit{edges}$ and store each node's children in an adjacency list $g$.

Then perform DFS starting from the root node $0$. Define a function $\textit{dfs}(i)$ that returns the finish time of task $i$:

- If $i$ is a leaf node, return $\textit{baseTime}[i]$ directly;
- Otherwise, recursively compute the finish times of all children, and let $\textit{earliest}$ and $\textit{latest}$ be the minimum and maximum among them;
- The own duration of the current task is $\textit{ownDuration} = (\textit{latest} - \textit{earliest}) + \textit{baseTime}[i]$;
- The finish time of task $i$ is $\textit{latest} + \textit{ownDuration}$.

The answer is $\textit{dfs}(0)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务树 edges 与 baseTime"]) --> A["构建有向邻接表并从根启动 DFS"]
    A --> B{"当前节点 i 是否为叶子?"}
    B -->|"是"| C(["直接返回 baseTime[i]"])
    B -->|"否"| D["递归收集所有子节点的完成时间"]
    D --> E["求子节点最早完成 earliest 与最晚完成 latest"]
    E --> Z(["返回 2 * latest - earliest + baseTime[i]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3965 Finish Time of Tasks I.js](./3965%20Finish%20Time%20of%20Tasks%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/finish-time-of-tasks-i/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} baseTime
 * @return {number}
 */
function finishTime(n, edges, baseTime) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
    }
    const dfs = (i)=>{
        if (g[i].length === 0) {
            return baseTime[i];
        }
        let earliest = Number.MAX_SAFE_INTEGER;
        let latest = -Number.MAX_SAFE_INTEGER;
        for (const j of g[i]){
            const a = dfs(j);
            earliest = Math.min(earliest, a);
            latest = Math.max(latest, a);
        }
        const ownDuration = latest - earliest + baseTime[i];
        return latest + ownDuration;
    };
    return dfs(0);
}
```

### Go

> 源码：[3965 Finish Time of Tasks I.go](./3965%20Finish%20Time%20of%20Tasks%20I.go)

```go
// @desc see:https://leetcode.com/problems/finish-time-of-tasks-i/description/

func finishTime(n int, edges [][]int, baseTime []int) int64 {
	g := make([][]int, n)

	for _, e := range edges {
		g[e[0]] = append(g[e[0]], e[1])
	}

	var dfs func(int) int64

	dfs = func(i int) int64 {
		if len(g[i]) == 0 {
			return int64(baseTime[i])
		}

		var INF int64 = 1 << 62
		var earliest int64 = INF
		var latest int64 = -INF

		for _, j := range g[i] {
			a := dfs(j)
			earliest = min(earliest, a)
			latest = max(latest, a)
		}

		ownDuration := (latest - earliest) + int64(baseTime[i])
		return latest + ownDuration
	}

	return dfs(0)
}
```

### Rust

> 源码：[3965 Finish Time of Tasks I.rs](./3965%20Finish%20Time%20of%20Tasks%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/finish-time-of-tasks-i/description/

impl Solution {
    pub fn finish_time(n: i32, edges: Vec<Vec<i32>>, base_time: Vec<i32>) -> i64 {
        let n_us = n as usize;
        let mut g = vec![Vec::new(); n_us];
        for e in edges {
            g[e[0] as usize].push(e[1] as usize);
        }

        fn dfs(i: usize, g: &[Vec<usize>], base_time: &[i32]) -> i64 {
            if g[i].is_empty() {
                return base_time[i] as i64;
            }
            let mut earliest = i64::MAX;
            let mut latest = i64::MIN;
            for &j in &g[i] {
                let a = dfs(j, g, base_time);
                earliest = earliest.min(a);
                latest = latest.max(a);
            }
            let own_duration = (latest - earliest) + base_time[i] as i64;
            latest + own_duration
        }

        dfs(0, &g, &base_time)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3965](https://leetcode.cn/problems/finish-time-of-tasks-i/description/) · [LeetCode #3965](https://leetcode.com/problems/finish-time-of-tasks-i/description/)。
