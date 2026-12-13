# [1929. 数组串联 (Concatenation of Array)](https://leetcode.cn/problems/concatenation-of-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/concatenation-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/concatenation-of-array/description/) | 源码：[JavaScript](./1929%20Concatenation%20of%20Array.js) · [Go](./1929%20Concatenation%20of%20Array.go) · [Rust](./1929%20Concatenation%20of%20Array.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 。请你构建一个长度为 <code>2n</code> 的答案数组 <code>ans</code> ，数组下标<strong> 从 0 开始计数 </strong>，对于所有 <code>0 <= i < n</code> 的 <code>i</code> ，满足下述所有要求：</p>

<ul>
	<li><code>ans[i] == nums[i]</code></li>
	<li><code>ans[i + n] == nums[i]</code></li>
</ul>

<p>具体而言，<code>ans</code> 由两个 <code>nums</code> 数组 <strong>串联</strong> 形成。</p>

<p>返回数组<em> </em><code>ans</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1]
<strong>输出：</strong>[1,2,1,1,2,1]
<strong>解释：</strong>数组 ans 按下述方式形成：
- ans = [nums[0],nums[1],nums[2],nums[0],nums[1],nums[2]]
- ans = [1,2,1,1,2,1]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,2,1]
<strong>输出：</strong>[1,3,2,1,1,3,2,1]
<strong>解释：</strong>数组 ans 按下述方式形成：
- ans = [nums[0],nums[1],nums[2],nums[3],nums[0],nums[1],nums[2],nums[3]]
- ans = [1,3,2,1,1,3,2,1]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 <= n <= 1000</code></li>
	<li><code>1 <= nums[i] <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 答案定义为原数组首尾相接。直接拼接两份 $\textit{nums}$ 即满足下标映射，无需逐格赋值循环。

我们直接根据题目描述模拟，将 $\textit{nums}$ 中的元素依次添加到答案数组中，然后再将 $\textit{nums}$ 中的元素再次添加到答案数组中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The result is two copies of $\textit{nums}$ concatenated. Appending the array to itself realizes the required index mapping.

We directly simulate according to the problem description by adding the elements of $\textit{nums}$ to the answer array one by one, and then adding the elements of $\textit{nums}$ to the answer array again.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化长度为 2n 的结果数组 ans"]
    A --> B["将 nums 按顺序追加进 ans"]
    B --> C["再次将 nums 按顺序追加进 ans"]
    C --> Z(["返回串联后的数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1929 Concatenation of Array.js](./1929%20Concatenation%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/concatenation-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getConcatenation = function (nums) {
    return [...nums, ...nums];
};
```

### Go

> 源码：[1929 Concatenation of Array.go](./1929%20Concatenation%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/concatenation-of-array/description/

func getConcatenation(nums []int) []int {
	return append(nums, nums...)
}
```

### Rust

> 源码：[1929 Concatenation of Array.rs](./1929%20Concatenation%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/concatenation-of-array/description/

impl Solution {
    pub fn get_concatenation(nums: Vec<i32>) -> Vec<i32> {
        nums.repeat(2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1929](https://leetcode.cn/problems/concatenation-of-array/description/) · [LeetCode #1929](https://leetcode.com/problems/concatenation-of-array/description/)。
