# [2322. 从树中删除边的最小分数 (Minimum Score After Removals on a Tree)](https://leetcode.cn/problems/minimum-score-after-removals-on-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-score-after-removals-on-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/description/) | 源码：[JavaScript](./2322%20Minimum%20Score%20After%20Removals%20on%20a%20Tree.js) · [Go](./2322%20Minimum%20Score%20After%20Removals%20on%20a%20Tree.go) · [Rust](./2322%20Minimum%20Score%20After%20Removals%20on%20a%20Tree.rs)

## 题目描述

<p>存在一棵无向连通树，树中有编号从 <code>0</code> 到 <code>n - 1</code> 的 <code>n</code> 个节点， 以及 <code>n - 1</code> 条边。</p>

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，长度为 <code>n</code> ，其中 <code>nums[i]</code> 表示第 <code>i</code> 个节点的值。另给你一个二维整数数组 <code>edges</code> ，长度为 <code>n - 1</code> ，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示树中存在一条位于节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间的边。</p>

<p>删除树中两条 <strong>不同</strong> 的边以形成三个连通组件。对于一种删除边方案，定义如下步骤以计算其分数：</p>

<ol>
	<li>分别获取三个组件 <strong>每个</strong> 组件中所有节点值的异或值。</li>
	<li><strong>最大</strong> 异或值和 <strong>最小</strong> 异或值的 <strong>差值</strong> 就是这一种删除边方案的分数。</li>
</ol>

<ul>
	<li>例如，三个组件的节点值分别是：<code>[4,5,7]</code>、<code>[1,9]</code> 和 <code>[3,3,3]</code> 。三个异或值分别是 <code>4 ^ 5 ^ 7 = <em><strong>6</strong></em></code>、<code>1 ^ 9 = <em><strong>8</strong></em></code> 和 <code>3 ^ 3 ^ 3 = <em><strong>3</strong></em></code> 。最大异或值是 <code>8</code> ，最小异或值是 <code>3</code> ，分数是 <code>8 - 3 = 5</code> 。</li>
</ul>

<p>返回在给定树上执行任意删除边方案可能的 <strong>最小</strong> 分数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1drawio.png" style="width: 193px; height: 190px;">
<pre><strong>输入：</strong>nums = [1,5,5,4,11], edges = [[0,1],[1,2],[1,3],[3,4]]
<strong>输出：</strong>9
<strong>解释：</strong>上图展示了一种删除边方案。
- 第 1 个组件的节点是 [1,3,4] ，值是 [5,4,11] 。异或值是 5 ^ 4 ^ 11 = 10 。
- 第 2 个组件的节点是 [0] ，值是 [1] 。异或值是 1 = 1 。
- 第 3 个组件的节点是 [2] ，值是 [5] 。异或值是 5 = 5 。
分数是最大异或值和最小异或值的差值，10 - 1 = 9 。
可以证明不存在分数比 9 小的删除边方案。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2drawio.png" style="width: 287px; height: 150px;">
<pre><strong>输入：</strong>nums = [5,5,2,4,4,2], edges = [[0,1],[1,2],[5,2],[4,3],[1,3]]
<strong>输出：</strong>0
<strong>解释：</strong>上图展示了一种删除边方案。
- 第 1 个组件的节点是 [3,4] ，值是 [4,4] 。异或值是 4 ^ 4 = 0 。
- 第 2 个组件的节点是 [1,0] ，值是 [5,5] 。异或值是 5 ^ 5 = 0 。
- 第 3 个组件的节点是 [2,5] ，值是 [2,2] 。异或值是 2 ^ 2 = 0 。
分数是最大异或值和最小异或值的差值，0 - 0 = 0 。
无法获得比 0 更小的分数 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>3 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>8</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>edges</code> 表示一棵有效的树</li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 子树异或和

> **思考**
>
> 删两条边得到三块，分数为三块异或和的极差。 $n \le 1000$，枚举边对再各算一遍异或过于笨重。整树异或 $s$ 固定，一块的异或等于其子树异或。
>
> 先指定一条被删边，得到含根块异或 $s_1$。再在该块内 DFS，每个子树异或 $s_2$ 对应第二条删除。三块即为 $s\oplus s_1$、 $s_2$、 $s_1\oplus s_2$。枚举根与邻边覆盖所有无序边对。

我们记树的异或和为 $s$，即 $s = \textit{nums}[0] \oplus \textit{nums}[1] \oplus \ldots \oplus \textit{nums}[n-1]$。

接下来，枚举 $[0..n)$ 的每个点 $i$ 作为树的根节点，将根节点与某个子节点 $j$ 相连的边作为第一条被删除的边。这样我们就获得了两个连通块，我们记包含根节点 $i$ 的连通块的异或和为 $s_1$，然后我们对包含根节点 $i$ 的连通块进行 DFS，计算出每个子树的异或和，记每次 DFS 计算出的子树异或和为 $s_2$。那么三个连通块的异或和分别为 $s \oplus s_1$, $s_2$ 和 $s_1 \oplus s_2$。我们需要计算这三个异或和的最大值和最小值，记为 $mx$ 和 $mn$，那么对于枚举的每一种情况，得到的分数为 $mx - mn$。求所有情况的最小值作为答案。

计算每个子树的异或和可以通过 DFS 实现。定义一个函数 $\textit{dfs}(i, fa)$，表示从节点 $i$ 开始 DFS，而 $fa$ 是节点 $i$ 的父节点。函数返回值为以节点 $i$ 为根的子树的异或和。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是树的节点数。

## Solution Explanation (English)

### Solution 1: DFS + Subtree XOR Sum

> **Thinking**
>
> Deleting two edges yields three components; the score is the range of their XORs. $n \le 1000$, so pairing edges and recomputing XOR is heavy. The whole-tree XOR $s$ is fixed, and a component XOR equals a subtree XOR after rooting.
>
> Delete one edge first to get the root-side XOR $s_1$. DFS inside that block; each subtree XOR $s_2$ is the second cut. The three values are $s\oplus s_1$, $s_2$, and $s_1\oplus s_2$. Trying every root and neighbor covers all unordered edge pairs.

We denote the XOR sum of the tree as $s$, i.e., $s = \textit{nums}[0] \oplus \textit{nums}[1] \oplus \ldots \oplus \textit{nums}[n-1]$.

Next, we enumerate each node $i$ in $[0..n)$ as the root of the tree, and treat the edge connecting the root node to some child node $j$ as the first edge to be removed. This gives us two connected components. We denote the XOR sum of the connected component containing root node $i$ as $s_1$, then we perform DFS on the connected component containing root node $i$ to calculate the XOR sum of each subtree, denoting each XOR sum calculated by DFS as $s_2$. The XOR sums of the three connected components are $s \oplus s_1$, $s_2$, and $s_1 \oplus s_2$. We need to calculate the maximum and minimum values of these three XOR sums, denoted as $mx$ and $mn$. For each enumerated case, the score is $mx - mn$. We find the minimum value among all cases as the answer.

The XOR sum of each subtree can be calculated through DFS. We define a function $\textit{dfs}(i, fa)$, which represents starting DFS from node $i$, where $fa$ is the parent node of node $i$. The function returns the XOR sum of the subtree rooted at node $i$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the tree.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点权值 nums 与树边 edges"]) --> A["建邻接表, 计算整树异或和 s"]
    A --> B["枚举每条无向边作为第一条删边"]
    B --> C["DFS 求一侧连通块异或和 s1"]
    C --> D["再在该侧 DFS 求各子树异或和 s2 作为第二条删边"]
    D --> E["三块异或分别为 s⊕s1, s2, s1⊕s2, 更新极差最小分数"]
    E -->|"下一条边"| B
    E -->|"枚举结束"| Z(["返回最小分数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2322 Minimum Score After Removals on a Tree.js](./2322%20Minimum%20Score%20After%20Removals%20on%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
function minimumScore(nums, edges) {
    const n = nums.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const s = nums.reduce((a, b)=>a ^ b, 0);
    let s1 = 0;
    let ans = Number.MAX_SAFE_INTEGER;
    function dfs(i, fa) {
        let res = nums[i];
        for (const j of g[i]){
            if (j !== fa) {
                res ^= dfs(j, i);
            }
        }
        return res;
    }
    function dfs2(i, fa) {
        let res = nums[i];
        for (const j of g[i]){
            if (j !== fa) {
                const s2 = dfs2(j, i);
                res ^= s2;
                const mx = Math.max(s ^ s1, s2, s1 ^ s2);
                const mn = Math.min(s ^ s1, s2, s1 ^ s2);
                ans = Math.min(ans, mx - mn);
            }
        }
        return res;
    }
    for(let i = 0; i < n; ++i){
        for (const j of g[i]){
            s1 = dfs(i, j);
            dfs2(i, j);
        }
    }
    return ans;
}
```

### Go

> 源码：[2322 Minimum Score After Removals on a Tree.go](./2322%20Minimum%20Score%20After%20Removals%20on%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/description/

func minimumScore(nums []int, edges [][]int) int {
	n := len(nums)
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	s, s1 := 0, 0
	ans := math.MaxInt32
	for _, x := range nums {
		s ^= x
	}
	var dfs func(i, fa int) int
	dfs = func(i, fa int) int {
		res := nums[i]
		for _, j := range g[i] {
			if j != fa {
				res ^= dfs(j, i)
			}
		}
		return res
	}
	var dfs2 func(i, fa int) int
	dfs2 = func(i, fa int) int {
		res := nums[i]
		for _, j := range g[i] {
			if j != fa {
				s2 := dfs2(j, i)
				res ^= s2
				mx := max(s^s1, s2, s1^s2)
				mn := min(s^s1, s2, s1^s2)
				ans = min(ans, mx-mn)
			}
		}
		return res
	}
	for i := 0; i < n; i++ {
		for _, j := range g[i] {
			s1 = dfs(i, j)
			dfs2(i, j)
		}
	}
	return ans
}
```

### Rust

> 源码：[2322 Minimum Score After Removals on a Tree.rs](./2322%20Minimum%20Score%20After%20Removals%20on%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/description/

impl Solution {
    pub fn minimum_score(nums: Vec<i32>, edges: Vec<Vec<i32>>) -> i32 {
        let n = nums.len();
        let mut g = vec![vec![]; n];
        for e in edges.iter() {
            let a = e[0] as usize;
            let b = e[1] as usize;
            g[a].push(b);
            g[b].push(a);
        }
        let mut s1 = 0;
        let mut ans = i32::MAX;
        let s = nums.iter().fold(0, |acc, &x| acc ^ x);

        fn dfs(i: usize, fa: usize, g: &Vec<Vec<usize>>, nums: &Vec<i32>) -> i32 {
            let mut res = nums[i];
            for &j in &g[i] {
                if j != fa {
                    res ^= dfs(j, i, g, nums);
                }
            }
            res
        }

        fn dfs2(
            i: usize,
            fa: usize,
            g: &Vec<Vec<usize>>,
            nums: &Vec<i32>,
            s: i32,
            s1: i32,
            ans: &mut i32,
        ) -> i32 {
            let mut res = nums[i];
            for &j in &g[i] {
                if j != fa {
                    let s2 = dfs2(j, i, g, nums, s, s1, ans);
                    res ^= s2;
                    let mx = (s ^ s1).max(s2).max(s1 ^ s2);
                    let mn = (s ^ s1).min(s2).min(s1 ^ s2);
                    *ans = (*ans).min(mx - mn);
                }
            }
            res
        }

        for i in 0..n {
            for &j in &g[i] {
                s1 = dfs(i, j, &g, &nums);
                dfs2(i, j, &g, &nums, s, s1, &mut ans);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2322](https://leetcode.cn/problems/minimum-score-after-removals-on-a-tree/description/) · [LeetCode #2322](https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/description/)。
