# [287. 寻找重复数 (Find the Duplicate Number)](https://leetcode.cn/problems/find-the-duplicate-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`双指针`、`二分查找`、`Floyd 判圈算法`、`抽屉原理`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-duplicate-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-duplicate-number/description/) | 源码：[JavaScript](./287%20Find%20the%20Duplicate%20Number.js) · [Go](./287%20Find%20the%20Duplicate%20Number.go) · [Rust](./287%20Find%20the%20Duplicate%20Number.rs)

## 题目描述

<p>给定一个包含&nbsp;<code>n + 1</code> 个整数的数组&nbsp;<code>nums</code> ，其数字都在&nbsp;<code>[1, n]</code>&nbsp;范围内（包括 <code>1</code> 和 <code>n</code>），可知至少存在一个重复的整数。</p>

<p>假设 <code>nums</code> 只有 <strong>一个重复的整数</strong> ，返回&nbsp;<strong>这个重复的数</strong> 。</p>

<p>你设计的解决方案必须 <strong>不修改</strong> 数组 <code>nums</code> 且只用常量级 <code>O(1)</code> 的额外空间。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,4,2,2]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,1,3,4,2]
<strong>输出：</strong>3
</pre>

<p><strong>示例 3 :</strong></p>

<pre>
<strong>输入：</strong>nums = [3,3,3,3,3]
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>nums.length == n + 1</code></li>
	<li><code>1 &lt;= nums[i] &lt;= n</code></li>
	<li><code>nums</code> 中 <strong>只有一个整数</strong> 出现 <strong>两次或多次</strong> ，其余整数均只出现 <strong>一次</strong></li>
</ul>

<p>&nbsp;</p>

<p><b>进阶：</b></p>

<ul>
	<li>如何证明 <code>nums</code> 中至少存在一个重复的数字?</li>
	<li>你可以设计一个线性级时间复杂度 <code>O(n)</code> 的解决方案吗？</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 不能改数组且只用常数空间，排序或哈希都不符合。抽屉原理： $[1,x]$ 中若出现次数大于 $x$，则重复值落在该段。
>
> 对值域二分，统计 $\le \textit{mid}$ 的个数，大于 $\textit{mid}$ 则答案在左侧，否则在右侧。

我们可以发现，如果 $[1,..x]$ 中的数字个数大于 $x$，那么重复的数字一定在 $[1,..x]$ 中，否则重复的数字一定在 $[x+1,..n]$ 中。

因此，我们可以二分枚举 $x$，每次判断 $[1,..x]$ 中的数字个数是否大于 $x$，从而确定重复的数字在哪个区间中，进而缩小区间范围，直到找到重复的数字。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> We cannot mutate the array or use a hash table. By pigeonhole, if more than $x$ values lie in $[1,x]$, the duplicate is there.
>
> Binary-search the value range: count how many entries are $\le \textit{mid}$; if that count exceeds $\textit{mid}$, search the left half, otherwise the right.

We can observe that if the number of elements in $[1,..x]$ is greater than $x$, then the duplicate number must be in $[1,..x]$, otherwise the duplicate number must be in $[x+1,..n]$.

Therefore, we can use binary search to find $x$, and check whether the number of elements in $[1,..x]$ is greater than $x$ at each iteration. This way, we can determine which interval the duplicate number is in, and narrow down the search range until we find the duplicate number.

The time complexity is $O(n \log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n+1 的 nums"]) --> A["设置值域二分区间 lo = 1, hi = n"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回重复数 lo"])
    B -->|"是"| C["取 mid = (lo + hi) / 2 并统计 ≤ mid 的元素数 cnt"]
    C --> D{"cnt 大于 mid?"}
    D -->|"是"| E["重复数在左半值域, 令 hi = mid"]
    D -->|"否"| F["重复数在右半值域, 令 lo = mid + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[287 Find the Duplicate Number.js](./287%20Find%20the%20Duplicate%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-duplicate-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function (nums) {
  let slow = nums[0], fast = nums[nums[0]];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[nums[fast]];
  }
  slow = 0;
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
};
```

### Go

> 源码：[287 Find the Duplicate Number.go](./287%20Find%20the%20Duplicate%20Number.go)

```go
// @desc see:https://leetcode.com/problems/find-the-duplicate-number/description/

func findDuplicate(nums []int) int {
	return sort.Search(len(nums), func(x int) bool {
		cnt := 0
		for _, v := range nums {
			if v <= x {
				cnt++
			}
		}
		return cnt > x
	})
}
```

### Rust

> 源码：[287 Find the Duplicate Number.rs](./287%20Find%20the%20Duplicate%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-duplicate-number/description/

impl Solution {
    #[allow(dead_code)]
    pub fn find_duplicate(nums: Vec<i32>) -> i32 {
        let mut left = 0;
        let mut right = nums.len() - 1;

        while left < right {
            let mid = (left + right) >> 1;
            let cnt = nums.iter().filter(|x| **x <= (mid as i32)).count();
            if cnt > mid {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        left as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #287](https://leetcode.cn/problems/find-the-duplicate-number/description/) · [LeetCode #287](https://leetcode.com/problems/find-the-duplicate-number/description/)。
