# [3774. 最大和最小 K 个元素的绝对差 (Absolute Difference Between Maximum and Minimum K Elements)](https://leetcode.cn/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/) | 源码：[JavaScript](./3774%20Absolute%20Difference%20Between%20Maximum%20and%20Minimum%20K%20Elements.js) · [Go](./3774%20Absolute%20Difference%20Between%20Maximum%20and%20Minimum%20K%20Elements.go) · [Rust](./3774%20Absolute%20Difference%20Between%20Maximum%20and%20Minimum%20K%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>请计算以下两者的绝对差值：</p>

<ul>
	<li>数组中 <code>k</code> 个 <strong>最大</strong> 元素的<strong>总和</strong>；</li>
	<li>数组中 <code>k</code> 个 <strong>最小</strong> 元素的<strong>总和</strong>。</li>
</ul>

<p>返回表示此差值的整数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,2,2,4], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>k = 2</code> 个最大的元素是 4 和 5。它们的总和是 <code>4 + 5 = 9</code>。</li>
	<li><code>k = 2</code> 个最小的元素是 2 和 2。它们的总和是 <code>2 + 2 = 4</code>。</li>
	<li>绝对差值是 <code>abs(9 - 4) = 5</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [100], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>最大的元素是 100。</li>
	<li>最小的元素是 100。</li>
	<li>绝对差值是 <code>abs(100 - 100) = 0</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 最大 $k$ 个之和与最小 $k$ 个之和的差，在排序后就是后缀 $k$ 项减去前缀 $k$ 项。 $n\le 100$，直接排序。

我们首先对数组 $\textit{nums}$ 进行排序。然后计算数组中前 $k$ 个元素的和以及后 $k$ 个元素的和，最后返回两者的差值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> The gap between the sum of the $k$ largest and the $k$ smallest values is, after sorting, the last $k$ entries minus the first $k$. With $n\le 100$ a full sort is enough.

We first sort the array $\textit{nums}$. Then we calculate the sum of the first $k$ elements and the sum of the last $k$ elements in the array, and finally return the difference between them.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 k"]) --> A["对 nums 升序排序"]
    A --> B["初始化差值和 ans = 0"]
    B --> C["遍历 i = 0..k-1，ans 累加倒数第 i+1 项减第 i 项"]
    C --> Z(["返回前后 k 项和的绝对差 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3774 Absolute Difference Between Maximum and Minimum K Elements.js](./3774%20Absolute%20Difference%20Between%20Maximum%20and%20Minimum%20K%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function absDifference(nums, k) {
    nums.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < k; ++i){
        ans += nums.at(-i - 1) - nums[i];
    }
    return ans;
}
```

### Go

> 源码：[3774 Absolute Difference Between Maximum and Minimum K Elements.go](./3774%20Absolute%20Difference%20Between%20Maximum%20and%20Minimum%20K%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/

func absDifference(nums []int, k int) (ans int) {
	slices.Sort(nums)
	for i := 0; i < k; i++ {
		ans += nums[len(nums)-i-1] - nums[i]
	}
	return
}
```

### Rust

> 源码：[3774 Absolute Difference Between Maximum and Minimum K Elements.rs](./3774%20Absolute%20Difference%20Between%20Maximum%20and%20Minimum%20K%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/

impl Solution {
    pub fn abs_difference(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut k = k.cast_unsigned() as usize;
        let n = nums.len();
        let half = n / 2;

        if k > half {
            k = n - k;
        }

        if k > 0 && k < n {
            nums.select_nth_unstable(k);

            if k < half {
                nums[k + 1..].select_nth_unstable(n - k * 2 - 1);
            }
        }

        (nums[n - k..].iter().sum::<u32>() - nums[..k].iter().sum::<u32>()).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3774](https://leetcode.cn/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/) · [LeetCode #3774](https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/)。
