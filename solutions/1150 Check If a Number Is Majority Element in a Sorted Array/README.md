# [1150. 检查一个数是否在数组中占绝大多数 (Check If a Number Is Majority Element in a Sorted Array) 🔒](https://leetcode.cn/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/) | 源码：[JavaScript](./1150%20Check%20If%20a%20Number%20Is%20Majority%20Element%20in%20a%20Sorted%20Array.js) · [Go](./1150%20Check%20If%20a%20Number%20Is%20Majority%20Element%20in%20a%20Sorted%20Array.go) · [Rust](./1150%20Check%20If%20a%20Number%20Is%20Majority%20Element%20in%20a%20Sorted%20Array.rs)

## 题目描述

<p>给出一个按 <strong>非递减</strong> 顺序排列的数组 <code>nums</code>，和一个目标数值 <code>target</code>。假如数组 <code>nums</code> 中绝大多数元素的数值都等于 <code>target</code>，则返回 <code>True</code>，否则请返回 <code>False</code>。</p>

<p>所谓占绝大多数，是指在长度为 <code>N</code> 的数组中出现必须<strong> 超过 <code>N/2</code></strong> <strong>次</strong>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,5,5,5,5,5,6,6], target = 5
<strong>输出：</strong>true
<strong>解释：</strong>
数字 5 出现了 5 次，而数组的长度为 9。
所以，5 在数组中占绝大多数，因为 5 次 > 9/2。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,100,101,101], target = 101
<strong>输出：</strong>false
<strong>解释：</strong>
数字 101 出现了 2 次，而数组的长度是 4。
所以，101 <strong>不是 </strong>数组占绝大多数的元素，因为 2 次 = 4/2。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 1000</code></li>
	<li><code>1 <= nums[i] <= 10^9</code></li>
	<li><code>1 <= target <= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 有序数组中 $\textit{target}$ 的出现次数等于其左右边界之差。两次二分分别得第一个 $\ge \textit{target}$ 与第一个 $>\textit{target}$ 的下标，差大于 $n/2$ 则为多数元素。线性计数在 $n$ 较大时没有必要。

我们注意到，数组 $\textit{nums}$ 中的元素是非递减的，也就是说，数组 $\textit{nums}$ 中的元素单调递增。因此，我们可以使用二分查找的方法，找到数组 $\textit{nums}$ 中第一个大于等于 $\textit{target}$ 的元素的下标 $\textit{left}$，以及第一个大于 $\textit{target}$ 的元素的下标 $\textit{right}$。如果 $\textit{right} - \textit{left} > \frac{n}{2}$，则说明数组 $\textit{nums}$ 中的元素 $\textit{target}$ 出现的次数超过了数组长度的一半，因此返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> In a sorted array the count of $\textit{target}$ is the gap between its left and right bounds. Two binary searches find the first $\ge \textit{target}$ and the first $>\textit{target}$; the gap exceeds $n/2$ iff $\textit{target}$ is a majority. A linear count is unnecessary for large $n$.

We notice that the elements in the array $\textit{nums}$ are non-decreasing, that is, the elements in the array $\textit{nums}$ are monotonically increasing. Therefore, we can use the method of binary search to find the index $\textit{left}$ of the first element in the array $\textit{nums}$ that is greater than or equal to $\textit{target}$, and the index $\textit{right}$ of the first element in the array $\textit{nums}$ that is greater than $\textit{target}$. If $\textit{right} - \textit{left} > \frac{n}{2}$, it means that the number of occurrences of the element $\textit{target}$ in the array $\textit{nums}$ exceeds half of the length of the array, so return $\textit{true}$, otherwise return $\textit{false}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非递减数组 nums 与 target"]) --> A["二分查找首个 ≥ target 的下标 left"]
    A --> B["二分查找首个 ≥ target + 1 的下标 right"]
    B --> C["计算 target 出现次数 right - left"]
    C --> D{"right - left 大于 nums.length / 2?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1150 Check If a Number Is Majority Element in a Sorted Array.js](./1150%20Check%20If%20a%20Number%20Is%20Majority%20Element%20in%20a%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/
 */

function isMajorityElement(nums, target) {
    const search = (x)=>{
        let left = 0;
        let right = nums.length;
        while(left < right){
            const mid = left + right >> 1;
            if (nums[mid] >= x) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        return left;
    };
    const left = search(target);
    const right = search(target + 1);
    return right - left > nums.length >> 1;
}
```

### Go

> 源码：[1150 Check If a Number Is Majority Element in a Sorted Array.go](./1150%20Check%20If%20a%20Number%20Is%20Majority%20Element%20in%20a%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/

func isMajorityElement(nums []int, target int) bool {
	left := sort.SearchInts(nums, target)
	right := sort.SearchInts(nums, target+1)
	return right-left > len(nums)/2
}
```

### Rust

> 源码：[1150 Check If a Number Is Majority Element in a Sorted Array.rs](./1150%20Check%20If%20a%20Number%20Is%20Majority%20Element%20in%20a%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/

impl Solution {
    pub fn is_majority_element(nums: Vec<i32>, target: i32) -> bool {
        let mut first: Option<usize> = None;
        let mut last: Option<usize> = None;
        let n = nums.len();
        for i in 0..n {
            if nums[i] == target {
                if first.is_none() {
                    first = Some(i);
                }
                last = Some(i);
            }
        }
        if let Some(first) = first {
            last.unwrap() - first + 1 > n / 2
        } else {
            false
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1150](https://leetcode.cn/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/) · [LeetCode #1150](https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/)。
