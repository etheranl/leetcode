# [4118. 构造山型数组的最少操作次数 I (Minimum Operations to Make Mountain Array I)](https://leetcode.cn/problems/minimum-operations-to-make-mountain-array-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`贪心`、`动态规划`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-mountain-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/description/) | 源码：[JavaScript](./4118%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20I.js) · [Go](./4118%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20I.go) · [Rust](./4118%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>在一次操作中，你可以将 <code>nums</code> 中的任意一个元素 <strong>增加</strong> 1 或 <strong>减少</strong> 1。</p>

<p>每次操作后，<code>nums</code> 中的所有元素都必须保持为 <strong>正数</strong>（<strong>至少</strong> 为 1）。</p>

<p>如果存在一个下标 <code>peak</code> 满足 <code>0 &lt; peak &lt; n - 1</code>，并且：</p>

<ul>
	<li><code>nums[0] &lt; nums[1] &lt; ... &lt; nums[peak]</code></li>
	<li><code>nums[peak] &gt; nums[peak + 1] &gt; ... &gt; nums[n - 1]</code></li>
</ul>

<p>则称该数组为 <strong>山脉数组</strong>。</p>

<p>返回将 <code>nums</code> 变为山脉数组所需的 <strong>最少</strong> 操作次数。如果无法做到，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方案如下：</p>

<ul>
	<li>将 <code>nums[1]</code> 增加 1，并将 <code>nums[2]</code> 减少 1。</li>
	<li>得到的数组为 <code>[2, 3, 2]</code>，这是一个 <code>peak = 1</code> 的山脉数组。</li>
	<li>因此，总操作次数为 <code>1 + 1 = 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,4,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方案如下：</p>

<ul>
	<li>将 <code>nums[1]</code> 增加 1，共执行六次。</li>
	<li>得到的数组为 <code>[9, 10, 9]</code>，这是一个 <code>peak = 1</code> 的山脉数组。</li>
	<li>因此，总操作次数为 6。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,7,7,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方案如下：</p>

<ul>
	<li>将 <code>nums[1]</code> 减少 1。</li>
	<li>得到的数组为 <code>[5, 6, 7, 4]</code>，这是一个 <code>peak = 2</code> 的山脉数组。</li>
	<li>因此，总操作次数为 1。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>山脉数组必须有一个峰顶，且峰顶两侧各至少有一个元素。由于 <code>n = 2</code>，且操作不会改变数组的长度，因此无法构成山脉数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：Slope Trick（大根堆维护分段线性凸函数）

> **思考**
>
> 若枚举峰顶下标 $i$，左右两侧各自是一个「将数组变为严格递增且所有元素 $\ge 1$ 的最小代价」问题。通过平移变换 $b_t = a_t - t$，严格递增 $a_0 < a_1 < \dots < a_i$ 且 $a_t \ge 1$ 等价于非降序列 $1 \le b_0 \le b_1 \le \dots \le b_i$。
>
> 这一经典问题可用 Slope Trick 在 $O(n \log n)$ 内一次性求出每个前缀的最小代价，同时维护出最优峰顶值。
>
> 合并左右两侧时，只需处理峰顶元素 `nums[i]` 被重复计算的问题，利用两侧代价函数在最优点右侧斜率恒为 $+1$ 的性质，即可在 $O(1)$ 内直接得到固定峰顶下标 $i$ 时的最优总代价。

若 $n < 3$，无法形成山脉数组，直接返回 $-1$。

#### 1. 单侧严格递增与正数约束（Slope Trick）

以左侧为例，要求 $1 \le a_0 < a_1 < \dots < a_i$。令 $b_t = a_t - t$、$y_t = \textit{nums}[t] - t$，则约束等价于 $1 \le b_0 \le b_1 \le \dots \le b_i$，且单点代价为 $|a_t - \textit{nums}[t]| = |b_t - y_t|$。

由于最终必有 $b_t \ge 1$，当 $y_t < 1$ 时恒有 $|b_t - y_t| = (1 - y_t) + |b_t - 1|$，因此先把固定代价 $1 - y_t$ 计入 `cost` 并将 $y_t$ 截断为 $1$；截断后所有目标点均 $\ge 1$，无下界约束下的最优非降序列自然满足 $b_t \ge 1$。

记 $g_i(v)$ 为使 $1 \le b_0 \le \dots \le b_i = v$ 的最小代价，$f_i(v) = \min_{u \le v} g_i(u)$ 为其前缀最小值函数。$f_i(v)$ 是分段线性凸且单调不增的函数，用大根堆 `maxHeap` 维护所有斜率变化点（拐点）：

- 加入新一项 $|v - y_i|$ 时，斜率在 $y_i$ 处由 $-1$ 增至 $+1$，等价于将 $y_i$ 压入大根堆两次；
- 取前缀最小值 $f_i(v) = \min_{u \le v} g_i(u)$ 会削平最右侧斜率为 $+1$ 的射线，等价于弹出堆顶最大值 $\textit{mx}$；
- 此时最小代价增量恰好为 $\textit{mx} - y_i$，累加至 `cost` 并记录 `costs[i] = cost`；
- 并且 $g_i(v)$ 在 $v = \textit{mx}$ 处取得全局最小值 `costs[i]`，而在任意 $v \ge \textit{mx}$ 上斜率恒为 $+1$，即 $g_i(v) = \textit{costs}[i] + (v - \textit{mx})$。还原到原坐标，记 $\textit{peaks}[i] = \textit{mx} + i$，由于 $\textit{mx} \ge y_i \ge \textit{nums}[i] - i$，恒有 $\textit{peaks}[i] \ge \textit{nums}[i]$。

正向与反向各跑一次 `slopeTrick`，分别得到 `leftCost, leftPeak` 和 `rightCost, rightPeak`。

#### 2. 合并左右两侧

固定峰顶下标 $i \in [1, n - 2]$，记 $j = n - 1 - i$，$P_L = \textit{leftPeak}[i]$，$P_R = \textit{rightPeak}[j]$。若最终峰顶取值为 $H$，则总代价为：

$$
\textit{Total}(H) = g_i^{(L)}(H) + g_j^{(R)}(H) - |H - \textit{nums}[i]| = f_{i-1}^{(L)}(H - 1) + f_{j-1}^{(R)}(H - 1) + |H - \textit{nums}[i]|
$$

因为 $f_{i-1}^{(L)}(H-1)$ 与 $f_{j-1}^{(R)}(H-1)$ 均单调不增，在 $H^* = \max(P_L, P_R)$ 右侧两者斜率均为 $0$ 而 $|H - \textit{nums}[i]|$ 斜率为 $+1$（总斜率 $+1$）；在 $H^*$ 左侧，不妨设 $P_L \le P_R$：若 $P_R = \textit{nums}[i]$ 则 $P_L = P_R = \textit{nums}[i]$，三项同时取最小；若 $P_R = j + 1$ 则更小的 $H$ 违反右侧正数约束；否则 $f_{j-1}^{(R)}(H-1)$ 在 $H < P_R$ 上斜率 $\le -1$，加上另外两项斜率（$\le 0$ 与 $\le +1$）后总斜率 $\le 0$。故 $H^* = \max(P_L, P_R)$ 必为全局最优点。

代入 $H^* \ge P_L, P_R \ge \textit{nums}[i]$，利用 $g_i^{(L)}(H^*) = \textit{leftCost}[i] + (H^* - P_L)$ 及对称式化简：

$$
\textit{Total}(H^*) = \textit{leftCost}[i] + \textit{rightCost}[j] + (H^* - P_L) + (H^* - P_R) - (H^* - \textit{nums}[i]) = \textit{leftCost}[i] + \textit{rightCost}[j] - (\min(P_L, P_R) - \textit{nums}[i])
$$

枚举 $i \in [1, n - 2]$ 取最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 `nums` 的长度。

## Solution Explanation (English)

### Solution 1: Slope Trick (Max-Heap for Piecewise Linear Convex Functions)

> **Thinking**
>
> If we enumerate the peak index $i$, the left and right sides each become a problem of "minimum cost to make an array strictly increasing with all elements $\ge 1$". Via the shift $b_t = a_t - t$, a strictly increasing sequence $a_0 < a_1 < \dots < a_i$ with $a_t \ge 1$ is equivalent to a non-decreasing sequence $1 \le b_0 \le b_1 \le \dots \le b_i$.
>
> This classic problem can be solved with the Slope Trick in $O(n \log n)$ time to find the minimum cost for every prefix simultaneously while maintaining the optimal peak value.
>
> When merging the left and right sides, we only need to account for double-counting `nums[i]` at the peak. Using the property that both cost functions have a constant slope of $+1$ to the right of their optimal points, we can directly compute the optimal total cost for a fixed peak index $i$ in $O(1)$ time.

If $n < 3$, a mountain array cannot be formed, so return $-1$ directly.

#### 1. One-Sided Strict Increasing and Positivity Constraint (Slope Trick)

Taking the left side as an example, we require $1 \le a_0 < a_1 < \dots < a_i$. Let $b_t = a_t - t$ and $y_t = \textit{nums}[t] - t$; the constraint becomes $1 \le b_0 \le b_1 \le \dots \le b_i$, and the point-wise cost is $|a_t - \textit{nums}[t]| = |b_t - y_t|$.

Since $b_t \ge 1$ must hold in the end, whenever $y_t < 1$ we always have $|b_t - y_t| = (1 - y_t) + |b_t - 1|$. Thus we first add the fixed cost $1 - y_t$ to `cost` and clamp $y_t$ to $1$. After clamping, all target points are $\ge 1$, so the unconstrained optimal non-decreasing sequence naturally satisfies $b_t \ge 1$.

Let $g_i(v)$ be the minimum cost to achieve $1 \le b_0 \le \dots \le b_i = v$, and $f_i(v) = \min_{u \le v} g_i(u)$ be its prefix minimum function. $f_i(v)$ is a piecewise linear, convex, and non-increasing function. Maintain all slope-change points (breakpoints) using a max-heap `maxHeap`:

- Adding the new term $|v - y_i|$ increases the slope at $y_i$ from $-1$ to $+1$, which corresponds to pushing $y_i$ into the max-heap twice;
- Taking the prefix minimum $f_i(v) = \min_{u \le v} g_i(u)$ flattens the rightmost ray of slope $+1$, which corresponds to popping the maximum value $\textit{mx}$ from the heap;
- The minimum cost increment is then $\textit{mx} - y_i$, which is added to `cost` and recorded as `costs[i] = cost`;
- Moreover, $g_i(v)$ achieves its global minimum `costs[i]` at $v = \textit{mx}$, and has constant slope $+1$ for all $v \ge \textit{mx}$, i.e., $g_i(v) = \textit{costs}[i] + (v - \textit{mx})$. Transforming back to the original coordinates, let $\textit{peaks}[i] = \textit{mx} + i$. Since $\textit{mx} \ge y_i \ge \textit{nums}[i] - i$, we always have $\textit{peaks}[i] \ge \textit{nums}[i]$.

Run `slopeTrick` in both the forward and backward directions to obtain `leftCost, leftPeak` and `rightCost, rightPeak`.

#### 2. Merging the Left and Right Sides

Fix a peak index $i \in [1, n - 2]$, and let $j = n - 1 - i$, $P_L = \textit{leftPeak}[i]$, and $P_R = \textit{rightPeak}[j]$. If the final peak value is $H$, the total cost is:

$$
\textit{Total}(H) = g_i^{(L)}(H) + g_j^{(R)}(H) - |H - \textit{nums}[i]| = f_{i-1}^{(L)}(H - 1) + f_{j-1}^{(R)}(H - 1) + |H - \textit{nums}[i]|
$$

Since both $f_{i-1}^{(L)}(H-1)$ and $f_{j-1}^{(R)}(H-1)$ are non-increasing, to the right of $H^* = \max(P_L, P_R)$ both have slope $0$ while $|H - \textit{nums}[i]|$ has slope $+1$ (total slope $+1$). To the left of $H^*$, assume without loss of generality that $P_L \le P_R$: if $P_R = \textit{nums}[i]$ then $P_L = P_R = \textit{nums}[i]$ and all three terms attain their minimum simultaneously; if $P_R = j + 1$ then any smaller $H$ violates the positivity constraint on the right side; otherwise $f_{j-1}^{(R)}(H-1)$ has slope $\le -1$ for $H < P_R$, and adding the slopes of the other two terms ($\le 0$ and $\le +1$) gives a total slope $\le 0$. Hence $H^* = \max(P_L, P_R)$ must be a global optimum.

Substituting $H^* \ge P_L, P_R \ge \textit{nums}[i]$ and using $g_i^{(L)}(H^*) = \textit{leftCost}[i] + (H^* - P_L)$ along with its symmetric counterpart simplifies to:

$$
\textit{Total}(H^*) = \textit{leftCost}[i] + \textit{rightCost}[j] + (H^* - P_L) + (H^* - P_R) - (H^* - \textit{nums}[i]) = \textit{leftCost}[i] + \textit{rightCost}[j] - (\min(P_L, P_R) - \textit{nums}[i])
$$

Enumerate $i \in [1, n - 2]$ and take the minimum.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array `nums`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["平移变换 b_t = a_t - t 将严格递增转为非降约束"]
    A --> B["用大根堆执行正向 Slope Trick 求前缀最小代价与最优斜率段"]
    B --> C["同理执行反向 Slope Trick 求后缀最小代价凸函数"]
    C --> D["枚举峰顶下标 i 利用最优点性质 O(1) 合并左右代价并减去重复峰顶"]
    D --> Z(["返回最小操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4118 Minimum Operations to Make Mountain Array I.js](./4118%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function(nums) {
  const n = nums.length;
  if (n < 3) return -1;

  function slopeTrick(forward) {
    const costs = new Float64Array(n);
    const peaks = new Int32Array(n);
    const maxHeap = new Heap((a, b) => b - a);
    let cost = 0;
    for (let i = 0; i < n; i++) {
      const x = forward ? nums[i] : nums[n - 1 - i];
      let y = x - i;
      if (y < 1) {
        cost += 1 - y;
        y = 1;
      }
      maxHeap.push(y);
      maxHeap.push(y);
      const mx = maxHeap.pop();
      cost += mx - y;
      costs[i] = cost;
      peaks[i] = mx + i;
    }
    return [costs, peaks];
  }

  const [leftCost, leftPeak] = slopeTrick(true);
  const [rightCost, rightPeak] = slopeTrick(false);
  let result = Infinity;
  for (let i = 1; i < n - 1; i++) {
    const j = n - 1 - i;
    const cur = leftCost[i] + rightCost[j] - (Math.min(leftPeak[i], rightPeak[j]) - nums[i]);
    if (cur < result) result = cur;
  }
  return result;
};
```

### Go

> 源码：[4118 Minimum Operations to Make Mountain Array I.go](./4118%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/description/

import "math"

type maxHeap []int

func (h *maxHeap) push(val int) {
	*h = append(*h, val)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if (*h)[i] <= (*h)[p] {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *maxHeap) pop() int {
	s := *h
	top := s[0]
	last := s[len(s)-1]
	s = s[:len(s)-1]
	if len(s) > 0 {
		s[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < len(s) && s[l] > s[best] {
				best = l
			}
			if r < len(s) && s[r] > s[best] {
				best = r
			}
			if best == i {
				break
			}
			s[i], s[best] = s[best], s[i]
			i = best
		}
	}
	*h = s
	return top
}

func minOperations(nums []int) int {
	n := len(nums)
	if n < 3 {
		return -1
	}

	slopeTrick := func(forward bool) ([]int, []int) {
		costs := make([]int, n)
		peaks := make([]int, n)
		var h maxHeap
		cost := 0
		for i := 0; i < n; i++ {
			x := nums[i]
			if !forward {
				x = nums[n-1-i]
			}
			y := x - i
			if y < 1 {
				cost += 1 - y
				y = 1
			}
			h.push(y)
			h.push(y)
			mx := h.pop()
			cost += mx - y
			costs[i] = cost
			peaks[i] = mx + i
		}
		return costs, peaks
	}

	leftCost, leftPeak := slopeTrick(true)
	rightCost, rightPeak := slopeTrick(false)
	result := math.MaxInt
	for i := 1; i < n-1; i++ {
		j := n - 1 - i
		if cur := leftCost[i] + rightCost[j] - (min(leftPeak[i], rightPeak[j]) - nums[i]); cur < result {
			result = cur
		}
	}
	return result
}
```

### Rust

> 源码：[4118 Minimum Operations to Make Mountain Array I.rs](./4118%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        if n < 3 {
            return -1;
        }

        let slope_trick = |forward: bool| -> (Vec<i64>, Vec<i64>) {
            let mut costs = vec![0i64; n];
            let mut peaks = vec![0i64; n];
            let mut max_heap = BinaryHeap::new();
            let mut cost = 0i64;
            for i in 0..n {
                let x = if forward { nums[i] } else { nums[n - 1 - i] } as i64;
                let mut y = x - i as i64;
                if y < 1 {
                    cost += 1 - y;
                    y = 1;
                }
                max_heap.push(y);
                max_heap.push(y);
                let mx = max_heap.pop().unwrap();
                cost += mx - y;
                costs[i] = cost;
                peaks[i] = mx + i as i64;
            }
            (costs, peaks)
        };

        let (left_cost, left_peak) = slope_trick(true);
        let (right_cost, right_peak) = slope_trick(false);
        let mut result = i64::MAX;
        for i in 1..n - 1 {
            let j = n - 1 - i;
            let cur = left_cost[i] + right_cost[j]
                - (left_peak[i].min(right_peak[j]) - nums[i] as i64);
            result = result.min(cur);
        }
        result as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4118](https://leetcode.cn/problems/minimum-operations-to-make-mountain-array-i/description/) · [LeetCode #4118](https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/description/)。
