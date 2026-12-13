# [462. 最小操作次数使数组元素相等 II (Minimum Moves to Equal Array Elements II)](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/description/) | 源码：[JavaScript](./462%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20II.js) · [Go](./462%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20II.go) · [Rust](./462%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> ，返回使所有数组元素相等需要的最小操作数。</p>

<p>在一次操作中，你可以使数组中的一个元素加 <code>1</code> 或者减 <code>1</code> 。</p>

<p>测试用例经过设计以使答案在&nbsp;<strong>32 位</strong>&nbsp;整数范围内。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>2
<strong>解释：</strong>
只需要两次操作（每次操作只能使一个元素加 1 或减 1）：
[<u>1</u>,2,3]  =&gt;  [2,2,<u>3</u>]  =&gt;  [2,2,2]
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,10,2,9]
<strong>输出：</strong>16
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 中位数

> **思考**
>
> 每次把一个数加一或减一，求变成相等的最少次数。目标值若选两端，距离之和会变大。
>
> 一维点到汇合点的距离之和在中位数处最小：两端点到汇合点的贡献是常数，问题缩小到内部点。排序后取中位数，累加绝对差。
>
> 不必关心最终值是奇数长度的正中还是偶数长度的两个中位之一，二者距离和相同。

这个问题可以抽象为，在数轴上有 $n$ 个点，找到一个点使得所有点到该点的距离之和最小。答案为 $n$ 个点的中位数。

中位数有这样的性质：所有数与中位数的距离之和最小。

证明：

首先，给定一个从小到大的数列 $a_1, a_2, \cdots, a_n$，我们假设 $x$ 是从 $a_1$ 到 $a_n$ 与其距离之和最小的点，显然 $x$ 必须位于 $a_1$ 和 $a_n$ 之间。而由于 $a_1$ 与 $a_n$ 与 $x$ 的距离之和都相等，都等于 $a_n-a_1$，因此，接下来不考虑 $a_1$ 和 $a_n$，我们只考虑 $a_2, a_3, \cdots, a_{n-1}$，这样的话，我们就可以把问题转化为在 $a_2, a_3, \cdots, a_{n-1}$ 中找到一个点与其距离之和最小，依此类推，我们最后可以得出结论：在一个数列中，中位数与其余数的距离之和最小。

在这个问题中，我们可以先对数组进行排序，然后找到中位数，最后计算所有数与中位数的距离之和即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。

相似题目：

- [296. 最佳的碰头地点](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0296.Best%20Meeting%20Point/README.md)
- [2448. 使数组相等的最小开销](https://github.com/doocs/leetcode/blob/main/solution/2400-2499/2448.Minimum%20Cost%20to%20Make%20Array%20Equal/README.md)

## Solution Explanation (English)

### Solution 1: Sorting + Median

> **Thinking**
>
> Each move changes one element by $1$; we want everyone equal. Meeting at either extreme only increases the total distance.
>
> The sum of distances on a line is minimized at a median: the two endpoints contribute a constant, and the problem reduces to the inner points. Sort, pick the middle value, and sum absolute deviations.
>
> For an even length either of the two central values works; the sums coincide.

This problem can be abstracted to finding a point on a number line such that the sum of distances from $n$ points to this point is minimized. The answer is the median of the $n$ points.

The median has the property that the sum of distances from all numbers to the median is minimized.

Proof:

First, given a sorted sequence $a_1, a_2, \cdots, a_n$, we assume $x$ is the point that minimizes the sum of distances from $a_1$ to $a_n$. Clearly, $x$ must lie between $a_1$ and $a_n$. Since the distances from $a_1$ and $a_n$ to $x$ are equal and both equal to $a_n - a_1$, we can ignore $a_1$ and $a_n$ and only consider $a_2, a_3, \cdots, a_{n-1}$. This reduces the problem to finding a point within $a_2, a_3, \cdots, a_{n-1}$ that minimizes the sum of distances. By iterating this process, we conclude that the median of a sequence minimizes the sum of distances to the other numbers.

In this problem, we can first sort the array, then find the median, and finally calculate the sum of distances from all numbers to the median.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$.

Similar problems:

- [296. Best Meeting Point](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0296.Best%20Meeting%20Point/README_EN.md)
- [2448. Minimum Cost to Make Array Equal](https://github.com/doocs/leetcode/blob/main/solution/2400-2499/2448.Minimum%20Cost%20to%20Make%20Array%20Equal/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["将 nums 按升序排序"]
    A --> B["取排序后的中位数 median = nums[floor(n / 2)]"]
    B --> C["累加所有元素到中位数的绝对差 |num - median|"]
    C --> Z(["返回最小总移动次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[462 Minimum Moves to Equal Array Elements II.js](./462%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves2 = function (nums) {
  nums.sort((a, b) => a - b);
  const median = nums[nums.length >> 1];
  return nums.reduce((total, num) => total + Math.abs(num - median), 0);
};
```

### Go

> 源码：[462 Minimum Moves to Equal Array Elements II.go](./462%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/description/

func minMoves2(nums []int) int {
	sort.Ints(nums)
	k := nums[len(nums)>>1]
	ans := 0
	for _, v := range nums {
		ans += abs(v - k)
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[462 Minimum Moves to Equal Array Elements II.rs](./462%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/description/

impl Solution {
    pub fn min_moves2(mut nums: Vec<i32>) -> i32 {
        nums.sort();
        let k = nums[nums.len() / 2];
        let mut ans = 0;
        for num in nums.iter() {
            ans += (num - k).abs();
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #462](https://leetcode.cn/problems/minimum-moves-to-equal-array-elements-ii/description/) · [LeetCode #462](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/description/)。
