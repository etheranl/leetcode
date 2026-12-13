# [1920. 基于排列构建数组 (Build Array from Permutation)](https://leetcode.cn/problems/build-array-from-permutation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/build-array-from-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/build-array-from-permutation/description/) | 源码：[JavaScript](./1920%20Build%20Array%20from%20Permutation.js) · [Go](./1920%20Build%20Array%20from%20Permutation.go) · [Rust](./1920%20Build%20Array%20from%20Permutation.rs)

## 题目描述

<p>给你一个 <strong>从 0 开始的排列</strong> <code>nums</code>（<strong>下标也从 0 开始</strong>）。请你构建一个 <strong>同样长度</strong> 的数组 <code>ans</code> ，其中，对于每个 <code>i</code>（<code>0 &lt;= i &lt; nums.length</code>），都满足 <code>ans[i] = nums[nums[i]]</code> 。返回构建好的数组 <code>ans</code> 。</p>

<p><strong>从 0 开始的排列</strong> <code>nums</code> 是一个由 <code>0</code> 到&nbsp;<code>nums.length - 1</code>（<code>0</code> 和 <code>nums.length - 1</code> 也包含在内）的不同整数组成的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,2,1,5,3,4]
<strong>输出：</strong>[0,1,2,4,5,3]<strong>
解释：</strong>数组 ans 构建如下：
ans = [nums[nums[0]], nums[nums[1]], nums[nums[2]], nums[nums[3]], nums[nums[4]], nums[nums[5]]]
    = [nums[0], nums[2], nums[1], nums[5], nums[3], nums[4]]
    = [0,1,2,4,5,3]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,0,1,2,3,4]
<strong>输出：</strong>[4,5,0,1,2,3]
<strong>解释：</strong>数组 ans 构建如下：
ans = [nums[nums[0]], nums[nums[1]], nums[nums[2]], nums[nums[3]], nums[nums[4]], nums[nums[5]]]
    = [nums[5], nums[0], nums[1], nums[2], nums[3], nums[4]]
    = [4,5,0,1,2,3]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt; nums.length</code></li>
	<li><code>nums</code> 中的元素 <strong>互不相同</strong></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能在不使用额外空间的情况下解决此问题吗（即 <code>O(1)</code> 内存）？</p>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $\textit{ans}[i]=\textit{nums}[\textit{nums}[i]]$ 已由题面给出，且允许使用额外数组。直接按定义构造即可，不必原地编码。
>
> 一次遍历写下每个映射，时间为 $O(n)$。

我们可以直接模拟题目描述的过程，构建一个新的数组 $\textit{ans}$，对于每个 $i$，令 $\textit{ans}[i] = \textit{nums}[\textit{nums}[i]]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The definition $\textit{ans}[i]=\textit{nums}[\textit{nums}[i]]$ may use an extra array, so a straightforward comprehension suffices.
>
> One pass writes every mapping in $O(n)$ time.

We can directly simulate the process described in the problem by constructing a new array $\textit{ans}$. For each $i$, let $\textit{ans}[i] = \textit{nums}[\textit{nums}[i]]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列数组 nums"]) --> A["初始化等长结果数组 ans"]
    A --> B["遍历下标 i 从 0 到 n-1"]
    B --> C["按规则映射写入 ans[i] = nums[nums[i]]"]
    C --> D{"遍历结束?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1920 Build Array from Permutation.js](./1920%20Build%20Array%20from%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/build-array-from-permutation/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var buildArray = function (nums) {
    return nums.map(x => nums[x]);
};
```

### Go

> 源码：[1920 Build Array from Permutation.go](./1920%20Build%20Array%20from%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/build-array-from-permutation/description/

func buildArray(nums []int) []int {
	ans := make([]int, len(nums))
	for i, num := range nums {
		ans[i] = nums[num]
	}
	return ans
}
```

### Rust

> 源码：[1920 Build Array from Permutation.rs](./1920%20Build%20Array%20from%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/build-array-from-permutation/description/

impl Solution {
    pub fn build_array(nums: Vec<i32>) -> Vec<i32> {
        nums.iter().map(|&v| nums[v as usize]).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1920](https://leetcode.cn/problems/build-array-from-permutation/description/) · [LeetCode #1920](https://leetcode.com/problems/build-array-from-permutation/description/)。
