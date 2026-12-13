# [3688. 偶数的按位或运算 (Bitwise OR of Even Numbers in an Array)](https://leetcode.cn/problems/bitwise-or-of-even-numbers-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/bitwise-or-of-even-numbers-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/description/) | 源码：[JavaScript](./3688%20Bitwise%20OR%20of%20Even%20Numbers%20in%20an%20Array.js) · [Go](./3688%20Bitwise%20OR%20of%20Even%20Numbers%20in%20an%20Array.go) · [Rust](./3688%20Bitwise%20OR%20of%20Even%20Numbers%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>返回数组中所有&nbsp;<strong>偶数&nbsp;</strong>的按位 <strong>或</strong> 运算结果。</p>

<p>如果 <code>nums</code> 中没有偶数，返回 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>偶数为 2、4 和 6。它们的按位或运算结果是 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,9,11]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>数组中没有偶数，因此结果为 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,8,16]</span></p>

<p><strong>输出：</strong> <span class="example-io">24</span></p>

<p><strong>解释：</strong></p>

<p>偶数为 8 和 16。它们的按位或运算结果是 24。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 只对偶数做按位或。没有偶数时答案为 $0$，与或的单位元一致。
>
> 过滤偶数后 $\textit{reduce}$ 求或，初值 $0$。 $n\le 100$，一次遍历。

我们定义一个答案变量 $\textit{ans}$，初始值为 0。然后我们遍历数组 $\textit{nums}$ 中的每个元素 $x$，如果 $x$ 是偶数，则将 $\textit{ans}$ 更新为 $\textit{ans}$ 与 $x$ 的按位或运算结果。

最后返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Bitwise-OR the even numbers. If none exist the answer is $0$, the identity of OR.
>
> Filter evens and $\textit{reduce}$ with initial $0$. $n\le 100$ is one pass.

We define a variable $\textit{ans}$ with an initial value of 0. Then, we iterate through each element $x$ in the array $\textit{nums}$; if $x$ is even, we update $\textit{ans}$ with the bitwise OR of $\textit{ans}$ and $x$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化 ans = 0"]
    A --> B["遍历元素 x"]
    B --> C{"x 为偶数 (x mod 2 == 0)?"}
    C -->|"是"| D["更新 ans = ans OR x"]
    C -->|"否"| E{"数组遍历完成?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["返回按位或结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3688 Bitwise OR of Even Numbers in an Array.js](./3688%20Bitwise%20OR%20of%20Even%20Numbers%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function evenNumberBitwiseORs(nums) {
    return nums.reduce((ans, x)=>x % 2 === 0 ? ans | x : ans, 0);
}
```

### Go

> 源码：[3688 Bitwise OR of Even Numbers in an Array.go](./3688%20Bitwise%20OR%20of%20Even%20Numbers%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/description/

func evenNumberBitwiseORs(nums []int) (ans int) {
	for _, x := range nums {
		if x%2 == 0 {
			ans |= x
		}
	}
	return
}
```

### Rust

> 源码：[3688 Bitwise OR of Even Numbers in an Array.rs](./3688%20Bitwise%20OR%20of%20Even%20Numbers%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/description/

impl Solution {
    pub fn even_number_bitwise_o_rs(nums: Vec<i32>) -> i32 {
        nums.iter()
            .copied()
            .filter(|&num| num & 1 == 0)
            .fold(0, |lhs, rhs| lhs | rhs)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3688](https://leetcode.cn/problems/bitwise-or-of-even-numbers-in-an-array/description/) · [LeetCode #3688](https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/description/)。
