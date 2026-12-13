# [2540. 最小公共值 (Minimum Common Value)](https://leetcode.cn/problems/minimum-common-value/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-common-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-common-value/description/) | 源码：[JavaScript](./2540%20Minimum%20Common%20Value.js) · [Go](./2540%20Minimum%20Common%20Value.go) · [Rust](./2540%20Minimum%20Common%20Value.rs)

## 题目描述

<p>给你两个整数数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;，它们已经按非降序排序，请你返回两个数组的 <strong>最小公共整数</strong>&nbsp;。如果两个数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;没有公共整数，请你返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>如果一个整数在两个数组中都 <strong>至少出现一次</strong>&nbsp;，那么这个整数是数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;<strong>公共</strong>&nbsp;的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums1 = [1,2,3], nums2 = [2,4]
<b>输出：</b>2
<b>解释：</b>两个数组的最小公共元素是 2 ，所以我们返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums1 = [1,2,3,6], nums2 = [2,3,4,5]
<b>输出：</b>2
<b>解释：</b>两个数组中的公共元素是 2 和 3 ，2 是较小值，所以返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[j] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;都是 <strong>非降序</strong>&nbsp;的。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 两数组均已升序且各自无重复，求最小的公共元素。把一侧放入集合再扫描另一侧，额外占用线性空间。
>
> 双指针同时前进：相等即当前值为最小公共元；较小一侧右移。至多各走一遍，空间常数。

遍历两个数组，如果两个指针指向的元素相等，则返回该元素；如果两个指针指向的元素不相等，则将指向较小元素的指针右移一位，直到找到相等的元素或者遍历完数组。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是两个数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Both arrays are strictly increasing; we want the smallest common value. Putting one side in a set uses linear extra space.
>
> Advance two pointers together: equality yields the minimum common value; otherwise move the side with the smaller head. Each array is scanned at most once.

Traverse the two arrays. If the elements pointed to by the two pointers are equal, return that element. If the elements pointed to by the two pointers are not equal, move the pointer pointing to the smaller element to the right by one bit until an equal element is found or the array is traversed.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the two arrays respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序数组 nums1 与 nums2"]) --> A["初始化双指针 i=0，j=0"]
    A --> B{"i 与 j 均未越界?"}
    B -->|"否"| Z1(["无公共元素，返回 -1"])
    B -->|"是"| C{"nums1[i] 等于 nums2[j]?"}
    C -->|"是"| Z2(["返回最小公共值 nums1[i]"])
    C -->|"否"| D{"nums1[i] 小于 nums2[j]?"}
    D -->|"是"| E["左指针 i 右移一位"]
    D -->|"否"| F["右指针 j 右移一位"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2540 Minimum Common Value.js](./2540%20Minimum%20Common%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-common-value/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function getCommon(nums1, nums2) {
    const m = nums1.length;
    const n = nums2.length;
    let i = 0;
    let j = 0;
    while(i < m && j < n){
        if (nums1[i] === nums2[j]) {
            return nums1[i];
        }
        if (nums1[i] < nums2[j]) {
            i++;
        } else {
            j++;
        }
    }
    return -1;
}
```

### Go

> 源码：[2540 Minimum Common Value.go](./2540%20Minimum%20Common%20Value.go)

```go
// @desc see:https://leetcode.com/problems/minimum-common-value/description/

func getCommon(nums1 []int, nums2 []int) int {
	m, n := len(nums1), len(nums2)
	for i, j := 0, 0; i < m && j < n; {
		if nums1[i] == nums2[j] {
			return nums1[i]
		}
		if nums1[i] < nums2[j] {
			i++
		} else {
			j++
		}
	}
	return -1
}
```

### Rust

> 源码：[2540 Minimum Common Value.rs](./2540%20Minimum%20Common%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-common-value/description/

impl Solution {
    pub fn get_common(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let m = nums1.len();
        let n = nums2.len();
        let mut i = 0;
        let mut j = 0;
        while i < m && j < n {
            if nums1[i] == nums2[j] {
                return nums1[i];
            }
            if nums1[i] < nums2[j] {
                i += 1;
            } else {
                j += 1;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2540](https://leetcode.cn/problems/minimum-common-value/description/) · [LeetCode #2540](https://leetcode.com/problems/minimum-common-value/description/)。
