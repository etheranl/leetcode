# [324. 摆动排序 II (Wiggle Sort II)](https://leetcode.cn/problems/wiggle-sort-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`分治`、`快速选择`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/wiggle-sort-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/wiggle-sort-ii/description/) | 源码：[JavaScript](./324%20Wiggle%20Sort%20II.js) · [Go](./324%20Wiggle%20Sort%20II.go) · [Rust](./324%20Wiggle%20Sort%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，将它重新排列成 <code>nums[0] < nums[1] > nums[2] < nums[3]...</code> 的顺序。</p>

<p>你可以假设所有输入数组都可以得到满足题目要求的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5,1,1,6,4]
<strong>输出：</strong>[1,6,1,5,1,4]
<strong>解释：</strong>[1,4,1,5,1,6] 同样是符合题目要求的结果，可以被判题程序接受。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,2,2,3,1]
<strong>输出：</strong>[2,3,1,3,1,2]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 5 * 10<sup>4</sup></code></li>
	<li><code>0 <= nums[i] <= 5000</code></li>
	<li>题目数据保证，对于给定的输入 <code>nums</code> ，总能产生满足题目要求的结果</li>
</ul>

<p> </p>

<p><strong>进阶：</strong>你能用 O(n) 时间复杂度和 / 或原地 O(1) 额外空间来实现吗？</p>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 要求 $\textit{nums}[0]<\textit{nums}[1]>\textit{nums}[2]<\cdots$，且原数组无此序。就地重排即可，不必稳定。
>
> 排序后从中位数向前取小的放偶数位、从末尾向前取大的放奇数位，可避免相邻相等。中位数与最大值反向填充，使相等元素被隔开。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need $\textit{nums}[0]<\textit{nums}[1]>\textit{nums}[2]<\cdots$ and may reorder in place.
>
> Sort, then fill even indices from the median downward and odd indices from the end downward. Reversed halves keep equal values from sitting next to each other.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["复制并升序排列为 sorted"]
    A --> B["设置双指针: small 指向左半末尾, large 指向总末尾"]
    B --> C["遍历下标 i = 0..n-1"]
    C --> D{"i 为偶数?"}
    D -->|"是"| E["nums[i] = sorted[small--]"]
    D -->|"否"| F["nums[i] = sorted[large--]"]
    E --> C
    F --> C
    C -->|"填完"| Z(["完成原地摆动重排"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[324 Wiggle Sort II.js](./324%20Wiggle%20Sort%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/wiggle-sort-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var wiggleSort = function (nums) {
  const sorted = nums.slice().sort((a, b) => a - b), n = nums.length;
  let small = (n - 1) >> 1, large = n - 1;
  for (let i = 0; i < n; i++) nums[i] = i % 2 === 0 ? sorted[small--] : sorted[large--];
};
```

### Go

> 源码：[324 Wiggle Sort II.go](./324%20Wiggle%20Sort%20II.go)

```go
// @desc see:https://leetcode.com/problems/wiggle-sort-ii/description/

func wiggleSort(nums []int) {
	n := len(nums)
	arr := make([]int, n)
	copy(arr, nums)
	sort.Ints(arr)
	i, j := (n-1)>>1, n-1
	for k := 0; k < n; k++ {
		if k%2 == 0 {
			nums[k] = arr[i]
			i--
		} else {
			nums[k] = arr[j]
			j--
		}
	}
}
```

### Rust

> 源码：[324 Wiggle Sort II.rs](./324%20Wiggle%20Sort%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/wiggle-sort-ii/description/

impl Solution {
    pub fn wiggle_sort(nums: &mut Vec<i32>) {
        let n = nums.len();
        let mut arr = nums.clone();
        arr.sort_unstable();
        let mid = (n - 1) >> 1;
        for (k, slot) in nums.iter_mut().enumerate() {
            if k % 2 == 0 {
                *slot = arr[mid - k / 2];
            } else {
                *slot = arr[n - 1 - k / 2];
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #324](https://leetcode.cn/problems/wiggle-sort-ii/description/) · [LeetCode #324](https://leetcode.com/problems/wiggle-sort-ii/description/)。
