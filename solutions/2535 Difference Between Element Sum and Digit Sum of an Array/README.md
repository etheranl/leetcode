# [2535. 数组元素和与数字和的绝对差 (Difference Between Element Sum and Digit Sum of an Array)](https://leetcode.cn/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/) | 源码：[JavaScript](./2535%20Difference%20Between%20Element%20Sum%20and%20Digit%20Sum%20of%20an%20Array.js) · [Go](./2535%20Difference%20Between%20Element%20Sum%20and%20Digit%20Sum%20of%20an%20Array.go) · [Rust](./2535%20Difference%20Between%20Element%20Sum%20and%20Digit%20Sum%20of%20an%20Array.rs)

## 题目描述

<p>给你一个正整数数组 <code>nums</code> 。</p>

<ul>
	<li><strong>元素和</strong> 是 <code>nums</code> 中的所有元素相加求和。</li>
	<li><strong>数字和</strong> 是&nbsp;<code>nums</code> 中每一个元素的每一数位（重复数位需多次求和）相加求和。</li>
</ul>

<p>返回 <strong>元素和</strong> 与 <strong>数字和</strong> 的绝对差。</p>

<p><strong>注意：</strong>两个整数 <code>x</code> 和 <code>y</code> 的绝对差定义为 <code>|x - y|</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,15,6,3]
<strong>输出：</strong>9
<strong>解释：</strong>
nums 的元素和是 1 + 15 + 6 + 3 = 25 。
nums 的数字和是 1 + 1 + 5 + 6 + 3 = 16 。
元素和与数字和的绝对差是 |25 - 16| = 9 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>0
<strong>解释：</strong>
nums 的元素和是 1 + 2 + 3 + 4 = 10 。
nums 的数字和是 1 + 2 + 3 + 4 = 10 。
元素和与数字和的绝对差是 |10 - 10| = 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 元素和减去各位数字之和的绝对值。每个数拆位即可，无需额外结构。
>
> 遍历时累加原值到 $x$，同时除十取余累加到 $y$。元素和从不小于数字和，直接返回 $x-y$。

我们遍历数组 $\textit{nums}$，计算元素和 $x$ 和数字和 $y$，最后返回 $|x - y|$ 即可。由于 $x$ 一定大于等于 $y$，所以我们也可以直接返回 $x - y$。

时间复杂度 $O(n \log_{10} M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The absolute difference between the sum of the numbers and the sum of all their digits. Splitting each value is enough.
>
> Accumulate each value into $x$ and its digits into $y$. The element sum is never smaller than the digit sum, so return $x-y$.

We traverse the array $\textit{nums}$, calculate the sum of the elements $x$ and the sum of the digits $y$, and finally return $|x - y|$. Since $x$ is always greater than or equal to $y$, we can directly return $x - y$.

The time complexity is $O(n \log_{10} M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value of the elements in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["初始化元素和 x=0，数位和 y=0"]
    A --> B["遍历数组元素 v，累加 x += v"]
    B --> C{"当前值 v 大于 0?"}
    C -->|"是"| D["累加 y += v mod 10，v = floor(v / 10)"]
    D --> C
    C -->|"否"| E["继续下一元素直至遍历完毕"]
    E --> Z(["返回绝对差 x - y"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2535 Difference Between Element Sum and Digit Sum of an Array.js](./2535%20Difference%20Between%20Element%20Sum%20and%20Digit%20Sum%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function differenceOfSum(nums) {
    let [x, y] = [
        0,
        0
    ];
    for (let v of nums){
        x += v;
        for(; v; v = Math.floor(v / 10)){
            y += v % 10;
        }
    }
    return x - y;
}
```

### Go

> 源码：[2535 Difference Between Element Sum and Digit Sum of an Array.go](./2535%20Difference%20Between%20Element%20Sum%20and%20Digit%20Sum%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/

func differenceOfSum(nums []int) int {
	var x, y int
	for _, v := range nums {
		x += v
		for ; v > 0; v /= 10 {
			y += v % 10
		}
	}
	return x - y
}
```

### Rust

> 源码：[2535 Difference Between Element Sum and Digit Sum of an Array.rs](./2535%20Difference%20Between%20Element%20Sum%20and%20Digit%20Sum%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/

impl Solution {
    pub fn difference_of_sum(nums: Vec<i32>) -> i32 {
        let mut x = 0;
        let mut y = 0;

        for &v in &nums {
            x += v;
            let mut num = v;
            while num > 0 {
                y += num % 10;
                num /= 10;
            }
        }

        x - y
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2535](https://leetcode.cn/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/) · [LeetCode #2535](https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/description/)。
