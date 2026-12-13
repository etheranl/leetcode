# [3229. 使数组等于目标数组所需的最少操作次数 (Minimum Operations to Make Array Equal to Target)](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-to-target/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`动态规划`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/description/) | 源码：[JavaScript](./3229%20Minimum%20Operations%20to%20Make%20Array%20Equal%20to%20Target.js) · [Go](./3229%20Minimum%20Operations%20to%20Make%20Array%20Equal%20to%20Target.go) · [Rust](./3229%20Minimum%20Operations%20to%20Make%20Array%20Equal%20to%20Target.rs)

## 题目描述

<p>给你两个长度相同的正整数数组 <code>nums</code> 和 <code>target</code>。</p>

<p>在一次操作中，你可以选择 <code>nums</code> 的任何子数组，并将该子数组内的每个元素的值增加或减少 1。</p>

<p>返回使 <code>nums</code> 数组变为 <code>target</code> 数组所需的 <strong>最少 </strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,5,1,2], target = [4,6,2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>执行以下操作可以使 <code>nums</code> 等于 <code>target</code>：<br />
- <code>nums[0..3]</code> 增加 1，<code>nums = [4,6,2,3]</code>。<br />
- <code>nums[3..3]</code> 增加 1，<code>nums = [4,6,2,4]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,2], target = [2,1,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>执行以下操作可以使 <code>nums</code> 等于 <code>target</code>：<br />
- <code>nums[0..0]</code> 增加 1，<code>nums = [2,3,2]</code>。<br />
- <code>nums[1..1]</code> 减少 1，<code>nums = [2,2,2]</code>。<br />
- <code>nums[1..1]</code> 减少 1，<code>nums = [2,1,2]</code>。<br />
- <code>nums[2..2]</code> 增加 1，<code>nums = [2,1,3]</code>。<br />
- <code>nums[2..2]</code> 增加 1，<code>nums = [2,1,4]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length == target.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 一次操作给一段子数组同时加一或减一，要把 $\textit{nums}$ 变成 $\textit{target}$。 $n\le 10^5$，区间枚举不可行。差值数组 $d_i=\textit{target}_i-\textit{nums}_i$ 上，一段同号区间可以共享前缀操作。
>
> 同号时只需为多出的绝对值再付费；变号则必须为新值单独付 $|d_i|$。从左扫，维护与前一项的关系累加即可，额外空间 $O(1)$。

我们可以先计算出 $\textit{nums}$ 和 $\textit{target}$ 两个数组的差值，然后对于一个差值数组，我们找出连续的差值符号相同的区间，然后对于每个区间，我们将第一个元素的绝对值加到结果中，然后对于后面的元素，如果差值的绝对值比前一个差值的绝对值大，那么我们将绝对值的差值加到结果中。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

相似题目：

- [1526. 形成目标数组的子数组最少增加次数](https://github.com/doocs/leetcode/tree/main/solution/1500-1599/1526.Minimum%20Number%20of%20Increments%20on%20Subarrays%20to%20Form%20a%20Target%20Array/README.md)

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> One operation adds or subtracts one on a subarray to turn $\textit{nums}$ into $\textit{target}$. $n\le 10^5$ forbids trying intervals. On $d_i=\textit{target}_i-\textit{nums}_i$, a same-sign run can share a prefix of operations.
>
> While the sign stays, we only pay the extra absolute increase; a sign change must pay $|d_i|$ anew. A left-to-right scan that compares with the previous difference is enough, in $O(1)$ extra space.

We can first calculate the difference between the arrays $\textit{nums}$ and $\textit{target}$. For a difference array, we find continuous intervals where the signs of the differences are the same. For each interval, we add the absolute value of the first element to the result. For the subsequent elements, if the absolute value of the difference is greater than the absolute value of the previous difference, we add the difference of the absolute values to the result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](https://github.com/doocs/leetcode/tree/main/solution/1500-1599/1526.Minimum%20Number%20of%20Increments%20on%20Subarrays%20to%20Form%20a%20Target%20Array/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 target"]) --> A["首项差值 f = |target[0] - nums[0]|"]
    A --> B["遍历 i = 1 到 n - 1，算当前差 x 与前差 y"]
    B --> C{"x 与 y 同号 (x × y 大于 0)?"}
    C -->|"是"| D["仅累加增量 max(|x| - |y|, 0)"]
    C -->|"否"| E["异号或含零，累加 |x|"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回最少操作次数 f"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3229 Minimum Operations to Make Array Equal to Target.js](./3229%20Minimum%20Operations%20to%20Make%20Array%20Equal%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
function minimumOperations(nums, target) {
    const n = nums.length;
    let f = Math.abs(target[0] - nums[0]);
    for(let i = 1; i < n; ++i){
        const x = target[i] - nums[i];
        const y = target[i - 1] - nums[i - 1];
        if (x * y > 0) {
            const d = Math.abs(x) - Math.abs(y);
            if (d > 0) {
                f += d;
            }
        } else {
            f += Math.abs(x);
        }
    }
    return f;
}
```

### Go

> 源码：[3229 Minimum Operations to Make Array Equal to Target.go](./3229%20Minimum%20Operations%20to%20Make%20Array%20Equal%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/description/

func minimumOperations(nums []int, target []int) int64 {
	f := abs(target[0] - nums[0])
	for i := 1; i < len(target); i++ {
		x := target[i] - nums[i]
		y := target[i-1] - nums[i-1]
		if x*y > 0 {
			if d := abs(x) - abs(y); d > 0 {
				f += d
			}
		} else {
			f += abs(x)
		}
	}
	return int64(f)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3229 Minimum Operations to Make Array Equal to Target.rs](./3229%20Minimum%20Operations%20to%20Make%20Array%20Equal%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/description/

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>, target: Vec<i32>) -> i64 {
        let mut f = (target[0] as i64 - nums[0] as i64).abs();
        for i in 1..target.len() {
            let x = target[i] as i64 - nums[i] as i64;
            let y = target[i - 1] as i64 - nums[i - 1] as i64;
            if x * y > 0 {
                let d = x.abs() - y.abs();
                if d > 0 {
                    f += d;
                }
            } else {
                f += x.abs();
            }
        }
        f
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3229](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-to-target/description/) · [LeetCode #3229](https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/description/)。
