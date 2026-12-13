# [260. 只出现一次的数字 III (Single Number III)](https://leetcode.cn/problems/single-number-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/single-number-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/single-number-iii/description/) | 源码：[JavaScript](./260%20Single%20Number%20III.js) · [Go](./260%20Single%20Number%20III.go) · [Rust](./260%20Single%20Number%20III.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>，其中恰好有两个元素只出现一次，其余所有元素均出现两次。 找出只出现一次的那两个元素。你可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>你必须设计并实现线性时间复杂度的算法且仅使用常量额外空间来解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,3,2,5]
<strong>输出：</strong>[3,5]
<strong>解释：</strong>[5, 3] 也是有效的答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,0]
<strong>输出：</strong>[-1,0]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1]
<strong>输出：</strong>[1,0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li>除两个只出现一次的整数外，<code>nums</code> 中的其他数字都出现两次</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 除两个数各出现一次外其余均出现两次，全部异或得到的是这两个数之异或 $xs$。二者不等，故 $xs$ 至少有一位为 $1$。
>
> 取 $xs$ 的 $\textit{lowbit}$ 按该位分组，两个目标数落入不同组；对含该位的一组再异或得到 $a$，则 $b=xs\oplus a$。

异或运算有以下性质：

- 任何数和 $0$ 做异或运算，结果仍然是原来的数，即 $x \oplus 0 = x$；
- 任何数和其自身做异或运算，结果是 $0$，即 $x \oplus x = 0$；

由于数组中除了两个数字之外，其他数字都出现了两次，因此我们对数组中的所有数字进行异或运算，得到的结果即为两个只出现一次的数字的异或结果。

而由于这两个数字不相等，因此异或结果中至少存在一位为 $1$。我们可以通过 $\textit{lowbit}$ 运算找到异或结果中最低位的 $1$，并将数组中的所有数字按照该位是否为 $1$ 分为两组，这样两个只出现一次的数字就被分到了不同的组中。

对两个组分别进行异或运算，即可得到两个只出现一次的数字 $a$ 和 $b$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Bitwise Operation

> **Thinking**
>
> All but two values appear twice, so the XOR of the array is the XOR $xs$ of those two. They differ, so $xs$ has a $1$ bit.
>
> Group by the $\textit{lowbit}$ of $xs$; the two targets land in different groups. XOR the group that has that bit to get $a$, then $b=xs\oplus a$.

The XOR operation has the following properties:

- Any number XOR 0 is still the original number, i.e., $x \oplus 0 = x$;
- Any number XOR itself is 0, i.e., $x \oplus x = 0$;

Since all numbers in the array appear twice except for two numbers, we can perform XOR operation on all numbers in the array to get the XOR result of the two numbers that only appear once.

Since these two numbers are not equal, there is at least one bit that is 1 in the XOR result. We can use the $\textit{lowbit}$ operation to find the lowest bit of 1 in the XOR result, and divide all numbers in the array into two groups based on whether this bit is 1 or not. This way, the two numbers that only appear once are separated into different groups.

Perform XOR operation on each group separately to obtain the two numbers $a$ and $b$ that only appear once.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["全体元素异或得 xs = a ^ b"]
    A --> B["提取最低不同位 lowbit = xs & -xs"]
    B --> C["按该位是否为 1 将数组元素分为两组"]
    C --> D["对含该位一组全体异或消重得首个目标数 a"]
    D --> E["计算另一目标数 b = xs ^ a"]
    E --> Z(["返回 [a, b]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[260 Single Number III.js](./260%20Single%20Number%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/single-number-iii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function (nums) {
  let xor = 0;
  for (const num of nums) xor ^= num;
  const bit = xor & -xor;
  let a = 0;
  for (const num of nums) if (num & bit) a ^= num;
  return [a, xor ^ a];
};
```

### Go

> 源码：[260 Single Number III.go](./260%20Single%20Number%20III.go)

```go
// @desc see:https://leetcode.com/problems/single-number-iii/description/

func singleNumber(nums []int) []int {
	xs := 0
	for _, x := range nums {
		xs ^= x
	}
	lb := xs & -xs
	a := 0
	for _, x := range nums {
		if x&lb != 0 {
			a ^= x
		}
	}
	b := xs ^ a
	return []int{a, b}
}
```

### Rust

> 源码：[260 Single Number III.rs](./260%20Single%20Number%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/single-number-iii/description/

impl Solution {
    pub fn single_number(nums: Vec<i32>) -> Vec<i32> {
        let xs = nums.iter().fold(0, |r, v| r ^ v);
        let lb = xs & -xs;
        let mut a = 0;
        for x in &nums {
            if (x & lb) != 0 {
                a ^= x;
            }
        }
        let b = xs ^ a;
        vec![a, b]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #260](https://leetcode.cn/problems/single-number-iii/description/) · [LeetCode #260](https://leetcode.com/problems/single-number-iii/description/)。
