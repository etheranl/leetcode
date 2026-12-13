# [268. 丢失的数字 (Missing Number)](https://leetcode.cn/problems/missing-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`数学`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/missing-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/missing-number/description/) | 源码：[JavaScript](./268%20Missing%20Number.js) · [Go](./268%20Missing%20Number.go) · [Rust](./268%20Missing%20Number.rs)

## 题目描述

<p>给定一个包含 <code>[0, n]</code>&nbsp;中&nbsp;<code>n</code>&nbsp;个数的数组 <code>nums</code> ，找出 <code>[0, n]</code> 这个范围内没有出现在数组中的那个数。</p>

<ul>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>nums = [3,0,1]</p>

<p><strong>输出：</strong>2</p>

<p><b>解释：</b><code>n = 3</code>，因为有 3 个数字，所以所有的数字都在范围 <code>[0,3]</code> 内。2 是丢失的数字，因为它没有出现在 <code>nums</code> 中。</p>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>nums = [0,1]</p>

<p><strong>输出：</strong>2</p>

<p><b>解释：</b><code>n = 2</code>，因为有 2 个数字，所以所有的数字都在范围 <code>[0,2]</code> 内。2 是丢失的数字，因为它没有出现在 <code>nums</code> 中。</p>
</div>

<p><strong>示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>nums = [9,6,4,2,3,5,7,0,1]</p>

<p><strong>输出：</strong>8</p>

<p><b>解释：</b><code>n = 9</code>，因为有 9 个数字，所以所有的数字都在范围 <code>[0,9]</code> 内。8 是丢失的数字，因为它没有出现在 <code>nums</code> 中。</p>
</div>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= n</code></li>
	<li><code>nums</code> 中的所有数字都 <strong>独一无二</strong></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能否实现线性时间复杂度、仅使用额外常数空间的算法解决此问题?</p>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> $[0,n]$ 中缺一个数。把下标 $1..n$ 与数组元素全部异或，成对抵消后剩下缺失值。

异或运算的性质：

- 任何数和 $0$ 做异或运算，结果仍然是原来的数，即 $x \oplus 0 = x$；
- 任何数和其自身做异或运算，结果是 $0$，即 $x \oplus x = 0$；

因此，我们可以遍历数组，将数字 $[0,..n]$ 与数组中的元素进行异或运算，最后的结果就是缺失的数字。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Bitwise Operation

> **Thinking**
>
> One value from $[0,n]$ is missing. XOR the indices $1..n$ with the array entries; pairs cancel and the missing number remains.

The XOR operation has the following properties:

- Any number XOR 0 is still the original number, i.e., $x \oplus 0 = x$;
- Any number XOR itself is 0, i.e., $x \oplus x = 0$;

Therefore, we can traverse the array, perform XOR operation between each element and the numbers $[0,..n]$, and the final result will be the missing number.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入含 0..n 缺一数的数组 nums"]) --> A["初始化 ans = 0"]
    A --> B["遍历 i = 0..n-1, 令 ans ^= i ^ nums[i]"]
    B --> C["再异或上边界下标 n"]
    C --> Z(["成对数值抵消, 返回缺失数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[268 Missing Number.js](./268%20Missing%20Number.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/missing-number/description/
*/

/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function (nums) {
  return nums.length * (nums.length + 1) / 2 - nums.reduce((realTotal,sum)=> realTotal += sum)
}

console.log(missingNumber([0, 2]));
```

### Go

> 源码：[268 Missing Number.go](./268%20Missing%20Number.go)

```go
// @desc see:https://leetcode.com/problems/missing-number/description/

func missingNumber(nums []int) (ans int) {
	n := len(nums)
	ans = n
	for i, v := range nums {
		ans ^= (i ^ v)
	}
	return
}
```

### Rust

> 源码：[268 Missing Number.rs](./268%20Missing%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/missing-number/description/

impl Solution {
    pub fn missing_number(nums: Vec<i32>) -> i32 {
        let n = nums.len() as i32;
        let mut ans = n;
        for (i, v) in nums.iter().enumerate() {
            ans ^= (i as i32) ^ v;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #268](https://leetcode.cn/problems/missing-number/description/) · [LeetCode #268](https://leetcode.com/problems/missing-number/description/)。
