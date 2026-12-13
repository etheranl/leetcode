# [1902. 给定二叉搜索树的插入顺序求深度 (Depth of BST Given Insertion Order) 🔒](https://leetcode.cn/problems/depth-of-bst-given-insertion-order/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`二叉搜索树`、`数组`、`二叉树`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/depth-of-bst-given-insertion-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/depth-of-bst-given-insertion-order/description/) | 源码：[JavaScript](./1902%20Depth%20of%20BST%20Given%20Insertion%20Order.js) · [Go](./1902%20Depth%20of%20BST%20Given%20Insertion%20Order.go) · [Rust](./1902%20Depth%20of%20BST%20Given%20Insertion%20Order.rs)

## 题目描述

<p>给定一个<strong>从 0 开始索引</strong>的整数类型数组 <code>order</code> ，其长度为 <code>n</code>，是从 <code>1</code> 到 <code>n</code> 的所有整数的一个排列，表示插入到一棵二叉搜索树的顺序。</p>

<p>二叉搜索树的定义如下：</p>

<ul>
	<li>一个节点的左子树只包含键值<strong>小于</strong>该节点键值的节点。</li>
	<li>一个节点的右子树只包含键值<strong>大于</strong>该节点键值的节点。</li>
	<li>左子树和右子树须均为二叉搜索树。</li>
</ul>

<p>该二叉搜索树的构造方式如下：</p>

<ul>
	<li><code>order[0]</code> 将成为该二叉搜索树的根。</li>
	<li>所有后续的元素均在维持二叉搜索树性质的前提下作为<strong>任何</strong>已存在节点的<strong>子节点</strong>插入。</li>
</ul>

<p>返回该二叉搜索树的<strong>深度</strong>。</p>

<p>一棵二叉树的<strong>深度</strong>是从根节点到最远叶节点的<strong>最长路径</strong>所经<strong>节点</strong>的个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/1.png" style="width: 624px; height: 154px;" />
<pre>
<strong>输入:</strong> order = [2,1,4,3]
<strong>输出:</strong> 3
<strong>解释: </strong>该二叉搜索树的深度为 3，路径为 2-&gt;4-&gt;3。
</pre>

<p><strong>示例 2:</strong></p>
<img alt="" src="./images/2.png" style="width: 624px; height: 146px;" />
<pre>
<strong>输入:</strong> order = [2,1,3,4]
<strong>输出:</strong> 3
<strong>解释: </strong>该二叉搜索树的深度为 3，路径为 2-&gt;3-&gt;4。
</pre>

<p><strong>示例 3:</strong></p>
<img alt="" src="./images/3.png" style="width: 624px; height: 225px;" />
<pre>
<strong>输入:</strong> order = [1,2,3,4]
<strong>输出:</strong> 4
<strong>解释: </strong>该二叉搜索树的深度为 4，路径为 1-&gt;2-&gt;3-&gt;4。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == order.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>order</code> 是从 <code>1</code> 到 <code>n</code> 的整数的一个排列。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按插入顺序模拟建树，每次从根下降到空位，单次为 $O(n)$，总时间 $O(n^2)$。 $n\le 10^5$ 时不可行。
>
> 新结点在 BST 中必挂在已插入值中最邻近的前驱或后继之下，深度等于二者深度的较大值加一。因此不必维护指针，只需在有序序列中查询邻居深度。
>
> 为此用有序字典保存已插入值及其深度，哨兵 $0$ 与 $+\infty$ 保证两端有邻居。对每个 $v$ 二分定位前驱、后继，写入新深度并更新全局最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Inserting from the root each time costs $O(n)$ per value and $O(n^2)$ overall. That fails for $n\le 10^5$.
>
> A new key attaches under the nearest already-inserted predecessor or successor, so its depth is one plus the larger of those two depths. Pointers are unnecessary if neighbor depths can be queried in a sorted set.
>
> A sorted map stores inserted values and depths, with sentinels $0$ and $+\infty$. Each $v$ looks up its two neighbors, records the new depth, and updates the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 BST 插入序列 order"]) --> A["建立有序集合存 (值, 深度)，放入哨兵 0 与 +∞ 深度 0"]
    A --> B["遍历当前插入值 v"]
    B --> C["二分查找有序集合中 v 的前驱深度 d1 与后继深度 d2"]
    C --> D["计算新结点深度 d = max(d1, d2) + 1 并插入集合"]
    D --> E["更新全局最大深度 ans = max(ans, d)"]
    E --> F{"遍历完所有元素?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最大深度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1902 Depth of BST Given Insertion Order.js](./1902%20Depth%20of%20BST%20Given%20Insertion%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/depth-of-bst-given-insertion-order/description/
 */

/**
 * @param {number[]} order
 * @return {number}
 */
var maxDepthBST = function(order) {
  const n = order.length;
  const parents = new Array(n + 1).fill(0);
  const insertOrders = new Array(n + 1).fill(0);

  for (let i = 0; i < n; i++) {
    insertOrders[order[i]] = i + 1;
  }

  const stack = [];

  for (let node = 0; node <= n; node++) {
    const insertOrder = insertOrders[node];

    while (stack.length > 0 && insertOrders[stack[stack.length - 1]] > insertOrder) {
      const prevNode = stack.pop();
      if (insertOrders[parents[prevNode]] < insertOrder) {
        parents[prevNode] = node;
      }
    }

    if (stack.length > 0) {
      parents[node] = stack[stack.length - 1];
    }

    stack.push(node);
  }

  const depths = new Array(n + 1).fill(0);
  for (const num of order) {
    depths[num] = depths[parents[num]] + 1;
  }

  return Math.max(...depths);
};
```

### Go

> 源码：[1902 Depth of BST Given Insertion Order.go](./1902%20Depth%20of%20BST%20Given%20Insertion%20Order.go)

```go
// @desc see:https://leetcode.com/problems/depth-of-bst-given-insertion-order/description/

func maxDepthBST(order []int) int {
	n := len(order)
	parents := make([]int, n+1)
	insertOrders := make([]int, n+1)
	for i, v := range order {
		insertOrders[v] = i + 1
	}

	var stack []int
	for node := 0; node <= n; node++ {
		insertOrder := insertOrders[node]
		for len(stack) > 0 && insertOrders[stack[len(stack)-1]] > insertOrder {
			prevNode := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			if insertOrders[parents[prevNode]] < insertOrder {
				parents[prevNode] = node
			}
		}
		if len(stack) > 0 {
			parents[node] = stack[len(stack)-1]
		}
		stack = append(stack, node)
	}

	depths := make([]int, n+1)
	ans := 0
	for _, num := range order {
		depths[num] = depths[parents[num]] + 1
		if depths[num] > ans {
			ans = depths[num]
		}
	}
	return ans
}
```

### Rust

> 源码：[1902 Depth of BST Given Insertion Order.rs](./1902%20Depth%20of%20BST%20Given%20Insertion%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/depth-of-bst-given-insertion-order/description/

impl Solution {
    pub fn max_depth_bst(order: Vec<i32>) -> i32 {
        let n = order.len();
        let mut parents = vec![0usize; n + 1];
        let mut insert_orders = vec![0usize; n + 1];
        for (i, &val) in order.iter().enumerate() {
            insert_orders[val as usize] = i + 1;
        }
        let mut stack: Vec<usize> = Vec::with_capacity(n + 1);
        for node in 0..=n {
            let cur_ord = insert_orders[node];
            while let Some(&prev) = stack.last()
                && insert_orders[prev] > cur_ord
            {
                stack.pop();
                if insert_orders[parents[prev]] < cur_ord {
                    parents[prev] = node;
                }
            }
            if let Some(&top) = stack.last() {
                parents[node] = top;
            }
            stack.push(node);
        }
        let mut depths = vec![0i32; n + 1];
        let mut ans = 0;
        for num in order {
            let u = num as usize;
            depths[u] = depths[parents[u]] + 1;
            ans = ans.max(depths[u]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1902](https://leetcode.cn/problems/depth-of-bst-given-insertion-order/description/) · [LeetCode #1902](https://leetcode.com/problems/depth-of-bst-given-insertion-order/description/)。
