# [3173. 相邻元素的按位或 (Bitwise OR of Adjacent Elements) 🔒](https://leetcode.cn/problems/bitwise-or-of-adjacent-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/bitwise-or-of-adjacent-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bitwise-or-of-adjacent-elements/description/) | 源码：[JavaScript](./3173%20Bitwise%20OR%20of%20Adjacent%20Elements.js) · [Go](./3173%20Bitwise%20OR%20of%20Adjacent%20Elements.go) · [Rust](./3173%20Bitwise%20OR%20of%20Adjacent%20Elements.rs)

## 题目描述

<p>给定一个长度为 <code>n</code>&nbsp;的数组&nbsp;<code>nums</code>，返回一个长度为 <code>n - 1</code>&nbsp;的数组&nbsp;<code>answer</code>&nbsp;使得&nbsp;<code>answer[i] = nums[i] | nums[i + 1]</code>，其中&nbsp;<code>|</code>&nbsp;表示按位&nbsp;<code>OR</code>&nbsp;操作。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,3,7,15]</span></p>

<p><strong>输出：</strong><span class="example-io">[3,7,15]</span></p>

<p>&nbsp;</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [8,4,2]</span></p>

<p><strong>输出：</strong><span class="example-io">[12,6]</span></p>

<p>&nbsp;</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [5,4,9,11]</span></p>

<p><strong>输出：</strong><span class="example-io">[5,13,11]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i]&nbsp;&lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 答案第 $i$ 位定义为 $\textit{nums}[i]\lor \textit{nums}[i+1]$，与更远元素无关。
>
> 一对一对计算即可，无需前缀或。
>
> 对 `pairwise(nums)` 取或，得到长 $n-1$ 的数组。

我们遍历数组的前 $n - 1$ 个元素，对于每个元素，计算它和它的下一个元素的按位或值，将结果存入答案数组中。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Iteration

> **Thinking**
>
> Entry $i$ is $\textit{nums}[i]\lor \textit{nums}[i+1]$ and does not depend on farther elements.
>
> Each adjacent pair can be evaluated independently.
>
> Map `pairwise(nums)` through OR to obtain an array of length $n-1$.

We iterate through the first $n - 1$ elements of the array. For each element, we calculate the bitwise OR value of it and its next element, and store the result in the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化结果数组 ans"]
    A --> B["从 i = 0 遍历至 n - 2"]
    B --> C["计算 nums[i] 按位或 nums[i + 1]"]
    C --> D["追加至 ans"]
    D --> B
    B --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3173 Bitwise OR of Adjacent Elements.js](./3173%20Bitwise%20OR%20of%20Adjacent%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bitwise-or-of-adjacent-elements/description/
 */

function orArray(nums) {
    return nums.slice(0, -1).map((v, i)=>v | nums[i + 1]);
}
```

### Go

> 源码：[3173 Bitwise OR of Adjacent Elements.go](./3173%20Bitwise%20OR%20of%20Adjacent%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/bitwise-or-of-adjacent-elements/description/

func orArray(nums []int) (ans []int) {
	for i, x := range nums[1:] {
		ans = append(ans, x|nums[i])
	}
	return
}
```

### Rust

> 源码：[3173 Bitwise OR of Adjacent Elements.rs](./3173%20Bitwise%20OR%20of%20Adjacent%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/bitwise-or-of-adjacent-elements/description/

impl Solution {
    pub fn or_array(nums: Vec<i32>) -> Vec<i32> {
        nums.windows(2).map(|w| w[0] | w[1]).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3173](https://leetcode.cn/problems/bitwise-or-of-adjacent-elements/description/) · [LeetCode #3173](https://leetcode.com/problems/bitwise-or-of-adjacent-elements/description/)。
