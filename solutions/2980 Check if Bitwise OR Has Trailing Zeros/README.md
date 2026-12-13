# [2980. 检查按位或是否存在尾随零 (Check if Bitwise OR Has Trailing Zeros)](https://leetcode.cn/problems/check-if-bitwise-or-has-trailing-zeros/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-bitwise-or-has-trailing-zeros/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/description/) | 源码：[JavaScript](./2980%20Check%20if%20Bitwise%20OR%20Has%20Trailing%20Zeros.js) · [Go](./2980%20Check%20if%20Bitwise%20OR%20Has%20Trailing%20Zeros.go) · [Rust](./2980%20Check%20if%20Bitwise%20OR%20Has%20Trailing%20Zeros.rs)

## 题目描述

<p>给你一个<strong> 正整数 </strong>数组 <code>nums</code> 。</p>

<p>你需要检查是否可以从数组中选出 <strong>两个或更多 </strong>元素，满足这些元素的按位或运算（ <code>OR</code>）结果的二进制表示中 <strong>至少</strong><strong> </strong>存在一个尾随零。</p>

<p>例如，数字 <code>5</code> 的二进制表示是 <code>"101"</code>，不存在尾随零，而数字 <code>4</code> 的二进制表示是 <code>"100"</code>，存在两个尾随零。</p>

<p>如果可以选择两个或更多元素，其按位或运算结果存在尾随零，返回 <code>true</code>；否则，返回<em> </em><code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5]
<strong>输出：</strong>true
<strong>解释：</strong>如果选择元素 2 和 4，按位或运算结果是 6，二进制表示为 "110" ，存在一个尾随零。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,8,16]
<strong>输出：</strong>true
<strong>解释：</strong>如果选择元素 2 和 4，按位或运算结果是 6，二进制表示为 "110"，存在一个尾随零。
其他按位或运算结果存在尾随零的可能选择方案包括：(2, 8), (2, 16), (4, 8), (4, 16), (8, 16), (2, 4, 8), (2, 4, 16), (2, 8, 16), (4, 8, 16), 以及 (2, 4, 8, 16) 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,5,7,9]
<strong>输出：</strong>false
<strong>解释：</strong>不存在按位或运算结果存在尾随零的选择方案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：统计偶数个数

> **思考**
>
> 按位或的末位为 $0$ 当且仅当参与的数末位均为 $0$，即都是偶数。至少选两个数，故存在两个偶数即可。 $n \le 100$，统计偶数个数。

根据题意，我们可以知道，如果数组中存在两个或两个以上的元素，其按位或运算结果存在尾随零，那么数组中必然存在至少两个偶数。因此，我们可以统计数组中偶数的个数，如果偶数的个数大于等于 $2$，那么就返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Counting Even Numbers

> **Thinking**
>
> A bitwise OR has a trailing zero iff every participating number is even. At least two numbers are chosen, so two evens suffice. $n \le 100$; count them.

According to the problem statement, if there are two or more elements in the array whose bitwise OR operation results in trailing zeros, then there must be at least two even numbers in the array. Therefore, we can count the number of even numbers in the array. If the count of even numbers is greater than or equal to $2$, then return `true`, otherwise return `false`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化偶数计数 cnt=0，遍历元素 x"]
    A --> B{"x 为偶数 (x & 1 = 0)?"}
    B -->|"是"| C["cnt 加 1"]
    B -->|"否"| D{"遍历完成?"}
    C --> D
    D -->|"否"| A
    D -->|"是"| Z(["返回 cnt ≥ 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2980 Check if Bitwise OR Has Trailing Zeros.js](./2980%20Check%20if%20Bitwise%20OR%20Has%20Trailing%20Zeros.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function hasTrailingZeros(nums) {
    let cnt = 0;
    for (const x of nums){
        cnt += x & 1 ^ 1;
    }
    return cnt >= 2;
}
```

### Go

> 源码：[2980 Check if Bitwise OR Has Trailing Zeros.go](./2980%20Check%20if%20Bitwise%20OR%20Has%20Trailing%20Zeros.go)

```go
// @desc see:https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/description/

func hasTrailingZeros(nums []int) bool {
	cnt := 0
	for _, x := range nums {
		cnt += (x&1 ^ 1)
	}
	return cnt >= 2
}
```

### Rust

> 源码：[2980 Check if Bitwise OR Has Trailing Zeros.rs](./2980%20Check%20if%20Bitwise%20OR%20Has%20Trailing%20Zeros.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/description/

impl Solution {
    pub fn has_trailing_zeros(nums: Vec<i32>) -> bool {
        let mut iter = nums.iter().filter(|&num| num & 1 == 0);
        let mut found_one = || iter.next().is_some();

        found_one() && found_one()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2980](https://leetcode.cn/problems/check-if-bitwise-or-has-trailing-zeros/description/) · [LeetCode #2980](https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/description/)。
