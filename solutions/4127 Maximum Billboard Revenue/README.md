# [4127. 最大广告牌收益 (Maximum Billboard Revenue)](https://leetcode.cn/problems/maximum-billboard-revenue/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-billboard-revenue/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-billboard-revenue/description/) | 源码：[JavaScript](./4127%20Maximum%20Billboard%20Revenue.js) · [Go](./4127%20Maximum%20Billboard%20Revenue.go) · [Rust](./4127%20Maximum%20Billboard%20Revenue.rs)

## 题目描述

<p>给你一个&nbsp;<strong>严格递增&nbsp;</strong>的整数数组 <code>positions</code>，其中 <code>positions[i]</code> 是城市 <code>i</code> 在一条直线上的位置，以及一个整数数组 <code>revenue</code>，其中 <code>revenue[i]</code> 是在城市 <code>i</code> 建造普通广告牌所能获得的收益。</p>

<p>同时给你两个整数 <code>gap</code> 和 <code>boost</code>。</p>

<p>你可以在每个城市&nbsp;<strong>最多&nbsp;</strong>建造一个广告牌。任意两个广告牌之间的距离必须&nbsp;<strong>至少&nbsp;</strong>为 <code>gap</code>，其中城市 <code>i</code> 和城市 <code>j</code> 之间的距离为 <code>abs(positions[i] - positions[j])</code>。</p>

<p>你&nbsp;<strong>最多&nbsp;</strong>可以将其中一个建造的广告牌设为&nbsp;<strong>数字广告牌&nbsp;</strong>。在城市 <code>i</code> 的数字广告牌可以获得 <code>boost * revenue[i]</code> 的收益，而不是 <code>revenue[i]</code>，但它与任何其他广告牌之间的距离必须&nbsp;<strong>至少&nbsp;</strong>为 <code>2 * gap</code>。</p>

<p>返回所能获得的&nbsp;<strong>最大&nbsp;</strong>总收益。</p>

<p>如果一个数组的每个元素都&nbsp;<strong>严格大于&nbsp;</strong>它&nbsp;<strong>前一个&nbsp;</strong>元素（如果存在），则称该数组是&nbsp;<strong>严格递增&nbsp;</strong>的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,5,9], revenue = [2,3,4], gap = 4, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">10</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在 <code>positions[2] = 9</code> 建造一个数字广告牌，获得收益 <code>boost * revenue[2] = 2 * 4 = 8</code>。</li>
	<li>其他所有广告牌必须距离它至少 <code>2 * gap = 8</code>：
	<ul>
		<li><code>positions[2] - positions[1] = 9 - 5 = 4</code>，小于 8，因此不在该城市建广告牌。</li>
		<li><code>positions[2] - positions[0] = 9 - 1 = 8</code>，可以建造广告牌。</li>
	</ul>
	</li>
	<li>在 <code>positions[0] = 1</code> 建造一个普通广告牌，获得收益 <code>revenue[0] = 2</code>。</li>
	<li>总收益为 <code>8 + 2 = 10</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,6,3], gap = 2, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">12</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在 <code>positions[1] = 3</code> 建造一个数字广告牌，获得收益 <code>boost * revenue[1] = 2 * 6 = 12</code>。</li>
	<li>其他所有广告牌必须距离它至少 <code>2 * gap = 4</code>：
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>，小于 4，因此不在该城市建广告牌。</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>，小于 4，因此不在该城市建广告牌。</li>
	</ul>
	</li>
	<li>总收益为 12，来自这单个广告牌。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">positions = [1,3,5], revenue = [2,3,2], gap = 2, boost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">7</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>在所有三个城市都建造普通广告牌，这是允许的，因为不需要数字广告牌：
	<ul>
		<li><code>positions[1] - positions[0] = 3 - 1 = 2</code>，至少为 <code>gap = 2</code>。</li>
		<li><code>positions[2] - positions[1] = 5 - 3 = 2</code>，至少为 <code>gap = 2</code>。</li>
	</ul>
	</li>
	<li>总收益为 <code>2 + 3 + 2 = 7</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= positions.length == revenue.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= positions[i], revenue[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= gap, boost &lt;= 10<sup>5</sup></code></li>
	<li><code>positions</code> 按严格递增顺序排序</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 二分查找

> **思考**
>
> $n$ 达到 $10^5$。每座城市都向前线性寻找上一块合法广告牌，再枚举数字广告牌的位置，是 $O(n^2)$，无法通过。
>
> 每次扫描只为了找到距离刚好跨过阈值的那个下标。 $\textit{positions}$ 严格递增，这个下标可以由二分直接给出。
>
> 只放普通广告牌时，选中城市 $i$ 的方案只与阈值外侧那段前缀或后缀的最优方案有关。数字广告牌一旦放在 $i$，左右禁区之外的两段互不重叠，而且彼此距离至少为 $4 \times \textit{gap}$，普通间距自动满足。
>
> 前缀转移只依赖更早的前缀，后缀转移只依赖更晚的后缀，所以 $\textit{left}$ 从左往右填， $\textit{right}$ 从右往左填。数字牌的两侧直接读取这两段结果，枚举放在它们算完之后。

我们先只考虑普通广告牌，要求任意两块的距离至少为 $\textit{gap}$。令 $\textit{left}[i+1]$ 表示城市 $0..i$ 上的最大收益， $\textit{right}[i]$ 表示城市 $i..n-1$ 上的最大收益，空区间记为 $0$。

从左到右处理城市 $i$。不选它时沿用 $\textit{left}[i]$。选它时，左侧广告牌的位置不能大于 $\textit{positions}[i]-\textit{gap}$。坐标都是整数，可用城市就是位置严格小于 $\textit{positions}[i]-\textit{gap}+1$ 的那些。二分得到第一个不小于这个值的下标 $k$，对应前缀 $0..k-1$ 的最优收益是 $\textit{left}[k]$。因此 $\textit{left}[i+1]=\max(\textit{left}[i],\textit{left}[k]+\textit{revenue}[i])$。

从右到左做对称的转移。选中城市 $i$ 时，右侧从第一个位置不小于 $\textit{positions}[i]+\textit{gap}$ 的下标 $k$ 接上，即 $\textit{right}[i]=\max(\textit{right}[i+1],\textit{revenue}[i]+\textit{right}[k])$。

一块数字广告牌都不放时，答案是 $\textit{left}[n]$。

把城市 $i$ 设为数字广告牌，收益改为 $\textit{boost}\times\textit{revenue}[i]$，其余广告牌与它的距离至少为 $2 \times \textit{gap}$。左侧用到位置不超过 $\textit{positions}[i]-2 \times \textit{gap}$ 的城市，二分得到下标 $l$ 后取 $\textit{left}[l]$。右侧从位置不小于 $\textit{positions}[i]+2 \times \textit{gap}$ 的下标 $r$ 取 $\textit{right}[r]$。这两段之间至少相距 $4 \times \textit{gap}$，普通广告牌的间距已经满足。枚举 $i$，用 $\textit{left}[l]+\textit{boost}\times\textit{revenue}[i]+\textit{right}[r]$ 更新答案。

时间复杂度 $O(n\log n)$，空间复杂度 $O(n)$。其中 $n$ 是城市个数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Binary Search

> **Thinking**
>
> $n$ reaches $10^5$. Scanning backward from every city for the previous legal billboard, then trying every city as the digital one, is $O(n^2)$ and too slow.
>
> Each scan only looks for the first index whose distance crosses the threshold. $\textit{positions}$ is strictly increasing, so binary search returns that index.
>
> With only normal billboards, a plan that takes city $i$ depends only on the best plan outside the threshold. Once a digital billboard is fixed at $i$, the two sides beyond its exclusion zones are disjoint, and they are at least $4 \times \textit{gap}$ apart, so the ordinary gap already holds between them.
>
> A prefix transition reads an earlier prefix, and a suffix transition reads a later suffix, so $\textit{left}$ is filled from left to right and $\textit{right}$ from right to left. The digital billboard reads those two results, and that enumeration comes after both arrays are finished.

Consider normal billboards first. Any two of them are at least $\textit{gap}$ apart. Let $\textit{left}[i+1]$ be the best revenue on cities $0..i$, and let $\textit{right}[i]$ be the best revenue on cities $i..n-1$. An empty range contributes $0$.

Walk city $i$ from left to right. Skipping it keeps $\textit{left}[i]$. Taking it requires every billboard on the left to lie at a position no greater than $\textit{positions}[i]-\textit{gap}$. The coordinates are integers, so the usable cities are those whose positions are strictly less than $\textit{positions}[i]-\textit{gap}+1$. Binary search finds the first index $k$ that is at least this value. The corresponding prefix is $0..k-1$, and its best revenue is $\textit{left}[k]$. Therefore $\textit{left}[i+1]=\max(\textit{left}[i],\textit{left}[k]+\textit{revenue}[i])$.

The right-to-left pass is symmetric. Taking city $i$ continues from the first index $k$ whose position is at least $\textit{positions}[i]+\textit{gap}$, which gives $\textit{right}[i]=\max(\textit{right}[i+1],\textit{revenue}[i]+\textit{right}[k])$.

With no digital billboard, the answer is $\textit{left}[n]$.

If city $i$ is digital, it contributes $\textit{boost}\times\textit{revenue}[i]$, and every other billboard must be at least $2 \times \textit{gap}$ away. On the left, the usable cities have positions no greater than $\textit{positions}[i]-2 \times \textit{gap}$. Binary search produces index $l$, and that piece contributes $\textit{left}[l]$. On the right, the usable cities start at the first index $r$ whose position is at least $\textit{positions}[i]+2 \times \textit{gap}$, contributing $\textit{right}[r]$. The two pieces are at least $4 \times \textit{gap}$ apart, so the ordinary gap holds between them. Each $i$ updates the answer with $\textit{left}[l]+\textit{boost}\times\textit{revenue}[i]+\textit{right}[r]$.

The time complexity is $O(n\log n)$, and the space complexity is $O(n)$, where $n$ is the number of cities.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城市坐标、收益、间距 gap 与 boost"]) --> A["二分查找前驱合法城市并用 DP 求前缀最优 left 与后缀最优 right"]
    A --> B["枚举放置唯一数字广告牌的城市 i"]
    B --> C["二分定位禁区外左合法前缀 L 与右合法后缀 R"]
    C --> D["计算总收益 left[L] + revenue[i] + boost + right[R] 更新最大值"]
    D --> B
    B -->|"枚举结束"| Z(["返回最大广告牌收益"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4127 Maximum Billboard Revenue.js](./4127%20Maximum%20Billboard%20Revenue.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-billboard-revenue/description/
 */

/**
 * @param {number[]} positions
 * @param {number[]} revenue
 * @param {number} gap
 * @param {number} boost
 * @return {number}
 */
function maxRevenue(positions, revenue, gap, boost) {
    const n = positions.length;
    const left = new Array(n + 1).fill(0);
    const right = new Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        const k = _sortedIndex(positions, positions[i] - gap + 1);
        left[i + 1] = Math.max(left[i], left[k] + revenue[i]);
    }
    for(let i = n - 1; i >= 0; i--){
        const k = _sortedIndex(positions, positions[i] + gap);
        right[i] = Math.max(right[i + 1], revenue[i] + right[k]);
    }
    let ans = left[n];
    for(let i = 0; i < n; i++){
        const l = _sortedIndex(positions, positions[i] - gap * 2 + 1);
        const r = _sortedIndex(positions, positions[i] + gap * 2);
        ans = Math.max(ans, left[l] + boost * revenue[i] + right[r]);
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[4127 Maximum Billboard Revenue.go](./4127%20Maximum%20Billboard%20Revenue.go)

```go
// @desc see:https://leetcode.com/problems/maximum-billboard-revenue/description/

func maxRevenue(positions []int, revenue []int, gap int, boost int) int64 {
	n := len(positions)
	left := make([]int64, n+1)
	right := make([]int64, n+1)

	for i, pos := range positions {
		k := sort.SearchInts(positions, pos-gap+1)
		left[i+1] = max(left[i], left[k]+int64(revenue[i]))
	}

	for i := n - 1; i >= 0; i-- {
		k := sort.SearchInts(positions, positions[i]+gap)
		right[i] = max(right[i+1], int64(revenue[i])+right[k])
	}

	ans := left[n]
	for i, pos := range positions {
		l := sort.SearchInts(positions, pos-gap*2+1)
		r := sort.SearchInts(positions, pos+gap*2)
		ans = max(ans, left[l]+int64(boost)*int64(revenue[i])+right[r])
	}
	return ans
}
```

### Rust

> 源码：[4127 Maximum Billboard Revenue.rs](./4127%20Maximum%20Billboard%20Revenue.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-billboard-revenue/description/

use std::collections::VecDeque;

impl Solution {
    pub fn max_revenue(positions: Vec<i32>, revenue: Vec<i32>, gap: i32, boost: i32) -> i64 {
        let positions = positions.into_iter().map(i32::cast_unsigned);
        let revenue = revenue.into_iter().map(i32::cast_unsigned);
        let gap = gap.cast_unsigned();
        let boost = u64::from(boost.cast_unsigned());
        let mut window = VecDeque::<(u32, u64, u64, u64)>::new();
        let mut best_normal_1 = 0;
        let mut best_digital_1 = 0;
        let mut best_normal_2 = 0;
        let mut best_mixed_2 = 0;
        let mut best_normal = 0;
        let mut best_digital = 0;
        let mut best_mixed = 0;
        let mut head = 0;

        positions.into_iter().zip(revenue).for_each(|(position, revenue)| {
            let revenue = u64::from(revenue);
            let gap_boundary = position.wrapping_sub(gap);
            let two_gap_boundary = gap_boundary.wrapping_sub(gap);

            while let Some(&(left_position, left_normal, _, left_mixed)) = window.get(head) {
                if left_position.cast_signed() <= gap_boundary.cast_signed() {
                    best_normal_2 = left_normal;
                    best_mixed_2 = left_mixed;
                    head += 1;
                } else {
                    break;
                }
            }

            while let Some((_, left_normal, left_digital, _)) = window
                .pop_front_if(|&mut (left_position, ..)| left_position.cast_signed() <= two_gap_boundary.cast_signed())
            {
                best_normal_1 = left_normal;
                best_digital_1 = left_digital;
                head -= 1;
            }

            best_normal = best_normal.max(best_normal_2 + revenue);
            best_digital = best_digital.max(best_normal_1 + revenue * boost);
            best_mixed = best_mixed.max(best_mixed_2.max(best_digital_1) + revenue);
            window.push_back((position, best_normal, best_digital, best_mixed));
        });

        best_normal.max(best_mixed).max(best_digital).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4127](https://leetcode.cn/problems/maximum-billboard-revenue/description/) · [LeetCode #4127](https://leetcode.com/problems/maximum-billboard-revenue/description/)。
