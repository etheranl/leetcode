# [3976. 乘以系数后最大子数组和 (Maximum Subarray Sum After Multiplier)](https://leetcode.cn/problems/maximum-subarray-sum-after-multiplier/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-sum-after-multiplier/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/description/) | 源码：[JavaScript](./3976%20Maximum%20Subarray%20Sum%20After%20Multiplier.js) · [Go](./3976%20Maximum%20Subarray%20Sum%20After%20Multiplier.go) · [Rust](./3976%20Maximum%20Subarray%20Sum%20After%20Multiplier.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个正整数 <code>k</code>。</p>

<p>你必须选择 <code>nums</code> 的一个 <strong>子数组</strong> 并执行以下操作之一：</p>

<ol>
	<li>将所选子数组中的每个数字乘以 <code>k</code>。</li>
	<li>将所选子数组中的每个数字除以 <code>k</code>。
	<ul>
		<li>当正数除以 <code>k</code> 时，除法结果 <strong>向下取整</strong>。</li>
		<li>当负数除以 <code>k</code> 时，除法结果 <strong>向上取整</strong>。</li>
	</ul>
	</li>
</ol>

<p>返回结果数组中 <strong>非空</strong> 子数组的 <strong>最大</strong> 可能和。</p>

<p>注意，用于执行操作的 <strong>子数组</strong> 与用于求和的 <strong>子数组</strong> 可以是 <strong>不同</strong> 的。</p>

<p><strong>子数组</strong> 是数组中一段连续的 <b>非空</b> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-2,3,4,-5], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将子数组 <code>[3, 4]</code> 中的每个数字乘以 2。</li>
	<li>结果为 <code>nums = [1, -2, 6, 8, -5]</code>。</li>
	<li>和最大的子数组是 <code>[6, 8]</code>，因此输出为 <code>6 + 8 = 14</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-5,-4,-3], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将子数组 <code>[-3]</code> 中的每个数字除以 2。</li>
	<li>结果为 <code>nums = [-5, -4, -1]</code>。</li>
	<li>和最大的子数组是 <code>[-1]</code>，因此输出为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup><span style="font-size: 10.8333px;">5</span></sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup><span style="font-size: 10.8333px;">5</span></sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 子数组至多选一段连续位置乘 $k$ 或整除 $k$，也可全程不操作。 $n\le 10^5$，需在线性时间内同时决策「尚未操作 / 正在乘 / 正在除 / 已经结束操作」。
>
> $f[i][j]$ 表示以 $i$ 结尾、处于状态 $j$ 的最大和。四种状态之间按「开始乘或除、继续、结束」转移，每步也可从 $0$ 重新开段。答案为所有状态的最大。
>
> 滚动后空间可降为常数，时间 $O(n)$。

我们定义 $f[i][j]$ 表示以 $\textit{nums}[i]$ 结尾，且当前状态为 $j$ 的最大子数组和。其中 $j$ 有 $4$ 种状态，分别表示：

- 数字 $0$：表示当前子数组还没有进行任何操作；
- 数字 $1$：表示当前子数组正在被乘以 $k$；
- 数字 $2$：表示当前子数组正在被除以 $k$；
- 数字 $3$：表示当前子数组已经完成了操作。

初始时 $f[0][0] = 0$，其余 $f[i][j] = -\infty$。

接下来，我们考虑如何进行状态转移。对于第 $i$ 个数 $\textit{nums}[i]$，我们可以选择不进行任何操作，也可以选择乘以 $k$，也可以选择除以 $k$，也可以在操作已经完成后继续累加：

- 如果选择不进行任何操作，那么 $f[i][0] = \max(f[i-1][0], 0) + \textit{nums}[i]$；
- 如果选择乘以 $k$，那么 $f[i][1] = \max(f[i-1][0], f[i-1][1], 0) + \textit{nums}[i] \times k$；
- 如果选择除以 $k$，那么 $f[i][2] = \max(f[i-1][0], f[i-1][2], 0) + \textit{trunc}(\textit{nums}[i]/k)$，其中商向零取整；
- 如果操作已经完成，那么 $f[i][3] = \max(f[i-1][1], f[i-1][2], f[i-1][3]) + \textit{nums}[i]$。

我们取所有状态中的最大值作为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A subarray may multiply a contiguous piece by $k$, divide a contiguous piece by $k$, or do nothing. $n\le 10^5$ requires a linear decision among “not started / multiplying / dividing / already finished”.
>
> $f[i][j]$ is the best sum ending at $i$ in state $j$. Transitions start, continue, or finish the scaled segment, and a new segment may begin from $0$. The answer is the max over states.
>
> After rolling, space is constant and time is $O(n)$.

We define $f[i][j]$ as the maximum subarray sum ending at $\textit{nums}[i]$ with current state $j$. There are $4$ states for $j$:

- State $0$: the current subarray has not undergone any operation yet;
- State $1$: the current subarray is being multiplied by $k$;
- State $2$: the current subarray is being divided by $k$;
- State $3$: the operation on the current subarray has been completed.

Initially, $f[0][0] = 0$, and all other $f[i][j] = -\infty$.

Next, we consider the state transitions. For the $i$-th number $\textit{nums}[i]$, we can choose not to perform any operation, multiply by $k$, divide by $k$, or continue after the operation has been completed:

- If we perform no operation, then $f[i][0] = \max(f[i-1][0], 0) + \textit{nums}[i]$;
- If we multiply by $k$, then $f[i][1] = \max(f[i-1][0], f[i-1][1], 0) + \textit{nums}[i] \times k$;
- If we divide by $k$, then $f[i][2] = \max(f[i-1][0], f[i-1][2], 0) + \textit{trunc}(\textit{nums}[i]/k)$, where the quotient is rounded toward zero;
- If the operation has been completed, then $f[i][3] = \max(f[i-1][1], f[i-1][2], f[i-1][3]) + \textit{nums}[i]$.

We take the maximum among all states as the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与系数 k"]) --> A["定义 4 状态 DP: 未操作/乘 k/除 k/已结束"]
    A --> B["逐个遍历元素 x = nums[i]"]
    B --> C["状态 0 更新为从 0 新开或续接原值"]
    C --> D["状态 1 与 2 分别由前态转入乘 x*k 或 ⌊x/k⌋"]
    D --> E["状态 3 由乘除态结束并续接原值 x"]
    E --> F["用四状态最大值更新全局答案 ans"]
    F --> B
    B -->|"遍历完成"| Z(["返回全局最大子数组和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3976 Maximum Subarray Sum After Multiplier.js](./3976%20Maximum%20Subarray%20Sum%20After%20Multiplier.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxSubarraySum(nums, k) {
    const n = nums.length;
    const inf = -1e18;
    const f = Array.from({
        length: n + 1
    }, ()=>{
        const arr = new Array(4).fill(inf);
        return arr;
    });
    f[0][0] = 0;
    let ans = inf;
    for(let i = 1; i <= n; i++){
        const x = nums[i - 1];
        f[i][0] = Math.max(f[i - 1][0], 0) + x;
        f[i][1] = Math.max(Math.max(f[i - 1][0], f[i - 1][1]), 0) + x * k;
        f[i][2] = Math.max(Math.max(f[i - 1][0], f[i - 1][2]), 0) + Math.trunc(x / k);
        f[i][3] = Math.max(Math.max(f[i - 1][1], f[i - 1][2]), f[i - 1][3]) + x;
        ans = Math.max(ans, Math.max(...f[i]));
    }
    return ans;
}
```

### Go

> 源码：[3976 Maximum Subarray Sum After Multiplier.go](./3976%20Maximum%20Subarray%20Sum%20After%20Multiplier.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/description/

func maxSubarraySum(nums []int, k int) int64 {
	n := len(nums)
	inf := int64(math.MinInt64 / 4)

	f := make([][4]int64, n+1)
	for i := range f {
		for j := 0; j < 4; j++ {
			f[i][j] = inf
		}
	}

	f[0][0] = 0
	ans := inf

	for i := 1; i <= n; i++ {
		x := int64(nums[i-1])

		f[i][0] = max(f[i-1][0], 0) + x
		f[i][1] = max(max(f[i-1][0], f[i-1][1]), 0) + x*int64(k)
		f[i][2] = max(max(f[i-1][0], f[i-1][2]), 0) + x/int64(k)
		f[i][3] = max(max(f[i-1][1], f[i-1][2]), f[i-1][3]) + x

		ans = max(ans, max(max(f[i][0], f[i][1]), max(f[i][2], f[i][3])))
	}

	return ans
}
```

### Rust

> 源码：[3976 Maximum Subarray Sum After Multiplier.rs](./3976%20Maximum%20Subarray%20Sum%20After%20Multiplier.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/description/

impl Solution {
    pub fn max_subarray_sum(nums: Vec<i32>, k: i32) -> i64 {
        let inf = i64::MIN / 4;
        let k64 = k as i64;
        let mut f = [0i64, inf, inf, inf];
        let mut ans = inf;

        for num in nums {
            let x = num as i64;
            let nf0 = f[0].max(0) + x;
            let nf1 = f[0].max(f[1]).max(0) + x * k64;
            let nf2 = f[0].max(f[2]).max(0) + x / k64;
            let nf3 = f[1].max(f[2]).max(f[3]) + x;
            f = [nf0, nf1, nf2, nf3];
            ans = ans.max(f[0]).max(f[1]).max(f[2]).max(f[3]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3976](https://leetcode.cn/problems/maximum-subarray-sum-after-multiplier/description/) · [LeetCode #3976](https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/description/)。
