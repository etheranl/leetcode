# [977. 有序数组的平方 (Squares of a Sorted Array)](https://leetcode.cn/problems/squares-of-a-sorted-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/squares-of-a-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/squares-of-a-sorted-array/description/) | 源码：[JavaScript](./977%20Squares%20of%20a%20Sorted%20Array.js) · [Go](./977%20Squares%20of%20a%20Sorted%20Array.go) · [Rust](./977%20Squares%20of%20a%20Sorted%20Array.rs)

## 题目描述

<p>给你一个按 <strong>非递减顺序</strong> 排序的整数数组 <code>nums</code>，返回 <strong>每个数字的平方</strong> 组成的新数组，要求也按 <strong>非递减顺序</strong> 排序。</p>

<ul>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [-4,-1,0,3,10]
<strong>输出：</strong>[0,1,9,16,100]
<strong>解释：</strong>平方后，数组变为 [16,1,0,9,100]
排序后，数组变为 [0,1,9,16,100]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [-7,-3,2,3,11]
<strong>输出：</strong>[4,9,9,49,121]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code><span>1 &lt;= nums.length &lt;= </span>10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums</code> 已按 <strong>非递减顺序</strong> 排序</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>请你设计时间复杂度为 <code>O(n)</code> 的算法解决本问题</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 有序数组含负数，平方后应重新有序。逐个平方再排序为 $O(n \log n)$。平方后两端较大、中间较小，左右指针取平方较大者从后往前填（或先写入再反转），线性完成。

由于数组 $\textit{nums}$ 已经按照非递减顺序排好序，所以数组中负数的平方值是递减的，正数的平方值是递增的。我们可以使用双指针，分别指向数组的两端，每次比较两个指针指向的元素的平方值，将较大的平方值放入结果数组的末尾。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A sorted array may contain negatives, so the squares must be reordered. Squaring then sorting is $O(n \log n)$. After squaring, the ends are large and the middle is small, so two pointers pick the larger square and write from the back (or append then reverse), in linear time.

Since the array $\textit{nums}$ is already sorted in non-decreasing order, the square values of the negative numbers in the array are decreasing, and the square values of the positive numbers are increasing. We can use two pointers, each pointing to the ends of the array. Each time we compare the square values of the elements pointed to by the two pointers, we put the larger square value at the end of the result array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非递减数组 nums"]) --> A["初始化指针 i=0, j=n-1 与写指针 k=n-1"]
    A --> B{"i ≤ j?"}
    B -->|"否"| Z(["返回结果数组 ans"])
    B -->|"是"| C{"nums[i]^2 大于 nums[j]^2?"}
    C -->|"是"| D["ans[k--] = nums[i]^2 且 i++"]
    C -->|"否"| E["ans[k--] = nums[j]^2 且 j--"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[977 Squares of a Sorted Array.js](./977%20Squares%20of%20a%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/squares-of-a-sorted-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function (nums) {
    const n = nums.length;
    const ans = Array(n).fill(0);
    for (let i = 0, j = n - 1, k = n - 1; i <= j; --k) {
        const [a, b] = [nums[i] * nums[i], nums[j] * nums[j]];
        if (a > b) {
            ans[k] = a;
            ++i;
        } else {
            ans[k] = b;
            --j;
        }
    }
    return ans;
};
```

### Go

> 源码：[977 Squares of a Sorted Array.go](./977%20Squares%20of%20a%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/squares-of-a-sorted-array/description/

func sortedSquares(nums []int) []int {
	n := len(nums)
	ans := make([]int, n)
	for i, j, k := 0, n-1, n-1; i <= j; k-- {
		a := nums[i] * nums[i]
		b := nums[j] * nums[j]
		if a > b {
			ans[k] = a
			i++
		} else {
			ans[k] = b
			j--
		}
	}
	return ans
}
```

### Rust

> 源码：[977 Squares of a Sorted Array.rs](./977%20Squares%20of%20a%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/squares-of-a-sorted-array/description/

impl Solution {
    pub fn sorted_squares(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut ans = vec![0; n];
        let (mut i, mut j) = (0, n - 1);
        for k in (0..n).rev() {
            let a = nums[i] * nums[i];
            let b = nums[j] * nums[j];
            if a > b {
                ans[k] = a;
                i += 1;
            } else {
                ans[k] = b;
                j -= 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #977](https://leetcode.cn/problems/squares-of-a-sorted-array/description/) · [LeetCode #977](https://leetcode.com/problems/squares-of-a-sorted-array/description/)。
