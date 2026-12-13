# [3854. 使数组奇偶交替的最少操作 (Minimum Operations to Make Array Parity Alternating)](https://leetcode.cn/problems/minimum-operations-to-make-array-parity-alternating/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-parity-alternating/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/description/) | 源码：[JavaScript](./3854%20Minimum%20Operations%20to%20Make%20Array%20Parity%20Alternating.js) · [Go](./3854%20Minimum%20Operations%20to%20Make%20Array%20Parity%20Alternating.go) · [Rust](./3854%20Minimum%20Operations%20to%20Make%20Array%20Parity%20Alternating.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果对于每一个下标&nbsp;<code>i</code>（其中 <code>0 &lt;= i &lt; n - 1</code>），<code>nums[i]</code> 和 <code>nums[i + 1]</code> 具有不同的奇偶性（一个是偶数，另一个是奇数），则该数组被称为 <strong>奇偶交替</strong> 的。</p>

<p>在一次操作中，你可以选择任意下标&nbsp;<code>i</code>，并将 <code>nums[i]</code> 增加 1 或减少 1。</p>

<p>返回一个长度为 2 的整数数组 <code>answer</code>，其中：</p>

<ul>
	<li><code>answer[0]</code> 是使数组变为奇偶交替所需的 <strong>最少</strong>&nbsp;操作次数。</li>
	<li><code>answer[1]</code> 是在所有通过执行 <strong>恰好</strong> <code>answer[0]</code> 次操作获得的奇偶交替数组中，<code>max(nums) - min(nums)</code> 的 <strong>最小</strong> 可能值。</li>
</ul>

<p>长度为 1 的数组被认为是奇偶交替的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-2,-3,1,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,6]</span></p>

<p><strong>解释：</strong></p>

<p>执行以下操作：</p>

<ul>
	<li>将 <code>nums[2]</code> 增加 1，得到 <code>nums = [-2, -3, 2, 4]</code>。</li>
	<li>将 <code>nums[3]</code> 减少 1，得到 <code>nums = [-2, -3, 2, 3]</code>。</li>
</ul>

<p>得到的数组是奇偶交替的，且 <code>max(nums) - min(nums) = 3 - (-3) = 6</code> 是所有使用恰好 2 次操作可获得的奇偶交替数组中的最小值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,2,-2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,3]</span></p>

<p><strong>解释：</strong></p>

<p>执行以下操作：</p>

<ul>
	<li>将 <code>nums[1]</code> 减少 1，得到 <code>nums = [0, 1, -2]</code>。</li>
</ul>

<p>得到的数组是奇偶交替的，且 <code>max(nums) - min(nums) = 1 - (-2) = 3</code> 是所有使用恰好 1 次操作可获得的奇偶交替数组中的最小值。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,0]</span></p>

<p><strong>解释：</strong></p>

<p>不需要任何操作。数组已经是奇偶交替的，且 <code>max(nums) - min(nums) = 7 - 7 = 0</code>，这是可能的最小值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每次 $\pm 1$ 改变一个元素，使相邻奇偶交替，并在最少次数下最小化极差。 $n \le 10^5$。
>
> 交替只有两种模式：偶数下标为偶或为奇。每种模式中，错位元素各改一次即可，次数与改成 $+1$ 还是 $-1$ 无关。
>
> 为压极差，错位时若该值已是全局最小则只能 $+1$，已是最大则只能 $-1$，其余方向任选但不影响能否取到边界。
>
> 对两种模式各算 $(\text{次数},\text{极差})$，取字典序较小者；长度为 $1$ 时无需操作。

我们可以尝试将数组变为两种不同的奇偶交替形式：一种是偶数在偶数下标，奇数在奇数下标；另一种是奇数在偶数下标，偶数在奇数下标。

对于每种形式，我们计算需要的操作次数以及最终数组的最大值和最小值。最后，我们选择操作次数较少的方案，如果操作次数相同，则选择最大值与最小值之差较小的方案。

我们定义一个函数 $f(k)$，其中 $k$ 表示我们希望在偶数下标放置的数的奇偶性（其中 $k=0$ 表示偶数，而 $k=1$ 表示奇数）。函数 $f(k)$ 计算将数组变为对应奇偶交替形式所需的操作次数以及最终数组的最大值和最小值。

在函数 $f(k)$ 中，我们遍历数组中的每个元素，如果当前元素的奇偶性与我们期望的奇偶性不匹配，我们需要进行一次操作来调整它。为了尽量减少最大值与最小值之差，我们可以将当前元素调整为最接近它的数，这个数要么是当前元素加 $1$，要么是当前元素减 $1$，具体取决于当前元素是否等于数组中的最小值或最大值。如果当前元素等于最小值，我们将其增加 $1$；如果当前元素等于最大值，我们将其减少 $1$；否则，我们可以选择增加或减少 $1$。然后，我们更新当前数组的最大值和最小值。最后，函数 $f(k)$ 返回操作次数以及最终数组的最大值与最小值之差。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Each $\pm 1$ changes one entry so adjacent parities alternate, and among minimum-move arrays we minimize the range. $n \le 10^5$.
>
> Only two patterns exist: even indices even, or even indices odd. In each pattern a mismatched entry needs one move, independent of the sign.
>
> To keep the range small, a mismatch that is already the global min can only go up, a global max only down; other signs do not create new extrema beyond those.
>
> Evaluate $(\textit{moves},\textit{range})$ for both patterns and take the lexicographically smaller; a singleton needs nothing.

We can try to transform the array into two different parity-alternating forms: one where even numbers are at even indices and odd numbers are at odd indices, and another where odd numbers are at even indices and even numbers are at odd indices.

For each form, we calculate the number of operations needed and the maximum and minimum values of the resulting array. Finally, we choose the plan with fewer operations; if the operation counts are equal, we choose the plan with the smaller difference between the maximum and minimum values.

We define a function $f(k)$, where $k$ represents the desired parity of the numbers placed at even indices (where $k=0$ means even and $k=1$ means odd). The function $f(k)$ computes the number of operations needed to transform the array into the corresponding parity-alternating form, as well as the maximum and minimum values of the resulting array.

In the function $f(k)$, we iterate over each element in the array. If the parity of the current element does not match the expected parity, we perform one operation to adjust it. To minimize the difference between the maximum and minimum values, we adjust the current element to the nearest number, which is either the current element plus $1$ or minus $1$, depending on whether the current element equals the minimum or maximum value in the array. If the current element equals the minimum value, we increase it by $1$; if it equals the maximum value, we decrease it by $1$; otherwise, we can choose to either increase or decrease by $1$. We then update the current maximum and minimum values. Finally, the function $f(k)$ returns the operation count and the difference between the maximum and minimum values of the resulting array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A{"数组长度等于 1?"}
    A -->|"是"| B(["返回 [0, 0]"])
    A -->|"否"| C["求全局最值 mn 与 mx，枚举两种奇偶交替模式"]
    C --> D["遍历错位元素: 次数加 1，最值向内微调 1 其余压极差"]
    D --> E["计算每种模式的 (操作次数, 极差 b - a)"]
    E --> Z(["取字典序更小的 [次数, 极差] 返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3854 Minimum Operations to Make Array Parity Alternating.js](./3854%20Minimum%20Operations%20to%20Make%20Array%20Parity%20Alternating.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function makeParityAlternating(nums) {
    if (nums.length === 1) {
        return [
            0,
            0
        ];
    }
    const mn = Math.min(...nums);
    const mx = Math.max(...nums);
    const f = (k)=>{
        let cnt = 0;
        let a = Number.MAX_SAFE_INTEGER;
        let b = Number.MIN_SAFE_INTEGER;
        for(let i = 0; i < nums.length; i++){
            let x = nums[i];
            if ((x - i & 1) !== k) {
                cnt++;
                if (x === mn) {
                    ++x;
                } else if (x === mx) {
                    --x;
                }
            }
            a = Math.min(a, x);
            b = Math.max(b, x);
        }
        return [
            cnt,
            Math.max(1, b - a)
        ];
    };
    const r0 = f(0);
    const r1 = f(1);
    if (r0[0] !== r1[0]) {
        return r0[0] < r1[0] ? r0 : r1;
    }
    return r0[1] <= r1[1] ? r0 : r1;
}
```

### Go

> 源码：[3854 Minimum Operations to Make Array Parity Alternating.go](./3854%20Minimum%20Operations%20to%20Make%20Array%20Parity%20Alternating.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/description/

func makeParityAlternating(nums []int) []int {
	if len(nums) == 1 {
		return []int{0, 0}
	}

	mn := slices.Min(nums)
	mx := slices.Max(nums)

	f := func(k int) []int {
		cnt := 0
		a, b := math.MaxInt, math.MinInt

		for i, x := range nums {
			if ((x - i) & 1) != k {
				cnt++
				if x == mn {
					x++
				} else if x == mx {
					x--
				}
			}
			a = min(a, x)
			b = max(b, x)
		}

		return []int{cnt, max(1, b-a)}
	}

	r0 := f(0)
	r1 := f(1)

	if r0[0] != r1[0] {
		if r0[0] < r1[0] {
			return r0
		}
		return r1
	}
	if r0[1] <= r1[1] {
		return r0
	}
	return r1
}
```

### Rust

> 源码：[3854 Minimum Operations to Make Array Parity Alternating.rs](./3854%20Minimum%20Operations%20to%20Make%20Array%20Parity%20Alternating.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/description/

impl Solution {
    pub fn make_parity_alternating(nums: Vec<i32>) -> Vec<i32> {
        if nums.len() == 1 {
            return vec![0, 0];
        }
        let mn = *nums.iter().min().unwrap();
        let mx = *nums.iter().max().unwrap();

        let solve = |k: i64| -> Vec<i32> {
            let mut cnt = 0;
            let mut a = i32::MAX;
            let mut b = i32::MIN;
            for (i, &orig) in nums.iter().enumerate() {
                let mut x = orig;
                if ((orig as i64 - i as i64) & 1) != k {
                    cnt += 1;
                    if x == mn {
                        x += 1;
                    } else if x == mx {
                        x -= 1;
                    }
                }
                a = a.min(x);
                b = b.max(x);
            }
            vec![cnt, (b - a).max(1)]
        };

        let r0 = solve(0);
        let r1 = solve(1);
        if (r0[0], r0[1]) <= (r1[0], r1[1]) {
            r0
        } else {
            r1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3854](https://leetcode.cn/problems/minimum-operations-to-make-array-parity-alternating/description/) · [LeetCode #3854](https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/description/)。
