# [4015. 树的加权和 (Weighted Sum of a Tree)](https://leetcode.cn/problems/weighted-sum-of-a-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/weighted-sum-of-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/weighted-sum-of-a-tree/description/) | 源码：[JavaScript](./4015%20Weighted%20Sum%20of%20a%20Tree.js) · [Go](./4015%20Weighted%20Sum%20of%20a%20Tree.go) · [Rust](./4015%20Weighted%20Sum%20of%20a%20Tree.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>parent</code>，它表示一棵根节点编号为 0、节点编号范围为 0 到 <code>n - 1</code> 的有根树。</p>

<p>该树以节点 0 为<strong>&nbsp;根节点</strong>，因此 <code>parent[0] = -1</code>。对于每个满足 <code>1 &lt;= i &lt;= n - 1</code> 的节点 <code>i</code>，<code>parent[i]</code> 表示节点 <code>i</code> 的父节点。</p>

<p>另给定一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums[i]</code> 表示节点 <code>i</code> 的值。</p>

<p>对于深度为 <code>d</code> 的节点 <code>i</code>，其<strong>&nbsp;权重&nbsp;</strong>定义为 <code>nums[i] * (h - d + 1)</code>，其中 <code>h</code> 表示树的高度。</p>

<p>返回树中所有节点的<strong>&nbsp;权重之和</strong>&nbsp;。</p>

<p>节点的<strong>&nbsp;深度</strong>&nbsp;定义为从根节点到该节点的路径上包含的节点数量，其中根节点的深度为 1。</p>

<p>树的<strong>&nbsp;高度&nbsp;</strong>定义为所有节点深度的最大值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img alt="" src="./images/t1.png" style="width: 200px; height: 190px;" /></p>

<p><strong>输入：</strong> <span class="example-io">parent = [-1,0,0,0,2,2], nums = [5,2,3,1,4,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">37</span></p>

<p><strong>解释：</strong></p>

<p>该树的高度为 3。</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">节点</th>
			<th style="border: 1px solid black;"><code>nums[i]</code></th>
			<th style="border: 1px solid black;">深度（<code>d</code>）</th>
			<th style="border: 1px solid black;">权重</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>5 * (3 - 1 + 1) = 15</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>2 * (3 - 2 + 1) = 4</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>3 * (3 - 2 + 1) = 6</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>1 * (3 - 2 + 1) = 2</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>4 * (3 - 3 + 1) = 4</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>6 * (3 - 3 + 1) = 6</code></td>
		</tr>
	</tbody>
</table>

<p>所有节点的权重之和为 <code>15 + 4 + 6 + 2 + 4 + 6 = 37</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><img alt="" src="./images/t2.png" style="width: 250px; height: 56px;" /></p>

<p><strong>输入：</strong> <span class="example-io">parent = [-1,0,1,2], nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">20</span></p>

<p><strong>解释：</strong></p>

<p>该树的高度为 4。</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">节点</th>
			<th style="border: 1px solid black;"><code>nums[i]</code></th>
			<th style="border: 1px solid black;">深度（<code>d</code>）</th>
			<th style="border: 1px solid black;">权重</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 * (4 - 1 + 1) = 4</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>2 * (4 - 2 + 1) = 6</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>3 * (4 - 3 + 1) = 6</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;"><code>4 * (4 - 4 + 1) = 4</code></td>
		</tr>
	</tbody>
</table>

<p>所有节点的权重之和为 <code>4 + 6 + 6 + 4 = 20</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n == parent.length == nums.length</code></li>
	<li><code>parent[0] == -1</code></li>
	<li>对于所有 <code>i</code>，其中 <code>i</code> 位于 <code>[1, n - 1]</code>，均有 <code>0 &lt;= parent[i] &lt;= n - 1</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li>保证输入数组 <code>parent</code> 表示一棵以节点 0 为根节点的有效树。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 节点权值为 $\textit{nums}[i]\times(h-d_i+1)$。若先单独求树高再按定义累加，需要两遍遍历，且要把每个深度存下来。
>
> 把总和拆成 $h\sum\textit{nums}[i]+\sum\textit{nums}[i](1-d_i)$ 后，一次 BFS 即可边走边累加第二项，结束时的层数就是 $h$。
>
> 邻接表只保留父指向子的边，层次遍历的顺序与深度定义一致。

节点 $i$ 的权重为 $\textit{nums}[i] \times (h - d_i + 1)$，其中 $d_i$ 是节点 $i$ 的深度， $h$ 是树的高度。因此所有节点的权重之和为：

$$\sum_{i=0}^{n-1} \textit{nums}[i] \times (h - d_i + 1) = h \times \sum_{i=0}^{n-1} \textit{nums}[i] + \sum_{i=0}^{n-1} \textit{nums}[i] \times (1 - d_i)$$

我们可以用 BFS 按层遍历整棵树。遍历过程中维护当前层数 $d$（根节点为第 $1$ 层），并累加每个节点的 $\textit{nums}[i] \times (1 - d)$。遍历结束后， $d$ 即为树的高度 $h$，再加上 $h \times \sum \textit{nums}[i]$ 即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是节点个数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The weight of node $i$ is $\textit{nums}[i]\times(h-d_i+1)$. Computing the height first and then summing by definition needs two traversals and stored depths.
>
> Splitting the sum into $h\sum\textit{nums}[i]+\sum\textit{nums}[i](1-d_i)$ lets one BFS accumulate the second term while it walks; the number of layers at the end is $h$.
>
> The adjacency lists keep only parent-to-child edges, so the level order matches the depth definition.

The weight of node $i$ is $\textit{nums}[i] \times (h - d_i + 1)$, where $d_i$ is the depth of node $i$ and $h$ is the height of the tree. Therefore, the sum of the weights of all nodes is:

$$\sum_{i=0}^{n-1} \textit{nums}[i] \times (h - d_i + 1) = h \times \sum_{i=0}^{n-1} \textit{nums}[i] + \sum_{i=0}^{n-1} \textit{nums}[i] \times (1 - d_i)$$

We can use BFS to traverse the tree level by level. During the traversal, we maintain the current level $d$ (the root is at level $1$) and accumulate $\textit{nums}[i] \times (1 - d)$ for each node. After the traversal finishes, $d$ equals the height $h$ of the tree, and adding $h \times \sum \textit{nums}[i]$ gives the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 parent 数组与节点权值 nums"]) --> A["构建父指向子的邻接表并设根 0 入队"]
    A --> B{"BFS 队列非空?"}
    B -->|"是"| C["层数 d 加 1 并遍历本层节点 u"]
    C --> D["累加 nums[u] * (1 - d) 及节点总权和"]
    D --> B
    B -->|"否"| E["当前层数即为树高 h"]
    E --> Z(["返回 h * sum(nums) + 累加项"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4015 Weighted Sum of a Tree.js](./4015%20Weighted%20Sum%20of%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/weighted-sum-of-a-tree/description/
 */

/**
 * @param {number[]} parent
 * @param {number[]} nums
 * @return {number}
 */
function weightedSum(parent, nums) {
    const n = nums.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; i++){
        g[parent[i]].push(i);
    }
    let ans = 0n;
    let q = [
        0
    ];
    let d = 0;
    while(q.length > 0){
        d++;
        const nq = [];
        for (const i of q){
            ans += BigInt(nums[i]) * BigInt(1 - d);
            for (const son of g[i]){
                nq.push(son);
            }
        }
        q = nq;
    }
    let sum = 0n;
    for (const x of nums){
        sum += BigInt(x);
    }
    ans += BigInt(d) * sum;
    return Number(ans);
}
```

### Go

> 源码：[4015 Weighted Sum of a Tree.go](./4015%20Weighted%20Sum%20of%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/weighted-sum-of-a-tree/description/

func weightedSum(parent []int, nums []int) int64 {
	n := len(nums)

	g := make([][]int, n)

	for i := 1; i < n; i++ {
		g[parent[i]] = append(g[parent[i]], i)
	}

	var ans int64

	q := []int{0}

	d := 0

	for len(q) > 0 {
		d++

		nq := make([]int, 0)

		for _, i := range q {
			ans += int64(nums[i]) * int64(1-d)

			for _, son := range g[i] {
				nq = append(nq, son)
			}
		}

		q = nq
	}

	var sum int64
	for _, x := range nums {
		sum += int64(x)
	}

	ans += int64(d) * sum

	return ans
}
```

### Rust

> 源码：[4015 Weighted Sum of a Tree.rs](./4015%20Weighted%20Sum%20of%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/weighted-sum-of-a-tree/description/

impl Solution {
    pub fn weighted_sum(parent: Vec<i32>, nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[parent[i] as usize].push(i);
        }

        let mut ans = 0i64;
        let mut q = vec![0usize];
        let mut d = 0i64;

        while !q.is_empty() {
            d += 1;
            let mut nq = Vec::new();
            for &i in &q {
                ans += nums[i] as i64 * (1 - d);
                for &son in &g[i] {
                    nq.push(son);
                }
            }
            q = nq;
        }

        let sum: i64 = nums.iter().map(|&x| x as i64).sum();
        ans + d * sum
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4015](https://leetcode.cn/problems/weighted-sum-of-a-tree/description/) · [LeetCode #4015](https://leetcode.com/problems/weighted-sum-of-a-tree/description/)。
