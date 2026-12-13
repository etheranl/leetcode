# [3679. 使库存平衡的最少丢弃次数 ( Minimum Discards to Balance Inventory)](https://leetcode.cn/problems/minimum-discards-to-balance-inventory/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`滑动窗口`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-discards-to-balance-inventory/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-discards-to-balance-inventory/description/) | 源码：[JavaScript](./3679%20Minimum%20Discards%20to%20Balance%20Inventory.js) · [Go](./3679%20Minimum%20Discards%20to%20Balance%20Inventory.go) · [Rust](./3679%20Minimum%20Discards%20to%20Balance%20Inventory.rs)

## 题目描述

<p>给你两个整数 <code>w</code> 和 <code>m</code>，以及一个整数数组 <code>arrivals</code>，其中 <code>arrivals[i]</code> 表示第 <code>i</code> 天到达的物品类型（天数从 <strong>1 开始编号</strong>）。</p>

<p>物品的管理遵循以下规则：</p>

<ul>
	<li>每个到达的物品可以被&nbsp;<strong>保留&nbsp;</strong>或&nbsp;<strong>丢弃 </strong>，物品只能在到达当天被丢弃。</li>
	<li>对于每一天 <code>i</code>，考虑天数范围为 <code>[max(1, i - w + 1), i]</code>（也就是直到第 <code>i</code> 天为止最近的 <code>w</code> 天）：
	<ul>
		<li>对于&nbsp;<strong>任何&nbsp;</strong>这样的时间窗口，在被保留的到达物品中，每种类型最多只能出现 <code>m</code> 次。</li>
		<li>如果在第 <code>i</code> 天保留该到达物品会导致其类型在该窗口中出现次数&nbsp;<strong>超过</strong> <code>m</code> 次，那么该物品必须被丢弃。</li>
	</ul>
	</li>
</ul>

<p>返回为满足每个 <code>w</code> 天的窗口中每种类型最多出现 <code>m</code> 次，<strong>最少&nbsp;</strong>需要丢弃的物品数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">arrivals = [1,2,1,3,1], w = 4, m = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 1 天，物品 1 到达；窗口中该类型不超过 <code>m</code> 次，因此保留。</li>
	<li>第 2 天，物品 2 到达；第 1 到第 2 天的窗口是可以接受的。</li>
	<li>第 3 天，物品 1 到达，窗口 <code>[1, 2, 1]</code> 中物品 1 出现两次，符合限制。</li>
	<li>第 4 天，物品 3 到达，窗口 <code>[1, 2, 1, 3]</code> 中物品 1 出现两次，仍符合。</li>
	<li>第 5 天，物品 1 到达，窗口 <code>[2, 1, 3, 1]</code> 中物品 1 出现两次，依然有效。</li>
</ul>

<p>没有任何物品被丢弃，因此返回 0。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">arrivals = [1,2,3,3,3,4], w = 3, m = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 1 天，物品 1 到达。我们保留它。</li>
	<li>第 2 天，物品 2 到达，窗口 <code>[1, 2]</code> 是可以的。</li>
	<li>第 3 天，物品 3 到达，窗口 <code>[1, 2, 3]</code> 中物品 3 出现一次。</li>
	<li>第 4 天，物品 3 到达，窗口 <code>[2, 3, 3]</code> 中物品 3 出现两次，允许。</li>
	<li>第 5 天，物品 3 到达，窗口 <code>[3, 3, 3]</code> 中物品 3 出现三次，超过限制，因此该物品必须被丢弃。</li>
	<li>第 6 天，物品 4 到达，窗口 <code>[3, 4]</code> 是可以的。</li>
</ul>

<p>第 5 天的物品 3 被丢弃，这是最少必须丢弃的数量，因此返回 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arrivals.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arrivals[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= w &lt;= arrivals.length</code></li>
	<li><code>1 &lt;= m &lt;= w</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 滑动窗口

> **思考**
>
> 任意长 $w$ 的窗口内，同种物品至多保留 $m$ 件，多出的必须在到达时丢弃。从左到右模拟，窗口外的计数要及时减去。
>
> 用 $\textit{cnt}$ 记当前窗口内各物品的保留件数， $\textit{marked}[i]$ 标记第 $i$ 天是否保留。窗口滑出时只对当时保留的那件减一。
>
> 若 $\textit{cnt}[x]$ 已达 $m$ 则丢弃并计数；否则保留。每个到达处理一次。

我们用一个哈希表 $\textit{cnt}$ 来记录当前窗口中每种物品的数量，用一个数组 $\textit{marked}$ 来记录每个物品是否被保留。

我们从左到右遍历数组，对于每个物品 $x$：

1. 如果当前天数 $i$ 大于等于窗口大小 $w$，则需要将窗口最左侧的物品数量减去 $\textit{marked}[i - w]$（如果该物品被保留的话）。
2. 如果当前物品在窗口中的数量超过了 $m$，则需要丢弃该物品。
3. 否则，保留该物品，并将其数量加一。

最终，答案即为被丢弃的物品数量。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Simulation + Sliding Window

> **Thinking**
>
> Inside every window of length $w$, at most $m$ copies of an item may be kept; extras are discarded on arrival. Simulate left to right and subtract counts that leave the window.
>
> $\textit{cnt}$ stores kept copies in the current window; $\textit{marked}[i]$ records whether day $i$ kept its item. Only a kept item is subtracted when it slides out.
>
> If $\textit{cnt}[x]$ is already $m$, discard; otherwise keep. Each arrival is handled once.

We use a hash map $\textit{cnt}$ to record the quantity of each item type in the current window, and an array $\textit{marked}$ to record whether each item is kept.

We iterate through the array from left to right. For each item $x$:

1. If the current day $i$ is greater than or equal to the window size $w$, we subtract $\textit{marked}[i - w]$ from the count of the leftmost item in the window (if that item was kept).
2. If the quantity of the current item in the window exceeds $m$, we discard the item.
3. Otherwise, we keep the item and increment its count.

Finally, the answer is the number of items discarded.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arrivals, w, m"]) --> A["初始化频次表 cnt, 保留标记 marked, ans = 0"]
    A --> B["遍历第 i 天到达物品 x"]
    B --> C{"i ≥ w 且 marked[i-w] 为保留?"}
    C -->|"是"| D["将滑出物品 arrivals[i-w] 的 cnt 减一"]
    C -->|"否"| E{"cnt[x] ≥ m?"}
    D --> E
    E -->|"是"| F["丢弃物品 x, ans 加一"]
    E -->|"否"| G["保留 x, marked[i]=1 且 cnt[x] 加一"]
    F --> Z(["遍历结束返回 ans"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3679 Minimum Discards to Balance Inventory.js](./3679%20Minimum%20Discards%20to%20Balance%20Inventory.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-discards-to-balance-inventory/description/
 */

/**
 * @param {number[]} arrivals
 * @param {number} w
 * @param {number} m
 * @return {number}
 */
function minArrivalsToDiscard(arrivals, w, m) {
    const cnt = new Map();
    const n = arrivals.length;
    const marked = Array(n).fill(0);
    let ans = 0;
    for(let i = 0; i < n; i++){
        const x = arrivals[i];
        if (i >= w) {
            cnt.set(arrivals[i - w], (cnt.get(arrivals[i - w]) || 0) - marked[i - w]);
        }
        if ((cnt.get(x) || 0) >= m) {
            ans++;
        } else {
            marked[i] = 1;
            cnt.set(x, (cnt.get(x) || 0) + 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[3679 Minimum Discards to Balance Inventory.go](./3679%20Minimum%20Discards%20to%20Balance%20Inventory.go)

```go
// @desc see:https://leetcode.com/problems/minimum-discards-to-balance-inventory/description/

func minArrivalsToDiscard(arrivals []int, w int, m int) (ans int) {
	cnt := make(map[int]int)
	n := len(arrivals)
	marked := make([]int, n)
	for i, x := range arrivals {
		if i >= w {
			cnt[arrivals[i-w]] -= marked[i-w]
		}
		if cnt[x] >= m {
			ans++
		} else {
			marked[i] = 1
			cnt[x]++
		}
	}
	return
}
```

### Rust

> 源码：[3679 Minimum Discards to Balance Inventory.rs](./3679%20Minimum%20Discards%20to%20Balance%20Inventory.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-discards-to-balance-inventory/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_arrivals_to_discard(arrivals: Vec<i32>, w: i32, m: i32) -> i32 {
        let w = w as usize;
        let n = arrivals.len();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut marked = vec![0i32; n];
        let mut ans = 0;

        for (i, &x) in arrivals.iter().enumerate() {
            if i >= w {
                *cnt.entry(arrivals[i - w]).or_insert(0) -= marked[i - w];
            }
            let c = cnt.entry(x).or_insert(0);
            if *c >= m {
                ans += 1;
            } else {
                marked[i] = 1;
                *c += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3679](https://leetcode.cn/problems/minimum-discards-to-balance-inventory/description/) · [LeetCode #3679](https://leetcode.com/problems/minimum-discards-to-balance-inventory/description/)。
