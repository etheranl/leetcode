# [4058. 一个子数组循环移动后的最大脉冲值 (Maximum Pulse Value After One Subarray Rotation)](https://leetcode.cn/problems/maximum-pulse-value-after-one-subarray-rotation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-pulse-value-after-one-subarray-rotation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/description/) | 源码：[JavaScript](./4058%20Maximum%20Pulse%20Value%20After%20One%20Subarray%20Rotation.js) · [Go](./4058%20Maximum%20Pulse%20Value%20After%20One%20Subarray%20Rotation.go) · [Rust](./4058%20Maximum%20Pulse%20Value%20After%20One%20Subarray%20Rotation.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>定义整数数组 <code>arr</code> 的 <strong>脉冲值&nbsp;</strong>为从下标 0 开始的 <strong>交替和&nbsp;</strong>：<code>pulse(arr) = arr[0] - arr[1] + arr[2] - arr[3] + ...</code></p>

<p>你可以对 <code>nums</code> 执行 <strong>至多一次</strong> 操作：</p>

<ul>
	<li>选择两个下标 <code>l</code> 和 <code>r</code>，满足 <code>0 &lt;= l &lt; r &lt;= n - 1</code>。</li>
	<li>将子数组 <code>nums[l..r]</code> <strong>循环左移</strong><strong>恰好</strong> 一个位置。例如，<code>[a, b, c, d]</code> 变为 <code>[b, c, d, a]</code>。</li>
</ul>

<p>返回执行 <strong>至多一次</strong> 该操作后可以获得的 <strong>最大脉冲值</strong>。</p>

<p><strong>子数组</strong> 是数组中连续且 <b>非空</b> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,5,2]</span></p>

<p><strong>输出：</strong><span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>原始脉冲值为 <code>1 - 5 + 2 = -2</code>。</li>
	<li>将子数组 <code>nums[0..1]</code> 从 <code>[1, 5]</code> 循环左移为 <code>[5, 1]</code>。</li>
	<li>得到的数组为 <code>[5, 1, 2]</code>，其脉冲值为 <code>5 - 1 + 2 = 6</code>，这是可能的最大值。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [6,4,3]</span></p>

<p><strong>输出：</strong><span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>原始脉冲值为 <code>6 - 4 + 3 = 5</code>。</li>
	<li>将子数组 <code>nums[1..2]</code> 从 <code>[4, 3]</code> 循环左移为 <code>[3, 4]</code>。</li>
	<li>得到的数组为 <code>[6, 3, 4]</code>，其脉冲值为 <code>6 - 3 + 4 = 7</code>，这是可能的最大值。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [9,7]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>原始脉冲值为 <code>9 - 7 = 2</code>，已经是最大值。因此，不需要进行旋转操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 奇偶维护

> **思考**
>
> 定义交替前缀和 $P_k = \sum_{t=0}^{k-1} (-1)^t \textit{nums}[t]$（$P_0 = 0$）。当把子数组 $\textit{nums}[l..r]$ 循环左移一位时，$\textit{nums}[l+1..r]$ 全部左移一位，符号全部取反，脉冲值变化了 $-2(P_{r+1} - P_{l+1})$；而 $\textit{nums}[l]$ 移到了位置 $r$：
>
> - 若 $l$ 与 $r$ 同奇偶，$\textit{nums}[l]$ 的符号不变，总变化量为 $-2(P_{r+1} - P_{l+1})$；
> - 若 $l$ 与 $r$ 异奇偶，$\textit{nums}[l]$ 的符号也取反，总变化量为 $-2(P_{r+1} - P_l)$。
>
> 两种情况可以统一写成 $-2(P_b - P_a)$，其中 $0 \le a < b \le n$ 且 $a \equiv b \pmod 2$！反过来，对任意满足 $0 \le a < b \le n$ 且 $a \equiv b \pmod 2$ 的下标对（必有 $b - a \ge 2$），取 $l = a, r = b - 1$ 即可恰好实现这一变化量。于是问题化简为：在同奇偶的前缀和下标对中最小化 $P_b - P_a$。

我们从左到右扫描数组 $\textit{nums}$，用变量 $\textit{prefix}$ 动态维护交替前缀和 $P_{i+1}$，并用 $\textit{mn}$ 记录所有合法同奇偶前缀和差值 $P_b - P_a$ 的最小值，初始 $\textit{mn} = 0$（对应不执行任何操作）。

为了分别维护两类奇偶性下已出现过的最大前缀和，我们设置：

- $\textit{maxEven}$：记录下标 $i$ 为偶数时（对应奇数前缀长度 $P_1, P_3, \ldots$）的最大前缀和，初始化为 $-\infty$。
- $\textit{maxOdd}$：记录下标 $i$ 为奇数时（对应偶数前缀长度 $P_0, P_2, \ldots$）的最大前缀和，初始化为 $0$（对应 $P_0 = 0$）。

遍历 $i = 0, 1, \ldots, n - 1$：

- 若 $i$ 为偶数，更新 $\textit{prefix} \leftarrow \textit{prefix} + \textit{nums}[i]$；若 $\textit{maxEven} \ne -\infty$，用 $\textit{prefix} - \textit{maxEven}$ 更新 $\textit{mn}$，再更新 $\textit{maxEven} = \max(\textit{maxEven}, \textit{prefix})$。
- 若 $i$ 为奇数，更新 $\textit{prefix} \leftarrow \textit{prefix} - \textit{nums}[i]$，用 $\textit{prefix} - \textit{maxOdd}$ 更新 $\textit{mn}$，再更新 $\textit{maxOdd} = \max(\textit{maxOdd}, \textit{prefix})$。

遍历结束后，$\textit{prefix}$ 即为原始脉冲值 $P_n$，返回 $\textit{prefix} - 2 \times \textit{mn}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Parity Maintenance

> **Thinking**
>
> Define the alternating prefix sum $P_k = \sum_{t=0}^{k-1} (-1)^t \textit{nums}[t]$ (with $P_0 = 0$). When we cyclically shift the subarray $\textit{nums}[l..r]$ left by one position, $\textit{nums}[l+1..r]$ all shift left by one and flip their signs, changing the alternating sum by $-2(P_{r+1} - P_{l+1})$; meanwhile $\textit{nums}[l]$ moves to position $r$:
>
> - If $l$ and $r$ have the same parity, the sign of $\textit{nums}[l]$ does not change, so the total change is $-2(P_{r+1} - P_{l+1})$;
> - If $l$ and $r$ have opposite parities, the sign of $\textit{nums}[l]$ also flips, so the total change is $-2(P_{r+1} - P_l)$.
>
> Both cases can be written uniformly as $-2(P_b - P_a)$, where $0 \le a < b \le n$ and $a \equiv b \pmod 2$! Conversely, for any index pair satisfying $0 \le a < b \le n$ and $a \equiv b \pmod 2$ (which necessarily has $b - a \ge 2$), choosing $l = a$ and $r = b - 1$ achieves this exact change. Thus the problem reduces to minimizing $P_b - P_a$ over pairs of prefix-sum indices with the same parity.

We scan $\textit{nums}$ from left to right, dynamically maintaining the alternating prefix sum $P_{i+1}$ in $\textit{prefix}$ and recording the minimum valid same-parity prefix-sum difference $P_b - P_a$ in $\textit{mn}$, initialized to $\textit{mn} = 0$ (corresponding to performing no operation).

To separately track the maximum prefix sum seen so far for each parity, we maintain:

- $\textit{maxEven}$: the maximum prefix sum at even indices $i$ (corresponding to odd prefix lengths $P_1, P_3, \ldots$), initialized to $-\infty$.
- $\textit{maxOdd}$: the maximum prefix sum at odd indices $i$ (corresponding to even prefix lengths $P_0, P_2, \ldots$), initialized to $0$ (corresponding to $P_0 = 0$).

Iterate over $i = 0, 1, \ldots, n - 1$:

- If $i$ is even, update $\textit{prefix} \leftarrow \textit{prefix} + \textit{nums}[i]$; if $\textit{maxEven} \ne -\infty$, update $\textit{mn}$ with $\textit{prefix} - \textit{maxEven}$, and then update $\textit{maxEven} = \max(\textit{maxEven}, \textit{prefix})$.
- If $i$ is odd, update $\textit{prefix} \leftarrow \textit{prefix} - \textit{nums}[i]$, update $\textit{mn}$ with $\textit{prefix} - \textit{maxOdd}$, and then update $\textit{maxOdd} = \max(\textit{maxOdd}, \textit{prefix})$.

After the traversal finishes, $\textit{prefix}$ equals the original alternating sum $P_n$, so return $\textit{prefix} - 2 \times \textit{mn}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["扫描数组维护交替前缀和 prefix"]
    A --> B["分奇偶下标动态更新前缀极大值 maxEven 与 maxOdd"]
    B --> C["计算左移子数组对脉冲值的负增量候选"]
    C --> D["维护全局最小变动量 mn 及相关极值"]
    D --> E["结合原交替总和算出循环左移一位后的最大提升"]
    E --> Z(["返回最大脉冲值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4058 Maximum Pulse Value After One Subarray Rotation.js](./4058%20Maximum%20Pulse%20Value%20After%20One%20Subarray%20Rotation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValue = function(nums) {
    let prefix = 0;
    let mn = 0;
    let maxEven = -Infinity;
    let maxOdd = 0;
    for (let i = 0; i < nums.length; i++) {
        if ((i & 1) === 0) {
            prefix += nums[i];
            if (maxEven !== -Infinity) {
                const diff = prefix - maxEven;
                if (diff < mn) mn = diff;
            }
            if (prefix > maxEven) maxEven = prefix;
        } else {
            prefix -= nums[i];
            const diff = prefix - maxOdd;
            if (diff < mn) mn = diff;
            if (prefix > maxOdd) maxOdd = prefix;
        }
    }
    return prefix - 2 * mn;
};
```

### Go

> 源码：[4058 Maximum Pulse Value After One Subarray Rotation.go](./4058%20Maximum%20Pulse%20Value%20After%20One%20Subarray%20Rotation.go)

```go
// @desc see:https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/description/

func maxValue(nums []int) int64 {
	var prefix, mn, maxOdd, maxEven int64
	hasEven := false
	for i, v := range nums {
		if i&1 == 0 {
			prefix += int64(v)
			if hasEven {
				if diff := prefix - maxEven; diff < mn {
					mn = diff
				}
			}
			if !hasEven || prefix > maxEven {
				maxEven = prefix
				hasEven = true
			}
		} else {
			prefix -= int64(v)
			if diff := prefix - maxOdd; diff < mn {
				mn = diff
			}
			if prefix > maxOdd {
				maxOdd = prefix
			}
		}
	}
	return prefix - 2*mn
}
```

### Rust

> 源码：[4058 Maximum Pulse Value After One Subarray Rotation.rs](./4058%20Maximum%20Pulse%20Value%20After%20One%20Subarray%20Rotation.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/description/

impl Solution {
    pub fn max_value(nums: Vec<i32>) -> i64 {
        let mut prefix = 0_i64;
        let mut mn = 0_i64;
        let mut max_even: Option<i64> = None;
        let mut max_odd = 0_i64;

        for (i, &x) in nums.iter().enumerate() {
            if i & 1 == 0 {
                prefix += x as i64;
                if let Some(me) = max_even {
                    mn = mn.min(prefix - me);
                }
                max_even = Some(max_even.map_or(prefix, |me| me.max(prefix)));
            } else {
                prefix -= x as i64;
                mn = mn.min(prefix - max_odd);
                max_odd = max_odd.max(prefix);
            }
        }

        prefix - 2 * mn
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4058](https://leetcode.cn/problems/maximum-pulse-value-after-one-subarray-rotation/description/) · [LeetCode #4058](https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/description/)。
