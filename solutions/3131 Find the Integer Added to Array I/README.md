# [3131. 找出与数组相加的整数 I (Find the Integer Added to Array I)](https://leetcode.cn/problems/find-the-integer-added-to-array-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-integer-added-to-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-integer-added-to-array-i/description/) | 源码：[JavaScript](./3131%20Find%20the%20Integer%20Added%20to%20Array%20I.js) · [Go](./3131%20Find%20the%20Integer%20Added%20to%20Array%20I.go) · [Rust](./3131%20Find%20the%20Integer%20Added%20to%20Array%20I.rs)

## 题目描述

<p>给你两个长度相等的数组 <code>nums1</code> 和 <code>nums2</code>。</p>

<p>数组 <code>nums1</code> 中的每个元素都与变量 <code>x</code> 所表示的整数相加。如果 <code>x</code> 为负数，则表现为元素值的减少。</p>

<p>在与 <code>x</code> 相加后，<code>nums1</code> 和 <code>nums2</code> <strong>相等</strong> 。当两个数组中包含相同的整数，并且这些整数出现的频次相同时，两个数组 <strong>相等</strong> 。</p>

<p>返回整数 <code>x</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
">nums1 = [2,6,4], nums2 = [9,7,5]</span></p>

<p><strong>输出：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
">3</span></p>

<p><strong>解释：</strong></p>

<p>与 3 相加后，<code>nums1</code> 和 <code>nums2</code> 相等。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
">nums1 = [10], nums2 = [5]</span></p>

<p><strong>输出：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
">-5</span></p>

<p><strong>解释：</strong></p>

<p>与 <code>-5</code> 相加后，<code>nums1</code> 和 <code>nums2</code> 相等。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
">nums1 = [1,1,1,1], nums2 = [1,1,1,1]</span></p>

<p><strong>输出：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
">0</span></p>

<p><strong>解释：</strong></p>

<p>与 0 相加后，<code>nums1</code> 和 <code>nums2</code> 相等。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length == nums2.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 1000</code></li>
	<li>测试用例以这样的方式生成：存在一个整数 <code>x</code>，使得 <code>nums1</code> 中的每个元素都与 <code>x</code> 相加后，<code>nums1</code> 与 <code>nums2</code> 相等。</li>
</ul>

## 解题思路（中文）

### 方法一：求最小值差

> **思考**
>
> $\textit{nums2}$ 由 $\textit{nums1}$ 每个元素加同一整数得到。若匹配全部排列再求差，需要排序或哈希。
>
> 加法不改变相对次序，两个数组的最小值之差就是这个整数。
>
> 因此返回 $\min(\textit{nums2})-\min(\textit{nums1})$。一次求最小即可。

我们可以分别求出两个数组的最小值，然后返回两个最小值的差值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Calculate Minimum Difference

> **Thinking**
>
> $\textit{nums2}$ is $\textit{nums1}$ after adding one common integer. Matching permutations to recover the shift needs a sort or a map.
>
> A uniform add does not change which elements are smallest, so the shift equals the difference of minima.
>
> Return $\min(\textit{nums2})-\min(\textit{nums1})$ after a linear scan.

We can find the minimum value of each array, then return the difference between the two minimum values.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["整体平移不改变最小元素顺序"]
    A --> B["扫描求 nums1 的最小值 mn1"]
    B --> C["扫描求 nums2 的最小值 mn2"]
    C --> D["计算差值 x = mn2 - mn1"]
    D --> Z(["返回整数 x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3131 Find the Integer Added to Array I.js](./3131%20Find%20the%20Integer%20Added%20to%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-i/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function addedInteger(nums1, nums2) {
    return Math.min(...nums2) - Math.min(...nums1);
}
```

### Go

> 源码：[3131 Find the Integer Added to Array I.go](./3131%20Find%20the%20Integer%20Added%20to%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-i/description/

func addedInteger(nums1 []int, nums2 []int) int {
	return slices.Min(nums2) - slices.Min(nums1)
}
```

### Rust

> 源码：[3131 Find the Integer Added to Array I.rs](./3131%20Find%20the%20Integer%20Added%20to%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-i/description/

impl Solution {
    pub fn added_integer(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        fn min(nums: &[i32]) -> i32 {
            nums.iter().copied().fold(i32::MAX, i32::min)
        }

        min(&nums2) - min(&nums1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3131](https://leetcode.cn/problems/find-the-integer-added-to-array-i/description/) · [LeetCode #3131](https://leetcode.com/problems/find-the-integer-added-to-array-i/description/)。
