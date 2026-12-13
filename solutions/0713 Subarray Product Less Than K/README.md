# [713. 乘积小于 K 的子数组 (Subarray Product Less Than K)](https://leetcode.cn/problems/subarray-product-less-than-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/subarray-product-less-than-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subarray-product-less-than-k/description/) | 源码：[JavaScript](./713%20Subarray%20Product%20Less%20Than%20K.js) · [Go](./713%20Subarray%20Product%20Less%20Than%20K.go) · [Rust](./713%20Subarray%20Product%20Less%20Than%20K.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>请你返回 <strong>子数组</strong> 内所有元素的 <strong>乘积严格小于</strong><em> </em><code>k</code> 的连续子数组的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,5,2,6], k = 100
<strong>输出：</strong>8
<strong>解释：</strong>8 个乘积小于 100 的子数组分别为：[10]、[5]、[2]、[6]、[10,5]、[5,2]、[2,6]、[5,2,6]。
需要注意的是 [10,5,2] 并不是乘积小于 100 的子数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], k = 0
<strong>输出：</strong>0</pre>

<p>&nbsp;</p>

<p><strong>提示:&nbsp;</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 统计乘积严格小于 $k$ 的连续子数组个数。数组长度可达 $3\times 10^4$，枚举左右端点再求积为 $O(n^2)$，偏紧。
>
> 元素均为正整数，窗口乘积随右端扩张而单调不减。一旦乘积达到 $k$，必须右移左端才能恢复合法，因此每个端点至多移动一次。
>
> 维护乘积 $p$ 与左端 $l$：右端纳入 $x$ 后，若 $p\ge k$ 则不断除掉 $\textit{nums}[l]$。此时以 $r$ 结尾的合法子数组个数为 $r-l+1$。一遍扫描即可。

我们可以用双指针维护一个滑动窗口，窗口内所有元素的乘积小于 $k$。

定义两个指针 $l$ 和 $r$ 分别指向滑动窗口的左右边界，初始时 $l = r = 0$。我们用一个变量 $p$ 记录窗口内所有元素的乘积，初始时 $p = 1$。

每次，我们将 $r$ 右移一位，将 $r$ 指向的元素 $x$ 加入窗口，更新 $p = p \times x$。然后，如果 $p \geq k$，我们循环地将 $l$ 右移一位，并更新 $p = p \div \textit{nums}[l]$，直到 $p < k$ 或者 $l \gt r$ 为止。这样，以 $r$ 结尾的、乘积小于 $k$ 的连续子数组的个数即为 $r - l + 1$。然后我们将答案加上这个数量，并继续移动 $r$，直到 $r$ 到达数组的末尾。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Count contiguous subarrays whose product is strictly less than $k$. $n$ can be $3\times 10^4$, so enumerating both ends is $O(n^2)$.
>
> All values are positive, so the window product is monotone as the right end grows. Once it reaches $k$, only advancing the left end restores a legal window—each pointer moves at most once.
>
> Keep product $p$ and left $l$. After multiplying by $x$, divide out $\textit{nums}[l]$ while $p\ge k$. Then $r-l+1$ subarrays end at $r$. One pass suffices.

We can use two pointers to maintain a sliding window, where the product of all elements in the window is less than $k$.

Define two pointers $l$ and $r$ pointing to the left and right boundaries of the sliding window, initially $l = r = 0$. We use a variable $p$ to record the product of all elements in the window, initially $p = 1$.

Each time, we move $r$ one step to the right, adding the element $x$ pointed to by $r$ to the window, and update $p = p \times x$. Then, if $p \geq k$, we move $l$ one step to the right in a loop and update $p = p \div \textit{nums}[l]$ until $p < k$ or $l \gt r$. Thus, the number of contiguous subarrays ending at $r$ with a product less than $k$ is $r - l + 1$. We then add this number to the answer and continue moving $r$ until $r$ reaches the end of the array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums 与 k"]) --> A["初始化 l = 0, p = 1, ans = 0"]
    A --> B["右指针 r 依次纳入 nums[r] 并累乘到 p"]
    B --> C{"l ≤ r 且 p ≥ k?"}
    C -->|"是"| D["p 除以 nums[l] 并右移 l"]
    D --> C
    C -->|"否"| E["累加合法子数组数 r - l + 1"]
    E --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[713 Subarray Product Less Than K.js](./713%20Subarray%20Product%20Less%20Than%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subarray-product-less-than-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numSubarrayProductLessThanK = function (nums, k) {
    const n = nums.length;
    let [ans, l, p] = [0, 0, 1];
    for (let r = 0; r < n; ++r) {
        p *= nums[r];
        while (l <= r && p >= k) {
            p /= nums[l++];
        }
        ans += r - l + 1;
    }
    return ans;
};
```

### Go

> 源码：[713 Subarray Product Less Than K.go](./713%20Subarray%20Product%20Less%20Than%20K.go)

```go
// @desc see:https://leetcode.com/problems/subarray-product-less-than-k/description/

func numSubarrayProductLessThanK(nums []int, k int) (ans int) {
    l, p := 0, 1
    for r, x := range nums {
        p *= x
        for l <= r && p >= k {
            p /= nums[l]
            l++
        }
        ans += r - l + 1
    }
    return
}
```

### Rust

> 源码：[713 Subarray Product Less Than K.rs](./713%20Subarray%20Product%20Less%20Than%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/subarray-product-less-than-k/description/

impl Solution {
    pub fn num_subarray_product_less_than_k(nums: Vec<i32>, k: i32) -> i32 {
        let mut ans = 0;
        let mut l = 0;
        let mut p = 1;

        for (r, &x) in nums.iter().enumerate() {
            p *= x;
            while l <= r && p >= k {
                p /= nums[l];
                l += 1;
            }
            ans += r as i32 - l as i32 + 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #713](https://leetcode.cn/problems/subarray-product-less-than-k/description/) · [LeetCode #713](https://leetcode.com/problems/subarray-product-less-than-k/description/)。
