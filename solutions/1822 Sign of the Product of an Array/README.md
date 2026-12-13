# [1822. 数组元素积的符号 (Sign of the Product of an Array)](https://leetcode.cn/problems/sign-of-the-product-of-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/sign-of-the-product-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sign-of-the-product-of-an-array/description/) | 源码：[JavaScript](./1822%20Sign%20of%20the%20Product%20of%20an%20Array.js) · [Go](./1822%20Sign%20of%20the%20Product%20of%20an%20Array.go) · [Rust](./1822%20Sign%20of%20the%20Product%20of%20an%20Array.rs)

## 题目描述

<p>已知函数 <code>signFunc(x)</code> 将会根据 <code>x</code> 的正负返回特定值：</p>

<ul>
	<li>如果 <code>x</code> 是正数，返回 <code>1</code> 。</li>
	<li>如果 <code>x</code> 是负数，返回 <code>-1</code> 。</li>
	<li>如果 <code>x</code> 是等于 <code>0</code> ，返回 <code>0</code> 。</li>
</ul>

<p>给你一个整数数组 <code>nums</code> 。令 <code>product</code> 为数组 <code>nums</code> 中所有元素值的乘积。</p>

<p>返回 <code>signFunc(product)</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,-2,-3,-4,3,2,1]
<strong>输出：</strong>1
<strong>解释：</strong>数组中所有值的乘积是 144 ，且 signFunc(144) = 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5,0,2,-3]
<strong>输出：</strong>0
<strong>解释：</strong>数组中所有值的乘积是 0 ，且 signFunc(0) = 0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,1,-1,1,-1]
<strong>输出：</strong>-1
<strong>解释：</strong>数组中所有值的乘积是 -1 ，且 signFunc(-1) = -1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 1000</code></li>
	<li><code>-100 <= nums[i] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> 乘积的符号只取决于是否出现 $0$ 以及负数的个数。若先算出全部乘积再取符号，中间结果可能溢出。
>
> 从左到右维护符号 $\textit{ans}$，遇 $0$ 立即返回，遇负数则翻转 $\textit{ans}$。遍历结束即得乘积符号，全程使用常数空间且无需乘法。

题目要求返回数组元素乘积的符号，即正数返回 $1$，负数返回 $-1$， 等于 $0$ 则返回 $0$。

我们可以定义一个答案变量 $\textit{ans}$，初始值为 $1$。

然后遍历数组每个元素 $v$，如果 $v$ 为负数，则将 $\textit{ans}$ 乘上 $-1$，如果 $v$ 为 $0$，则提前返回 $0$。

遍历结束后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> The sign of the product depends only on zeros and the number of negatives. Computing the full product can overflow.
>
> Keep a running sign $\textit{ans}$, return $0$ on a zero, and flip $\textit{ans}$ on a negative. The scan yields the sign without multiplying the values themselves.

The problem requires us to return the sign of the product of the array elements, i.e., return $1$ for positive numbers, $-1$ for negative numbers, and $0$ if it equals $0$.

We can define an answer variable $\textit{ans}$, initially set to $1$.

Then we traverse each element $v$ in the array. If $v$ is a negative number, we multiply $\textit{ans}$ by $-1$. If $v$ is $0$, we return $0$ in advance.

After the traversal is over, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, 初始化 ans = 1"]) --> A["遍历元素 v"]
    A --> B{"v = 0?"}
    B -->|"是"| C(["直接返回 0"])
    B -->|"否"| D{"v 小于 0?"}
    D -->|"是"| E["翻转符号 ans = -ans"]
    D -->|"否"| F["保持 ans 并继续"]
    E --> A
    F --> A
    A -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1822 Sign of the Product of an Array.js](./1822%20Sign%20of%20the%20Product%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sign-of-the-product-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var arraySign = function (nums) {
    let ans = 1;
    for (const v of nums) {
        if (!v) {
            return 0;
        }
        if (v < 0) {
            ans *= -1;
        }
    }
    return ans;
};
```

### Go

> 源码：[1822 Sign of the Product of an Array.go](./1822%20Sign%20of%20the%20Product%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/sign-of-the-product-of-an-array/description/

func arraySign(nums []int) int {
	ans := 1
	for _, v := range nums {
		if v == 0 {
			return 0
		}
		if v < 0 {
			ans *= -1
		}
	}
	return ans
}
```

### Rust

> 源码：[1822 Sign of the Product of an Array.rs](./1822%20Sign%20of%20the%20Product%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/sign-of-the-product-of-an-array/description/

impl Solution {
    pub fn array_sign(nums: Vec<i32>) -> i32 {
        let mut ans = 1;
        for &num in nums.iter() {
            if num == 0 {
                return 0;
            }
            if num < 0 {
                ans *= -1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1822](https://leetcode.cn/problems/sign-of-the-product-of-an-array/description/) · [LeetCode #1822](https://leetcode.com/problems/sign-of-the-product-of-an-array/description/)。
