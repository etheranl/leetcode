# [2567. 修改两个元素的最小分数 (Minimum Score by Changing Two Elements)](https://leetcode.cn/problems/minimum-score-by-changing-two-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-score-by-changing-two-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-score-by-changing-two-elements/description/) | 源码：[JavaScript](./2567%20Minimum%20Score%20by%20Changing%20Two%20Elements.js) · [Go](./2567%20Minimum%20Score%20by%20Changing%20Two%20Elements.go) · [Rust](./2567%20Minimum%20Score%20by%20Changing%20Two%20Elements.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<ul>
	<li><code>nums</code> 的 <strong>最小</strong>&nbsp;得分是满足 <code>0 &lt;= i &lt; j &lt; nums.length</code>&nbsp;的&nbsp;<code>|nums[i]&nbsp;- nums[j]|</code>&nbsp;的最小值。</li>
	<li><code>nums</code>的 <strong>最大 </strong>得分是满足 <code>0 &lt;= i &lt; j &lt; nums.length</code>&nbsp;的&nbsp;<code>|nums[i]&nbsp;- nums[j]|</code>&nbsp;的最大值。</li>
	<li><code>nums</code>&nbsp;的分数是 <strong>最大</strong>&nbsp;得分与 <strong>最小</strong>&nbsp;得分的和。</li>
</ul>

<p>我们的目标是最小化&nbsp;<code>nums</code>&nbsp;的分数。你 <strong>最多</strong> 可以修改&nbsp;<code>nums</code>&nbsp;中&nbsp;<strong>2</strong>&nbsp;个元素的值。</p>

<p>请你返回修改&nbsp;<code>nums</code>&nbsp;中&nbsp;<strong>至多两个</strong>&nbsp;元素的值后，可以得到的 <strong>最小分数</strong>&nbsp;。</p>

<p><code>|x|</code>&nbsp;表示 <code>x</code>&nbsp;的绝对值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,4,3]
<b>输出：</b>0
<b>解释：</b>将 nums[1] 和 nums[2] 的值改为 1 ，nums 变为 [1,1,1] 。<code>|nums[i] - nums[j]|</code> 的值永远为 0 ，所以我们返回 0 + 0 = 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,4,7,8,5]
<b>输出：</b>3
<b>解释：
</b>将 nums[0] 和 nums[1] 的值变为 6 ，nums 变为 [6,6,7,8,5] 。
最小得分是 i = 0 且 j = 1 时得到的 |<code>nums[i] - nums[j]</code>| = |6 - 6| = 0 。
最大得分是 i = 3 且 j = 4 时得到的 |<code>nums[i] - nums[j]</code>| = |8 - 5| = 3 。
最大得分与最小得分之和为 3 。这是最优答案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 数组得分是“相邻差的最小值”加“最大最小之差”。可改至多两个元素。把某元素改成已有值即可让低分变成 $0$，于是得分只剩极差。
>
> 排序后，改两个数等价于丢掉两端各若干个极值。三种丢掉方式覆盖全部最优：丢掉两个最小、各丢一端、丢掉两个最大，取三种极差的最小者。

根据题意我们知道，最小得分实际上是排序数组相邻两个元素的最小差值，最大得分是排序数组首尾元素的差值。数组 $\textit{nums}$ 的分数是最小得分与最大得分的和。

因此，我们可以先对数组进行排序。由于题目允许我们修改数组中最多两个元素的值，我们可以通过修改一个数，让其跟数组中的另一个数相同，使得最小得分为 $0$，那么数组 $\textit{nums}$ 的分数实际上就是最大得分。我们可以选择进行如下修改之一：

1. 修改最小的两个数为 $\textit{nums}[2]$，那么最大得分为 $\textit{nums}[n - 1] - \textit{nums}[2]$；
1. 修改最小的一个数为 $\textit{nums}[1]$，最大的一个数为 $\textit{nums}[n - 2]$，那么最大得分为 $\textit{nums}[n - 2] - \textit{nums}[1]$；
1. 修改最大的两个数为 $\textit{nums}[n - 3]$，那么最大得分为 $\textit{nums}[n - 3] - \textit{nums}[0]$。

最后，我们返回上述三种修改的得分的最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

相似题目：

- [1509. 三次操作后最大值与最小值的最小差](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1509.Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves/README.md)

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> The score is the smallest adjacent gap plus the range. At most two values may be changed. Copying an existing value drives the low score to $0$, leaving only the range.
>
> After sorting, two edits discard extrema from the ends. The three candidates — drop the two smallest, one from each end, or the two largest — cover the optimum; take the smallest remaining range.

From the problem description, we know that the minimum score is actually the minimum difference between two adjacent elements in the sorted array, and the maximum score is the difference between the first and last elements of the sorted array. The score of the array $\textit{nums}$ is the sum of the minimum score and the maximum score.

Therefore, we can first sort the array. Since the problem allows us to modify the values of at most two elements in the array, we can modify a number to make it the same as another number in the array, making the minimum score $0$. In this case, the score of the array $\textit{nums}$ is actually the maximum score. We can choose to make one of the following modifications:

Modify the smallest two numbers to $\textit{nums}[2]$, then the maximum score is $\textit{nums}[n - 1] - \textit{nums}[2]$;
Modify the smallest number to $\textit{nums}[1]$ and the largest number to $\textit{nums}[n - 2]$, then the maximum score is $\textit{nums}[n - 2] - \textit{nums}[1]$;
Modify the largest two numbers to $\textit{nums}[n - 3]$, then the maximum score is $\textit{nums}[n - 3] - \textit{nums}[0]$.
Finally, we return the minimum score of the above three modifications.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

-[1509. Minimum Difference Between Largest and Smallest Value in Three Moves](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1509.Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["策略：修改两元素与已有数相等令最小差归 0"]
    A --> B["将数组 nums 升序排序"]
    B --> C["舍弃首尾共 2 个元素对应的三种极差"]
    C --> D["计算 删两最小、首尾各删一、删两最大 之极差"]
    D --> Z(["返回三种方案极差中的最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2567 Minimum Score by Changing Two Elements.js](./2567%20Minimum%20Score%20by%20Changing%20Two%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-score-by-changing-two-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimizeSum(nums) {
    nums.sort((x, y)=>x - y);
    const n = nums.length;
    const a = nums[n - 3] - nums[0];
    const b = nums[n - 2] - nums[1];
    const c = nums[n - 1] - nums[2];
    return Math.min(a, b, c);
}
```

### Go

> 源码：[2567 Minimum Score by Changing Two Elements.go](./2567%20Minimum%20Score%20by%20Changing%20Two%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimum-score-by-changing-two-elements/description/

func minimizeSum(nums []int) int {
	sort.Ints(nums)
	n := len(nums)
	a := nums[n-3] - nums[0]
	b := nums[n-2] - nums[1]
	c := nums[n-1] - nums[2]
	return min(a, min(b, c))
}
```

### Rust

> 源码：[2567 Minimum Score by Changing Two Elements.rs](./2567%20Minimum%20Score%20by%20Changing%20Two%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-score-by-changing-two-elements/description/

impl Solution {
    pub fn minimize_sum(mut nums: Vec<i32>) -> i32 {
        nums.sort();
        let n = nums.len();
        let a = nums[n - 3] - nums[0];
        let b = nums[n - 2] - nums[1];
        let c = nums[n - 1] - nums[2];
        a.min(b).min(c)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2567](https://leetcode.cn/problems/minimum-score-by-changing-two-elements/description/) · [LeetCode #2567](https://leetcode.com/problems/minimum-score-by-changing-two-elements/description/)。
