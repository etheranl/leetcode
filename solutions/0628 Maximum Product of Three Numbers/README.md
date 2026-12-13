# [628. 三个数的最大乘积 (Maximum Product of Three Numbers)](https://leetcode.cn/problems/maximum-product-of-three-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-three-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-three-numbers/description/) | 源码：[JavaScript](./628%20Maximum%20Product%20of%20Three%20Numbers.js) · [Go](./628%20Maximum%20Product%20of%20Three%20Numbers.go) · [Rust](./628%20Maximum%20Product%20of%20Three%20Numbers.rs)

## 题目描述

<p>给你一个整型数组 <code>nums</code>。</p>

<p>在数组中找出由三个数组成的 <strong>最大</strong> 乘积，并返回这个 <strong>最大</strong> 乘积。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,-3]
<strong>输出：</strong>-6
<strong>解释：</strong>只有三个数字 1、2 和 -3，因此最大乘积是 1 * 2 * -3 = -6。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>24
<strong>解释：</strong>最大的乘积来自三个最大的数字：2 * 3 * 4 = 24。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,-2,-3]
<strong>输出：</strong>-6
<strong>解释：</strong>只有三个数字 -1、-2 和 -3，因此最大乘积是 (-1) * (-2) * (-3) = -6。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;=&nbsp;10<sup>4</sup></code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 分类讨论

> **思考**
>
> 三个数乘积的最大者，可能来自三个最大正数，也可能来自两个绝对值很大的负数再乘最大正数。 $n\le 10^4$，排序后分类即可。
>
> 排序后比较 $\textit{nums}[-1]\times \textit{nums}[-2]\times \textit{nums}[-3]$ 与 $\textit{nums}[-1]\times \textit{nums}[0]\times \textit{nums}[1]$，覆盖全正、全负与正负并存。

我们先对数组 $\textit{nums}$ 进行排序，接下来分两种情况讨论：

- 如果 $\textit{nums}$ 中全是非负数或者全是非正数，那么答案即为最后三个数的乘积，即 $\textit{nums}[n-1] \times \textit{nums}[n-2] \times \textit{nums}[n-3]$；
- 如果 $\textit{nums}$ 中既有正数也有负数，那么答案可能是两个最小负数和一个最大整数的乘积，即 $\textit{nums}[n-1] \times \textit{nums}[0] \times \textit{nums}[1]$；也可能是最后三个数的乘积，即 $\textit{nums}[n-1] \times \textit{nums}[n-2] \times \textit{nums}[n-3]$。

最后返回两种情况的最大值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Case Analysis

> **Thinking**
>
> The maximum product of three numbers is either the three largest values or the two smallest (possibly negative) times the largest. Sorting is cheap for $n\le 10^4$.
>
> After sorting, compare $\textit{nums}[-1]\times \textit{nums}[-2]\times \textit{nums}[-3]$ with $\textit{nums}[-1]\times \textit{nums}[0]\times \textit{nums}[1]$.

First, we sort the array $\textit{nums}$, and then discuss two cases:

- If $\textit{nums}$ contains all non-negative or all non-positive numbers, the answer is the product of the last three numbers, i.e., $\textit{nums}[n-1] \times \textit{nums}[n-2] \times \textit{nums}[n-3]$;
- If $\textit{nums}$ contains both positive and negative numbers, the answer could be the product of the two smallest negative numbers and the largest positive number, i.e., $\textit{nums}[n-1] \times \textit{nums}[0] \times \textit{nums}[1]$, or the product of the last three numbers, i.e., $\textit{nums}[n-1] \times \textit{nums}[n-2] \times \textit{nums}[n-3]$.

Finally, return the maximum of the two cases.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["对 nums 升序排序"]
    A --> B["计算最大三数乘积 a = nums[-1] × nums[-2] × nums[-3]"]
    B --> C["计算最小两负与最大正乘积 b = nums[-1] × nums[0] × nums[1]"]
    C --> D["取 max(a, b)"]
    D --> Z(["返回三个数的最大乘积"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[628 Maximum Product of Three Numbers.js](./628%20Maximum%20Product%20of%20Three%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-three-numbers/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumProduct(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const a = nums[n - 1] * nums[n - 2] * nums[n - 3];
    const b = nums[n - 1] * nums[0] * nums[1];
    return Math.max(a, b);
}
```

### Go

> 源码：[628 Maximum Product of Three Numbers.go](./628%20Maximum%20Product%20of%20Three%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-three-numbers/description/

func maximumProduct(nums []int) int {
	sort.Ints(nums)
	n := len(nums)
	a := nums[n-1] * nums[n-2] * nums[n-3]
	b := nums[n-1] * nums[0] * nums[1]
	if a > b {
		return a
	}
	return b
}
```

### Rust

> 源码：[628 Maximum Product of Three Numbers.rs](./628%20Maximum%20Product%20of%20Three%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-three-numbers/description/

impl Solution {
    pub fn maximum_product(nums: Vec<i32>) -> i32 {
        let (left, right) = nums.split_at(2);
        let [first, second] = left.try_into().unwrap();

        let (mut min_1, mut max_1) = if first < second {
            (first, second)
        } else {
            (second, first)
        };

        let mut min_2 = first * second;
        let mut max_2 = min_2;
        let mut max_3 = i32::MIN;

        for &num in right {
            if num < 0 {
                max_3 = max_3.max(min_2 * num);
                min_2 = min_2.min(max_1 * num);
                max_2 = max_2.max(min_1 * num);
            } else {
                max_3 = max_3.max(max_2 * num);
                min_2 = min_2.min(min_1 * num);
                max_2 = max_2.max(max_1 * num);
            }

            max_1 = max_1.max(num);
            min_1 = min_1.min(num);
        }

        max_3
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #628](https://leetcode.cn/problems/maximum-product-of-three-numbers/description/) · [LeetCode #628](https://leetcode.com/problems/maximum-product-of-three-numbers/description/)。
