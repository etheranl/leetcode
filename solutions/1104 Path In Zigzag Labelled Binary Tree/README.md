# [1104. 二叉树寻路 (Path In Zigzag Labelled Binary Tree)](https://leetcode.cn/problems/path-in-zigzag-labelled-binary-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`数学`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/path-in-zigzag-labelled-binary-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/description/) | 源码：[JavaScript](./1104%20Path%20In%20Zigzag%20Labelled%20Binary%20Tree.js) · [Go](./1104%20Path%20In%20Zigzag%20Labelled%20Binary%20Tree.go) · [Rust](./1104%20Path%20In%20Zigzag%20Labelled%20Binary%20Tree.rs)

## 题目描述

<p>在一棵无限的二叉树上，每个节点都有两个子节点，树中的节点 <strong>逐行</strong> 依次按&nbsp;&ldquo;之&rdquo; 字形进行标记。</p>

<p>如下图所示，在奇数行（即，第一行、第三行、第五行&hellip;&hellip;）中，按从左到右的顺序进行标记；</p>

<p>而偶数行（即，第二行、第四行、第六行&hellip;&hellip;）中，按从右到左的顺序进行标记。</p>

<p><img alt="" src="./images/tree.png" style="height: 138px; width: 300px;"></p>

<p>给你树上某一个节点的标号 <code>label</code>，请你返回从根节点到该标号为 <code>label</code> 节点的路径，该路径是由途经的节点标号所组成的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>label = 14
<strong>输出：</strong>[1,3,4,14]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>label = 26
<strong>输出：</strong>[1,2,6,10,26]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= label &lt;= 10^6</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 普通完全二叉树中父结点为 $\lfloor \textit{label}/2\rfloor$，但本题奇数行与偶数行标记方向相反，该公式不再成立。第 $i$ 层编号区间为 $[2^{i-1},2^i-1]$，反向层上结点关于区间中心对称，互补编号为 $2^{i-1}+2^i-1-\textit{label}$，真实父结点即该互补编号除以 $2$。
>
> 先求出 $\textit{label}$ 所在层数，再自底向上反复取互补并右移，把路径写入对应下标，自然得到从根到该结点的序列。

对于一棵完全二叉树，第 $i$ 行的节点个数为 $2^{i-1}$，第 $i$ 行的节点编号范围为 $[2^{i-1}, 2^i - 1]$。而题目中对于奇数行，按从左到右的顺序进行标记，对于偶数行，按从右到左的顺序进行标记。所以对于第 $i$ 行的节点 $\textit{label}$，它的互补节点编号为 $2^{i-1} + 2^i - 1 - \textit{label}$。所以节点 $\textit{label}$ 的实际父节点编号为 $(2^{i-1} + 2^i - 1 - \textit{label}) / 2$。我们可以通过不断地求互补节点编号和父节点编号，直到到达根节点，即可得到从根节点到节点 $\textit{label}$ 的路径。

最后，我们需要将路径反转，因为题目要求路径是从根节点到节点 $\textit{label}$ 的路径。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为节点 $\textit{label}$ 的编号。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> In a normal complete binary tree the parent is $\lfloor \textit{label}/2\rfloor$, but here odd and even rows are labeled in opposite directions, so that formula fails. Row $i$ occupies $[2^{i-1},2^i-1]$; on a reversed row the complement is $2^{i-1}+2^i-1-\textit{label}$, and the true parent is that complement divided by $2$.
>
> Find the row of $\textit{label}$, then walk upward by complement-and-shift, writing each label into its row index so the path from the root appears in order.

For a complete binary tree, the number of nodes in the $i$th row is $2^{i-1}$, and the range of node labels in the $i$th row is $[2^{i-1}, 2^i - 1]$. In the problem, for odd-numbered rows, the nodes are labeled from left to right, while for even-numbered rows, the nodes are labeled from right to left. Therefore, for the node $\textit{label}$ in the $i$th row, its complementary node label is $2^{i-1} + 2^i - 1 - \textit{label}$. So the actual parent node label of node $\textit{label}$ is $(2^{i-1} + 2^i - 1 - \textit{label}) / 2$. We can find the path from the root node to node $\textit{label}$ by continuously finding the complementary node label and the parent node label until we reach the root node.

Finally, we need to reverse the path, because the problem requires the path from the root node to node $\textit{label}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the label of the node.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标节点 label"]) --> A["初始化路径数组 res，当前节点 cur = label"]
    A --> B{"cur ≥ 1?"}
    B -->|"是"| C["将 cur 头插放入 res，求所在层 level = floor(log2(cur))"]
    C --> D["求同层对称互补节点并除 2 得真实父节点 cur"]
    D --> B
    B -->|"否"| Z(["返回从根到 label 的路径 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1104 Path In Zigzag Labelled Binary Tree.js](./1104%20Path%20In%20Zigzag%20Labelled%20Binary%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/description/
 */

/**
 * @param {number} label
 * @return {number[]}
 */
var pathInZigZagTree = function(label) {
  const result = [];
  let current = label;

  while (current >= 1) {
    result.unshift(current);
    const level = Math.floor(Math.log2(current));
    current = Math.floor(((2 ** (level + 1)) - 1 + (2 ** level) - current) / 2);
  }

  return result;
};
```

### Go

> 源码：[1104 Path In Zigzag Labelled Binary Tree.go](./1104%20Path%20In%20Zigzag%20Labelled%20Binary%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/description/

func pathInZigZagTree(label int) (ans []int) {
	x, i := 1, 1
	for x<<1 <= label {
		x <<= 1
		i++
	}
	for ; i > 0; i-- {
		ans = append(ans, label)
		label = ((1 << (i - 1)) + (1 << i) - 1 - label) >> 1
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return
}
```

### Rust

> 源码：[1104 Path In Zigzag Labelled Binary Tree.rs](./1104%20Path%20In%20Zigzag%20Labelled%20Binary%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/description/

impl Solution {
    fn flip(n: i32) -> i32 {
        let start = 1 << (31 - n.leading_zeros());
        let end = (start << 1) - 1;

        end - (n - start)
    }

    pub fn path_in_zig_zag_tree(label: i32) -> Vec<i32> {
        let digits = 32 - label.leading_zeros();
        let label = if digits & 1 == 0 { Self::flip(label) } else { label };
        let mut result = Vec::with_capacity(digits as _);
        let mut probe = 1 << (digits - 1);

        probe >>= 1;
        result.push(1);

        let mut prev = 1_i32;

        while probe != 0 {
            prev *= 2;

            if label & probe != 0 {
                prev += 1;
            }

            probe >>= 1;
            result.push(Self::flip(prev));

            if probe == 0 {
                break;
            }

            prev *= 2;

            if label & probe != 0 {
                prev += 1;
            }

            probe >>= 1;
            result.push(prev);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1104](https://leetcode.cn/problems/path-in-zigzag-labelled-binary-tree/description/) · [LeetCode #1104](https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/description/)。
