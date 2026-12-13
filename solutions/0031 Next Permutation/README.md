# [31. 下一个排列 (Next Permutation)](https://leetcode.cn/problems/next-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/next-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-permutation/description/) | 源码：[JavaScript](./31%20Next%20Permutation.js) · [Go](./31%20Next%20Permutation.go) · [Rust](./31%20Next%20Permutation.rs)

## 题目描述

<p>整数数组的一个 <strong>排列</strong>&nbsp; 就是将其所有成员以序列或线性顺序排列。</p>

<ul>
	<li>例如，<code>arr = [1, 2, 3]</code> ，以下这些都可以视作 <code>arr</code> 的排列：<code>[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]</code> 。</li>
</ul>

<p>整数数组的 <strong>下一个排列</strong> 是指其整数的下一个字典序更大的排列。更正式地，如果数组的所有排列根据其字典顺序从小到大排列在一个容器中，那么数组的 <strong>下一个排列</strong> 就是在这个有序容器中排在它后面的那个排列。如果不存在下一个更大的排列，那么这个数组必须重排为字典序最小的排列（即，其元素按升序排列）。</p>

<ul>
	<li><code>arr = [1, 2, 3]</code> 的下一个排列是 <code>[1, 3, 2]</code> 。</li>
	<li><code>arr = [2, 3, 1]</code> 的下一个排列是 <code>[3, 1, 2]</code> 。</li>
	<li><code>arr = [3, 2, 1]</code> 的下一个排列是 <code>[1, 2, 3]</code> ，因为 <code>[3, 2, 1]</code> 不存在一个字典序更大的排列。</li>
</ul>

<p>给你一个整数数组 <code>nums</code> ，找出 <code>nums</code> 的下一个排列。</p>

<p>必须<strong><a href="https://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95" target="_blank"> 原地 </a></strong>修改，只允许使用额外常数空间。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>[1,3,2]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,1]
<strong>输出：</strong>[1,2,3]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,5]
<strong>输出：</strong>[1,5,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：两次遍历

> **思考**
>
> 若生成全部排列再取当前序列的后继，时间复杂度为 $O(n!)$。 $n \le 100$，无法通过，且题目要求原地修改、仅使用常数额外空间。
>
> 我们并不需要全集，只需字典序中紧邻的下一个。下一个排列必须严格大于当前序列，且改动应尽量靠右、幅度尽量小。
>
> 注意到，最长降序后缀已经是该段能排出的最大形态；它左侧的 $\textit{nums}[i]$ 才是需要抬高的枢轴。后缀里刚好比 $\textit{nums}[i]$ 大的数位于最右侧，交换后再将后缀翻成升序，改动便落在最右边。若整段均为降序，则不存在更大的排列，反转即回到最小排列。

我们先从后往前遍历数组 $\textit{nums}$，找到第一个满足 $\textit{nums}[i] \lt \textit{nums}[i + 1]$ 的位置 $i$，那么 $\textit{nums}[i]$ 就是我们需要交换的元素，而 $\textit{nums}[i + 1]$ 到 $\textit{nums}[n - 1]$ 的元素是一个降序序列。

接下来，我们再从后往前遍历数组 $\textit{nums}$，找到第一个满足 $\textit{nums}[j] \gt \textit{nums}[i]$ 的位置 $j$，然后我们交换 $\textit{nums}[i]$ 和 $\textit{nums}[j]$。最后，我们将 $\textit{nums}[i + 1]$ 到 $\textit{nums}[n - 1]$ 的元素反转，即可得到下一个排列。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Two traversals

> **Thinking**
>
> The first idea is to generate every permutation and take the one after the current sequence. Correct, but $n!$ is impossible at $n \le 100$, and the problem requires an in-place, constant-extra-space update.
>
> We do not need the full set, only the next sequence in lexicographic order: strictly larger, changing as far right as possible, and by the smallest amount.
>
> The longest non-increasing suffix is already the largest arrangement of that tail; the element just before it, $\textit{nums}[i]$, is the pivot we must raise. The smallest larger replacement sits at the right end of that suffix. After the swap, reverse the suffix so it becomes increasing. If the whole array is non-increasing, no larger permutation exists and we reverse everything.

We first traverse the array from back to front and find the first position $i$ where $\textit{nums}[i] \lt \textit{nums}[i + 1]$.

Then traverse the array from back to front again and find the first position $j$ where $\textit{nums}[j] \gt \textit{nums}[i]$. Swap $\textit{nums}[i]$ and $\textit{nums}[j]$, and then reverse the elements from $\textit{nums}[i + 1]$ to $\textit{nums}[n - 1]$, the next permutation can be obtained.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从右向左找首个升序枢轴 nums[i] 小于 nums[i+1]"]
    A --> B{"找到有效枢轴 i ≥ 0?"}
    B -->|"是"| C["从右向左找首个大于 nums[i] 的元素并交换"]
    C --> D["将 i+1 至末尾的降序后缀翻转为升序"]
    B -->|"否"| D
    D --> Z(["原地完成并返回下一个排列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[31 Next Permutation.js](./31%20Next%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-permutation/description/
 */

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var nextPermutation = function (nums) {
  let i = nums.length - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    let j = nums.length - 1;
    while (nums[j] <= nums[i]) j--;
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  for (let l = i + 1, r = nums.length - 1; l < r; l++, r--) [nums[l], nums[r]] = [nums[r], nums[l]];
};
```

### Go

> 源码：[31 Next Permutation.go](./31%20Next%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/next-permutation/description/

func nextPermutation(nums []int) {
	n := len(nums)
	i := n - 2
	for ; i >= 0 && nums[i] >= nums[i+1]; i-- {
	}
	if i >= 0 {
		for j := n - 1; j > i; j-- {
			if nums[j] > nums[i] {
				nums[i], nums[j] = nums[j], nums[i]
				break
			}
		}
	}
	for j, k := i+1, n-1; j < k; j, k = j+1, k-1 {
		nums[j], nums[k] = nums[k], nums[j]
	}
}
```

### Rust

> 源码：[31 Next Permutation.rs](./31%20Next%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/next-permutation/description/

impl Solution {
    pub fn next_permutation(nums: &mut Vec<i32>) {
        let n = nums.len();
        let mut i = n;
        while i > 1 && nums[i - 2] >= nums[i - 1] {
            i -= 1;
        }
        // nums[i-1..] is the longest non-increasing suffix; pivot is nums[i-1]
        if i > 1 {
            let pivot = i - 2;
            let mut j = n - 1;
            while nums[j] <= nums[pivot] {
                j -= 1;
            }
            nums.swap(pivot, j);
        }
        nums[i - 1..].reverse();
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #31](https://leetcode.cn/problems/next-permutation/description/) · [LeetCode #31](https://leetcode.com/problems/next-permutation/description/)。
