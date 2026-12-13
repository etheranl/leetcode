# [3430. 最多 K 个元素的子数组的最值之和 (Maximum and Minimum Sums of at Most Size K Subarrays)](https://leetcode.cn/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`数学`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/description/) · [源码文件](./3430%20Maximum%20and%20Minimum%20Sums%20of%20at%20Most%20Size%20K%20Subarrays.js)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正</strong> 整数&nbsp;<code>k</code> 。&nbsp;返回 <strong>最多</strong> 有 <code>k</code> 个元素的所有子数组的 <strong>最大</strong> 和 <strong>最小</strong> 元素之和。</p>
 <strong>子数组</strong>&nbsp;是数组中的一个连续、<strong>非空</strong> 的元素序列。

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>20</span></p>

<p><b>解释：</b></p>

<p>最多 2 个元素的&nbsp;<code>nums</code>&nbsp;的子数组：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">最小</th>
			<th style="border: 1px solid black;">最大</th>
			<th style="border: 1px solid black;">和</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[3]</code></td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2, 3]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><b>总和</b></td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">20</td>
		</tr>
	</tbody>
</table>

<p>输出为&nbsp;20 。</p>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,-3,1], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>-6</span></p>

<p><b>解释：</b></p>

<p>最多 2 个元素的&nbsp;<code>nums</code>&nbsp;的子数组：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">最小</th>
			<th style="border: 1px solid black;">最大</th>
			<th style="border: 1px solid black;">和</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[-3]</code></td>
			<td style="border: 1px solid black;">-3</td>
			<td style="border: 1px solid black;">-3</td>
			<td style="border: 1px solid black;">-6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[1, -3]</code></td>
			<td style="border: 1px solid black;">-3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">-2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[-3, 1]</code></td>
			<td style="border: 1px solid black;">-3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">-2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><b>总和</b></td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">-6</td>
		</tr>
	</tbody>
</table>

<p>输出为 -6 。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 80000</code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
	<li><code>-10<sup>6</sup> &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈（贡献计数）

> **思考**
>
> 与子序列版不同，这里统计的是长度不超过 $k$ 的连续子数组的最大、最小值之和。 $n$ 较大时，每个子数组重算最值不可行。
>
> 以右端 $i$ 为界，所有合法左端上的最大（最小）值，会在单调栈弹出时把「作为最值的次数」转移给新元素。
>
> 维护带 $\textit{shares}$ 的单调栈，并在窗口左端滑过 $i-k$ 时扣掉过期贡献。每个 $i$ 的 $\textit{MaxSum}_i+\textit{MinSum}_i$ 相加即答案。

本题要求计算所有长度不超过 $k$ 的子数组中：

- 子数组最大值之和
- 子数组最小值之和

并返回两者之和。

我们定义：

$$
\textit{MaxSum}_i = \sum_{j = \max(0, i - k + 1)}^i \max(\textit{nums}[j:i + 1])
$$

表示所有以索引 $i$ 结尾的合法子数组，它们各自最大值的总和。

同理：

$$
\textit{MinSum}_i = \sum_{j = \max(0, i - k + 1)}^i \min(\textit{nums}[j:i + 1])
$$

表示所有以索引 $i$ 结尾的合法子数组，它们各自最小值的总和。

接下来，我们维护两个单调队列：

- `max_stack`：维护当前窗口内所有子数组可能的最大值。
- `min_stack`：维护当前窗口内所有子数组可能的最小值。

虽然底层数据结构为 `deque`，但由于绝大多数操作都发生在右侧，因此其本质仍然是单调栈。

队列中的每个元素格式为：

```text
(index, value, shares)
```

其中：

- `index`：元素索引
- `value`：元素值
- $\textit{shares}$：该元素在当前窗口内，作为子数组最大值 / 最小值的贡献次数

---

#### Step 1. 边界管理

当遍历到当前元素 `nums[i]` 时，我们首先需要确保窗口长度不超过 $k$。

窗口左边界为：

$$
\max(0, i - k + 1)
$$

若某元素索引已经小于该边界，说明其已经离开窗口，不再属于任何合法子数组。

因此：

- `max_stack` 栈头元素若已越界，则弹出
- `min_stack` 栈头元素若已越界，则弹出

同时，需要从：

- `subarrays_max_sum`
- `subarrays_min_sum`

中扣除这些元素对应的贡献。

---

#### Step 2. 更新单调栈

对于当前元素 `nums[i]`：

若 `max_stack` 栈尾元素的值小于等于 `nums[i]`：

说明这些元素已经不可能继续成为后续子数组的最大值。

因此：

1. 持续弹出这些元素
2. 将它们的贡献次数 $\textit{shares}$ 转移给 `nums[i]`
3. 更新 `subarrays_max_sum`

若弹出的元素为：

```text
(prev_idx, prev_num, prev_shares)
```

则会对：

```text
subarrays_max_sum
```

产生：

$$
(\textit{nums}[i] - \textit{prev\_num}) \times \textit{prev\_shares}
$$

的净增量。

随后，再加上当前元素自身形成的新子数组贡献。

最后，将：

```text
(i, nums[i], shares)
```

压入 `max_stack`。

---

`min_stack` 的操作方式完全相同。区别仅在于：

- `max_stack` 维护单调递减性质
- `min_stack` 维护单调递增性质

因此比较条件需要反转：

```text
max_stack: top_value <= nums[i]
min_stack: top_value >= nums[i]
```

---

#### Step 3. 累加答案

当索引 $i$ 处理完成后：

- `subarrays_max_sum`
  表示所有以 $i$ 结尾的合法子数组最大值总和
- `subarrays_min_sum`
  表示所有以 $i$ 结尾的合法子数组最小值总和

因此我们将两者加入最终答案：

```text
subarrays_max_min_sum
```

最终返回该结果即可。

---

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。每个元素至多进入并离开两个单调栈各一次。

## Solution Explanation (English)

### Solution 1: Monotonic Stack (Contribution Counting)

> **Thinking**
>
> Unlike the subsequence version, we sum maxima and minima of contiguous subarrays of length at most $k$. Recomputing extrema per subarray is too slow.
>
> For a right end $i$, the max (min) over legal left ends transfers its occurrence count to the new element when the monotonic stack pops.
>
> We keep monotonic stacks with a $\textit{shares}$ field, and subtract expired contribution when the window start passes $i-k$. Adding $\textit{MaxSum}_i+\textit{MinSum}_i$ over $i$ is the answer.

The goal is to calculate total sum $S = \sum_i (\textit{MaxSum}_i + \textit{MinSum}_i)$, where:

1.  $\textit{MaxSum}_i$: sum of maximum values of all valid subarrays ending at index $i$.
2.  $\textit{MinSum}_i$: sum of minimum values of all valid subarrays ending at index $i$.

We maintain two **Deques**, used as monotonic stacks with boundary control: `max_stack` and `min_stack`.

These track maximum and minimum values for all subarrays ending at index $i$ with a length not exceeding $k$.

Each element in deques is a triplet: `[index, value, count]`,
where `count` represents how many times this `value` acts as the max/min within current window.

#### Step 1: Boundary Control

For each element $\textit{nums}[i]$, check if window boundary $\max(0, i - k + 1)$ has advanced.

- If $i - k \ge 0$, it means the subarray $\textit{nums}[i-k \dots i]$ would exceed length $k$ due to inclusion of $\textit{nums}[i]$.
- Contribution of the subarray starting at $i-k$ must be removed. This contribution is located at the **front** of our deques.
- We decrement the `count` of deques' front. If the front element's index falls out of window range, we `popleft()` to maintain efficiency.

#### Step 2: Monotonicity

Taking `max_stack` as an example:

- While `max_stack` is not empty and `max_stack` top value $\leq \textit{nums}[i]$ (1):
    - Current $\textit{nums}[i]$ will replace this top element as the new maximum for all subarrays this top element previously "served."
    - We take over the $\textit{prev\_shares}$ (which is the count) from this popped element.
    - Net increase to `subarrays_max_sum` is calculated as $(\textit{nums}[i] - \textit{prev\_num}) \times \textit{prev\_shares}$.
- After while-loop, we add $\textit{nums}[i]$'s own contribution, as a single-element subarray, to `subarrays_max_sum`,
  and push $\textit{nums}[i]$ onto `max_stack` with its cumulative `count` and index.

Logic for `min_stack` processing is similar, but inequality (1) must change into `min_stack` top value $\geq \textit{nums}[i]$.

#### Step 3: Accumulation

At the end of each iteration $i$, we add current `subarrays_max_sum` and `subarrays_min_sum` to global total `subarrays_max_min_sum`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$. Each element is pushed and popped at most $4$ times in total among the two deques.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与最大长度 k"]) --> A["单调栈求各元素作为最小值的左右边界"]
    A --> B["单调栈求各元素作为最大值的左右边界"]
    B --> C["结合长度上限 k 用 O(1) 容斥算有效区间数"]
    C --> D["将各元素值乘以对应区间数分别累加"]
    D --> Z(["返回最大与最小元素之和"])
```

## 代码实现 / Implementation

> 源码：[3430 Maximum and Minimum Sums of at Most Size K Subarrays.js](./3430%20Maximum%20and%20Minimum%20Sums%20of%20at%20Most%20Size%20K%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minMaxSubarraySum = function (nums, k) {
    const computeSum = (nums, k, isMin) => {
        const n = nums.length;
        const prev = Array(n).fill(-1);
        const next = Array(n).fill(n);
        let stk = [];

        if (isMin) {
            for (let i = 0; i < n; i++) {
                while (stk.length > 0 && nums[stk[stk.length - 1]] >= nums[i]) {
                    stk.pop();
                }
                prev[i] = stk.length > 0 ? stk[stk.length - 1] : -1;
                stk.push(i);
            }
            stk = [];
            for (let i = n - 1; i >= 0; i--) {
                while (stk.length > 0 && nums[stk[stk.length - 1]] > nums[i]) {
                    stk.pop();
                }
                next[i] = stk.length > 0 ? stk[stk.length - 1] : n;
                stk.push(i);
            }
        } else {
            for (let i = 0; i < n; i++) {
                while (stk.length > 0 && nums[stk[stk.length - 1]] <= nums[i]) {
                    stk.pop();
                }
                prev[i] = stk.length > 0 ? stk[stk.length - 1] : -1;
                stk.push(i);
            }
            stk = [];
            for (let i = n - 1; i >= 0; i--) {
                while (stk.length > 0 && nums[stk[stk.length - 1]] < nums[i]) {
                    stk.pop();
                }
                next[i] = stk.length > 0 ? stk[stk.length - 1] : n;
                stk.push(i);
            }
        }

        let totalSum = 0;
        for (let i = 0; i < n; i++) {
            const left = prev[i];
            const right = next[i];
            const a = left + 1;
            const b = i;
            const c = i;
            const d = right - 1;

            let start1 = Math.max(a, i - k + 1);
            let endCandidate1 = d - k + 1;
            let upper1 = Math.min(b, endCandidate1);

            let sum1 = 0;
            if (upper1 >= start1) {
                const termCount = upper1 - start1 + 1;
                const first = start1;
                const last = upper1;
                const indexSum = (last * (last + 1)) / 2 - ((first - 1) * first) / 2;
                const constantSum = (k - i) * termCount;
                sum1 = indexSum + constantSum;
            }

            let start2 = upper1 + 1;
            let end2 = b;
            start2 = Math.max(start2, a);
            end2 = Math.min(end2, b);

            let sum2 = 0;
            if (start2 <= end2) {
                const count = end2 - start2 + 1;
                const term = d - i + 1;
                sum2 = term * count;
            }

            totalSum += nums[i] * (sum1 + sum2);
        }

        return totalSum;
    };

    const minSum = computeSum(nums, k, true);
    const maxSum = computeSum(nums, k, false);
    return minSum + maxSum;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3430](https://leetcode.cn/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/description/) · [LeetCode #3430](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/description/)。
