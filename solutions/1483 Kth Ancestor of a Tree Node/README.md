# [1483. 树节点的第 K 个祖先 (Kth Ancestor of a Tree Node)](https://leetcode.cn/problems/kth-ancestor-of-a-tree-node/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`广度优先搜索`、`设计`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-ancestor-of-a-tree-node/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-ancestor-of-a-tree-node/description/) | 源码：[JavaScript](./1483%20Kth%20Ancestor%20of%20a%20Tree%20Node.js) · [Go](./1483%20Kth%20Ancestor%20of%20a%20Tree%20Node.go) · [Rust](./1483%20Kth%20Ancestor%20of%20a%20Tree%20Node.rs)

## 题目描述

<p>给你一棵树，树上有 <code>n</code> 个节点，按从 <code>0</code> 到 <code>n-1</code> 编号。树以父节点数组的形式给出，其中 <code>parent[i]</code> 是节点 <code>i</code> 的父节点。树的根节点是编号为 <code>0</code> 的节点。</p>

<p>树节点的第 <em><code>k</code> </em>个祖先节点是从该节点到根节点路径上的第 <code>k</code> 个节点。</p>

<p>实现 <code>TreeAncestor</code> 类：</p>

<ul>
	<li><code>TreeAncestor（int n， int[] parent）</code> 对树和父数组中的节点数初始化对象。</li>
	<li><code>getKthAncestor</code><code>(int node, int k)</code> 返回节点 <code>node</code> 的第 <code>k</code> 个祖先节点。如果不存在这样的祖先节点，返回 <code>-1</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/1528_ex1.png" /></strong></p>

<pre>
<strong>输入：</strong>
["TreeAncestor","getKthAncestor","getKthAncestor","getKthAncestor"]
[[7,[-1,0,0,1,1,2,2]],[3,1],[5,2],[6,3]]

<strong>输出：</strong>
[null,1,0,-1]

<strong>解释：</strong>
TreeAncestor treeAncestor = new TreeAncestor(7, [-1, 0, 0, 1, 1, 2, 2]);

treeAncestor.getKthAncestor(3, 1);  // 返回 1 ，它是 3 的父节点
treeAncestor.getKthAncestor(5, 2);  // 返回 0 ，它是 5 的祖父节点
treeAncestor.getKthAncestor(6, 3);  // 返回 -1 因为不存在满足要求的祖先节点
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>parent[0] == -1</code> 表示编号为 <code>0</code> 的节点是根节点。</li>
	<li>对于所有的 <code>0 &lt;&nbsp;i &lt; n</code> ，<code>0 &lt;= parent[i] &lt; n</code> 总成立</li>
	<li><code>0 &lt;= node &lt; n</code></li>
	<li>至多查询&nbsp;<code>5 * 10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 倍增

> **思考**
>
> $n$ 与查询次数均为 $5\times 10^4$，沿父指针走 $k$ 步单次可达 $O(n)$。预处理 $p[i][j]$ 为 $i$ 向上 $2^j$ 步的祖先， $p[i][j]=p[p[i][j-1]][j-1]$。
>
> 查询时按 $k$ 的二进制位跳跃，每位 $O(1)$，共 $O(\log n)$。

题目要我们寻找节点 $\textit{node}$ 的第 $k$ 个祖先节点，如果暴力求解，需要从 $\textit{node}$ 开始向上遍历 $k$ 次，时间复杂度为 $O(k)$，显然会超时。

我们可以使用动态规划，结合倍增的思想来处理。

我们定义 $p[i][j]$ 表示节点 $i$ 的第 $2^j$ 个祖先节点，即 $p[i][j]$ 表示节点 $i$ 向上走 $2^j$ 步的节点。那么我们可以得到状态转移方程：

$$
p[i][j] = p[p[i][j-1]][j-1]
$$

即：要想找到节点 $i$ 的第 $2^j$ 个祖先节点，我们可以先找到节点 $i$ 的第 $2^{j-1}$ 个祖先节点，然后再找到该节点的第 $2^{j-1}$ 个祖先节点即可。所以，我们要找到每个节点的距离为 $2^j$ 的祖先节点，直到达到树的最大高度。

之后对于每次查询，我们可以把 $k$ 拆成二进制的表示形式，然后根据二进制中 $1$ 的位置，累计向上查询，最终得到节点 $\textit{node}$ 的第 $k$ 个祖先节点。

时间复杂度方面，初始化为 $O(n \log n)$，查询为 $O(\log n)$。空间复杂度 $O(n \log n)$。其中 $n$ 为树的节点数。

相似题目：

- [2836. 在传球游戏中最大化函数值](https://github.com/doocs/leetcode/blob/main/solution/2800-2899/2836.Maximize%20Value%20of%20Function%20in%20a%20Ball%20Passing%20Game/README.md)

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Binary Lifting

> **Thinking**
>
> Both $n$ and the query count are $5\times 10^4$, so walking $k$ parents per query is too slow. Precompute $p[i][j]$ as the $2^j$-th ancestor, using $p[i][j]=p[p[i][j-1]][j-1]$.
>
> A query jumps on the bits of $k$ in $O(\log n)$.

The problem asks us to find the $k$-th ancestor node of a node $\textit{node}$. If we solve it by brute force, we need to traverse upwards from $\textit{node}$ for $k$ times, which has a time complexity of $O(k)$ and will obviously exceed the time limit.

We can use dynamic programming combined with the idea of binary lifting to handle this.

We define $p[i][j]$ as the $2^j$-th ancestor node of node $i$, i.e., the node reached by moving $2^j$ steps upwards from node $i$. Then we can get the state transition equation:

$$
p[i][j] = p[p[i][j-1]][j-1]
$$

That is, to find the $2^j$-th ancestor node of node $i$, we can first find the $2^{j-1}$-th ancestor node of node $i$, and then find the $2^{j-1}$-th ancestor node of this node. Therefore, we need to find the ancestor node of each node at a distance of $2^j$, until we reach the maximum height of the tree.

For each query later, we can decompose $k$ into its binary representation, and then according to the positions of $1$ in the binary, we accumulate the queries upwards, and finally get the $k$-th ancestor node of node $\textit{node}$.

In terms of time complexity, the initialization is $O(n \log n)$, and the query is $O(\log n)$. The space complexity is $O(n \log n)$, where $n$ is the number of nodes in the tree.

Similar problems:

- [2836. Maximize Value of Function in a Ball Passing Game](https://github.com/doocs/leetcode/blob/main/solution/2800-2899/2836.Maximize%20Value%20of%20Function%20in%20a%20Ball%20Passing%20Game/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, parent 与查询 (node, k)"]) --> A["预处理倍增表 p[i][j] = p[p[i][j - 1]][j - 1]"]
    A --> B["遍历 k 的二进制位 j = 0..17"]
    B --> C{"k 的第 j 位为 1 且 node ≠ -1?"}
    C -->|"是"| D["跳跃更新 node = p[node][j]"]
    C -->|"否"| E["检查下一二进制位"]
    D --> E
    E --> Z(["返回最终节点 node"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1483 Kth Ancestor of a Tree Node.js](./1483%20Kth%20Ancestor%20of%20a%20Tree%20Node.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-ancestor-of-a-tree-node/description/
 */

/**
 * @param {number} n
 * @param {number[]} parent
 */
class TreeAncestor {
    p;
    constructor(n, parent){
        const p = new Array(n).fill(0).map(()=>new Array(18).fill(-1));
        for(let i = 0; i < n; ++i){
            p[i][0] = parent[i];
        }
        for(let j = 1; j < 18; ++j){
            for(let i = 0; i < n; ++i){
                if (p[i][j - 1] === -1) {
                    continue;
                }
                p[i][j] = p[p[i][j - 1]][j - 1];
            }
        }
        this.p = p;
    }
    getKthAncestor(node, k) {
        for(let i = 17; i >= 0; --i){
            if ((k >> i & 1) === 1) {
                node = this.p[node][i];
                if (node === -1) {
                    break;
                }
            }
        }
        return node;
    }
}
```

### Go

> 源码：[1483 Kth Ancestor of a Tree Node.go](./1483%20Kth%20Ancestor%20of%20a%20Tree%20Node.go)

```go
// @desc see:https://leetcode.com/problems/kth-ancestor-of-a-tree-node/description/

type TreeAncestor struct {
	p [][18]int
}

func Constructor(n int, parent []int) TreeAncestor {
	p := make([][18]int, n)
	for i, fa := range parent {
		p[i][0] = fa
		for j := 1; j < 18; j++ {
			p[i][j] = -1
		}
	}
	for j := 1; j < 18; j++ {
		for i := range p {
			if p[i][j-1] == -1 {
				continue
			}
			p[i][j] = p[p[i][j-1]][j-1]
		}
	}
	return TreeAncestor{p}
}

func (this *TreeAncestor) GetKthAncestor(node int, k int) int {
	for i := 17; i >= 0; i-- {
		if k>>i&1 == 1 {
			node = this.p[node][i]
			if node == -1 {
				break
			}
		}
	}
	return node
}

/**
 * Your TreeAncestor object will be instantiated and called as such:
 * obj := Constructor(n, parent);
 * param_1 := obj.GetKthAncestor(node,k);
 */
```

### Rust

> 源码：[1483 Kth Ancestor of a Tree Node.rs](./1483%20Kth%20Ancestor%20of%20a%20Tree%20Node.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-ancestor-of-a-tree-node/description/

const NOT_CALCULATED: u16 = u16::MAX - 1;
const COLUMNS: usize = 16;

pub struct TreeAncestor {
    parents: Box<[u16]>,
}

impl TreeAncestor {
    fn new(n: i32, parent: Vec<i32>) -> Self {
        let _ = n;
        let mut parents = vec![NOT_CALCULATED; COLUMNS * parent.len()].into_boxed_slice();

        for (target, parent) in parents.iter_mut().step_by(COLUMNS).zip(parent) {
            *target = parent as _;
        }

        Self { parents }
    }

    fn get_kth_ancestor(&mut self, node: i32, k: i32) -> i32 {
        fn get_jump(parents: &mut [u16], node: u16, i: u16) -> u16 {
            let address = COLUMNS * usize::from(node) + usize::from(i);
            let mut candidate = parents[address];

            if candidate == NOT_CALCULATED {
                let jump = get_jump(parents, node, i - 1);

                candidate = if jump == u16::MAX {
                    u16::MAX
                } else {
                    get_jump(parents, jump, i - 1)
                };

                parents[address] = candidate;
            }

            candidate
        }

        fn inner(parents: &mut [u16], mut node: u16, mut k: u16) -> u16 {
            loop {
                node = get_jump(parents, node, k.trailing_zeros() as _);

                if node == u16::MAX {
                    break;
                }

                k &= k - 1;

                if k == 0 {
                    break;
                }
            }

            node
        }

        i32::from(inner(&mut self.parents, node as _, k as _) as i16)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1483](https://leetcode.cn/problems/kth-ancestor-of-a-tree-node/description/) · [LeetCode #1483](https://leetcode.com/problems/kth-ancestor-of-a-tree-node/description/)。
