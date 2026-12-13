# [3469. 移除所有数组元素的最小代价 (Find Minimum Cost to Remove Array Elements)](https://leetcode.cn/problems/find-minimum-cost-to-remove-array-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-cost-to-remove-array-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/description/) | 源码：[JavaScript](./3469%20Find%20Minimum%20Cost%20to%20Remove%20Array%20Elements.js) · [Go](./3469%20Find%20Minimum%20Cost%20to%20Remove%20Array%20Elements.go) · [Rust](./3469%20Find%20Minimum%20Cost%20to%20Remove%20Array%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。你的任务是在每一步中执行以下操作之一，直到 <code>nums</code> 为空，从而移除&nbsp;<strong>所有元素&nbsp;</strong>：</p>

<ul>
	<li>从 <code>nums</code> 的前三个元素中选择任意两个元素并移除它们。此操作的成本为移除的两个元素中的&nbsp;<strong>最大值&nbsp;</strong>。</li>
	<li>如果 <code>nums</code> 中剩下的元素少于三个，则一次性移除所有剩余元素。此操作的成本为剩余元素中的&nbsp;<strong>最大值&nbsp;</strong>。</li>
</ul>

<p>返回移除所有元素所需的<strong>最小</strong>成本。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [6,2,8,4]</span></p>

<p><strong>输出：</strong><span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>初始时，<code>nums = [6, 2, 8, 4]</code>。</p>

<ul>
	<li>在第一次操作中，移除 <code>nums[0] = 6</code> 和 <code>nums[2] = 8</code>，操作成本为 <code>max(6, 8) = 8</code>。现在，<code>nums = [2, 4]</code>。</li>
	<li>在第二次操作中，移除剩余元素，操作成本为 <code>max(2, 4) = 4</code>。</li>
</ul>

<p>移除所有元素的成本为 <code>8 + 4 = 12</code>。这是移除 <code>nums</code> 中所有元素的最小成本。所以输出&nbsp;12。</p>
</div>

<p><strong class="example">示例 2</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,1,3,3]</span></p>

<p><strong>输出：</strong><span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>初始时，<code>nums = [2, 1, 3, 3]</code>。</p>

<ul>
	<li>在第一次操作中，移除 <code>nums[0] = 2</code> 和 <code>nums[1] = 1</code>，操作成本为 <code>max(2, 1) = 2</code>。现在，<code>nums = [3, 3]</code>。</li>
	<li>在第二次操作中，移除剩余元素，操作成本为 <code>max(3, 3) = 3</code>。</li>
</ul>

<p>移除所有元素的成本为 <code>2 + 3 = 5</code>。这是移除 <code>nums</code> 中所有元素的最小成本。因此，输出是 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次从数组两端或按题意取三个元素，代价为其中最大值，直到删完。 $n\le 1000$，搜索删除顺序会指数增长。
>
> 剩余总是一段前缀未决、中间已删或按规则留下的形态，可用「下一个待处理下标 + 暂存的一个元素」刻画。
>
> DP / 记忆化：枚举下一次带走哪两个（或三个）下标，代价加上它们的最大值。边界处理最后一两个元素。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each move removes three elements (per the statement) at cost equal to their maximum, until the array is gone. $n\le 1000$ makes the order of deletions exponential.
>
> The remainder is a prefix still in play plus at most one held-back value, which is a compact state.
>
> Memoized DP enumerates which indices go next and adds their maximum. The last one or two elements are base cases.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 dp[0]=0 记留存单元素下标最小代价"]
    A --> B["每次取下一对元素 x、y，枚举留存元素 k"]
    B --> C["三选二消除并累加两者最大值更新新状态"]
    C --> D["遍历完成处理最后剩余的 1 或 2 个元素"]
    D --> Z(["返回最小移除总代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3469 Find Minimum Cost to Remove Array Elements.js](./3469%20Find%20Minimum%20Cost%20to%20Remove%20Array%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function(nums) {
    const n = nums.length;
    const INF = 2e9;
    const dp = new Int32Array(n).fill(INF);
    dp[0] = 0;
    for (let i = 1; i + 1 < n; i += 2) {
        const x = nums[i];
        const y = nums[i + 1];
        const mxXY = x > y ? x : y;
        let bestI = INF;
        let bestI1 = INF;
        for (let j = 0; j < i; j++) {
            const c = dp[j];
            const z = nums[j];
            const c1 = c + (z > y ? z : y);
            if (c1 < bestI) bestI = c1;
            const c2 = c + (z > x ? z : x);
            if (c2 < bestI1) bestI1 = c2;
            dp[j] = c + mxXY;
        }
        dp[i] = bestI;
        dp[i + 1] = bestI1;
    }
    const last = n % 2 === 0 ? nums[n - 1] : 0;
    const limit = n % 2 === 0 ? n - 1 : n;
    let ans = INF;
    for (let j = 0; j < limit; j++) {
        const z = nums[j];
        const cand = dp[j] + (z > last ? z : last);
        if (cand < ans) ans = cand;
    }
    return ans;
};
```

### Go

> 源码：[3469 Find Minimum Cost to Remove Array Elements.go](./3469%20Find%20Minimum%20Cost%20to%20Remove%20Array%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/description/

func minCost(nums []int) int {
	n := len(nums)
	const inf = 2_000_000_000
	dp := make([]int, n)
	for i := 1; i < n; i++ {
		dp[i] = inf
	}

	for i := 1; i+1 < n; i += 2 {
		x, y := nums[i], nums[i+1]
		mxXY := max(x, y)
		bestI, bestI1 := inf, inf
		for j := 0; j < i; j++ {
			c := dp[j]
			z := nums[j]
			bestI = min(bestI, c+max(z, y))
			bestI1 = min(bestI1, c+max(z, x))
			dp[j] = c + mxXY
		}
		dp[i] = bestI
		dp[i+1] = bestI1
	}

	last := 0
	limit := n
	if n%2 == 0 {
		last = nums[n-1]
		limit = n - 1
	}
	ans := inf
	for j := 0; j < limit; j++ {
		ans = min(ans, dp[j]+max(nums[j], last))
	}
	return ans
}
```

### Rust

> 源码：[3469 Find Minimum Cost to Remove Array Elements.rs](./3469%20Find%20Minimum%20Cost%20to%20Remove%20Array%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>) -> i32 {
        const INF: i32 = i32::MAX / 2;
        let n = nums.len();
        let mut dp = vec![INF; n];
        dp[0] = 0;

        let mut i = 1;
        while i + 1 < n {
            let x = nums[i];
            let y = nums[i + 1];
            let mx_xy = x.max(y);
            let mut best_i = INF;
            let mut best_i1 = INF;
            for j in 0..i {
                let c = dp[j];
                let z = nums[j];
                best_i = best_i.min(c + z.max(y));
                best_i1 = best_i1.min(c + z.max(x));
                dp[j] = c + mx_xy;
            }
            dp[i] = best_i;
            dp[i + 1] = best_i1;
            i += 2;
        }

        let last = if n % 2 == 0 { nums[n - 1] } else { 0 };
        let limit = if n % 2 == 0 { n - 1 } else { n };
        let mut ans = INF;
        for j in 0..limit {
            ans = ans.min(dp[j] + nums[j].max(last));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3469](https://leetcode.cn/problems/find-minimum-cost-to-remove-array-elements/description/) · [LeetCode #3469](https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/description/)。
