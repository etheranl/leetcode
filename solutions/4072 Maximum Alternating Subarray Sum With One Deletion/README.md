# [4072. 一次删除后的最大交替子数组和 (Maximum Alternating Subarray Sum With One Deletion)](https://leetcode.cn/problems/maximum-alternating-subarray-sum-with-one-deletion/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-alternating-subarray-sum-with-one-deletion/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/description/) | 源码：[JavaScript](./4072%20Maximum%20Alternating%20Subarray%20Sum%20With%20One%20Deletion.js) · [Go](./4072%20Maximum%20Alternating%20Subarray%20Sum%20With%20One%20Deletion.go) · [Rust](./4072%20Maximum%20Alternating%20Subarray%20Sum%20With%20One%20Deletion.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你最多可以从 <code>nums</code> 中删除&nbsp;<strong>一个&nbsp;</strong>元素，然后在剩下数组里选一个&nbsp;<strong><span data-keyword="subarray-nonempty">子数组</span>&nbsp;</strong>。</p>

<p>返回所选子数组的最大可能&nbsp;<strong>交替和&nbsp;</strong>。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的&nbsp;<strong>非空&nbsp;</strong>元素序列。</p>

<p>数组的&nbsp;<strong>交替和&nbsp;</strong>是其偶数下标处元素之和减去奇数下标处元素之和。在计算其交替和之前，所选子数组会<strong>从 0 开始重新编下标</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,-5,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<p>选择不删除元素，并选择整个数组。其交替和为 <code>5 - (-5) + 1 = 11</code>，这是最大可能的值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,-5,-100]</span></p>

<p><strong>输出：</strong> <span class="example-io">110</span></p>

<p><strong>解释：</strong></p>

<p>删除 <code>nums[1] = -5</code> 得到 <code>[10,-100]</code>，然后选择整个所得数组。其交替和为 <code>10 - (-100) = 110</code>，这是最大可能的值。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>选择不删除元素，并选择子数组 <code>[7]</code>。其交替和为 7，这是最大可能的值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 题目允许最多删除一个元素后再选一个非空子数组：如果删除的元素在所选子数组外部，相当于子数组内部不删除任何元素；如果删除的元素在所选子数组内部，则等价于在连续遍历原数组时跳过至多一个元素，且其余元素按加入顺序交替取正负号。
>
> 因此，只需记录两维状态：「是否已经使用过删除机会（$0$ 或 $1$）」以及「当前子数组最后一个被保留元素的下标奇偶性（偶数位取 $+$，奇数位取 $-$）」。
>
> 需要注意所选子数组必须非空：所有状态初始化为 $-\infty$，这样在删除当前元素时若前序尚未选入任何元素，状态仍为 $-\infty$，自然排除空子数组。

维护四个滚动状态（初始均为 $-\infty$），表示处理到当前位置 $i$ 时非空子数组的最大交替和：

- $\textit{dp}_{00}$：未删除元素，以 $\textit{nums}[i]$ 结尾且其处于子数组偶数位（取正号 $+$）。
- $\textit{dp}_{01}$：未删除元素，以 $\textit{nums}[i]$ 结尾且其处于子数组奇数位（取负号 $-$）。
- $\textit{dp}_{10}$：已删除一个元素，子数组覆盖到位置 $i$，且最后一个保留元素处于偶数位（取正号 $+$）。
- $\textit{dp}_{11}$：已删除一个元素，子数组覆盖到位置 $i$，且最后一个保留元素处于奇数位（取负号 $-$）。

遍历每个元素 $x = \textit{nums}[i]$，同步计算新状态：

- $\textit{ndp}_{00} = \max(\textit{dp}_{01}, 0) + x$：既可以接在未删除的奇数位状态后，也可以以 $x$ 单独开启一个新子数组。
- $\textit{ndp}_{01} = \textit{dp}_{00} - x$：只能接在未删除的偶数位状态后。
- $\textit{ndp}_{10} = \max(\textit{dp}_{11} + x, \textit{dp}_{00})$：要么此前已删过一个元素、本次保留 $x$ 接在偶数位；要么本次删除 $x$，直接继承 $\textit{dp}_{00}$。
- $\textit{ndp}_{11} = \max(\textit{dp}_{10} - x, \textit{dp}_{01})$：要么此前已删过一个元素、本次保留 $x$ 接在奇数位；要么本次删除 $x$，直接继承 $\textit{dp}_{01}$。

每一步用更新后的四个状态更新全局最大值 $\textit{result}$，遍历结束后返回 $\textit{result}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We are allowed to delete at most one element and then choose a non-empty subarray: if the deleted element lies outside the chosen subarray, that is equivalent to deleting nothing inside it; if the deleted element lies inside the chosen subarray, that is equivalent to skipping at most one element while scanning contiguously through the original array, with the remaining elements taking alternating $+$ and $-$ signs in the order they are included.
>
> Thus we only need to track two dimensions of state: "whether the deletion has already been used ($0$ or $1$)" and "the parity of the position of the last retained element in the current subarray (even position takes $+$, odd position takes $-$)."
>
> Note that the chosen subarray must be non-empty: initializing all states to $-\infty$ ensures that when deleting the current element before any element has been selected, the state remains $-\infty$, naturally excluding empty subarrays.

Maintain four rolling state variables (all initialized to $-\infty$), representing the maximum alternating sum of a non-empty subarray processed up to the current position $i$:

- $\textit{dp}_{00}$: no deletion used, ending with $\textit{nums}[i]$ at an even position in the subarray (taking $+$).
- $\textit{dp}_{01}$: no deletion used, ending with $\textit{nums}[i]$ at an odd position in the subarray (taking $-$).
- $\textit{dp}_{10}$: one deletion used, subarray covering up to position $i$, with the last retained element at an even position (taking $+$).
- $\textit{dp}_{11}$: one deletion used, subarray covering up to position $i$, with the last retained element at an odd position (taking $-$).

For each element $x = \textit{nums}[i]$, compute the new states simultaneously:

- $\textit{ndp}_{00} = \max(\textit{dp}_{01}, 0) + x$: either extend an un-deleted odd-position state, or start a brand-new subarray with $x$.
- $\textit{ndp}_{01} = \textit{dp}_{00} - x$: can only extend an un-deleted even-position state.
- $\textit{ndp}_{10} = \max(\textit{dp}_{11} + x, \textit{dp}_{00})$: either a deletion was already used earlier and we keep $x$ at an even position, or we delete $x$ now and inherit $\textit{dp}_{00}$.
- $\textit{ndp}_{11} = \max(\textit{dp}_{10} - x, \textit{dp}_{01})$: either a deletion was already used earlier and we keep $x$ at an odd position, or we delete $x$ now and inherit $\textit{dp}_{01}$.

At each step, update the global maximum $\textit{result}$ with the four updated states, and return $\textit{result}$ after the loop.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化四维状态 dp00 dp01 dp10 dp11 为 -∞"]
    A --> B["遍历元素 x = nums[i]"]
    B --> C["未删态转移 ndp00=max(dp01+x,x) 与 ndp01=dp00-x"]
    C --> D["已删态转移 ndp10=max(dp11+x,dp00) 与 ndp11=max(dp10-x,dp01)"]
    D --> E["用四状态最大值更新全局答案 result"]
    E --> F{"还有未遍历元素?"}
    F -->|"是"| B
    F -->|"否"| Z(["返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4072 Maximum Alternating Subarray Sum With One Deletion.js](./4072%20Maximum%20Alternating%20Subarray%20Sum%20With%20One%20Deletion.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAlternatingSum = function(nums) {
  let result = -Infinity;
  let dp00 = -Infinity, dp01 = -Infinity;
  let dp10 = -Infinity, dp11 = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const ndp10 = Math.max(dp11 + x, dp00);
    const ndp11 = Math.max(dp10 - x, dp01);
    const ndp00 = Math.max(dp01, 0) + x;
    const ndp01 = dp00 - x;
    dp10 = ndp10;
    dp11 = ndp11;
    dp00 = ndp00;
    dp01 = ndp01;
    if (dp00 > result) result = dp00;
    if (dp01 > result) result = dp01;
    if (dp10 > result) result = dp10;
    if (dp11 > result) result = dp11;
  }
  return result;
};
```

### Go

> 源码：[4072 Maximum Alternating Subarray Sum With One Deletion.go](./4072%20Maximum%20Alternating%20Subarray%20Sum%20With%20One%20Deletion.go)

```go
// @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/description/

import "math"

func maxAlternatingSum(nums []int) int64 {
	const negInf int64 = math.MinInt64 / 4
	result := negInf
	dp00, dp01 := negInf, negInf
	dp10, dp11 := negInf, negInf
	for _, v := range nums {
		x := int64(v)
		ndp10 := max(dp11+x, dp00)
		ndp11 := max(dp10-x, dp01)
		ndp00 := max(dp01, 0) + x
		ndp01 := dp00 - x
		dp10, dp11, dp00, dp01 = ndp10, ndp11, ndp00, ndp01
		result = max(result, dp00, dp01, dp10, dp11)
	}
	return result
}
```

### Rust

> 源码：[4072 Maximum Alternating Subarray Sum With One Deletion.rs](./4072%20Maximum%20Alternating%20Subarray%20Sum%20With%20One%20Deletion.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/description/

impl Solution {
    pub fn max_alternating_sum(nums: Vec<i32>) -> i64 {
        const NEG_INF: i64 = i64::MIN / 4;
        let mut result = NEG_INF;
        let (mut dp00, mut dp01) = (NEG_INF, NEG_INF);
        let (mut dp10, mut dp11) = (NEG_INF, NEG_INF);

        for v in nums {
            let x = v as i64;
            let ndp10 = (dp11 + x).max(dp00);
            let ndp11 = (dp10 - x).max(dp01);
            let ndp00 = dp01.max(0) + x;
            let ndp01 = dp00 - x;
            dp10 = ndp10;
            dp11 = ndp11;
            dp00 = ndp00;
            dp01 = ndp01;
            result = result.max(dp00).max(dp01).max(dp10).max(dp11);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4072](https://leetcode.cn/problems/maximum-alternating-subarray-sum-with-one-deletion/description/) · [LeetCode #4072](https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/description/)。
