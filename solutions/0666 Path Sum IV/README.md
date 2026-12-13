# [666. 路径总和 IV (Path Sum IV) 🔒](https://leetcode.cn/problems/path-sum-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`哈希表`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/path-sum-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-sum-iv/description/) | 源码：[JavaScript](./666%20Path%20Sum%20IV.js) · [Go](./666%20Path%20Sum%20IV.go) · [Rust](./666%20Path%20Sum%20IV.rs)

## 题目描述

<p>对于一棵深度小于&nbsp;<code>5</code>&nbsp;的树，可以用一组三位十进制整数来表示。给定一个由三位数组成的&nbsp;<strong>递增</strong>&nbsp;的数组&nbsp;<code>nums</code>&nbsp;表示一棵深度小于&nbsp;<code>5</code>&nbsp;的二叉树，对于每个整数：</p>

<ul>
	<li>百位上的数字表示这个节点的深度 <code>d</code>，<code>1 &lt;= d&nbsp;&lt;= 4</code>。</li>
	<li>十位上的数字表示这个节点在当前层所在的位置 <code>p</code>， <code>1 &lt;= p&nbsp;&lt;= 8</code>。位置编号与一棵 <strong>满二叉树</strong> 的位置编号相同。</li>
	<li>个位上的数字表示这个节点的权值 <code>v</code>，<code>0 &lt;= v&nbsp;&lt;= 9</code>。</li>
</ul>

<p>返回从&nbsp;<strong>根&nbsp;</strong>到所有 <strong>叶子结点</strong> 的 <strong>路径</strong> 之 <strong>和</strong>。</p>

<p><strong>保证&nbsp;</strong>给定的数组表示一个有效的连接二叉树。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/pathsum4-1-tree.jpg" /></p>

<pre>
<strong>输入:</strong> nums = [113, 215, 221]
<strong>输出:</strong> 12
<strong>解释:</strong> 列表所表示的树如上所示。
路径和 = (3 + 5) + (3 + 1) = 12。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/pathsum4-2-tree.jpg" /></p>

<pre>
<strong>输入:</strong> nums = [113, 221]
<strong>输出:</strong> 4
<strong>解释:</strong> 列表所表示的树如上所示。
路径和 = (3 + 1) = 4。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 15</code></li>
	<li><code>110 &lt;= nums[i] &lt;= 489</code></li>
	<li><code>nums</code>&nbsp;表示深度小于&nbsp;<code>5</code> 的有效二叉树</li>
	<li><code>nums</code>&nbsp;以升序排序。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 树用三位整数编码深度、位置与值，要求根到叶路径和。先建指针树再遍历偏绕。
>
> 用 $\textit{depth}\times 10+\textit{pos}$ 做键放入哈希表，从 $11$ 出发按公式走到左右孩子；两边都不存在则累加当前路径和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Nodes are encoded as depth, position, and value. Building an explicit tree is unnecessary.
>
> Map $\textit{depth}\times 10+\textit{pos}$ to the value. DFS from $11$ using the child-index formula; when both children are missing, add the path sum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三位编码数组 nums"]) --> A["拆分深度 d、位置 p 与值 v，存入哈希表 map"]
    A --> B["从根键 (1, 1) 启动 DFS 并累加路径和 cur"]
    B --> C["计算左子键 (d+1, 2p-1) 与右子键 (d+1, 2p)"]
    C --> D{"左右子键均不在 map 中?"}
    D -->|"是"| E["到达叶节点，将 cur 累加进总和 ans"]
    D -->|"否"| F["递归访问存在的左或右子节点"]
    F --> C
    E --> Z(["DFS 完毕返回总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[666 Path Sum IV.js](./666%20Path%20Sum%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-sum-iv/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var pathSum = function(nums) {
  const nodeMap = new Map();

  for (const num of nums) {
    const depth = Math.floor(num / 100);
    const position = Math.floor((num % 100) / 10);
    const value = num % 10;
    nodeMap.set(`${depth}-${position}`, value);
  }

  return dfs(1, 1, 0);

  function dfs(depth, position, currentSum) {
    const key = `${depth}-${position}`;
    if (!nodeMap.has(key)) return 0;

    const nodeValue = nodeMap.get(key);
    const pathSum = currentSum + nodeValue;

    const leftChild = `${depth + 1}-${position * 2 - 1}`;
    const rightChild = `${depth + 1}-${position * 2}`;

    if (!nodeMap.has(leftChild) && !nodeMap.has(rightChild)) {
      return pathSum;
    }

    return dfs(depth + 1, position * 2 - 1, pathSum)
      + dfs(depth + 1, position * 2, pathSum);
  }
};
```

### Go

> 源码：[666 Path Sum IV.go](./666%20Path%20Sum%20IV.go)

```go
// @desc see:https://leetcode.com/problems/path-sum-iv/description/

func pathSum(nums []int) int {
	ans := 0
	mp := make(map[int]int)
	for _, num := range nums {
		mp[num/10] = num % 10
	}
	var dfs func(node, t int)
	dfs = func(node, t int) {
		if v, ok := mp[node]; ok {
			t += v
			d, p := node/10, node%10
			l := (d+1)*10 + (p * 2) - 1
			r := l + 1
			if _, ok1 := mp[l]; !ok1 {
				if _, ok2 := mp[r]; !ok2 {
					ans += t
					return
				}
			}
			dfs(l, t)
			dfs(r, t)
		}
	}
	dfs(11, 0)
	return ans
}
```

### Rust

> 源码：[666 Path Sum IV.rs](./666%20Path%20Sum%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/path-sum-iv/description/

use std::collections::HashMap;

impl Solution {
    pub fn path_sum(nums: Vec<i32>) -> i32 {
        let mut tree: HashMap<(usize, usize), i32> = HashMap::new();
        for x in nums {
            let v = x % 10;
            let p = ((x / 10) % 10 - 1) as usize;
            let d = ((x / 100) - 1) as usize;
            *tree.entry((d, p)).or_default() = v;
        }
        let mut res = 0;
        let mut path: Vec<i32> = vec![];
        Self::dfs((0, 0), &mut path, &mut res, &tree);
        res
    }

    fn dfs(
        start: (usize, usize),
        path: &mut Vec<i32>,
        sum: &mut i32,
        tree: &HashMap<(usize, usize), i32>,
    ) {
        let val = tree[&start];
        path.push(val);
        let left = (start.0 + 1, start.1 * 2);
        let right = (start.0 + 1, start.1 * 2 + 1);
        if !tree.contains_key(&left) && !tree.contains_key(&right) {
            *sum += path.iter().copied().sum::<i32>();
        }
        if tree.contains_key(&left) {
            Self::dfs(left, path, sum, tree);
        }
        if tree.contains_key(&right) {
            Self::dfs(right, path, sum, tree);
        }
        path.pop();
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #666](https://leetcode.cn/problems/path-sum-iv/description/) · [LeetCode #666](https://leetcode.com/problems/path-sum-iv/description/)。
