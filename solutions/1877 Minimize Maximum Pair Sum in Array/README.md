# [1877. 数组中最大数对和的最小值 (Minimize Maximum Pair Sum in Array)](https://leetcode.cn/problems/minimize-maximum-pair-sum-in-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-maximum-pair-sum-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/description/) | 源码：[JavaScript](./1877%20Minimize%20Maximum%20Pair%20Sum%20in%20Array.js) · [Go](./1877%20Minimize%20Maximum%20Pair%20Sum%20in%20Array.go) · [Rust](./1877%20Minimize%20Maximum%20Pair%20Sum%20in%20Array.rs)

## 题目描述

<p>一对元素 <code>(a,b)</code> 的&nbsp;<strong>数对和&nbsp;</strong>等于 <code>a + b</code>。<strong>最大数对和&nbsp;</strong>是所有数对中最大的&nbsp;<strong>数对和</strong>。</p>

<ul>
	<li>例如，如果有数对 <code>(1,5)</code>、<code>(2,3)</code> 和 <code>(4,4)</code>，那么&nbsp;<strong>最大数对和&nbsp;</strong>为 <code>max(1+5, 2+3, 4+4) = max(6, 5, 8) = 8</code>。</li>
</ul>

<p>给你一个长度为&nbsp;<strong>偶数</strong> <code>n</code> 的数组 <code>nums</code>，请你将 <code>nums</code> 中的元素分成 <code>n / 2</code> 个数对，使得：</p>

<ul>
	<li><code>nums</code> 中的每个元素&nbsp;<strong>恰好属于一个&nbsp;</strong>数对，并且</li>
	<li><strong>最大数对和&nbsp;</strong>尽可能<strong>小</strong>。</li>
</ul>

<p>请你返回最优配对方案下&nbsp;<strong>最大数对和</strong>&nbsp;的最小值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,5,2,3]
<strong>输出：</strong>7
<strong>解释：</strong>可以将元素分成数对 (3,3) 和 (5,2)。
最大数对和为 max(3+3, 5+2) = max(6, 7) = 7。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,5,4,2,4,6]
<strong>输出：</strong>8
<strong>解释：</strong>可以将元素分成数对 (3,5)、(4,4) 和 (6,2)。
最大数对和为 max(3+5, 4+4, 6+2) = max(8, 8, 8) = 8。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n</code> 是&nbsp;<strong>偶数</strong>。</li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 把数组两两配对，使最大数对和尽量小。若两大数配对，该和必然偏大。
>
> 排序后最小与最大配对、次小与次大配对，取这些和的最大值。这样避免两个大数落在同一对。

要使得数组中最大数对和的值最小，那么我们可以将数组中最小的数和最大的数配对，次小的数和次大的数配对，依此类推。

因此，我们可以先对数组进行排序，然后使用两个指针分别指向数组的两端，求出两个指针指向的数的和，更新最大数对和的值，然后将左指针右移一位，右指针左移一位，继续进行操作，直到两个指针相遇为止，即可得到最小的最大数对和。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Pair the array so the maximum pair-sum is minimized. Pairing two large numbers forces a large sum.
>
> After sorting, pair the smallest with the largest, the next-smallest with the next-largest, and take the maximum of those sums.

To minimize the maximum pair sum in the array, we can pair the smallest number with the largest number, the second smallest with the second largest, and so on.

Therefore, we can first sort the array, then use two pointers to point to the two ends of the array. Calculate the sum of the numbers pointed to by the two pointers, update the maximum pair sum, then move the left pointer one step to the right and the right pointer one step to the left. Continue this process until the two pointers meet, and we will get the minimum maximum pair sum.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["将数组 nums 升序排序"]) --> A["设首尾配对下标 i = 0 与 n - 1 - i"]
    A --> B["遍历前半部分 i = 0..n/2 - 1"]
    B --> C["计算配对和 nums[i] + nums[n - 1 - i]"]
    C --> D["更新最大值 ans = max(ans, pairSum)"]
    D --> B
    B -->|"配对完成"| Z(["返回最小的最大数对和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1877 Minimize Maximum Pair Sum in Array.js](./1877%20Minimize%20Maximum%20Pair%20Sum%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minPairSum = function (nums) {
    nums.sort((a, b) => a - b);
    let ans = 0;
    const n = nums.length;
    for (let i = 0; i < n >> 1; ++i) {
        ans = Math.max(ans, nums[i] + nums[n - 1 - i]);
    }
    return ans;
};
```

### Go

> 源码：[1877 Minimize Maximum Pair Sum in Array.go](./1877%20Minimize%20Maximum%20Pair%20Sum%20in%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/description/

func minPairSum(nums []int) (ans int) {
	sort.Ints(nums)
	n := len(nums)
	for i, x := range nums[:n>>1] {
		ans = max(ans, x+nums[n-1-i])
	}
	return
}
```

### Rust

> 源码：[1877 Minimize Maximum Pair Sum in Array.rs](./1877%20Minimize%20Maximum%20Pair%20Sum%20in%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/description/

impl Solution {
    pub fn min_pair_sum(nums: Vec<i32>) -> i32 {
        let mut nums = nums;
        nums.sort();
        let mut ans = 0;
        let n = nums.len();
        for i in 0..n / 2 {
            ans = ans.max(nums[i] + nums[n - i - 1]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1877](https://leetcode.cn/problems/minimize-maximum-pair-sum-in-array/description/) · [LeetCode #1877](https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/description/)。
