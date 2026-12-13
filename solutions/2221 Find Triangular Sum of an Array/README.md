# [2221. 数组的三角和 (Find Triangular Sum of an Array)](https://leetcode.cn/problems/find-triangular-sum-of-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`组合数学`、`数论`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-triangular-sum-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-triangular-sum-of-an-array/description/) | 源码：[JavaScript](./2221%20Find%20Triangular%20Sum%20of%20an%20Array.js) · [Go](./2221%20Find%20Triangular%20Sum%20of%20an%20Array.go) · [Rust](./2221%20Find%20Triangular%20Sum%20of%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，其中&nbsp;<code>nums[i]</code>&nbsp;是 <code>0</code>&nbsp;到 <code>9</code>&nbsp;之间（两者都包含）的一个数字。</p>

<p><code>nums</code>&nbsp;的 <strong>三角和</strong>&nbsp;是执行以下操作以后最后剩下元素的值：</p>

<ol>
	<li><code>nums</code>&nbsp;初始包含&nbsp;<code>n</code>&nbsp;个元素。如果&nbsp;<code>n == 1</code>&nbsp;，<strong>终止</strong>&nbsp;操作。否则，<strong>创建</strong>&nbsp;一个新的下标从&nbsp;<strong>0</strong>&nbsp;开始的长度为 <code>n - 1</code>&nbsp;的整数数组&nbsp;<code>newNums</code>&nbsp;。</li>
	<li>对于满足&nbsp;<code>0 &lt;= i &lt;&nbsp;n - 1</code>&nbsp;的下标&nbsp;<code>i</code>&nbsp;，<code>newNums[i]</code> <strong>赋值</strong>&nbsp;为&nbsp;<code>(nums[i] + nums[i+1]) % 10</code>&nbsp;，<code>%</code>&nbsp;表示取余运算。</li>
	<li>将&nbsp;<code>newNums</code>&nbsp;<strong>替换</strong> 数组&nbsp;<code>nums</code>&nbsp;。</li>
	<li>从步骤 1 开始&nbsp;<strong>重复</strong>&nbsp;整个过程。</li>
</ol>

<p>请你返回&nbsp;<code>nums</code>&nbsp;的三角和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1drawio.png" style="width: 250px; height: 250px;" /></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5]
<b>输出：</b>8
<strong>解释：</strong>
上图展示了得到数组三角和的过程。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [5]
<b>输出：</b>5
<b>解释：</b>
由于 nums 中只有一个元素，数组的三角和为这个元素自己。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每一轮把相邻两数之和模 $10$ 写成新数组，直到剩一个数。 $n \le 10^3$，模拟 $n$ 轮、第 $k$ 轮做 $k$ 次加法，总时间 $O(n^2)$，可以通过。无需闭式或组合数，按题意原地更新即可。
>
> 从长为 $n-1$ 的一轮做到长为 $1$，内层把 $\textit{nums}[i]$ 写成 $(\textit{nums}[i]+\textit{nums}[i+1]) \bmod 10$。最后留下的 $\textit{nums}[0]$ 即三角和。

我们可以直接模拟题目描述的操作，对数组 $\textit{nums}$ 进行 $n - 1$ 轮操作，每轮操作都按照题目描述的规则更新数组 $\textit{nums}$。最后返回数组 $\textit{nums}$ 中剩下的唯一元素即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each round replaces the array with adjacent sums modulo $10$ until one value remains. $n \le 10^3$, so $O(n^2)$ simulation is fine. A closed form is unnecessary.
>
> For remaining length $k = n-1,\ldots,1$, write $\textit{nums}[i] = (\textit{nums}[i]+\textit{nums}[i+1]) \bmod 10$. The surviving $\textit{nums}[0]$ is the triangular sum.

We can directly simulate the operations described in the problem. Perform $n - 1$ rounds of operations on the array $\textit{nums}$, updating the array $\textit{nums}$ according to the rules described in the problem for each round. Finally, return the only remaining element in the array $\textit{nums}$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["外层从 k = n - 1 递减至 1"]
    A --> B["内层遍历 i = 0 至 k - 1"]
    B --> C["原地更新 nums[i] = (nums[i] + nums[i+1]) mod 10"]
    C --> B
    B -->|"本轮结束"| A
    A -->|"k 归零"| Z(["返回 nums[0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2221 Find Triangular Sum of an Array.js](./2221%20Find%20Triangular%20Sum%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-triangular-sum-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function triangularSum(nums) {
    for(let k = nums.length - 1; k; --k){
        for(let i = 0; i < k; ++i){
            nums[i] = (nums[i] + nums[i + 1]) % 10;
        }
    }
    return nums[0];
}
```

### Go

> 源码：[2221 Find Triangular Sum of an Array.go](./2221%20Find%20Triangular%20Sum%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-triangular-sum-of-an-array/description/

func triangularSum(nums []int) int {
	for k := len(nums) - 1; k > 0; k-- {
		for i := 0; i < k; i++ {
			nums[i] = (nums[i] + nums[i+1]) % 10
		}
	}
	return nums[0]
}
```

### Rust

> 源码：[2221 Find Triangular Sum of an Array.rs](./2221%20Find%20Triangular%20Sum%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-triangular-sum-of-an-array/description/

impl Solution {
    pub fn triangular_sum(mut nums: Vec<i32>) -> i32 {
        let mut k = nums.len() as i32 - 1;
        while k > 0 {
            for i in 0..k as usize {
                nums[i] = (nums[i] + nums[i + 1]) % 10;
            }
            k -= 1;
        }
        nums[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2221](https://leetcode.cn/problems/find-triangular-sum-of-an-array/description/) · [LeetCode #2221](https://leetcode.com/problems/find-triangular-sum-of-an-array/description/)。
