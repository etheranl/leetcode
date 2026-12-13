# [1042. 不邻接植花 (Flower Planting With No Adjacent)](https://leetcode.cn/problems/flower-planting-with-no-adjacent/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`图的着色`
>
> [力扣中文题面](https://leetcode.cn/problems/flower-planting-with-no-adjacent/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flower-planting-with-no-adjacent/description/) | 源码：[JavaScript](./1042%20Flower%20Planting%20With%20No%20Adjacent.js) · [Go](./1042%20Flower%20Planting%20With%20No%20Adjacent.go) · [Rust](./1042%20Flower%20Planting%20With%20No%20Adjacent.rs)

## 题目描述

<p>有 <code>n</code> 个花园，按从&nbsp;<code>1</code>&nbsp;到 <code>n</code> 标记。另有数组 <code>paths</code> ，其中 <code>paths[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;描述了花园&nbsp;<code>x<sub>i</sub></code> 到花园&nbsp;<code>y<sub>i</sub></code> 的双向路径。在每个花园中，你打算种下四种花之一。</p>

<p>另外，所有花园 <strong>最多</strong> 有 <strong>3</strong> 条路径可以进入或离开.</p>

<p>你需要为每个花园选择一种花，使得通过路径相连的任何两个花园中的花的种类互不相同。</p>

<p><em>以数组形式返回 <strong>任一</strong> 可行的方案作为答案&nbsp;<code>answer</code>，其中&nbsp;<code>answer[i]</code>&nbsp;为在第&nbsp;<code>(i+1)</code>&nbsp;个花园中种植的花的种类。花的种类用 &nbsp;1、2、3、4 表示。保证存在答案。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, paths = [[1,2],[2,3],[3,1]]
<strong>输出：</strong>[1,2,3]
<strong>解释：</strong>
花园 1 和 2 花的种类不同。
花园 2 和 3 花的种类不同。
花园 3 和 1 花的种类不同。
因此，[1,2,3] 是一个满足题意的答案。其他满足题意的答案有 [1,2,4]、[1,4,2] 和 [3,2,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4, paths = [[1,2],[3,4]]
<strong>输出：</strong>[1,2,1,2]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4, paths = [[1,2],[2,3],[3,4],[4,1],[1,3],[2,4]]
<strong>输出：</strong>[1,2,3,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= paths.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>paths[i].length == 2</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= n</code></li>
	<li><code>x<sub>i</sub> != y<sub>i</sub></code></li>
	<li>每个花园 <strong>最多</strong> 有 <strong>3</strong> 条路径可以进入或离开</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 每个花园至多三条边，四种花，四色定理保证可染，不必回溯搜索。按编号依次给尚未使用的颜色即可。
>
> 先建邻接表，对花园 $x$ 收集邻居已用颜色，再在 $1..4$ 中取一个未用的写入。
>
> 一度至多为 $3$，总能找到一种颜色，一遍线性扫完。

我们先根据数组 $\textit{paths}$ 构建图 $g$，其中 $g[x]$ 表示与花园 $x$ 相邻的花园列表。

接下来，对于每个花园 $x$，我们先找出与 $x$ 相邻的花园 $y$，并将 $y$ 花园中种植的花的种类标记为已使用。然后我们从花的种类 $1$ 开始枚举，直到找到一个未被使用的花的种类 $c$，将 $c$ 标记为 $x$ 花园中种植的花的种类，然后继续枚举下一个花园。

枚举结束后，返回答案即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是花园的数量和路径的数量。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Degree is at most three and there are four colors, so a greedy coloring works and backtracking is unnecessary.
>
> Build the adjacency list. For garden $x$ collect colors already used by neighbors and assign the first free color in $1..4$.
>
> A vertex of degree $\le 3$ always has a free color; one pass finishes.

We first construct a graph $g$ based on the array $\textit{paths}$, where $g[x]$ represents the list of gardens adjacent to garden $x$.

Next, for each garden $x$, we first find the gardens $y$ adjacent to $x$ and mark the types of flowers planted in garden $y$ as used. Then, we enumerate the flower types starting from $1$ until we find a flower type $c$ that has not been used. We assign $c$ as the flower type for garden $x$ and continue to the next garden.

After the enumeration is complete, we return the result.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ is the number of gardens and $m$ is the number of paths.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入花园数 n 与边列表 paths"]) --> A["构建无向图邻接表 g"]
    A --> B["顺序遍历花园 x 从 0 到 n - 1"]
    B --> C["标记 x 所有邻居已使用的花色 used"]
    C --> D["从 1 到 4 选择首个未用花色填入 ans[x]"]
    D --> B
    B -->|"遍历完成"| Z(["返回花色数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1042 Flower Planting With No Adjacent.js](./1042%20Flower%20Planting%20With%20No%20Adjacent.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flower-planting-with-no-adjacent/description/
 */

/**
 * @param {number} n
 * @param {number[][]} paths
 * @return {number[]}
 */
function gardenNoAdj(n, paths) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [x, y] of paths){
        g[x - 1].push(y - 1);
        g[y - 1].push(x - 1);
    }
    const ans = Array(n).fill(0);
    for(let x = 0; x < n; ++x){
        const used = Array(5).fill(false);
        for (const y of g[x]){
            used[ans[y]] = true;
        }
        for(let c = 1; c < 5; ++c){
            if (!used[c]) {
                ans[x] = c;
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1042 Flower Planting With No Adjacent.go](./1042%20Flower%20Planting%20With%20No%20Adjacent.go)

```go
// @desc see:https://leetcode.com/problems/flower-planting-with-no-adjacent/description/

func gardenNoAdj(n int, paths [][]int) []int {
	g := make([][]int, n)
	for _, p := range paths {
		x, y := p[0]-1, p[1]-1
		g[x] = append(g[x], y)
		g[y] = append(g[y], x)
	}
	ans := make([]int, n)
	for x := 0; x < n; x++ {
		used := [5]bool{}
		for _, y := range g[x] {
			used[ans[y]] = true
		}
		for c := 1; c < 5; c++ {
			if !used[c] {
				ans[x] = c
				break
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1042 Flower Planting With No Adjacent.rs](./1042%20Flower%20Planting%20With%20No%20Adjacent.rs)

```rust
// @desc see:https://leetcode.com/problems/flower-planting-with-no-adjacent/description/

impl Solution {
    pub fn garden_no_adj(n: i32, paths: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![vec![]; n];

        for path in paths {
            let (x, y) = (path[0] as usize - 1, path[1] as usize - 1);
            g[x].push(y);
            g[y].push(x);
        }

        let mut ans = vec![0; n];
        for x in 0..n {
            let mut used = [false; 5];
            for &y in &g[x] {
                used[ans[y] as usize] = true;
            }
            for c in 1..5 {
                if !used[c] {
                    ans[x] = c as i32;
                    break;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1042](https://leetcode.cn/problems/flower-planting-with-no-adjacent/description/) · [LeetCode #1042](https://leetcode.com/problems/flower-planting-with-no-adjacent/description/)。
