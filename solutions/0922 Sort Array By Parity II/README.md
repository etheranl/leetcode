# [922. 按奇偶排序数组 II (Sort Array By Parity II)](https://leetcode.cn/problems/sort-array-by-parity-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-array-by-parity-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-array-by-parity-ii/description/) | 源码：[JavaScript](./922%20Sort%20Array%20By%20Parity%20II.js) · [Go](./922%20Sort%20Array%20By%20Parity%20II.go) · [Rust](./922%20Sort%20Array%20By%20Parity%20II.rs)

## 题目描述

<p>给定一个非负整数数组&nbsp;<code>nums</code>，&nbsp;&nbsp;<code>nums</code> 中一半整数是 <strong>奇数</strong> ，一半整数是 <strong>偶数</strong> 。</p>

<p>对数组进行排序，以便当&nbsp;<code>nums[i]</code> 为奇数时，<code>i</code>&nbsp;也是 <strong>奇数</strong> ；当&nbsp;<code>nums[i]</code>&nbsp;为偶数时， <code>i</code> 也是 <strong>偶数</strong> 。</p>

<p>你可以返回 <em>任何满足上述条件的数组作为答案</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,2,5,7]
<strong>输出：</strong>[4,5,2,7]
<strong>解释：</strong>[4,7,2,5]，[2,5,4,7]，[2,7,4,5] 也会被接受。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,3]
<b>输出：</b>[2,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>nums.length</code>&nbsp;是偶数</li>
	<li><code>nums</code>&nbsp;中一半是偶数</li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>可以不使用额外空间解决问题吗？</p>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 偶数下标放偶数、奇数下标放奇数，且两种数各占一半。另开数组按奇偶分发即可，但可原地完成。 $i$ 只扫偶数下标，若该位为奇，则 $j$ 在奇数下标找一个偶数交换； $j$ 只增不减，线性完成。

我们用两个指针 $i$ 和 $j$ 分别指向偶数下标和奇数下标，初始时 $i = 0$, $j = 1$。

当 $i$ 指向偶数下标时，如果 $\textit{nums}[i]$ 是奇数，那么我们需要找到一个奇数下标 $j$，使得 $\textit{nums}[j]$ 是偶数，然后交换 $\textit{nums}[i]$ 和 $\textit{nums}[j]$。继续遍历，直到 $i$ 指向数组末尾。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}[i]$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Even indices must hold evens and odd indices odds, and the two kinds are equally many. An extra array would work, but we can swap in place. $i$ walks even indices; when that slot is odd, $j$ walks odd indices until an even is found and they swap. $j$ only increases, so the pass is linear.

We use two pointers $i$ and $j$ to point to even and odd indices, respectively. Initially, $i = 0$ and $j = 1$.

When $i$ points to an even index, if $\textit{nums}[i]$ is odd, we need to find an odd index $j$ such that $\textit{nums}[j]$ is even, and then swap $\textit{nums}[i]$ and $\textit{nums}[j]$. Continue traversing until $i$ reaches the end of the array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化偶指针 i=0, 奇指针 j=1"]
    A --> B{"i 遍历偶位且 nums[i] 为奇数?"}
    B -->|"否"| C["i += 2 继续检查下一偶位"]
    B -->|"是"| D["j += 2 直到找到偶数值 nums[j]"]
    D --> E["交换 nums[i] 与 nums[j]"]
    E --> C
    C --> Z(["遍历结束返回 nums"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[922 Sort Array By Parity II.js](./922%20Sort%20Array%20By%20Parity%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-array-by-parity-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArrayByParityII = function (nums) {
    for (let i = 0, j = 1; i < nums.length; i += 2) {
        if (nums[i] % 2) {
            while (nums[j] % 2) {
                j += 2;
            }
            [nums[i], nums[j]] = [nums[j], nums[i]];
        }
    }
    return nums;
};
```

### Go

> 源码：[922 Sort Array By Parity II.go](./922%20Sort%20Array%20By%20Parity%20II.go)

```go
// @desc see:https://leetcode.com/problems/sort-array-by-parity-ii/description/

func sortArrayByParityII(nums []int) []int {
	for i, j := 0, 1; i < len(nums); i += 2 {
		if nums[i]%2 == 1 {
			for nums[j]%2 == 1 {
				j += 2
			}
			nums[i], nums[j] = nums[j], nums[i]
		}
	}
	return nums
}
```

### Rust

> 源码：[922 Sort Array By Parity II.rs](./922%20Sort%20Array%20By%20Parity%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-array-by-parity-ii/description/

impl Solution {
    pub fn sort_array_by_parity_ii(mut nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut j = 1;
        for i in (0..n).step_by(2) {
            if nums[i] % 2 != 0 {
                while nums[j] % 2 != 0 {
                    j += 2;
                }
                nums.swap(i, j);
            }
        }
        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #922](https://leetcode.cn/problems/sort-array-by-parity-ii/description/) · [LeetCode #922](https://leetcode.com/problems/sort-array-by-parity-ii/description/)。
