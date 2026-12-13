# [2229. 检查数组是否连贯 (Check if an Array Is Consecutive) 🔒](https://leetcode.cn/problems/check-if-an-array-is-consecutive/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-an-array-is-consecutive/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-an-array-is-consecutive/description/) | 源码：[JavaScript](./2229%20Check%20if%20an%20Array%20Is%20Consecutive.js) · [Go](./2229%20Check%20if%20an%20Array%20Is%20Consecutive.go) · [Rust](./2229%20Check%20if%20an%20Array%20Is%20Consecutive.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，如果 <code>nums</code> 是一个 <strong>连贯数组</strong> ，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p><span style="">如果数组包含 </span><code>[x, x + n - 1]</code><span style=""> 范围内的所有数字（包括 <code>x</code> 和 <code>x + n - 1</code> ），则该数组为连贯数组；其中</span> <code>x</code><span style=""> 是数组中最小的数，</span><code>n</code> <span style="">是数组的长度。</span></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,4,2]
<strong>输出：</strong>true
<strong>解释：</strong>
最小值是 1 ，数组长度为 4 。
范围 [x, x + n - 1] 中的所有值都出现在 nums 中：[1, 1 + 4 - 1] = [1, 4] = (1, 2, 3, 4) 。
因此，nums 是一个连贯数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3]
<strong>输出：</strong>false
<strong>解释：
</strong>最小值是 1 ，数组长度为 2 。 
范围 [x, x + n - 1] 中的所有值没有都出现在 nums 中：[1, 1 + 2 - 1] = [1, 2] = (1, 2) 。 
因此，nums 不是一个连贯数组。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,5,4]
<strong>输出：</strong>true
<strong>解释：</strong>
最小值是 3 ，数组长度为 3 。
范围 [x, x + n - 1] 中的所有值都出现在 nums 中：[3, 3 + 3 - 1] = [3, 5] = (3，4，5) 。
因此，nums 是一个连贯数组。
</pre>

<p>&nbsp;</p>
<strong>提示：</strong>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 判断数组能否排成一段连续整数。排序后检查相邻差是否均为 $1$ 需要 $O(n \log n)$。 $n \le 10^5$，可以过，但连续性还有更便宜的充要条件：元素互异，且最大值减最小值加一恰好等于长度。
>
> 用集合去重并同时取最小、最大。三量相等当且仅当原数组是某段连续区间的一个排列。

我们可以用一个哈希表 $s$ 来存储数组 $\textit{nums}$ 中的所有元素，用两个变量 $mi$ 和 $mx$ 分别表示数组中的最小值和最大值。

如果数组中的所有元素都不相同，且数组的长度等于最大值和最小值之间的差值加 $1$，那么数组就是连贯数组，返回 $\textit{true}$；否则返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We ask whether the array is a permutation of some contiguous range. Sorting and checking adjacent gaps is $O(n \log n)$ and would pass, but a cheaper criterion exists: all values are distinct and $\max-\min+1$ equals the length.
>
> A set gives uniqueness; together with the min and max this is necessary and sufficient.

We can use a hash table $s$ to store all the elements in the array $\textit{nums}$, and use two variables $mi$ and $mx$ to represent the minimum and maximum values in the array, respectively.

If all elements in the array are distinct and the length of the array equals the difference between the maximum and minimum values plus $1$, then the array is consecutive, and we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化集合 s，最小值 mi = nums[0]，最大值 mx = 0"]
    A --> B["遍历元素 x"]
    B --> C{"x 已在集合 s 中?"}
    C -->|"是"| D(["返回 false"])
    C -->|"否"| E["将 x 加入 s 并更新 mi 与 mx"]
    E --> B
    B -->|"遍历结束"| F{"mx - mi + 1 = nums.length?"}
    F -->|"是"| Z(["返回 true"])
    F -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2229 Check if an Array Is Consecutive.js](./2229%20Check%20if%20an%20Array%20Is%20Consecutive.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-an-array-is-consecutive/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isConsecutive = function (nums) {
    let [mi, mx] = [nums[0], 0];
    const s = new Set();
    for (const x of nums) {
        if (s.has(x)) {
            return false;
        }
        s.add(x);
        mi = Math.min(mi, x);
        mx = Math.max(mx, x);
    }
    return mx - mi + 1 === nums.length;
};
```

### Go

> 源码：[2229 Check if an Array Is Consecutive.go](./2229%20Check%20if%20an%20Array%20Is%20Consecutive.go)

```go
// @desc see:https://leetcode.com/problems/check-if-an-array-is-consecutive/description/

func isConsecutive(nums []int) bool {
	s := map[int]bool{}
	mi, mx := nums[0], 0
	for _, x := range nums {
		if s[x] {
			return false
		}
		s[x] = true
		mi = min(mi, x)
		mx = max(mx, x)
	}
	return mx-mi+1 == len(nums)
}
```

### Rust

> 源码：[2229 Check if an Array Is Consecutive.rs](./2229%20Check%20if%20an%20Array%20Is%20Consecutive.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-an-array-is-consecutive/description/

use std::collections::HashSet;

impl Solution {
    pub fn is_consecutive(nums: Vec<i32>) -> bool {
        let mut s = HashSet::with_capacity(nums.len());
        let mut mi = nums[0];
        let mut mx = nums[0];
        for &x in &nums {
            if !s.insert(x) {
                return false;
            }
            mi = mi.min(x);
            mx = mx.max(x);
        }
        mx as i64 - mi as i64 + 1 == nums.len() as i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2229](https://leetcode.cn/problems/check-if-an-array-is-consecutive/description/) · [LeetCode #2229](https://leetcode.com/problems/check-if-an-array-is-consecutive/description/)。
