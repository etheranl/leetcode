# [1722. 执行交换操作后的最小汉明距离 (Minimize Hamming Distance After Swap Operations)](https://leetcode.cn/problems/minimize-hamming-distance-after-swap-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`并查集`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-hamming-distance-after-swap-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/description/) | 源码：[JavaScript](./1722%20Minimize%20Hamming%20Distance%20After%20Swap%20Operations.js) · [Go](./1722%20Minimize%20Hamming%20Distance%20After%20Swap%20Operations.go) · [Rust](./1722%20Minimize%20Hamming%20Distance%20After%20Swap%20Operations.rs)

## 题目描述

<p>给你两个整数数组 <code>source</code> 和 <code>target</code> ，长度都是 <code>n</code> 。还有一个数组 <code>allowedSwaps</code> ，其中每个 <code>allowedSwaps[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示你可以交换数组 <code>source</code> 中下标为 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code>（<strong>下标从 0 开始</strong>）的两个元素。注意，你可以按 <strong>任意</strong> 顺序 <strong>多次</strong> 交换一对特定下标指向的元素。</p>

<p>相同长度的两个数组 <code>source</code> 和 <code>target</code> 间的 <strong>汉明距离</strong> 是元素不同的下标数量。形式上，其值等于满足 <code>source[i] != target[i]</code> （<strong>下标从 0 开始</strong>）的下标 <code>i</code>（<code>0 &lt;= i &lt;= n-1</code>）的数量。</p>

<p>在对数组 <code>source</code> 执行 <strong>任意</strong> 数量的交换操作后，返回 <code>source</code> 和 <code>target</code> 间的 <strong>最小汉明距离</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>source = [1,2,3,4], target = [2,1,4,5], allowedSwaps = [[0,1],[2,3]]
<strong>输出：</strong>1
<strong>解释：</strong>source 可以按下述方式转换：
- 交换下标 0 和 1 指向的元素：source = [<strong>2</strong>,<strong>1</strong>,3,4]
- 交换下标 2 和 3 指向的元素：source = [2,1,<strong>4</strong>,<strong>3</strong>]
source 和 target 间的汉明距离是 1 ，二者有 1 处元素不同，在下标 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>source = [1,2,3,4], target = [1,3,2,4], allowedSwaps = []
<strong>输出：</strong>2
<strong>解释：</strong>不能对 source 执行交换操作。
source 和 target 间的汉明距离是 2 ，二者有 2 处元素不同，在下标 1 和下标 2 。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>source = [5,1,2,4,3], target = [1,5,4,2,3], allowedSwaps = [[0,4],[4,2],[1,3],[1,4]]
<strong>输出：</strong>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == source.length == target.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= source[i], target[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= allowedSwaps.length &lt;= 10<sup>5</sup></code></li>
	<li><code>allowedSwaps[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集 + 哈希表

> **思考**
>
> 允许交换的下标对可以复合，同一连通分量内的值任意重排。 $n\le 10^5$，需按分量处理而不能枚举排列。
>
> 并查集把可交换下标连成分量。每个分量内， $\textit{source}$ 的多重集应尽量覆盖 $\textit{target}$ 对应位置。
>
> 用分量哈希表统计源值频次；扫 $\textit{target}$ 时若分量中该值已用尽则汉明距离加一。

我们可以将每个下标看作一个节点，每个下标对应的元素看作节点的值，那么给定的 `allowedSwaps` 中的每个元素 `[a_i, b_i]` 就表示下标 `a_i` 和 `b_i` 之间存在一条边。因此，我们可以使用并查集来维护这些连通分量。

在得到每个连通分量之后，我们再用二维哈希表 $\textit{cnt}$ 分别统计每个连通分量中每个元素出现的次数，最后对于数组 $\textit{target}$ 中的每个元素，如果其在对应的连通分量中出现的次数大于 0，则将其出现次数减 1，否则将答案加 1。

时间复杂度 $O(n \log n)$ 或 $O(n \alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度，而 $\alpha$ 是阿克曼函数的反函数。

## Solution Explanation (English)

### Solution 1: Union-Find + Hash Table

> **Thinking**
>
> Allowed swaps compose, so values may be rearranged freely inside a connected component. With $n\le 10^5$ we must process components, not permutations.
>
> A DSU joins swappable indices. Within a component, the multiset of $\textit{source}$ should cover $\textit{target}$ at those positions as much as possible.
>
> Count source values per root. Walking $\textit{target}$, increment the distance when the component has no remaining copy of that value.

We can consider each index as a node, and the element corresponding to each index as the value of the node. Then each element `[a_i, b_i]` in the given `allowedSwaps` represents an edge between index `a_i` and `b_i`. Therefore, we can use a union-find set to maintain these connected components.

After obtaining each connected component, we use a two-dimensional hash table $\textit{cnt}$ to count the number of occurrences of each element in each connected component. Finally, for each element in the array $\textit{target}$, if its occurrence count in the corresponding connected component is greater than 0, we decrease its count by 1, otherwise, we increase the answer by 1.

The time complexity is $O(n \log n)$ or $O(n \alpha(n))$, and the space complexity is $O(n)$, where $n$ is the length of the array, and $\alpha$ is the inverse Ackermann function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 source、target 与 allowedSwaps"]) --> A["用并查集将允许交换的下标连成连通分量"]
    A --> B["按分量根汇总 source 中各值的出现频次哈希表"]
    B --> C["遍历下标 i = 0 到 n - 1"]
    C --> D{"target[i] 在所属分量的 source 频次大于 0?"}
    D -->|"是"| E["消耗该频次减 1"]
    D -->|"否"| F["无法匹配，汉明距离 ans 加 1"]
    E --> C
    F --> C
    C --> Z(["返回最小汉明距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1722 Minimize Hamming Distance After Swap Operations.js](./1722%20Minimize%20Hamming%20Distance%20After%20Swap%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/description/
 */

/**
 * @param {number[]} source
 * @param {number[]} target
 * @param {number[][]} allowedSwaps
 * @return {number}
 */
function minimumHammingDistance(source, target, allowedSwaps) {
    const n = source.length;
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    for (const [a, b] of allowedSwaps){
        p[find(a)] = find(b);
    }
    const cnt = new Map();
    for(let i = 0; i < n; ++i){
        const j = find(i);
        if (!cnt.has(j)) {
            cnt.set(j, new Map());
        }
        const m = cnt.get(j);
        m.set(source[i], (m.get(source[i]) ?? 0) + 1);
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const j = find(i);
        const m = cnt.get(j);
        m.set(target[i], (m.get(target[i]) ?? 0) - 1);
        if (m.get(target[i]) < 0) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[1722 Minimize Hamming Distance After Swap Operations.go](./1722%20Minimize%20Hamming%20Distance%20After%20Swap%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/description/

func minimumHammingDistance(source []int, target []int, allowedSwaps [][]int) (ans int) {
	n := len(source)
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for _, a := range allowedSwaps {
		p[find(a[0])] = find(a[1])
	}
	cnt := map[int]map[int]int{}
	for i, x := range source {
		j := find(i)
		if cnt[j] == nil {
			cnt[j] = map[int]int{}
		}
		cnt[j][x]++
	}
	for i, x := range target {
		j := find(i)
		cnt[j][x]--
		if cnt[j][x] < 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1722 Minimize Hamming Distance After Swap Operations.rs](./1722%20Minimize%20Hamming%20Distance%20After%20Swap%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    fn find_root_helper(union_find: &mut [(u32, u32)], node: u32) -> Option<(u32, u32)> {
        let node = node as usize;

        union_find.get(node).copied().map(|(parent_plus_1, rank)| {
            let root = if let Some((root, _)) = Self::find_root_helper(union_find, parent_plus_1.wrapping_sub(1)) {
                union_find[node].0 = root + 1;

                root
            } else {
                node as _
            };

            (root, rank)
        })
    }

    fn find_root(union_find: &mut [(u32, u32)], node: u32) -> (u32, u32) {
        Self::find_root_helper(union_find, node).unwrap()
    }

    fn union(union_find: &mut [(u32, u32)], x: u32, y: u32) {
        let left = Self::find_root(union_find, x);
        let right = Self::find_root(union_find, y);

        if left.0 != right.0 {
            let (child, parent) = if left.1 < right.1 {
                (left.0, right.0)
            } else {
                if left.1 == right.1 {
                    union_find[left.0 as usize].1 += 1;
                }

                (right.0, left.0)
            };

            union_find[child as usize].0 = parent + 1;
        }
    }

    pub fn minimum_hamming_distance(source: Vec<i32>, target: Vec<i32>, allowed_swaps: Vec<Vec<i32>>) -> i32 {
        let n = source.len();
        let mut union_find = vec![(0, 0); n].into_boxed_slice();

        for allowed_swap in allowed_swaps {
            let [x, y] = allowed_swap.try_into().ok().unwrap();

            Self::union(&mut union_find, x.cast_unsigned(), y.cast_unsigned());
        }

        let mut groups = vec![HashMap::<i32, i32>::new(); n];

        for (i, (top, bottom)) in (0..).zip(source.into_iter().zip(target)) {
            if top != bottom {
                let diffs = &mut groups[Self::find_root(&mut union_find, i).0 as usize];

                for (value, diff) in [(top, 1), (bottom, -1)] {
                    match diffs.entry(value) {
                        Entry::Occupied(entry) => *entry.into_mut() += diff,
                        Entry::Vacant(entry) => drop(entry.insert(diff)),
                    }
                }
            }
        }

        let mut result = 0;

        for group in groups {
            for diff in group.into_values() {
                if diff > 0 {
                    result += diff;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1722](https://leetcode.cn/problems/minimize-hamming-distance-after-swap-operations/description/) · [LeetCode #1722](https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/description/)。
