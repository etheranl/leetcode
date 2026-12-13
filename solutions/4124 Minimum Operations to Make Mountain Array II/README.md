# [4124. 构造山脉数组的最少操作次数 II (Minimum Operations to Make Mountain Array II) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-mountain-array-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`贪心`、`动态规划`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-mountain-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-mountain-array-ii/description/) | 源码：[JavaScript](./4124%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20II.js) · [Go](./4124%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20II.go) · [Rust](./4124%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20II.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>在一次操作中，你可以将 <code>nums</code> 中的任意一个元素&nbsp;<strong>增加</strong>或<strong>减少</strong> 1。元素&nbsp;<strong>不要求&nbsp;</strong>始终保持为&nbsp;<strong>正数</strong>。</p>

<p>如果存在一个下标 <code>peak</code>，满足 <code>0 &lt; peak &lt; n - 1</code>，并且：</p>

<ul>
	<li><code>nums[0] &lt; nums[1] &lt; ... &lt; nums[peak]</code></li>
	<li><code>nums[peak] &gt; nums[peak + 1] &gt; ... &gt; nums[n - 1]</code></li>
</ul>

<p>则称该数组为&nbsp;<strong>山脉数组</strong>。</p>

<p>返回将 <code>nums</code> 转换为山脉数组所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。如果无法转换，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作方式如下：</p>

<ul>
	<li>将 <code>nums[1]</code> 增加 1，并将 <code>nums[2]</code> 减少 1。</li>
	<li>得到的数组为 <code>[2, 3, 2]</code>，它是一个峰值下标为 <code>peak = 1</code> 的山脉数组。</li>
	<li>因此，总操作次数为 <code>1 + 1 = 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2,5,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作方式如下：</p>

<ul>
	<li>将 <code>nums[0]</code> 减少 1，共执行三次，使其变为 0。</li>
	<li>得到的数组为 <code>[0, 1, 2, 5, 4]</code>，它是一个峰值下标为 <code>peak = 3</code> 的山脉数组。</li>
	<li>因此，总操作次数为 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,7,7,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作方式如下：</p>

<ul>
	<li>将 <code>nums[1]</code> 减少 1。</li>
	<li>得到的数组为 <code>[5, 6, 7, 4]</code>，它是一个峰值下标为 <code>peak = 2</code> 的山脉数组。</li>
	<li>因此，总操作次数为 1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：Slope Trick（大根堆维护分段线性凸函数）

> **思考**
>
> 与第 4118 题相比，本题数据规模扩大到 $n \le 10^5$，且取消了「元素必须保持正数」的限制。
>
> 通过平移 $b_t = a_t - t$，前缀严格递增 $a_0 < a_1 < \dots < a_i$ 直接等价于无下界约束的非降序列 $b_0 \le b_1 \le \dots \le b_i$，正适合用经典的 Slope Trick 配合大根堆在 $O(n \log n)$ 内一次求出每个前缀的最优代价与最优末尾值。
>
> 左右两遍 Slope Trick 后，枚举峰顶下标 $i$，同样可直接用解析式在 $O(1)$ 内合并左右两侧的凸函数并扣除峰顶被重复计算的代价。

若 $n < 3$，无法形成山脉数组，直接返回 $-1$。

#### 1. 单侧严格递增（Slope Trick）

以左侧为例，要求 $a_0 < a_1 < \dots < a_i$。作变量代换 $b_t = a_t - t$、$y_t = \textit{nums}[t] - t$，则条件等价于非降约束 $b_0 \le b_1 \le \dots \le b_i$，单点修改代价仍为 $|a_t - \textit{nums}[t]| = |b_t - y_t|$（无需像正数版本那样将 $y_t$ 截断到 $1$）。

记 $g_i(v)$ 为使 $b_0 \le \dots \le b_i = v$ 的最小代价，$f_i(v) = \min_{u \le v} g_i(u)$ 为其前缀最小值函数。$f_i(v)$ 是单调不增的分段线性凸函数，用大根堆 `maxHeap` 维护其斜率拐点：

- 加入代价项 $|v - y_i|$ 时，将 $y_i$ 压入大根堆两次；
- 取前缀最小值会削平最右侧斜率为 $+1$ 的一段，弹出堆顶最大值 $\textit{mx}$；
- 累加最小代价增量 $\textit{mx} - y_i$ 到 `cost`，记录 `costs[i] = cost` 以及还原后的最优峰顶位置 `peaks[i] = mx + i`。

由堆顶性质可知 $\textit{mx} \ge y_i$，故恒有 $\textit{peaks}[i] \ge \textit{nums}[i]$；且对任意 $H \ge \textit{peaks}[i]$，$g_i$ 斜率恒为 $+1$，满足 $g_i(H) = \textit{costs}[i] + (H - \textit{peaks}[i])$。

正向和反向各执行一次 `slopeTrick`，得到 `leftCost, leftPeak` 与 `rightCost, rightPeak`。

#### 2. 合并左右两侧

枚举峰顶下标 $i \in [1, n - 2]$，令 $j = n - 1 - i$，$P_L = \textit{leftPeak}[i]$，$P_R = \textit{rightPeak}[j]$。设最终峰顶值为 $H$，扣除峰顶被重复计算的一次代价后，总代价为：

$$
\textit{Total}(H) = g_i^{(L)}(H) + g_j^{(R)}(H) - |H - \textit{nums}[i]| = f_{i-1}^{(L)}(H - 1) + f_{j-1}^{(R)}(H - 1) + |H - \textit{nums}[i]|
$$

记 $H^* = \max(P_L, P_R)$。在 $H > H^*$ 时两个 $f$ 函数均已到达平底（斜率为 $0$），故 $\textit{Total}(H)$ 斜率为 $+1$；在 $H < H^*$ 时，不妨设 $P_L \le P_R$，若 $P_R = \textit{nums}[i]$ 则 $P_L = P_R = \textit{nums}[i]$ 三项同时最小，否则 $f_{j-1}^{(R)}(H-1)$ 在 $H < P_R$ 上斜率 $\le -1$，三项斜率之和 $\le 0$。因此 $H^* = \max(P_L, P_R)$ 必为最优峰顶值。

代入 $H^* \ge P_L, P_R \ge \textit{nums}[i]$ 化简得：

$$
\textit{Total}(H^*) = \textit{leftCost}[i] + \textit{rightCost}[j] + (H^* - P_L) + (H^* - P_R) - (H^* - \textit{nums}[i]) = \textit{leftCost}[i] + \textit{rightCost}[j] - (\min(P_L, P_R) - \textit{nums}[i])
$$

取所有 $i \in [1, n - 2]$ 的最小值即为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 `nums` 的长度。

## Solution Explanation (English)

### Solution 1: Slope Trick (Max-Heap for Piecewise Linear Convex Functions)

> **Thinking**
>
> Compared to problem 4118, the input scale here increases to $n \le 10^5$, and the constraint that "all elements must remain positive" is removed.
>
> Using the shift $b_t = a_t - t$, a strictly increasing prefix $a_0 < a_1 < \dots < a_i$ directly corresponds to an unconstrained non-decreasing sequence $b_0 \le b_1 \le \dots \le b_i$. This is an ideal fit for the classic Slope Trick with a max-heap, computing the optimal cost and optimal ending value for every prefix in $O(n \log n)$ time.
>
> After running Slope Trick from both left and right, we enumerate the peak index $i$ and similarly merge the two convex functions in $O(1)$ using the closed-form formula while subtracting the double-counted peak cost.

If $n < 3$, a mountain array cannot be formed, so return $-1$ directly.

#### 1. One-Sided Strict Increasing (Slope Trick)

Taking the left side as an example, we require $a_0 < a_1 < \dots < a_i$. Substituting $b_t = a_t - t$ and $y_t = \textit{nums}[t] - t$, the condition becomes the non-decreasing constraint $b_0 \le b_1 \le \dots \le b_i$, while the point-wise modification cost remains $|a_t - \textit{nums}[t]| = |b_t - y_t|$ (without needing to clamp $y_t$ to $1$ as in the positive-number variant).

Let $g_i(v)$ be the minimum cost to achieve $b_0 \le \dots \le b_i = v$, and $f_i(v) = \min_{u \le v} g_i(u)$ be its prefix minimum function. $f_i(v)$ is a non-increasing piecewise linear convex function whose slope breakpoints are maintained in a max-heap `maxHeap`:

- When adding the cost term $|v - y_i|$, push $y_i$ into the max-heap twice;
- Taking the prefix minimum flattens the rightmost segment of slope $+1$, so pop the maximum value $\textit{mx}$ from the heap;
- Add the minimum cost increment $\textit{mx} - y_i$ to `cost`, and record `costs[i] = cost` as well as the restored optimal peak value `peaks[i] = mx + i`.

By the max-heap property, $\textit{mx} \ge y_i$, so $\textit{peaks}[i] \ge \textit{nums}[i]$ always holds; moreover, for any $H \ge \textit{peaks}[i]$, $g_i$ has constant slope $+1$, satisfying $g_i(H) = \textit{costs}[i] + (H - \textit{peaks}[i])$. 

Run `slopeTrick` in both the forward and backward directions to obtain `leftCost, leftPeak` and `rightCost, rightPeak`.

#### 2. Merging the Left and Right Sides

Enumerate the peak index $i \in [1, n - 2]$, and set $j = n - 1 - i$, $P_L = \textit{leftPeak}[i]$, and $P_R = \textit{rightPeak}[j]$. Let $H$ be the final peak value; after subtracting the once-overcounted peak cost, the total cost is:

$$
\textit{Total}(H) = g_i^{(L)}(H) + g_j^{(R)}(H) - |H - \textit{nums}[i]| = f_{i-1}^{(L)}(H - 1) + f_{j-1}^{(R)}(H - 1) + |H - \textit{nums}[i]|
$$

Let $H^* = \max(P_L, P_R)$. When $H > H^*$, both $f$ functions have reached their flat region (slope $0$), so $\textit{Total}(H)$ has slope $+1$. When $H < H^*$, assume without loss of generality that $P_L \le P_R$: if $P_R = \textit{nums}[i]$ then $P_L = P_R = \textit{nums}[i]$ and all three terms are minimized simultaneously; otherwise $f_{j-1}^{(R)}(H-1)$ has slope $\le -1$ for $H < P_R$, making the sum of the three slopes $\le 0$. Thus $H^* = \max(P_L, P_R)$ must be the optimal peak value.

Substituting $H^* \ge P_L, P_R \ge \textit{nums}[i]$ simplifies to:

$$
\textit{Total}(H^*) = \textit{leftCost}[i] + \textit{rightCost}[j] + (H^* - P_L) + (H^* - P_R) - (H^* - \textit{nums}[i]) = \textit{leftCost}[i] + \textit{rightCost}[j] - (\min(P_L, P_R) - \textit{nums}[i])
$$

Taking the minimum over all $i \in [1, n - 2]$ gives the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array `nums`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模数组 nums"]) --> A["平移变换 b_t = a_t - t 去除正整数限制"]
    A --> B["用大根堆维护前后缀 Slope Trick 分段线性凸函数"]
    B --> C["记录每个位置两侧斜率拐点堆状态及最优代价"]
    C --> D["枚举峰顶 i 在 O(1) 内解析合并左右凸函数并扣去重复峰顶代价"]
    D --> Z(["返回最小操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4124 Minimum Operations to Make Mountain Array II.js](./4124%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-ii/description/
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
      const y = x - i;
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

> 源码：[4124 Minimum Operations to Make Mountain Array II.go](./4124%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-ii/description/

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

func minOperations(nums []int) int64 {
	n := len(nums)
	if n < 3 {
		return -1
	}

	slopeTrick := func(forward bool) ([]int64, []int) {
		costs := make([]int64, n)
		peaks := make([]int, n)
		var h maxHeap
		var cost int64
		for i := 0; i < n; i++ {
			x := nums[i]
			if !forward {
				x = nums[n-1-i]
			}
			y := x - i
			h.push(y)
			h.push(y)
			mx := h.pop()
			cost += int64(mx - y)
			costs[i] = cost
			peaks[i] = mx + i
		}
		return costs, peaks
	}

	leftCost, leftPeak := slopeTrick(true)
	rightCost, rightPeak := slopeTrick(false)
	result := int64(math.MaxInt64)
	for i := 1; i < n-1; i++ {
		j := n - 1 - i
		if cur := leftCost[i] + rightCost[j] - int64(min(leftPeak[i], rightPeak[j])-nums[i]); cur < result {
			result = cur
		}
	}
	return result
}
```

### Rust

> 源码：[4124 Minimum Operations to Make Mountain Array II.rs](./4124%20Minimum%20Operations%20to%20Make%20Mountain%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-ii/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i64 {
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
                let y = x - i as i64;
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
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4124](https://leetcode.cn/problems/minimum-operations-to-make-mountain-array-ii/description/) · [LeetCode #4124](https://leetcode.com/problems/minimum-operations-to-make-mountain-array-ii/description/)。
