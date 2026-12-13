# [1791. 找出星型图的中心节点 (Find Center of Star Graph)](https://leetcode.cn/problems/find-center-of-star-graph/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`图`
>
> [力扣中文题面](https://leetcode.cn/problems/find-center-of-star-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-center-of-star-graph/description/) | 源码：[JavaScript](./1791%20Find%20Center%20of%20Star%20Graph.js) · [Go](./1791%20Find%20Center%20of%20Star%20Graph.go) · [Rust](./1791%20Find%20Center%20of%20Star%20Graph.rs)

## 题目描述

<p>有一个无向的 <strong>星型</strong> 图，由 <code>n</code> 个编号从 <code>1</code> 到 <code>n</code> 的节点组成。星型图有一个 <strong>中心</strong> 节点，并且恰有 <code>n - 1</code> 条边将中心节点与其他每个节点连接起来。</p>

<p>给你一个二维整数数组 <code>edges</code> ，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示在节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在一条边。请你找出并返回 <code>edges</code> 所表示星型图的中心节点。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/star_graph.png" style="width: 331px; height: 321px;" />
<pre>
<strong>输入：</strong>edges = [[1,2],[2,3],[4,2]]
<strong>输出：</strong>2
<strong>解释：</strong>如上图所示，节点 2 与其他每个节点都相连，所以节点 2 是中心节点。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>edges = [[1,2],[5,1],[1,3],[1,4]]
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 <= n <= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 <= u<sub>i,</sub> v<sub>i</sub> <= n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li>题目数据给出的 <code>edges</code> 表示一个有效的星型图</li>
</ul>

## 解题思路（中文）

### 方法一：直接比较前两条边的点

> **思考**
>
> 星图中心与其余所有点相连，因此任意两条边都经过中心。不必建图。
>
> 看第一条边的两个端点，哪个出现在第二条边里，那个就是中心。

中心点的特点是，它与其他所有点都相连，因此只要比较前两条边的点，如果有相同的点，那么这个点就是中心点。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Directly Compare the Points of the First Two Edges

> **Thinking**
>
> The star center is incident to every edge, so any two edges share it. No graph is needed.
>
> Whichever endpoint of the first edge also appears in the second edge is the center.

The characteristic of the center point is that it is connected to all other points. Therefore, as long as we compare the points of the first two edges, if there are the same points, then this point is the center point.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入边数组 edges"]) --> A["读取前两条边 (a, b) 与 (c, d)"]
    A --> B{"a == c 或 a == d?"}
    B -->|"是"| C(["中心节点为 a"])
    B -->|"否"| D(["中心节点为 b"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1791 Find Center of Star Graph.js](./1791%20Find%20Center%20of%20Star%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-center-of-star-graph/description/
 */

/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function (edges) {
    const [a, b] = edges[0];
    const [c, d] = edges[1];
    return a == c || a == d ? a : b;
};
```

### Go

> 源码：[1791 Find Center of Star Graph.go](./1791%20Find%20Center%20of%20Star%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/find-center-of-star-graph/description/

func findCenter(edges [][]int) int {
	a, b := edges[0][0], edges[0][1]
	c, d := edges[1][0], edges[1][1]
	if a == c || a == d {
		return a
	}
	return b
}
```

### Rust

> 源码：[1791 Find Center of Star Graph.rs](./1791%20Find%20Center%20of%20Star%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/find-center-of-star-graph/description/

impl Solution {
    pub fn find_center(edges: Vec<Vec<i32>>) -> i32 {
        if edges[0][0] == edges[1][0] || edges[0][0] == edges[1][1] {
            return edges[0][0];
        }
        edges[0][1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1791](https://leetcode.cn/problems/find-center-of-star-graph/description/) · [LeetCode #1791](https://leetcode.com/problems/find-center-of-star-graph/description/)。
