# [2509. 查询树中环的长度 (Cycle Length Queries in a Tree)](https://leetcode.cn/problems/cycle-length-queries-in-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`数组`、`二叉树`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/cycle-length-queries-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cycle-length-queries-in-a-tree/description/) | 源码：[JavaScript](./2509%20Cycle%20Length%20Queries%20in%20a%20Tree.js) · [Go](./2509%20Cycle%20Length%20Queries%20in%20a%20Tree.go) · [Rust](./2509%20Cycle%20Length%20Queries%20in%20a%20Tree.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，表示你有一棵含有&nbsp;<code>2<sup>n</sup> - 1</code>&nbsp;个节点的 <strong>完全二叉树</strong>&nbsp;。根节点的编号是&nbsp;<code>1</code>&nbsp;，树中编号在<code>[1, 2<sup>n - 1</sup> - 1]</code>&nbsp;之间，编号为&nbsp;<code>val</code>&nbsp;的节点都有两个子节点，满足：</p>

<ul>
	<li>左子节点的编号为&nbsp;<code>2 * val</code></li>
	<li>右子节点的编号为&nbsp;<code>2 * val + 1</code></li>
</ul>

<p>给你一个长度为 <code>m</code>&nbsp;的查询数组 <code>queries</code>&nbsp;，它是一个二维整数数组，其中&nbsp;<code>queries[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;。对于每个查询，求出以下问题的解：</p>

<ol>
	<li>在节点编号为&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间添加一条边。</li>
	<li>求出图中环的长度。</li>
	<li>删除节点编号为&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间新添加的边。</li>
</ol>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>环</strong> 是开始和结束于同一节点的一条路径，路径中每条边都只会被访问一次。</li>
	<li>环的长度是环中边的数目。</li>
	<li>在树中添加额外的边后，两个点之间可能会有多条边。</li>
</ul>

<p>请你返回一个长度为 <code>m</code>&nbsp;的数组<em>&nbsp;</em><code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个查询的结果<i>。</i></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/bexample1.png" style="width: 647px; height: 128px;" /></p>

<pre>
<b>输入：</b>n = 3, queries = [[5,3],[4,7],[2,3]]
<b>输出：</b>[4,5,3]
<b>解释：</b>上图是一棵有 2<sup>3</sup> - 1 个节点的树。红色节点表示添加额外边后形成环的节点。
- 在节点 3 和节点 5 之间添加边后，环为 [5,2,1,3] ，所以第一个查询的结果是 4 。删掉添加的边后处理下一个查询。
- 在节点 4 和节点 7 之间添加边后，环为 [4,2,1,3,7] ，所以第二个查询的结果是 5 。删掉添加的边后处理下一个查询。
- 在节点 2 和节点 3 之间添加边后，环为 [2,1,3] ，所以第三个查询的结果是 3 。删掉添加的边。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/aexample2.png" style="width: 146px; height: 71px;" /></p>

<pre>
<b>输入：</b>n = 2, queries = [[1,2]]
<b>输出：</b>[2]
<b>解释：</b>上图是一棵有 2<sup>2</sup> - 1 个节点的树。红色节点表示添加额外边后形成环的节点。
- 在节点 1 和节点 2 之间添加边后，环为 [2,1] ，所以第一个查询的结果是 2 。删掉添加的边。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 30</code></li>
	<li><code>m == queries.length</code></li>
	<li><code>1 &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>1 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= 2<sup>n</sup> - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：求最近公共祖先

> **思考**
>
> 完全二叉树中加边 $(a,b)$ 形成的环长等于 $a$ 到 $b$ 的路径长度加一。若对每个查询建树再求距离， $n$ 可达 $30$，节点数为 $2^n-1$，建树本身不可接受。
>
> 父结点编号为 $\lfloor x/2\rfloor$，即右移一位。两结点沿父指针上移，始终先移动编号较大者，直至相遇，所走步数加一即为环长。这正是完全二叉树中求 LCA 的过程。

对于每次查询，我们找出 $a$, $b$ 两个节点的最近公共祖先，并且记录向上走的步数，那么此次查询的答案就是步数加一。

求最近公共祖先时，如果 $a \gt b$，那么我们将 $a$ 往父节点移动；如果 $a \lt b$，我们将 $b$ 往其父节点移动。过程中累计步数，直至 $a = b$。

时间复杂度 $O(nm)$。其中 $m$ 为数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Finding the Lowest Common Ancestor

> **Thinking**
>
> In a perfect binary tree the cycle created by edge $(a,b)$ has length equal to the path $a$– $b$ plus one. Building the tree for $n$ up to $30$ would materialize $2^n-1$ nodes.
>
> A parent is $\lfloor x/2\rfloor$, i.e. a right shift. Walk both nodes upward, always moving the larger label, until they meet; the number of steps plus one is the cycle length. That walk is exactly the LCA computation on this numbering.

For each query, we find the lowest common ancestor of the two nodes $a$ and $b$, and record the number of steps taken upwards. The answer to the query is the number of steps plus one.

To find the lowest common ancestor, if $a > b$, we move $a$ to its parent node; if $a < b$, we move $b$ to its parent node. We accumulate the number of steps until $a = b$.

The time complexity is $O(nm)$, where $m$ is the length of the $\textit{queries}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树深 n 与查询列表 queries"]) --> A["遍历每次查询 (a, b)"]
    A --> B["令 x = a, y = b, 环长 pathLength = 1"]
    B --> C{"x 是否等于 y?"}
    C -->|"否"| D["将较大编号整除 2 上移父节点，pathLength 加 1"]
    C -->|"是"| E["相遇即得 LCA，记录 pathLength 入结果"]
    D --> C
    E -->|"下一查询"| A
    A -->|"查询结束"| Z(["返回各查询环长数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2509 Cycle Length Queries in a Tree.js](./2509%20Cycle%20Length%20Queries%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cycle-length-queries-in-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var cycleLengthQueries = function(n, queries) {
  const result = [];

  for (const [a, b] of queries) {
    let x = a;
    let y = b;
    let pathLength = 1;

    while (x !== y) {
      if (x > y) {
        x = Math.floor(x / 2);
      } else {
        y = Math.floor(y / 2);
      }
      pathLength++;
    }

    result.push(pathLength);
  }

  return result;
};
```

### Go

> 源码：[2509 Cycle Length Queries in a Tree.go](./2509%20Cycle%20Length%20Queries%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/cycle-length-queries-in-a-tree/description/

func cycleLengthQueries(n int, queries [][]int) []int {
	ans := []int{}
	for _, q := range queries {
		a, b := q[0], q[1]
		t := 1
		for a != b {
			if a > b {
				a >>= 1
			} else {
				b >>= 1
			}
			t++
		}
		ans = append(ans, t)
	}
	return ans
}
```

### Rust

> 源码：[2509 Cycle Length Queries in a Tree.rs](./2509%20Cycle%20Length%20Queries%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/cycle-length-queries-in-a-tree/description/

impl Solution {
    pub fn cycle_length_queries(n: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        _ = n;

        queries
            .into_iter()
            .map(|query| {
                let [a, b] = <[_; 2]>::map(query.try_into().ok().unwrap(), i32::cast_unsigned);
                let (a, b) = if b < a { (b, a) } else { (a, b) };
                let a_depth = a.ilog2();
                let b_depth = b.ilog2();

                let common = a
                    >> ((a ^ (b >> (b_depth - a_depth)))
                        .checked_ilog2()
                        .unwrap_or(u32::MAX)
                        .wrapping_add(1));

                let common_depth = common.ilog2();

                (a_depth + b_depth - common_depth * 2 + 1).cast_signed()
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2509](https://leetcode.cn/problems/cycle-length-queries-in-a-tree/description/) · [LeetCode #2509](https://leetcode.com/problems/cycle-length-queries-in-a-tree/description/)。
