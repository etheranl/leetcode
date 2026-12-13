# [1985. 找出数组中的第 K 大整数 (Find the Kth Largest Integer in the Array)](https://leetcode.cn/problems/find-the-kth-largest-integer-in-the-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`分治`、`快速选择`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-kth-largest-integer-in-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/description/) | 源码：[JavaScript](./1985%20Find%20the%20Kth%20Largest%20Integer%20in%20the%20Array.js) · [Go](./1985%20Find%20the%20Kth%20Largest%20Integer%20in%20the%20Array.go) · [Rust](./1985%20Find%20the%20Kth%20Largest%20Integer%20in%20the%20Array.rs)

## 题目描述

<p>给你一个字符串数组 <code>nums</code> 和一个整数 <code>k</code> 。<code>nums</code> 中的每个字符串都表示一个不含前导零的整数。</p>

<p>返回 <code>nums</code> 中表示第 <code>k</code> 大整数的字符串。</p>

<p><strong>注意：</strong>重复的数字在统计时会视为不同元素考虑。例如，如果 <code>nums</code> 是 <code>["1","2","2"]</code>，那么 <code>"2"</code> 是最大的整数，<code>"2"</code> 是第二大的整数，<code>"1"</code> 是第三大的整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = ["3","6","7","10"], k = 4
<strong>输出：</strong>"3"
<strong>解释：</strong>
nums 中的数字按非递减顺序排列为 ["3","6","7","10"]
其中第 4 大整数是 "3"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = ["2","21","12","1"], k = 3
<strong>输出：</strong>"2"
<strong>解释：</strong>
nums 中的数字按非递减顺序排列为 ["1","2","12","21"]
其中第 3 大整数是 "2"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = ["0","0"], k = 2
<strong>输出：</strong>"0"
<strong>解释：</strong>
nums 中的数字按非递减顺序排列为 ["0","0"]
其中第 2 大整数是 "0"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i].length &lt;= 100</code></li>
	<li><code>nums[i]</code> 仅由数字组成</li>
	<li><code>nums[i]</code> 不含任何前导零</li>
</ul>

## 解题思路（中文）

### 方法一：排序或快速选择

> **思考**
>
> 元素是十进制字符串，不能按字典序比较。转成整数后求第 $k$ 大， $n$ 不大时堆选择即可。
>
> $\texttt{nlargest}(k,\cdot)$ 按整数值取前 $k$ 再取末元。

我们可以将 $\textit{nums}$ 数组中的字符串按照整数从大到小排序，然后取第 $k$ 个元素即可。也可以使用快速选择算法，找到第 $k$ 大的整数。

时间复杂度 $O(n \log n)$ 或 $O(n)$，空间复杂度 $O(\log n)$ 或 $O(1)$。其中 $n$ 是 $\textit{nums}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting or Quickselect

> **Thinking**
>
> The entries are decimal strings and must not be compared lexicographically. After parsing as integers we want the $k$-th largest; a heap selection is enough.
>
> $\texttt{nlargest}(k,\cdot)$ keyed by $\texttt{int}$ returns that element at position $k-1$.

We can sort the strings in the $\textit{nums}$ array in descending order as integers, and then take the $k$-th element. Alternatively, we can use the quickselect algorithm to find the $k$-th largest integer.

The time complexity is $O(n \log n)$ or $O(n)$, and the space complexity is $O(\log n)$ or $O(1)$, where $n$ is the length of the $\textit{nums}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串数组 nums 与 k"]) --> A["将各字符串映射为大整数（或按长度与字典序）"]
    A --> B["按数值从大到小排序（或快速选择）"]
    B --> C["定位第 k 个元素下标 k - 1"]
    C --> Z(["转回字符串并返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1985 Find the Kth Largest Integer in the Array.js](./1985%20Find%20the%20Kth%20Largest%20Integer%20in%20the%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/description/
 */

/**
 * @param {string[]} nums
 * @param {number} k
 * @return {string}
 */
var kthLargestNumber = function(nums, k) {
  return String(nums.map(BigInt).sort((a, b) => b - a >= 0 ? 1 : -1)[k - 1]);
};
```

### Go

> 源码：[1985 Find the Kth Largest Integer in the Array.go](./1985%20Find%20the%20Kth%20Largest%20Integer%20in%20the%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/description/

func kthLargestNumber(nums []string, k int) string {
	sort.Slice(nums, func(i, j int) bool {
		a, b := nums[i], nums[j]
		if len(a) == len(b) {
			return a > b
		}
		return len(a) > len(b)
	})
	return nums[k-1]
}
```

### Rust

> 源码：[1985 Find the Kth Largest Integer in the Array.rs](./1985%20Find%20the%20Kth%20Largest%20Integer%20in%20the%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/description/

use std::mem;

impl Solution {
    pub fn kth_largest_number(nums: Vec<String>, k: i32) -> String {
        let mut nums = nums;

        mem::take(
            nums.select_nth_unstable_by(k.cast_unsigned() as usize - 1, |x, y| {
                y.len().cmp(&x.len()).then_with(|| y.cmp(x))
            })
            .1,
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1985](https://leetcode.cn/problems/find-the-kth-largest-integer-in-the-array/description/) · [LeetCode #1985](https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/description/)。
