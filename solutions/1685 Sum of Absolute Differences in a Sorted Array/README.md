# [1685. 有序数组中差绝对值之和 (Sum of Absolute Differences in a Sorted Array)](https://leetcode.cn/problems/sum-of-absolute-differences-in-a-sorted-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-absolute-differences-in-a-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/description/) | 源码：[JavaScript](./1685%20Sum%20of%20Absolute%20Differences%20in%20a%20Sorted%20Array.js) · [Go](./1685%20Sum%20of%20Absolute%20Differences%20in%20a%20Sorted%20Array.go) · [Rust](./1685%20Sum%20of%20Absolute%20Differences%20in%20a%20Sorted%20Array.rs)

## 题目描述

<p>给你一个 <strong>非递减 </strong>有序整数数组 <code>nums</code> 。</p>

<p>请你建立并返回一个整数数组<em> </em><code>result</code>，它跟<em> </em><code>nums</code> 长度相同，且<code>result[i]</code> 等于<em> </em><code>nums[i]</code> 与数组中所有其他元素差的绝对值之和。</p>

<p>换句话说， <code>result[i]</code> 等于 <code>sum(|nums[i]-nums[j]|)</code> ，其中 <code>0 <= j < nums.length</code> 且 <code>j != i</code> （下标从 0 开始）。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,3,5]
<b>输出：</b>[4,3,5]
<b>解释：</b>假设数组下标从 0 开始，那么
result[0] = |2-2| + |2-3| + |2-5| = 0 + 1 + 3 = 4，
result[1] = |3-2| + |3-3| + |3-5| = 1 + 0 + 2 = 3，
result[2] = |5-2| + |5-3| + |5-5| = 3 + 2 + 0 = 5。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,4,6,8,10]
<b>输出：</b>[24,15,13,15,21]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= nums[i + 1] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：求和 + 枚举

> **思考**
>
> 数组已排序， $\lvert x-y \rvert$ 在左侧是 $x-y$、右侧是 $y-x$。对每个 $i$，绝对值之和可用左侧和、右侧和在 $O(1)$ 内写出。
>
> 记总加和 $s$、已扫加和 $t$，则 $\textit{ans}[i]=x\cdot i-t+(s-t)-x\cdot(n-i)$，再把 $x$ 累进 $t$。

我们先求出数组 $\textit{nums}$ 所有元素的和，记为 $s$，用变量 $t$ 记录当前已经枚举过的元素之和。

接下来枚举 $\textit{nums}[i]$，那么 $\textit{ans}[i] = \textit{nums}[i] \times i - t + s - t - \textit{nums}[i] \times (n - i)$，然后我们更新 $t$，即 $t = t + \textit{nums}[i]$。继续枚举下一个元素，直到枚举完所有元素。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Summation + Enumeration

> **Thinking**
>
> The array is sorted, so $\lvert x-y \rvert$ is $x-y$ on the left and $y-x$ on the right. Each $i$'s sum of absolute differences is $O(1)$ from the left and right sums.
>
> With total sum $s$ and scanned sum $t$, $\textit{ans}[i]=x\cdot i-t+(s-t)-x\cdot(n-i)$, then add $x$ into $t$.

First, we calculate the sum of all elements in the array $\textit{nums}$, denoted as $s$. We use a variable $t$ to record the sum of the elements that have been enumerated so far.

Next, we enumerate $\textit{nums}[i]$. Then $\textit{ans}[i] = \textit{nums}[i] \times i - t + s - t - \textit{nums}[i] \times (n - i)$. After that, we update $t$, i.e., $t = t + \textit{nums}[i]$. We continue to enumerate the next element until all elements are enumerated.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums"]) --> A["计算数组总和 s，初始化前缀和 t = 0"]
    A --> B["按索引 i 从 0 到 n - 1 遍历"]
    B --> C["左段差和 = nums[i] * i - t"]
    C --> D["右段差和 = (s - t) - nums[i] * (n - i)"]
    D --> E["记录 ans[i] = 左段差和 + 右段差和，并累加 t += nums[i]"]
    E --> B
    B --> Z(["遍历结束，返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1685 Sum of Absolute Differences in a Sorted Array.js](./1685%20Sum%20of%20Absolute%20Differences%20in%20a%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getSumAbsoluteDifferences = function (nums) {
    const s = nums.reduce((a, b) => a + b);
    let t = 0;
    const n = nums.length;
    const ans = new Array(n);
    for (let i = 0; i < n; ++i) {
        const v = nums[i] * i - t + s - t - nums[i] * (n - i);
        ans[i] = v;
        t += nums[i];
    }
    return ans;
};
```

### Go

> 源码：[1685 Sum of Absolute Differences in a Sorted Array.go](./1685%20Sum%20of%20Absolute%20Differences%20in%20a%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/description/

func getSumAbsoluteDifferences(nums []int) (ans []int) {
	var s, t int
	for _, x := range nums {
		s += x
	}
	for i, x := range nums {
		v := x*i - t + s - t - x*(len(nums)-i)
		ans = append(ans, v)
		t += x
	}
	return
}
```

### Rust

> 源码：[1685 Sum of Absolute Differences in a Sorted Array.rs](./1685%20Sum%20of%20Absolute%20Differences%20in%20a%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/description/

impl Solution {
    pub fn get_sum_absolute_differences(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        let n = nums.len() as i32;
        let total_sum = nums.iter().sum::<i32>();
        let mut sum = 0;

        for (i, target) in (1..).zip(&mut nums) {
            sum += *target;

            *target = *target * (i * 2 - n) + total_sum - sum * 2;
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1685](https://leetcode.cn/problems/sum-of-absolute-differences-in-a-sorted-array/description/) · [LeetCode #1685](https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/description/)。
