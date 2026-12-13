# [1136. 并行课程 (Parallel Courses) 🔒](https://leetcode.cn/problems/parallel-courses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/parallel-courses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/parallel-courses/description/) | 源码：[JavaScript](./1136%20Parallel%20Courses.js) · [Go](./1136%20Parallel%20Courses.go) · [Rust](./1136%20Parallel%20Courses.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，表示编号从 <code>1</code> 到 <code>n</code> 的 <code>n</code> 门课程。另给你一个数组 <code>relations</code> ，其中 <code>relations[i] = [prevCourse<sub>i</sub>, nextCourse<sub>i</sub>]</code> ，表示课程 <code>prevCourse<sub>i</sub></code> 和课程 <code>nextCourse<sub>i</sub></code> 之间存在先修关系：课程 <code>prevCourse<sub>i</sub></code> 必须在 <code>nextCourse<sub>i</sub></code> 之前修读完成。</p>

<p>在一个学期内，你可以学习 <strong>任意数量</strong> 的课程，但前提是你已经在 <strong>上</strong> 一学期修读完待学习课程的所有先修课程。</p>

<div class="original__bRMd">
<div>
<p>请你返回学完全部课程所需的 <strong>最少</strong> 学期数。如果没有办法做到学完全部这些课程的话，就返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/course1graph.jpg" style="width: 222px; height: 222px;" />
<pre>
<strong>输入：</strong>n = 3, relations = [[1,3],[2,3]]
<strong>输出：</strong>2
<strong>解释：</strong>上图表示课程之间的关系图：
在第一学期，可以修读课程 1 和 2 。
在第二学期，可以修读课程 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/course2graph.jpg" style="width: 222px; height: 222px;" />
<pre>
<strong>输入：</strong>n = 3, relations = [[1,2],[2,3],[3,1]]
<strong>输出：</strong>-1
<strong>解释：</strong>没有课程可以学习，因为它们互为先修课程。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5000</code></li>
	<li><code>1 &lt;= relations.length &lt;= 5000</code></li>
	<li><code>relations[i].length == 2</code></li>
	<li><code>1 &lt;= prevCourse<sub>i</sub>, nextCourse<sub>i</sub> &lt;= n</code></li>
	<li><code>prevCourse<sub>i</sub> != nextCourse<sub>i</sub></code></li>
	<li>所有 <code>[prevCourse<sub>i</sub>, nextCourse<sub>i</sub>]</code> <strong>互不相同</strong></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 学期数是有向图中最长的先修链，且同一学期只能修当前入度为 $0$ 的课。按层做拓扑排序：每层同时修完队列中的课，层数即学期数。若结束后仍有课未修，则存在环，返回 $-1$。

我们可以先将课程之间的先修关系建立图 $g$，并统计每个课程的入度 $\textit{indeg}$。

然后我们将入度为 $0$ 的课程入队，然后开始进行拓扑排序。每次从队列中取出一个课程，将其出队，并将其出度的课程的入度减 $1$，如果减 $1$ 后入度为 $0$，则将该课程入队。当队列为空时，如果还有课程没有修完，则说明无法修完所有课程，返回 $-1$。否则返回修完所有课程所需的学期数。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为课程数和先修关系数。

## Solution Explanation (English)

### Solution 1: Topological Sorting

> **Thinking**
>
> The number of semesters is the longest chain of prerequisites; a semester can take every course whose indegree is now $0$. Layered Kahn topology: each layer is one semester. Leftover courses mean a cycle, so return $-1$.

We can first build a graph $g$ to represent the prerequisite relationships between courses, and count the in-degree $\textit{indeg}$ of each course.

Then we enqueue the courses with an in-degree of $0$ and start topological sorting. Each time, we dequeue a course from the queue, reduce the in-degree of the courses that it points to by $1$, and if the in-degree becomes $0$ after reduction, we enqueue that course. When the queue is empty, if there are still courses that have not been completed, it means that it is impossible to complete all courses, so we return $-1$. Otherwise, we return the number of semesters required to complete all courses.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of courses and the number of prerequisite relationships, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入课程数 n 与先修关系"]) --> A["建邻接表 g 并统计每门课入度 indeg"]
    A --> B["将所有入度为 0 的课程入队"]
    B --> C{"队列非空?"}
    C -->|"是"| D["当前层全部出队, 学期数加 1, 已修数累加"]
    D --> E["后继课程入度减 1, 变为 0 则入队"]
    E --> C
    C -->|"否"| F{"已修课程数 = n?"}
    F -->|"是"| G(["返回最少学期数"])
    F -->|"否"| Z(["存在环, 返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1136 Parallel Courses.js](./1136%20Parallel%20Courses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/parallel-courses/description/
 */

function minimumSemesters(n, relations) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    const indeg = new Array(n).fill(0);
    for (const [prev, nxt] of relations){
        g[prev - 1].push(nxt - 1);
        indeg[nxt - 1]++;
    }
    const q = [];
    for(let i = 0; i < n; ++i){
        if (indeg[i] === 0) {
            q.push(i);
        }
    }
    let ans = 0;
    while(q.length){
        ++ans;
        for(let k = q.length; k; --k){
            const i = q.shift();
            --n;
            for (const j of g[i]){
                if (--indeg[j] === 0) {
                    q.push(j);
                }
            }
        }
    }
    return n === 0 ? ans : -1;
}
```

### Go

> 源码：[1136 Parallel Courses.go](./1136%20Parallel%20Courses.go)

```go
// @desc see:https://leetcode.com/problems/parallel-courses/description/

func minimumSemesters(n int, relations [][]int) (ans int) {
	g := make([][]int, n)
	indeg := make([]int, n)
	for _, r := range relations {
		prev, nxt := r[0]-1, r[1]-1
		g[prev] = append(g[prev], nxt)
		indeg[nxt]++
	}
	q := []int{}
	for i, v := range indeg {
		if v == 0 {
			q = append(q, i)
		}
	}
	for len(q) > 0 {
		ans++
		for k := len(q); k > 0; k-- {
			i := q[0]
			q = q[1:]
			n--
			for _, j := range g[i] {
				indeg[j]--
				if indeg[j] == 0 {
					q = append(q, j)
				}
			}
		}
	}
	if n == 0 {
		return
	}
	return -1
}
```

### Rust

> 源码：[1136 Parallel Courses.rs](./1136%20Parallel%20Courses.rs)

```rust
// @desc see:https://leetcode.com/problems/parallel-courses/description/

use std::collections::VecDeque;

impl Solution {
    pub fn minimum_semesters(n: i32, relations: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut adj = vec![vec![]; n];
        let mut degree = vec![0; n];
        for edge in relations {
            let x = edge[0] as usize - 1;
            let y = edge[1] as usize - 1;
            adj[x].push(y);
            degree[y] += 1;
        }
        let mut visited = vec![false; n];
        let mut queue = VecDeque::new();
        for i in 0..n {
            if degree[i] == 0 {
                visited[i] = true;
                queue.push_back(i);
            }
        }
        let mut res = 0;
        while !queue.is_empty() {
            let n = queue.len();
            res += 1;
            for _ in 0..n {
                let u = queue.pop_front().unwrap();
                for &v in adj[u].iter() {
                    degree[v] -= 1;
                    if !visited[v] && degree[v] == 0 {
                        visited[v] = true;
                        queue.push_back(v);
                    }
                }
            }
        }
        if visited.into_iter().all(|x| x) {
            res
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1136](https://leetcode.cn/problems/parallel-courses/description/) · [LeetCode #1136](https://leetcode.com/problems/parallel-courses/description/)。
