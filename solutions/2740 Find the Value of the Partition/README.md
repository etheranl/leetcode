# [2740. 找出分区值 (Find the Value of the Partition)](https://leetcode.cn/problems/find-the-value-of-the-partition/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-value-of-the-partition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-value-of-the-partition/description/) | 源码：[JavaScript](./2740%20Find%20the%20Value%20of%20the%20Partition.js) · [Go](./2740%20Find%20the%20Value%20of%20the%20Partition.go) · [Rust](./2740%20Find%20the%20Value%20of%20the%20Partition.rs)

## 题目描述

<p>给你一个 <strong>正</strong> 整数数组 <code>nums</code> 。</p>

<p>将 <code>nums</code> 分成两个数组：<code>nums1</code> 和 <code>nums2</code> ，并满足下述条件：</p>

<ul>
	<li>数组 <code>nums</code> 中的每个元素都属于数组 <code>nums1</code> 或数组 <code>nums2</code> 。</li>
	<li>两个数组都 <strong>非空</strong> 。</li>
	<li>分区值 <strong>最小</strong> 。</li>
</ul>

<p>分区值的计算方法是 <code>|max(nums1) - min(nums2)|</code> 。</p>

<p>其中，<code>max(nums1)</code> 表示数组 <code>nums1</code> 中的最大元素，<code>min(nums2)</code> 表示数组 <code>nums2</code> 中的最小元素。</p>

<p>返回表示分区值的整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,2,4]
<strong>输出：</strong>1
<strong>解释：</strong>可以将数组 nums 分成 nums1 = [1,2] 和 nums2 = [3,4] 。
- 数组 nums1 的最大值等于 2 。
- 数组 nums2 的最小值等于 3 。
分区值等于 |2 - 3| = 1 。
可以证明 1 是所有分区方案的最小值。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [100,1,10]
<strong>输出：</strong>9
<strong>解释：</strong>可以将数组 nums 分成 nums1 = [10] 和 nums2 = [100,1] 。 
- 数组 nums1 的最大值等于 10 。 
- 数组 nums2 的最小值等于 1 。 
分区值等于 |10 - 1| = 9 。 
可以证明 9 是所有分区方案的最小值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 把数组分成两段非空，最小化两段最大值之差。段内顺序无关，真正起作用的是全局最大与次大如何分到两侧。
>
> 排序后相邻两数就是可能成为「左段最大与右段最小」的分界，分区值等于它们的差。取相邻差的最小即可。

题目要求分区值最小，那么我们可以将数组排序，然后取相邻两个数的差值的最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Split the array into two nonempty groups and minimize the difference of their maxima. Order inside a group does not matter; only how the global extremes are separated does.
>
> After sorting, every adjacent pair is a candidate cut between the left maximum and the right minimum, and the partition value is their difference. The answer is the minimum adjacent gap.

The problem requires us to minimize the partition value. Therefore, we can sort the array and then take the minimum difference between two adjacent numbers.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["对 nums 进行升序排序"]
    A --> B["初始化 ans = 无穷大，遍历下标 i = 1..n-1"]
    B --> C["计算相邻差值 nums[i] - nums[i - 1]"]
    C --> D["更新 ans = min(ans, 差值)"]
    D --> E{"是否遍历完数组?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最小分区值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2740 Find the Value of the Partition.js](./2740%20Find%20the%20Value%20of%20the%20Partition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-value-of-the-partition/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findValueOfPartition(nums) {
    nums.sort((a, b)=>a - b);
    let ans = Infinity;
    for(let i = 1; i < nums.length; ++i){
        ans = Math.min(ans, Math.abs(nums[i] - nums[i - 1]));
    }
    return ans;
}
```

### Go

> 源码：[2740 Find the Value of the Partition.go](./2740%20Find%20the%20Value%20of%20the%20Partition.go)

```go
// @desc see:https://leetcode.com/problems/find-the-value-of-the-partition/description/

func findValueOfPartition(nums []int) int {
	sort.Ints(nums)
	ans := 1 << 30
	for i, x := range nums[1:] {
		ans = min(ans, x-nums[i])
	}
	return ans
}
```

### Rust

> 源码：[2740 Find the Value of the Partition.rs](./2740%20Find%20the%20Value%20of%20the%20Partition.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-value-of-the-partition/description/

impl Solution {
    pub fn find_value_of_partition(mut nums: Vec<i32>) -> i32 {
        nums.sort();
        let mut ans = i32::MAX;
        for i in 1..nums.len() {
            ans = ans.min(nums[i] - nums[i - 1]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2740](https://leetcode.cn/problems/find-the-value-of-the-partition/description/) · [LeetCode #2740](https://leetcode.com/problems/find-the-value-of-the-partition/description/)。
