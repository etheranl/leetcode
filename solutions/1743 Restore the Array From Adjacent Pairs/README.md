# [1743. 从相邻元素对还原数组 (Restore the Array From Adjacent Pairs)](https://leetcode.cn/problems/restore-the-array-from-adjacent-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/restore-the-array-from-adjacent-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/description/) | 源码：[JavaScript](./1743%20Restore%20the%20Array%20From%20Adjacent%20Pairs.js) · [Go](./1743%20Restore%20the%20Array%20From%20Adjacent%20Pairs.go) · [Rust](./1743%20Restore%20the%20Array%20From%20Adjacent%20Pairs.rs)

## 题目描述

<p>存在一个由 <code>n</code> 个不同元素组成的整数数组 <code>nums</code> ，但你已经记不清具体内容。好在你还记得 <code>nums</code> 中的每一对相邻元素。</p>

<p>给你一个二维整数数组 <code>adjacentPairs</code> ，大小为 <code>n - 1</code> ，其中每个 <code>adjacentPairs[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示元素 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 在 <code>nums</code> 中相邻。</p>

<p>题目数据保证所有由元素 <code>nums[i]</code> 和 <code>nums[i+1]</code> 组成的相邻元素对都存在于 <code>adjacentPairs</code> 中，存在形式可能是 <code>[nums[i], nums[i+1]]</code> ，也可能是 <code>[nums[i+1], nums[i]]</code> 。这些相邻元素对可以 <strong>按任意顺序</strong> 出现。</p>

<p>返回 <strong>原始数组</strong><em> </em><code>nums</code><em> </em>。如果存在多种解答，返回 <strong>其中任意一个</strong> 即可。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>adjacentPairs = [[2,1],[3,4],[3,2]]
<strong>输出：</strong>[1,2,3,4]
<strong>解释：</strong>数组的所有相邻元素对都在 adjacentPairs 中。
特别要注意的是，adjacentPairs[i] 只表示两个元素相邻，并不保证其 左-右 顺序。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>adjacentPairs = [[4,-2],[1,4],[-3,1]]
<strong>输出：</strong>[-2,4,1,-3]
<strong>解释：</strong>数组中可能存在负数。
另一种解答是 [-3,1,4,-2] ，也会被视作正确答案。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>adjacentPairs = [[100000,-100000]]
<strong>输出：</strong>[100000,-100000]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == n</code></li>
	<li><code>adjacentPairs.length == n - 1</code></li>
	<li><code>adjacentPairs[i].length == 2</code></li>
	<li><code>2 <= n <= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> <= nums[i], u<sub>i</sub>, v<sub>i</sub> <= 10<sup>5</sup></code></li>
	<li>题目数据保证存在一些以 <code>adjacentPairs</code> 作为元素对的数组 <code>nums</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 相邻对构成一条路径图，两端度数为 $1$。从任一端点沿邻接顺序走即可还原。
>
> 建无向邻接表，找到度为 $1$ 的点作为 $\textit{ans}[0]$，其唯一邻居为 $\textit{ans}[1]$。之后每个位置取邻居中不等于再前一个的那个。

从度为一的点开始遍历图，可以用 DFS，也可以直接遍历。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Adjacent pairs form a path; the two ends have degree $1$. Walking from either end restores the array.
>
> Build the undirected adjacency list, take a degree-$1$ node as $\textit{ans}[0]$ and its neighbour as $\textit{ans}[1]$. Each later value is the neighbour that is not the previous one.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入相邻元素对 adjacentPairs"]) --> A["构建无向邻接表 graph"]
    A --> B["找出度数为 1 的端点作为数组首元素 ans[0]"]
    B --> C["取其唯一邻居作为 ans[1]"]
    C --> D["循环查找当前尾元素的邻居中不同于前一项的节点"]
    D --> E["追加到结果数组直到长度达到 n"]
    E --> Z(["返回还原后的原数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1743 Restore the Array From Adjacent Pairs.js](./1743%20Restore%20the%20Array%20From%20Adjacent%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/description/
 */

/**
 * @param {number[][]} adjacentPairs
 * @return {number[]}
 */
var restoreArray = function(adjacentPairs) {
  const graph = new Map();
  for (const [u, v] of adjacentPairs) {
    graph.set(u, (graph.get(u) || []).concat(v));
    graph.set(v, (graph.get(v) || []).concat(u));
  }

  let start;
  for (const [node, neighbors] of graph) {
    if (neighbors.length === 1) {
      start = node;
      break;
    }
  }

  const result = [start];
  let prev = start;
  let curr = graph.get(start)[0];

  while (graph.get(curr).length > 1) {
    result.push(curr);
    const next = graph.get(curr).find(n => n !== prev);
    prev = curr;
    curr = next;
  }
  result.push(curr);

  return result;
};
```

### Go

> 源码：[1743 Restore the Array From Adjacent Pairs.go](./1743%20Restore%20the%20Array%20From%20Adjacent%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/description/

func restoreArray(adjacentPairs [][]int) []int {
	n := len(adjacentPairs) + 1
	g := map[int][]int{}
	for _, e := range adjacentPairs {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	ans := make([]int, n)
	for k, v := range g {
		if len(v) == 1 {
			ans[0] = k
			ans[1] = v[0]
			break
		}
	}
	for i := 2; i < n; i++ {
		v := g[ans[i-1]]
		ans[i] = v[0]
		if v[0] == ans[i-2] {
			ans[i] = v[1]
		}
	}
	return ans
}
```

### Rust

> 源码：[1743 Restore the Array From Adjacent Pairs.rs](./1743%20Restore%20the%20Array%20From%20Adjacent%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/description/

use std::collections::HashMap;
use std::collections::hash_map::DefaultHasher;
use std::hash::BuildHasherDefault;
use std::mem;

impl Solution {
    pub fn restore_array(adjacent_pairs: Vec<Vec<i32>>) -> Vec<i32> {
        let n = adjacent_pairs.len() + 1;

        let mut graph =
            HashMap::<_, (_, _), _>::with_capacity_and_hasher(n, BuildHasherDefault::<DefaultHasher>::default());

        for pair in adjacent_pairs {
            let [a, b] = pair.as_slice().try_into().unwrap();

            graph
                .entry(a)
                .and_modify(|nexts| nexts.1 = Some(b))
                .or_insert_with(|| (b, None));

            graph
                .entry(b)
                .and_modify(|nexts| nexts.1 = Some(a))
                .or_insert_with(|| (a, None));
        }

        let mut result = Vec::with_capacity(n);

        let (mut prev, mut node) = graph
            .iter()
            .find_map(|(&node, &(a, b))| b.is_none().then_some((node, a)))
            .unwrap();

        result.push(prev);

        loop {
            result.push(node);

            match graph[&node] {
                (_, None) => break,
                (a, Some(b)) => prev = mem::replace(&mut node, if a == prev { b } else { a }),
            }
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
- 题目来源：[力扣中文 #1743](https://leetcode.cn/problems/restore-the-array-from-adjacent-pairs/description/) · [LeetCode #1743](https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/description/)。
