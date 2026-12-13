# [2246. 相邻字符不同的最长路径 (Longest Path With Different Adjacent Characters)](https://leetcode.cn/problems/longest-path-with-different-adjacent-characters/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`图`、`拓扑排序`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-path-with-different-adjacent-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-path-with-different-adjacent-characters/description/) | 源码：[JavaScript](./2246%20Longest%20Path%20With%20Different%20Adjacent%20Characters.js) · [Go](./2246%20Longest%20Path%20With%20Different%20Adjacent%20Characters.go) · [Rust](./2246%20Longest%20Path%20With%20Different%20Adjacent%20Characters.rs)

## 题目描述

<p>给你一棵 <strong>树</strong>（即一个连通、无向、无环图），根节点是节点 <code>0</code> ，这棵树由编号从 <code>0</code> 到 <code>n - 1</code> 的 <code>n</code> 个节点组成。用下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的数组 <code>parent</code> 来表示这棵树，其中 <code>parent[i]</code> 是节点 <code>i</code> 的父节点，由于节点 <code>0</code> 是根节点，所以 <code>parent[0] == -1</code> 。</p>

<p>另给你一个字符串 <code>s</code> ，长度也是 <code>n</code> ，其中 <code>s[i]</code> 表示分配给节点 <code>i</code> 的字符。</p>

<p>请你找出路径上任意一对相邻节点都没有分配到相同字符的 <strong>最长路径</strong> ，并返回该路径的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/testingdrawio.png" style="width: 201px; height: 241px;" /></p>

<pre>
<strong>输入：</strong>parent = [-1,0,0,1,1,2], s = "abacbe"
<strong>输出：</strong>3
<strong>解释：</strong>任意一对相邻节点字符都不同的最长路径是：0 -&gt; 1 -&gt; 3 。该路径的长度是 3 ，所以返回 3 。
可以证明不存在满足上述条件且比 3 更长的路径。 
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/graph2drawio.png" style="width: 201px; height: 221px;" /></p>

<pre>
<strong>输入：</strong>parent = [-1,0,0,0], s = "aabc"
<strong>输出：</strong>3
<strong>解释：</strong>任意一对相邻节点字符都不同的最长路径是：2 -&gt; 0 -&gt; 3 。该路径的长度为 3 ，所以返回 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == parent.length == s.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li>对所有 <code>i &gt;= 1</code> ，<code>0 &lt;= parent[i] &lt;= n - 1</code> 均成立</li>
	<li><code>parent[0] == -1</code></li>
	<li><code>parent</code> 表示一棵有效的树</li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP

> **思考**
>
> 在树上找一条相邻字符均不同的最长路径。 $n \le 10^5$，不能枚举端点对。路径要么完全落在某一子树，要么在某点处把两条合法向下链拼起来。
>
> DFS 返回「从当前点向下、且第一步字符不同」的最长链长。对每个儿子先递归；仅当 $s[i]\neq s[j]$ 时，用当前次长链与这条新链更新全局答案，并维护最长向下链。根上再加一（计入自身）。一次遍历即可。

我们先根据数组 $\textit{parent}$ 构建邻接表 $g$，其中 $g[i]$ 表示节点 $i$ 的所有子节点。

然后我们从根节点开始 DFS，对于每个节点 $i$，我们遍历 $g[i]$ 中的每个子节点 $j$，如果 $s[i] \neq s[j]$，那么我们就可以从 $i$ 节点出发，经过 $j$ 节点，到达某个叶子节点，这条路径的长度为 $x = 1 + \textit{dfs}(j)$，我们用 $mx$ 记录最长的一条从节点 $i$ 出发的路径长度。同时，在遍历的过程中，更新答案 $\textit{ans} = \max(\textit{ans}, mx + x)$。

最后，我们返回 $\textit{ans} + 1$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数。

## Solution Explanation (English)

### Solution 1: Tree-shaped DP

> **Thinking**
>
> We want the longest tree path whose adjacent labels differ. $n \le 10^5$ forbids pairing endpoints. A path either stays in one subtree or is the join of two downward chains at a vertex.
>
> DFS returns the longest downward chain whose first step has a different character. For each child, join the current best chain with the new one when labels differ, and keep the best downward length. Adding one at the end counts the node itself.

First, we construct an adjacency list $g$ based on the array $\textit{parent}$, where $g[i]$ represents all child nodes of node $i$.

Then we start DFS from the root node. For each node $i$, we traverse each child node $j$ in $g[i]$. If $s[i] \neq s[j]$, then we can start from node $i$, pass through node $j$, and reach a leaf node. The length of this path is $x = 1 + \textit{dfs}(j)$. We use $mx$ to record the longest path length starting from node $i$. At the same time, we update the answer $\textit{ans} = \max(\textit{ans}, mx + x)$ during the traversal process.

Finally, we return $\textit{ans} + 1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 parent 与字符 s"]) --> A["构建树邻接表并从根 0 DFS"]
    A --> B["递归求子节点 j 的最长向下链 x"]
    B --> C{"s[i] ≠ s[j]?"}
    C -->|"是"| D["用 mx + x + 1 更新 ans 并维护 mx"]
    C -->|"否"| B
    D --> B
    B -->|"子节点遍历完"| Z(["向上返回 mx + 1 并最终输出 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2246 Longest Path With Different Adjacent Characters.js](./2246%20Longest%20Path%20With%20Different%20Adjacent%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-path-with-different-adjacent-characters/description/
 */

/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number}
 */
function longestPath(parent, s) {
    const n = parent.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; ++i){
        g[parent[i]].push(i);
    }
    let ans = 0;
    const dfs = (i)=>{
        let mx = 0;
        for (const j of g[i]){
            const x = dfs(j) + 1;
            if (s[i] !== s[j]) {
                ans = Math.max(ans, mx + x);
                mx = Math.max(mx, x);
            }
        }
        return mx;
    };
    dfs(0);
    return ans + 1;
}
```

### Go

> 源码：[2246 Longest Path With Different Adjacent Characters.go](./2246%20Longest%20Path%20With%20Different%20Adjacent%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/longest-path-with-different-adjacent-characters/description/

func longestPath(parent []int, s string) int {
	n := len(parent)
	g := make([][]int, n)
	for i := 1; i < n; i++ {
		g[parent[i]] = append(g[parent[i]], i)
	}
	ans := 0
	var dfs func(int) int
	dfs = func(i int) int {
		mx := 0
		for _, j := range g[i] {
			x := dfs(j) + 1
			if s[i] != s[j] {
				ans = max(ans, x+mx)
				mx = max(mx, x)
			}
		}
		return mx
	}
	dfs(0)
	return ans + 1
}
```

### Rust

> 源码：[2246 Longest Path With Different Adjacent Characters.rs](./2246%20Longest%20Path%20With%20Different%20Adjacent%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-path-with-different-adjacent-characters/description/

impl Solution {
    fn helper(nodes: &[(u8, Vec<u32>)], node: &(u8, Vec<u32>), result: &mut u32) -> u32 {
        let mut max_1 = 0;
        let mut max_2 = 0;

        node.1.iter().for_each(|&child| {
            let child = &nodes[child as usize];
            let child_length = Self::helper(nodes, child, result);

            if child.0 != node.0 && child_length > max_2 {
                if child_length > max_1 {
                    max_2 = max_1;
                    max_1 = child_length;
                } else {
                    max_2 = child_length;
                }
            }
        });

        let length = max_1 + 1;

        *result = (*result).max(length + max_2);

        length
    }

    pub fn longest_path(parent: Vec<i32>, s: String) -> i32 {
        let mut nodes = s.into_bytes().into_iter().map(|c| (c, Vec::new())).collect::<Box<_>>();

        (0..).zip(parent).for_each(|(child, parent)| {
            if let Some(children) = nodes.get_mut(parent as usize) {
                children.1.push(child);
            }
        });

        let mut result = 0;

        Self::helper(&nodes, &nodes[0], &mut result);

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2246](https://leetcode.cn/problems/longest-path-with-different-adjacent-characters/description/) · [LeetCode #2246](https://leetcode.com/problems/longest-path-with-different-adjacent-characters/description/)。
