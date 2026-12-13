# [3668. 重排完成顺序 (Restore Finishing Order)](https://leetcode.cn/problems/restore-finishing-order/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/restore-finishing-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/restore-finishing-order/description/) | 源码：[JavaScript](./3668%20Restore%20Finishing%20Order.js) · [Go](./3668%20Restore%20Finishing%20Order.go) · [Rust](./3668%20Restore%20Finishing%20Order.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>order</code> 和一个整数数组 <code>friends</code>。</p>

<ul>
	<li><code>order</code> 包含从 1 到 <code>n</code> 的每个整数，且&nbsp;<strong>恰好出现一次&nbsp;</strong>，表示比赛中参赛者按照&nbsp;<strong>完成顺序&nbsp;</strong>的 ID。</li>
	<li><code>friends</code> 包含你朋友们的 ID，按照&nbsp;<strong>严格递增&nbsp;</strong>的顺序排列。<code>friends</code> 中的每个 ID 都保证出现在 <code>order</code> 数组中。</li>
</ul>

<p>请返回一个数组，包含你朋友们的 ID，按照他们的&nbsp;<strong>完成顺序&nbsp;</strong>排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">order = [3,1,2,5,4], friends = [1,3,4]</span></p>

<p><strong>输出：</strong><span class="example-io">[3,1,4]</span></p>

<p><strong>解释：</strong></p>

<p>完成顺序是 <code>[<u><strong>3</strong></u>, <u><strong>1</strong></u>, 2, 5, <u><strong>4</strong></u>]</code>。因此，你朋友的完成顺序是 <code>[3, 1, 4]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">order = [1,4,5,3,2], friends = [2,5]</span></p>

<p><strong>输出：</strong><span class="example-io">[5,2]</span></p>

<p><strong>解释：</strong></p>

<p>完成顺序是 <code>[1, 4, <u><strong>5</strong></u>, 3, <u><strong>2</strong></u>]</code>。因此，你朋友的完成顺序是 <code>[5, 2]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == order.length &lt;= 100</code></li>
	<li><code>order</code> 包含从 1 到 <code>n</code> 的每个整数，且恰好出现一次</li>
	<li><code>1 &lt;= friends.length &lt;= min(8, n)</code></li>
	<li><code>1 &lt;= friends[i] &lt;= n</code></li>
	<li><code>friends</code> 是严格递增的</li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> $\textit{friends}$ 是 $\textit{order}$ 的子序列，要按完赛顺序输出这些好友。 $n\le 100$，可建 ID 到名次的映射再排序。
>
> 字典 $d[x]=i$ 记录完赛名次，对 $\textit{friends}$ 按 $d[x]$ 排序。
>
> 映射保证比较只依赖名次而非 ID 大小。

我们先根据 $\textit{order}$ 数组构建一个映射，记录每个 ID 的完成顺序。然后对 $\textit{friends}$ 数组进行排序，排序的依据就是这些 ID 在 $\textit{order}$ 中的完成顺序。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{order}$ 的长度。

## Solution Explanation (English)

### Solution 1: Custom Sorting

> **Thinking**
>
> $\textit{friends}$ is a subset of $\textit{order}$ and must be emitted in finish order. $n\le 100$ allows a rank map and a sort.
>
> Set $d[x]=i$ from $\textit{order}$, then sort $\textit{friends}$ by $d[x]$.
>
> Comparisons then use finish rank rather than the numeric id.

First, we build a mapping from the order array to record the finishing position of each ID. Then, we sort the friends array based on the finishing order of these IDs in the order array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the order array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入完赛序列 order 与 friends"]) --> A["初始化名次映射表 d"]
    A --> B["遍历 order 记录 d[order[i]] = i"]
    B --> C["以 d[x] 为排序键升序排列 friends"]
    C --> Z(["返回重排后的好友顺序"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3668 Restore Finishing Order.js](./3668%20Restore%20Finishing%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/restore-finishing-order/description/
 */

/**
 * @param {number[]} order
 * @param {number[]} friends
 * @return {number[]}
 */
function recoverOrder(order, friends) {
    const n = order.length;
    const d = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        d[order[i]] = i;
    }
    return friends.sort((a, b)=>d[a] - d[b]);
}
```

### Go

> 源码：[3668 Restore Finishing Order.go](./3668%20Restore%20Finishing%20Order.go)

```go
// @desc see:https://leetcode.com/problems/restore-finishing-order/description/

func recoverOrder(order []int, friends []int) []int {
	n := len(order)
	d := make([]int, n+1)
	for i, x := range order {
		d[x] = i
	}
	sort.Slice(friends, func(i, j int) bool {
		return d[friends[i]] < d[friends[j]]
	})
	return friends
}
```

### Rust

> 源码：[3668 Restore Finishing Order.rs](./3668%20Restore%20Finishing%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/restore-finishing-order/description/

impl Solution {
    pub fn recover_order(order: Vec<i32>, friends: Vec<i32>) -> Vec<i32> {
        let mut order = order;
        let mut is_friend = vec![false; order.len()].into_boxed_slice();

        for friend in friends {
            is_friend[friend.cast_unsigned() as usize - 1] = true;
        }

        order.retain(|id| is_friend[id.cast_unsigned() as usize - 1]);

        order
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3668](https://leetcode.cn/problems/restore-finishing-order/description/) · [LeetCode #3668](https://leetcode.com/problems/restore-finishing-order/description/)。
