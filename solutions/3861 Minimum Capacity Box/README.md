# [3861. 容量最小的箱子 (Minimum Capacity Box)](https://leetcode.cn/problems/minimum-capacity-box/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-capacity-box/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-capacity-box/description/) | 源码：[JavaScript](./3861%20Minimum%20Capacity%20Box.js) · [Go](./3861%20Minimum%20Capacity%20Box.go) · [Rust](./3861%20Minimum%20Capacity%20Box.rs)

## 题目描述

<p>给你一个整数数组 <code>capacity</code>，其中 <code>capacity[i]</code> 表示第 <code>i</code>&nbsp;个箱子的容量，以及一个整数 <code>itemSize</code>，表示一个物品的大小。</p>

<p>如果第 <code>i</code>&nbsp;个箱子的容量满足 <code>capacity[i] &gt;= itemSize</code>，那么该箱子可以存放该物品。</p>

<p>要求返回可以存放该物品的容量 <strong>最小</strong> 的箱子的下标。如果有多个这样的箱子，返回下标&nbsp;<strong>最小</strong> 的一个。</p>

<p>如果没有任何箱子可以存放该物品，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">capacity = [1,5,3,7], itemSize = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>下标为 2 的箱子容量为 3，是可以存放该物品的容量最小的箱子，因此答案是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">capacity = [3,5,4,3], itemSize = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>可以存放该物品的最小容量为 3，出现在下标 0 和 3。由于下标 0 更小，因此答案是 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">capacity = [4], itemSize = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>没有任何箱子的容量足够存放该物品，因此答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= capacity.length &lt;= 100</code></li>
	<li><code>1 &lt;= capacity[i] &lt;= 100</code></li>
	<li><code>1 &lt;= itemSize &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 在容量 $\ge \textit{itemSize}$ 的箱子中选容量最小者，并列取最小下标。长度 $\le 100$，一次遍历。
>
> 无需排序：边走边记录当前最优下标。
>
> 当 $x \ge \textit{itemSize}$ 且（尚未选取或 $x$ 更小）时更新。因从左到右，容量相等时自然保留更小下标。
>
> 若从未更新则 $-1$。

我们初始化一个变量 $\textit{ans}$，表示可以存放该物品的容量最小的箱子的下标，初始值为 $-1$。我们遍历数组 $\textit{capacity}$，对于每个箱子，如果它的容量大于等于 $\textit{itemSize}$，则说明它可以存放该物品。此时，我们需要判断它是否是目前为止容量最小的箱子，如果是，则更新 $\textit{ans}$ 的值。最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{capacity}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Among boxes with capacity $\ge \textit{itemSize}$, pick the smallest capacity, breaking ties by smallest index. Length $\le 100$, one pass.
>
> No sort is required: keep the current best index.
>
> Update when $x \ge \textit{itemSize}$ and (nothing chosen yet or $x$ is smaller). Left-to-right order already prefers the smaller index on equal capacity.
>
> If nothing was chosen, return $-1$.

We initialize a variable $\textit{ans}$ to represent the index of the box with the smallest capacity that can hold the item, with an initial value of $-1$. We iterate over the array $\textit{capacity}$, and for each box, if its capacity is greater than or equal to $\textit{itemSize}$, it can hold the item. At this point, we check whether it is the smallest-capacity box found so far; if so, we update $\textit{ans}$. Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{capacity}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入箱子容量 capacity 与 itemSize"]) --> A["初始化最小下标 ans = -1"]
    A --> B["从左到右遍历每个下标 i 与容量 x = capacity[i]"]
    B --> C{"x ≥ itemSize 且 (ans = -1 或 x 小于 capacity[ans])?"}
    C -->|"是"| D["更新最优箱子下标 ans = i"]
    C -->|"否"| E["保持 ans 不变"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回下标 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3861 Minimum Capacity Box.js](./3861%20Minimum%20Capacity%20Box.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-capacity-box/description/
 */

/**
 * @param {number[]} capacity
 * @param {number} itemSize
 * @return {number}
 */
function minimumIndex(capacity, itemSize) {
    let ans = -1;
    for(let i = 0; i < capacity.length; ++i){
        const x = capacity[i];
        if (x >= itemSize && (ans === -1 || x < capacity[ans])) {
            ans = i;
        }
    }
    return ans;
}
```

### Go

> 源码：[3861 Minimum Capacity Box.go](./3861%20Minimum%20Capacity%20Box.go)

```go
// @desc see:https://leetcode.com/problems/minimum-capacity-box/description/

func minimumIndex(capacity []int, itemSize int) int {
	ans := -1
	for i, x := range capacity {
		if x >= itemSize && (ans == -1 || x < capacity[ans]) {
			ans = i
		}
	}
	return ans
}
```

### Rust

> 源码：[3861 Minimum Capacity Box.rs](./3861%20Minimum%20Capacity%20Box.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-capacity-box/description/

impl Solution {
    pub fn minimum_index(capacity: Vec<i32>, item_size: i32) -> i32 {
        let item_size = item_size.cast_unsigned();
        let mut result = u32::MAX;
        let mut min_capacity = u32::MAX;

        (0..).zip(capacity).for_each(|(i, capacity)| {
            let capacity = capacity.cast_unsigned();

            if capacity >= item_size && capacity < min_capacity {
                min_capacity = capacity;
                result = i;
            }
        });

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3861](https://leetcode.cn/problems/minimum-capacity-box/description/) · [LeetCode #3861](https://leetcode.com/problems/minimum-capacity-box/description/)。
