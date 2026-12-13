# [3532. 针对图的路径存在性查询 I (Path Existence Queries in a Graph I)](https://leetcode.cn/problems/path-existence-queries-in-a-graph-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`数组`、`哈希表`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/path-existence-queries-in-a-graph-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-existence-queries-in-a-graph-i/description/) | 源码：[JavaScript](./3532%20Path%20Existence%20Queries%20in%20a%20Graph%20I.js) · [Go](./3532%20Path%20Existence%20Queries%20in%20a%20Graph%20I.go) · [Rust](./3532%20Path%20Existence%20Queries%20in%20a%20Graph%20I.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示图中的节点数量，这些节点按从 <code>0</code> 到 <code>n - 1</code>&nbsp;编号。</p>

<p>同时给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，该数组按&nbsp;<strong>非递减&nbsp;</strong>顺序排序，以及一个整数 <code>maxDiff</code>。</p>

<p>如果满足 <code>|nums[i] - nums[j]| &lt;= maxDiff</code>（即 <code>nums[i]</code> 和 <code>nums[j]</code> 的&nbsp;<strong>绝对差&nbsp;</strong>至多为 <code>maxDiff</code>），则节点 <code>i</code> 和节点 <code>j</code> 之间存在一条&nbsp;<strong>无向边&nbsp;</strong>。</p>

<p>此外，给你一个二维整数数组 <code>queries</code>。对于每个 <code>queries[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>，需要判断节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间是否存在路径。</p>

<p>返回一个布尔数组 <code>answer</code>，其中 <code>answer[i]</code> 等于 <code>true</code> 表示在第 <code>i</code> 个查询中节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在路径，否则为 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 2, nums = [1,3], maxDiff = 1, queries = [[0,0],[0,1]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[true,false]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>查询 <code>[0,0]</code>：节点 0 有一条到自己的显然路径。</li>
	<li>查询 <code>[0,1]</code>：节点 0 和节点 1 之间没有边，因为 <code>|nums[0] - nums[1]| = |1 - 3| = 2</code>，大于 <code>maxDiff</code>。</li>
	<li>因此，在处理完所有查询后，最终答案为 <code>[true, false]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 4, nums = [2,5,6,8], maxDiff = 2, queries = [[0,1],[0,2],[1,3],[2,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[false,false,true,true]</span></p>

<p><strong>解释:</strong></p>

<p>生成的图如下：</p>

<p><img alt="" src="./images/1745660506-eNVQtC-screenshot-2025-03-26-at-122249.png" style="width: 300px; height: 170px;" /></p>

<ul>
	<li>查询 <code>[0,1]</code>：节点 0 和节点 1 之间没有边，因为 <code>|nums[0] - nums[1]| = |2 - 5| = 3</code>，大于 <code>maxDiff</code>。</li>
	<li>查询 <code>[0,2]</code>：节点 0 和节点 2 之间没有边，因为 <code>|nums[0] - nums[2]| = |2 - 6| = 4</code>，大于 <code>maxDiff</code>。</li>
	<li>查询 <code>[1,3]</code>：节点 1 和节点 3 之间存在路径通过节点 2，因为 <code>|nums[1] - nums[2]| = |5 - 6| = 1</code> 和 <code>|nums[2] - nums[3]| = |6 - 8| = 2</code>，都小于等于 <code>maxDiff</code>。</li>
	<li>查询 <code>[2,3]</code>：节点 2 和节点 3 之间有一条边，因为 <code>|nums[2] - nums[3]| = |6 - 8| = 2</code>，等于 <code>maxDiff</code>。</li>
	<li>因此，在处理完所有查询后，最终答案为 <code>[false, false, true, true]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code> 按&nbsp;<strong>非递减&nbsp;</strong>顺序排序。</li>
	<li><code>0 &lt;= maxDiff &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：分组

> **思考**
>
> $\textit{nums}$ 已非降，边只连接差值不超过 $\textit{maxDiff}$ 的点，故连通块是下标连续的若干段。
>
> 从左扫描，相邻差超过阈值则新开一组编号。查询 $(u,v)$ 只需比较两组号是否相同。

根据题目描述，同一个连通分量的节点编号，一定是连续的。因此，我们可以用一个数组 $g$ 来记录每个节点所在的连通分量编号，用一个变量 $\textit{cnt}$ 来记录当前连通分量的编号。遍历 $\textit{nums}$ 数组，如果当前节点和前一个节点的差值大于 $\textit{maxDiff}$，则说明当前节点和前一个节点不在同一个连通分量中，我们就将 $\textit{cnt}$ 加 1。然后，我们将当前节点的连通分量编号赋值为 $\textit{cnt}$。

最后，对于每个查询 $(u, v)$，我们只需要判断 $g[u]$ 和 $g[v]$ 是否相等即可，如果相等，则说明 $u$ 和 $v$ 在同一个连通分量中，那么第 $i$ 个查询的答案就是 $\textit{true}$，否则就是 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{nums}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Grouping

> **Thinking**
>
> $\textit{nums}$ is already non-decreasing, and edges join values at most $\textit{maxDiff}$ apart, so each component is a contiguous index segment.
>
> Scan left to right and start a new group id when the adjacent gap exceeds the threshold. A query is true iff the two ids match.

According to the problem description, the node indices within the same connected component must be consecutive. Therefore, we can use an array $g$ to record the connected component index for each node and a variable $\textit{cnt}$ to track the current connected component index. As we iterate through the $\textit{nums}$ array, if the difference between the current node and the previous node is greater than $\textit{maxDiff}$, it indicates that the current node and the previous node are not in the same connected component. In this case, we increment $\textit{cnt}$. Then, we assign the current node's connected component index to $\textit{cnt}$.

Finally, for each query $(u, v)$, we only need to check whether $g[u]$ and $g[v]$ are equal. If they are equal, it means $u$ and $v$ are in the same connected component, and the answer for the $i$-th query is $\textit{true}$. Otherwise, the answer is $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{nums}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非降数组 nums、maxDiff 与查询"]) --> A["初始化分组数组 g 与连通组号 cnt = 0"]
    A --> B["遍历相邻元素检查差值"]
    B --> C{"nums[i] - nums[i-1] 大于 maxDiff?"}
    C -->|"是"| D["开启新连通分量 cnt 加 1"]
    C -->|"否"| E["沿用当前组号"]
    D --> F["记录 g[i] = cnt 后回答查询 g[u] == g[v]"]
    E --> F
    F --> Z(["返回布尔结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3532 Path Existence Queries in a Graph I.js](./3532%20Path%20Existence%20Queries%20in%20a%20Graph%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-existence-queries-in-a-graph-i/description/
 */

/**
 * @param {number} n
 * @param {number[]} nums
 * @param {number} maxDiff
 * @param {number[][]} queries
 * @return {boolean[]}
 */
function pathExistenceQueries(n, nums, maxDiff, queries) {
    const g = Array(n).fill(0);
    let cnt = 0;
    for(let i = 1; i < n; ++i){
        if (nums[i] - nums[i - 1] > maxDiff) {
            ++cnt;
        }
        g[i] = cnt;
    }
    return queries.map(([u, v])=>g[u] === g[v]);
}
```

### Go

> 源码：[3532 Path Existence Queries in a Graph I.go](./3532%20Path%20Existence%20Queries%20in%20a%20Graph%20I.go)

```go
// @desc see:https://leetcode.com/problems/path-existence-queries-in-a-graph-i/description/

func pathExistenceQueries(n int, nums []int, maxDiff int, queries [][]int) (ans []bool) {
	g := make([]int, n)
	cnt := 0
	for i := 1; i < n; i++ {
		if nums[i]-nums[i-1] > maxDiff {
			cnt++
		}
		g[i] = cnt
	}

	for _, q := range queries {
		u, v := q[0], q[1]
		ans = append(ans, g[u] == g[v])
	}
	return
}
```

### Rust

> 源码：[3532 Path Existence Queries in a Graph I.rs](./3532%20Path%20Existence%20Queries%20in%20a%20Graph%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/path-existence-queries-in-a-graph-i/description/

impl Solution {
    pub fn path_existence_queries(n: i32, nums: Vec<i32>, max_diff: i32, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let max_diff = max_diff.cast_unsigned();
        let mut roots = vec![0_u32; n.cast_unsigned() as usize].into_boxed_slice();

        let mut iter = nums
            .iter()
            .copied()
            .map(i32::cast_unsigned)
            .zip(&mut *roots)
            .enumerate();

        let mut prev = (iter.next().unwrap().1.0, 0);

        iter.for_each(|(i, current)| {
            *current.1 = if prev.0 + max_diff < current.0 { i as _ } else { prev.1 };
            prev = (current.0, *current.1);
        });

        queries
            .into_iter()
            .map(|query| {
                let [from, to]: [_; 2] = query.try_into().ok().unwrap();

                roots[from.cast_unsigned() as usize] == roots[to.cast_unsigned() as usize]
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3532](https://leetcode.cn/problems/path-existence-queries-in-a-graph-i/description/) · [LeetCode #3532](https://leetcode.com/problems/path-existence-queries-in-a-graph-i/description/)。
