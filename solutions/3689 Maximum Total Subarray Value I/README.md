# [3689. 最大子数组总值 I (Maximum Total Subarray Value I)](https://leetcode.cn/problems/maximum-total-subarray-value-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-subarray-value-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-subarray-value-i/description/) | 源码：[JavaScript](./3689%20Maximum%20Total%20Subarray%20Value%20I.js) · [Go](./3689%20Maximum%20Total%20Subarray%20Value%20I.go) · [Rust](./3689%20Maximum%20Total%20Subarray%20Value%20I.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你必须从 <code>nums</code> 中选择 <strong>恰好</strong> <code>k</code> 个非空子数组 <code>nums[l..r]</code>。子数组可以重叠，同一个子数组（相同的 <code>l</code> 和 <code>r</code>）<b>可以</b>&nbsp;被选择超过一次。</p>

<p>子数组 <code>nums[l..r]</code> 的 <strong>值</strong> 定义为：<code>max(nums[l..r]) - min(nums[l..r])</code>。</p>

<p><strong>总值</strong> 是所有被选子数组的 <strong>值</strong> 之和。</p>

<p>返回你能实现的 <strong>最大</strong> 可能总值。</p>
<strong>子数组</strong> 是数组中连续的 <b>非空</b> 元素序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,3,2], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>一种最优的方法是：</p>

<ul>
	<li>选择 <code>nums[0..1] = [1, 3]</code>。最大值为 3，最小值为 1，得到的值为 <code>3 - 1 = 2</code>。</li>
	<li>选择 <code>nums[0..2] = [1, 3, 2]</code>。最大值仍为 3，最小值仍为 1，所以值也是 <code>3 - 1 = 2</code>。</li>
</ul>

<p>将它们相加得到 <code>2 + 2 = 4</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,2,5,1], k = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">12</span></p>

<p><strong>解释:</strong></p>

<p>一种最优的方法是：</p>

<ul>
	<li>选择 <code>nums[0..3] = [4, 2, 5, 1]</code>。最大值为 5，最小值为 1，得到的值为 <code>5 - 1 = 4</code>。</li>
	<li>选择 <code>nums[1..3] = [2, 5, 1]</code>。最大值为 5，最小值为 1，所以值也是 <code>4</code>。</li>
	<li>选择 <code>nums[2..3] = [5, 1]</code>。最大值为 5，最小值为 1，所以值同样是 <code>4</code>。</li>
</ul>

<p>将它们相加得到 <code>4 + 4 + 4 = 12</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 子数组值为段内最大值减最小值。选 $k$ 个子数组（可重叠）使值和最大。任意子数组的值不超过全局 $\max-\min$，而包含全局最值的那段恰好取到该上界。
>
> 因此每次都选「覆盖全局最大与最小」的子数组， $k$ 次贡献均为 $\max-\min$。
>
> 答案为 $k\cdot(\max(\textit{nums})-\min(\textit{nums}))$。

我们可以发现，子数组的值只与全局的最大值和最小值有关。因此，我们只需要找到全局的最大值和最小值，然后用它们的差乘以 $k$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simple Observation

> **Thinking**
>
> A subarray's value is its max minus its min. We pick $k$ (possibly overlapping) subarrays. No subarray exceeds the global $\max-\min$, and any segment that covers both extrema attains that bound.
>
> Selecting that covering segment $k$ times therefore yields $k$ copies of $\max-\min$.
>
> The answer is $k\cdot(\max(\textit{nums})-\min(\textit{nums}))$.

We can observe that the value of a subarray only depends on the global maximum and minimum values. Therefore, we just need to find the global maximum and minimum, then multiply their difference by $k$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与选择次数 k"]) --> A["扫描求全局最小值 mn 与最大值 mx"]
    A --> B["单个子数组最大可能值为 mx - mn"]
    B --> C["因允许重叠, k 次均取含全局极值的子数组"]
    C --> D["计算总值 k × (mx - mn)"]
    D --> Z(["返回最大总值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3689 Maximum Total Subarray Value I.js](./3689%20Maximum%20Total%20Subarray%20Value%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-subarray-value-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxTotalValue(nums, k) {
    const mn = Math.min(...nums);
    const mx = Math.max(...nums);
    return k * (mx - mn);
}
```

### Go

> 源码：[3689 Maximum Total Subarray Value I.go](./3689%20Maximum%20Total%20Subarray%20Value%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-subarray-value-i/description/

func maxTotalValue(nums []int, k int) int64 {
	return int64(k * (slices.Max(nums) - slices.Min(nums)))
}
```

### Rust

> 源码：[3689 Maximum Total Subarray Value I.rs](./3689%20Maximum%20Total%20Subarray%20Value%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-subarray-value-i/description/

impl Solution {
    fn min_max(nums: &[u32]) -> Option<(u32, u32)> {
        let (chunks, suffix) = nums.as_chunks();
        let mut iter = chunks.iter().map(|&[x, y]| if y < x { (y, x) } else { (x, y) });

        let mut result = iter.next().map(|(mut min, mut max)| {
            for (x, y) in iter {
                if x < min {
                    min = x;
                }

                if y > max {
                    max = y;
                }
            }

            (min, max)
        });

        if let &[last] = suffix {
            if let Some((min, max)) = &mut result {
                if last < *min {
                    *min = last;
                } else if last > *max {
                    *max = last;
                }
            } else {
                result = Some((last, last));
            }
        }

        result
    }

    pub fn max_total_value(nums: Vec<i32>, k: i32) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let (min, max) = Self::min_max(&nums).unwrap();

        (u64::from(max - min) * u64::from(k.cast_unsigned())).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3689](https://leetcode.cn/problems/maximum-total-subarray-value-i/description/) · [LeetCode #3689](https://leetcode.com/problems/maximum-total-subarray-value-i/description/)。
