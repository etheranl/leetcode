# [4123. 删除数组的最小代价 (Minimum Cost to Delete Array)](https://leetcode.cn/problems/minimum-cost-to-delete-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-delete-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-delete-array/description/) | 源码：[JavaScript](./4123%20Minimum%20Cost%20to%20Delete%20Array.js) · [Go](./4123%20Minimum%20Cost%20to%20Delete%20Array.go) · [Rust](./4123%20Minimum%20Cost%20to%20Delete%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>每次操作，你可以从当前数组中任选一个长度 <strong>至少为 2</strong> 的 <strong>子数组</strong>，并将其删除。该操作的代价为所选子数组的 <strong>首尾</strong> 元素之和。</p>

<p>每次操作后，将剩余元素按原有顺序拼接起来。</p>

<p>返回删除 <strong>整个</strong> 数组所需的 <strong>最小</strong> 总代价。</p>

<p><strong>子数组</strong> 是数组中一段连续且 <strong>非空</strong> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,-7,3,-5]</span></p>

<p><strong>输出：</strong> <span class="example-io">-7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>删除 <code>[-7, 3]</code>，代价为 <code>-7 + 3 = -4</code>。数组变为 <code>[2, -5]</code>。</li>
	<li>删除 <code>[2, -5]</code>，代价为 <code>2 + (-5) = -3</code>。</li>
	<li>总代价为 <code>-4 + (-3) = -7</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,0,-5,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>删除 <code>[0, -5]</code>，代价为 <code>0 + (-5) = -5</code>。数组变为 <code>[4, 2]</code>。</li>
	<li>删除 <code>[4, 2]</code>，代价为 <code>4 + 2 = 6</code>。</li>
	<li>总代价为 <code>-5 + 6 = 1</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,-8,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>要删除整个数组，必须在一次操作中删除全部三个元素。如果只删除两个元素，剩下的一个元素将无法删除。</li>
	<li>删除 <code>[7, -8, 1]</code> 的代价为 <code>7 + 1 = 8</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：结论转化 + 奇偶状态动态规划

> **思考**
>
> 每次操作删除长度至少为 $2$ 的子数组并拼接剩余部分，乍看像区间 DP，但 $n \le 10^5$ 显然不可能做区间 DP，必须挖掘操作序列的全局结构。
>
> 每次删除支付 2 个不同元素的和，且元素删掉后不再出现，所以总支付元素数必为偶数；同时 `nums[0]` 与 `nums[n-1]` 永远处在剩余数组最左和最右，被删时必定是对应操作的端点，必然计入总代价。
>
> 进一步可以构造证明：中间元素 `nums[1..n-2]` 中**任意偶数个**元素的集合都能作为其余支付端点！于是问题瞬间退化为：从中间部分选出偶数个元素使其和最小。

#### 1. 等价性证明

记被作为某次操作首尾端点而计入代价的下标集合为 $P$：

- **必要性**：每次操作删除长度 $\ge 2$ 的子数组，贡献恰好 $2$ 个不同下标，且删后不再参与后续操作，故 $|P|$ 必为偶数。在被删除前，下标 $0$ 始终是剩余数组首元素、下标 $n - 1$ 始终是剩余数组末元素，因此两者被删除时必定分别是其所在操作的首端点与尾端点，即 $0, n - 1 \in P$。由此 $S = P \setminus \{0, n - 1\} \subseteq \{1, \dots, n - 2\}$ 必满足 $|S|$ 为偶数。
- **充分性**：任取偶数大小的子集 $S = \{p_1 < p_2 < \dots < p_{2m}\} \subseteq \{1, \dots, n - 2\}$。将相邻两两配对为互不相交的区间 $[p_1, p_2], [p_3, p_4], \dots, [p_{2m-1}, p_{2m}]$，依次将每个子数组删除（每个长度均 $\ge 2$，代价恰好为其首尾元素之和）；最后将剩余整个数组（至少还剩 `nums[0]` 与 `nums[n-1]`）一次删完，代价为 `nums[0] + nums[n - 1]`。总代价恰好为 $\textit{nums}[0] + \textit{nums}[n - 1] + \sum_{i \in S} \textit{nums}[i]$。

#### 2. 线性 DP

只需从 `nums[1..n-2]` 中选出偶数个元素使其和最小。维护两个滚动状态：

- $\textit{dp}_0$：已选偶数个元素时的最小和（初始为 $0$）；
- $\textit{dp}_1$：已选奇数个元素时的最小和（初始为 $+\infty$）。

遍历 $x = \textit{nums}[i]$（$1 \le i \le n - 2$），不选保持奇偶性、选则翻转奇偶性：

$$
\begin{aligned}
\textit{ndp}_0 &= \min(\textit{dp}_0,\ \textit{dp}_1 + x) \\
\textit{ndp}_1 &= \min(\textit{dp}_1,\ \textit{dp}_0 + x)
\end{aligned}
$$

遍历结束后返回 $\textit{dp}_0 + \textit{nums}[0] + \textit{nums}[n - 1]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 `nums` 的长度。

## Solution Explanation (English)

### Solution 1: Equivalence Reduction + Parity-State Dynamic Programming

> **Thinking**
>
> Each operation deletes a subarray of length at least $2$ and concatenates the remaining parts. At first glance this looks like interval DP, but $n \le 10^5$ rules out interval DP, so we must uncover the global structure of the operations.
>
> Each deletion pays the sum of 2 distinct elements, and deleted elements never reappear, so the total number of paid elements must be even. Meanwhile, `nums[0]` and `nums[n-1]` are always at the leftmost and rightmost ends of the remaining array, so when deleted they must be endpoints of their respective operations and are guaranteed to be included in the total cost.
>
> We can further prove constructively that **any** subset of **even size** from the middle elements `nums[1..n-2]` can serve as the remaining paid endpoints! Thus the problem immediately reduces to choosing an even number of elements from the middle portion to minimize their sum.

#### 1. Proof of Equivalence

Let $P$ be the set of indices included in the cost as the start or end endpoint of some operation:

- **Necessity**: Each operation deletes a subarray of length $\ge 2$, contributing $2$ distinct indices that never participate in subsequent operations, so $|P|$ must be even. Before being deleted, index $0$ is always the first element of the remaining array and index $n - 1$ is always the last element, so when deleted they must be the left and right endpoints of their operations, respectively—meaning $0, n - 1 \in P$. Hence $S = P \setminus \{0, n - 1\} \subseteq \{1, \dots, n - 2\}$ must have even size $|S|$.
- **Sufficiency**: Take any even-sized subset $S = \{p_1 < p_2 < \dots < p_{2m}\} \subseteq \{1, \dots, n - 2\}$. Pair adjacent elements into disjoint intervals $[p_1, p_2], [p_3, p_4], \dots, [p_{2m-1}, p_{2m}]$, delete each subarray in turn (each has length $\ge 2$ and costs the sum of its two endpoints), and finally delete the entire remaining array (which still contains at least `nums[0]` and `nums[n-1]`) in one operation for cost `nums[0] + nums[n - 1]`. The total cost is exactly $\textit{nums}[0] + \textit{nums}[n - 1] + \sum_{i \in S} \textit{nums}[i]$.

#### 2. Linear DP

We only need to pick an even number of elements from `nums[1..n-2]` with the minimum sum. Maintain two rolling states:

- $\textit{dp}_0$: minimum sum when an even number of elements have been chosen (initially $0$);
- $\textit{dp}_1$: minimum sum when an odd number of elements have been chosen (initially $+\infty$).

Iterate $x = \textit{nums}[i]$ for $1 \le i \le n - 2$; skipping keeps the parity unchanged, while picking flips the parity:

$$
\begin{aligned}
\textit{ndp}_0 &= \min(\textit{dp}_0,\ \textit{dp}_1 + x) \\
\textit{ndp}_1 &= \min(\textit{dp}_1,\ \textit{dp}_0 + x)
\end{aligned}
$$

After the loop, return $\textit{dp}_0 + \textit{nums}[0] + \textit{nums}[n - 1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array `nums`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["推导性质 首尾必被计入且中间可选任意偶数个元素"]
    A --> B["初始化偶奇状态 dp0 = 0 与 dp1 = ∞"]
    B --> C["遍历中间元素 x = nums[1..n-2]"]
    C --> D["更新 ndp0 = min(dp0, dp1 + x) 与 ndp1 = min(dp1, dp0 + x)"]
    D --> C
    C -->|"遍历结束"| Z(["返回 dp0 + nums[0] + nums[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4123 Minimum Cost to Delete Array.js](./4123%20Minimum%20Cost%20to%20Delete%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-delete-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function(nums) {
  let dp0 = 0, dp1 = Infinity;
  for (let i = 1; i < nums.length - 1; i++) {
    const x = nums[i];
    const ndp0 = Math.min(dp0, dp1 + x);
    const ndp1 = Math.min(dp1, dp0 + x);
    dp0 = ndp0;
    dp1 = ndp1;
  }
  return dp0 + nums[0] + nums[nums.length - 1];
};
```

### Go

> 源码：[4123 Minimum Cost to Delete Array.go](./4123%20Minimum%20Cost%20to%20Delete%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-delete-array/description/

import "math"

func minCost(nums []int) int64 {
	var dp0 int64
	dp1 := int64(math.MaxInt64 / 4)
	for i := 1; i < len(nums)-1; i++ {
		x := int64(nums[i])
		ndp0 := min(dp0, dp1+x)
		ndp1 := min(dp1, dp0+x)
		dp0, dp1 = ndp0, ndp1
	}
	return dp0 + int64(nums[0]) + int64(nums[len(nums)-1])
}
```

### Rust

> 源码：[4123 Minimum Cost to Delete Array.rs](./4123%20Minimum%20Cost%20to%20Delete%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-delete-array/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut dp0 = 0i64;
        let mut dp1 = i64::MAX / 4;
        for &val in &nums[1..n - 1] {
            let x = val as i64;
            let ndp0 = dp0.min(dp1 + x);
            let ndp1 = dp1.min(dp0 + x);
            dp0 = ndp0;
            dp1 = ndp1;
        }
        dp0 + nums[0] as i64 + nums[n - 1] as i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4123](https://leetcode.cn/problems/minimum-cost-to-delete-array/description/) · [LeetCode #4123](https://leetcode.com/problems/minimum-cost-to-delete-array/description/)。
