# [3732. 一次替换后的三元素最大乘积 (Maximum Product of Three Elements After One Replacement)](https://leetcode.cn/problems/maximum-product-of-three-elements-after-one-replacement/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-three-elements-after-one-replacement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/description/) | 源码：[JavaScript](./3732%20Maximum%20Product%20of%20Three%20Elements%20After%20One%20Replacement.js) · [Go](./3732%20Maximum%20Product%20of%20Three%20Elements%20After%20One%20Replacement.go) · [Rust](./3732%20Maximum%20Product%20of%20Three%20Elements%20After%20One%20Replacement.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你&nbsp;<strong>必须 </strong>将数组中的&nbsp;<strong>恰好一个&nbsp;</strong>元素替换为范围 <code>[-10<sup>5</sup>, 10<sup>5</sup>]</code>（包含边界）内的&nbsp;<strong>任意&nbsp;</strong>整数。</p>

<p>在进行这一替换操作后，请确定从修改后的数组中选择&nbsp;<strong>任意三个互不相同的下标 </strong>对应的元素所能得到的&nbsp;<strong>最大乘积&nbsp;</strong>。</p>

<p>返回一个整数，表示可以达到的&nbsp;<strong>最大乘积&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-5,7,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">3500000</span></p>

<p><strong>解释：</strong></p>

<p>用 -10<sup>5</sup> 替换 0，可得数组 <code>[-5, 7, -10<sup>5</sup>]</code>，其乘积为 <code>(-5) * 7 * (-10<sup>5</sup>) = 3500000</code>。最大乘积为 3500000。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-4,-2,-1,-3]</span></p>

<p><strong>输出：</strong> <span class="example-io">1200000</span></p>

<p><strong>解释：</strong></p>

<p>有两种方法可以达到最大乘积：</p>

<ul>
	<li><code>[-4, -2, -3]</code> → 将 -2 替换为 10<sup>5</sup> → 乘积为 <code>(-4) * 10<sup>5</sup> * (-3) = 1200000</code>。</li>
	<li><code>[-4, -1, -3]</code> → 将 -1 替换为 10<sup>5</sup> → 乘积为 <code>(-4) * 10<sup>5</sup> * (-3) = 1200000</code>。</li>
</ul>
最大乘积为 1200000。</div>

<p><strong>示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,10,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>无论将哪个元素替换为另一个整数，数组始终会包含 0。因此，三个元素的乘积始终为 0，最大乘积为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 必须改恰好一个元素，替换值可取到 $\pm 10^5$。乘积最大只可能来自「两个最小负数再乘 $10^5$」「两个最大正数再乘 $10^5$」或「最小与最大再乘 $-10^5$」。排序后这四个端点即可比较。

根据题目描述，我们可以将数组中的一个元素替换为范围 $[-10^5, 10^5]$ 内的任意整数。为了最大化三个元素的乘积，我们可以考虑以下几种情况：

1. 选择数组中最小的两个元素，并且将第三个元素替换为 $10^5$。
2. 选择数组中最大的两个元素，并且将第三个元素替换为 $10^5$。
3. 选择数组中最小的元素和最大的两个元素，并且将中间的元素替换为 $-10^5$。

求这三种情况下的乘积的最大值即为答案。

因此，我们可以先对数组进行排序，然后计算上述三种情况下的乘积，并返回其中的最大值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Exactly one entry may be replaced by any integer in $[-10^5,10^5]$. The best product is one of: the two smallest values times $10^5$, the two largest times $10^5$, or the smallest times the largest times $-10^5$. Sorting exposes those four endpoints.

According to the problem description, we can replace one element in the array with any integer in the range $[-10^5, 10^5]$. To maximize the product of three elements, we can consider the following cases:

1. Select the two smallest elements in the array and replace the third element with $10^5$.
2. Select the two largest elements in the array and replace the third element with $10^5$.
3. Select the smallest element and the two largest elements in the array, and replace the middle element with $-10^5$.

The maximum product among these three cases is the answer.

Therefore, we can first sort the array, then calculate the products for the above three cases, and return the maximum value among them.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["对 nums 升序排序"]
    A --> B["取出最小两数 a, b 与最大两数 c, d"]
    B --> C["令替换极值 x = 100000"]
    C --> D["比较 a*b*x、c*d*x 与 -a*d*x 三种乘积"]
    D --> Z(["返回三者中的最大乘积"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3732 Maximum Product of Three Elements After One Replacement.js](./3732%20Maximum%20Product%20of%20Three%20Elements%20After%20One%20Replacement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxProduct(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const [a, b] = [
        nums[0],
        nums[1]
    ];
    const [c, d] = [
        nums[n - 2],
        nums[n - 1]
    ];
    const x = 100000;
    return Math.max(a * b * x, c * d * x, -a * d * x);
}
```

### Go

> 源码：[3732 Maximum Product of Three Elements After One Replacement.go](./3732%20Maximum%20Product%20of%20Three%20Elements%20After%20One%20Replacement.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/description/

func maxProduct(nums []int) int64 {
	sort.Ints(nums)
	n := len(nums)
	a, b := int64(nums[0]), int64(nums[1])
	c, d := int64(nums[n-2]), int64(nums[n-1])
	const x int64 = 100000
	return max(a*b*x, c*d*x, -a*d*x)
}
```

### Rust

> 源码：[3732 Maximum Product of Three Elements After One Replacement.rs](./3732%20Maximum%20Product%20of%20Three%20Elements%20After%20One%20Replacement.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/description/

impl Solution {
    pub fn max_product(mut nums: Vec<i32>) -> i64 {
        nums.sort_unstable();
        let n = nums.len();
        let a = nums[0] as i64;
        let b = nums[1] as i64;
        let c = nums[n - 2] as i64;
        let d = nums[n - 1] as i64;
        const X: i64 = 100_000;
        (a * b * X).max(c * d * X).max(-a * d * X)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3732](https://leetcode.cn/problems/maximum-product-of-three-elements-after-one-replacement/description/) · [LeetCode #3732](https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/description/)。
