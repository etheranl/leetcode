# [2445. 值为 1 的节点数 (Number of Nodes With Value One) 🔒](https://leetcode.cn/problems/number-of-nodes-with-value-one/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`数组`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-nodes-with-value-one/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-nodes-with-value-one/description/) | 源码：[JavaScript](./2445%20Number%20of%20Nodes%20With%20Value%20One.js) · [Go](./2445%20Number%20of%20Nodes%20With%20Value%20One.go) · [Rust](./2445%20Number%20of%20Nodes%20With%20Value%20One.rs)

## 题目描述

<p>有一个&nbsp;<strong>无向&nbsp;</strong>树，有 <code>n</code> 个节点，节点标记为从 <code>1</code> 到 <code>n</code>&nbsp;，还有&nbsp;<code>n - 1</code> 条边。给定整数 <code>n</code>。标记为 <code>v</code> 的节点的父节点是标记为&nbsp;<code>floor (v / 2)</code>&nbsp;的节点。树的根节点是标记为 <code>1</code> 的节点。</p>

<ul>
	<li>例如，如果 <code>n = 7</code>，那么标记为 <code>3</code> 的节点将标记&nbsp;<code>floor(3 / 2) = 1</code> 的节点作为其父节点，标记为 <code>7</code> 的节点将标记&nbsp;<code>floor(7 / 2) = 3</code> 的节点作为其父节点。</li>
</ul>

<p>你还得到一个整数数组 <code>queries</code>。最初，每个节点的值都是 <code>0</code>。对于每个查询 <code>queries[i]</code>，您应该翻转节点标记为&nbsp;<code>queries[i]</code> 的子树中的所有值。</p>

<p>在&nbsp;<strong>处理完所有查询后</strong>，返回<em>值为 <code>1</code> 的节点总数。</em></p>

<p><b>注意</b>:</p>

<ul>
	<li>翻转节点的值意味着值为 <code>0</code> 的节点变为 <code>1</code>，反之亦然。</li>
	<li><code>floor(x)</code>&nbsp;相当于将 <code>x</code> 舍入到最接近的整数。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/ex1.jpg" style="width: 600px; height: 297px;" />
<pre>
<strong>输入:</strong> n = 5 , queries = [1,2,5]
<strong>输出:</strong> 3
<strong>解释:</strong> 上图显示了执行查询后的树结构及其状态。蓝色节点表示值 0，红色节点表示值 1。
在处理查询之后，有三个红色节点 (值为 1 的节点): 1、3、5。
</pre>

<p><strong class="example">示例 2:</strong></p>
<img alt="" src="./images/ex2.jpg" style="width: 650px; height: 88px;" />
<pre>
<strong>输入:</strong> n = 3, queries = [2,3,3]
<strong>输出:</strong> 1
<strong>解释:</strong> 上图显示了执行查询后的树结构及其状态。蓝色节点表示值 0，红色节点表示值 1。
在处理查询之后，有一个红色节点 (值为 1 的节点): 2。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 完全二叉树中一次查询翻转某点及其整棵子树。同一节点查询偶数次抵消，故先按查询次数奇偶过滤。
>
> 对奇数次查询的根做一次 DFS 翻转子树。节点至多 $n$，每位查询根只处理一次，再统计值为 $1$ 的个数。

根据题意，我们可以模拟每次查询的过程，即将查询节点及其子树的节点值反转。最后统计节点值为 1 的节点个数即可。

这里有一个优化点，每个节点及其对应的子树，如果经过了偶数次查询，那么节点值不会发生变化，因此我们可以记录每个节点的查询次数，对于奇数次查询的节点及其子树，才进行反转。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A query flips a node and its whole subtree in a perfect binary heap. Even queries cancel, so keep a node only when it is queried an odd number of times.
>
> DFS from each remaining root to flip its subtree, then count ones. Each query root is processed once.

According to the problem description, we can simulate the process of each query, that is, reverse the values of the query node and its subtree nodes. Finally, count the number of nodes with a value of 1.

There is an optimization point here. If a node and its corresponding subtree have been queried an even number of times, the node value will not change. Therefore, we can record the number of queries for each node, and only reverse the nodes and their subtrees that have been queried an odd number of times.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与查询数组 queries"]) --> A["统计每个节点被直接查询的次数存入 flipCount"]
    A --> B["遍历节点 i = 1..n（或对奇数次查询节点做 DFS 传播）"]
    B --> C["沿完全二叉树父节点 i / 2 向上累加总翻转次数"]
    C --> D{"节点累计翻转总次数为奇数?"}
    D -->|"是"| E["最终节点值为 1，计数 result 加 1"]
    D -->|"否"| F["翻转偶数次抵消，节点值仍为 0"]
    E --> Z(["统计完成，返回 result"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2445 Number of Nodes With Value One.js](./2445%20Number%20of%20Nodes%20With%20Value%20One.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-nodes-with-value-one/description/
 */

/**
 * @param {number} n
 * @param {number[]} queries
 * @return {number}
 */
var numberOfNodes = function(n, queries) {
  const flipCount = new Array(n + 1).fill(0);

  for (const query of queries) {
    flipCount[query]++;
  }

  let result = 0;
  for (let i = 1; i <= n; i++) {
    let totalFlips = 0;
    let current = i;

    while (current >= 1) {
      totalFlips += flipCount[current];
      current = Math.floor(current / 2);
    }

    if (totalFlips % 2 === 1) {
      result++;
    }
  }

  return result;
};
```

### Go

> 源码：[2445 Number of Nodes With Value One.go](./2445%20Number%20of%20Nodes%20With%20Value%20One.go)

```go
// @desc see:https://leetcode.com/problems/number-of-nodes-with-value-one/description/

func numberOfNodes(n int, queries []int) int {
	tree := make([]int, n+1)
	cnt := make([]int, n+1)
	for _, v := range queries {
		cnt[v]++
	}
	var dfs func(int)
	dfs = func(i int) {
		if i > n {
			return
		}
		tree[i] ^= 1
		dfs(i << 1)
		dfs(i<<1 | 1)
	}
	for i, v := range cnt {
		if v%2 == 1 {
			dfs(i)
		}
	}
	ans := 0
	for _, v := range tree {
		ans += v
	}
	return ans
}
```

### Rust

> 源码：[2445 Number of Nodes With Value One.rs](./2445%20Number%20of%20Nodes%20With%20Value%20One.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-nodes-with-value-one/description/

impl Solution {
    pub fn number_of_nodes(n: i32, queries: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut tree = vec![0i32; n + 1];
        let mut cnt = vec![0i32; n + 1];
        for v in queries {
            cnt[v as usize] += 1;
        }

        fn dfs(i: usize, n: usize, tree: &mut [i32]) {
            if i > n {
                return;
            }
            tree[i] ^= 1;
            dfs(i << 1, n, tree);
            dfs((i << 1) | 1, n, tree);
        }

        for i in 1..=n {
            if cnt[i] % 2 == 1 {
                dfs(i, n, &mut tree);
            }
        }
        tree.into_iter().sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2445](https://leetcode.cn/problems/number-of-nodes-with-value-one/description/) · [LeetCode #2445](https://leetcode.com/problems/number-of-nodes-with-value-one/description/)。
