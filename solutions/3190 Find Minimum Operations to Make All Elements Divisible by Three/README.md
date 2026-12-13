# [3190. 使所有元素都可以被 3 整除的最少操作数 (Find Minimum Operations to Make All Elements Divisible by Three)](https://leetcode.cn/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/) | 源码：[JavaScript](./3190%20Find%20Minimum%20Operations%20to%20Make%20All%20Elements%20Divisible%20by%20Three.js) · [Go](./3190%20Find%20Minimum%20Operations%20to%20Make%20All%20Elements%20Divisible%20by%20Three.go) · [Rust](./3190%20Find%20Minimum%20Operations%20to%20Make%20All%20Elements%20Divisible%20by%20Three.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。一次操作中，你可以将&nbsp;<code>nums</code>&nbsp;中的&nbsp;<strong>任意</strong>&nbsp;一个元素增加或者减少 1 。</p>

<p>请你返回将 <code>nums</code>&nbsp;中所有元素都可以被 3 整除的 <strong>最少</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>通过以下 3 个操作，数组中的所有元素都可以被 3 整除：</p>

<ul>
	<li>将 1 减少 1 。</li>
	<li>将 2 增加 1 。</li>
	<li>将 4 减少 1 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,6,9]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 一次操作将一个数加一或减一。余 $1$ 减一、余 $2$ 加一都只需一步，余 $0$ 不必动。
>
> 没有跨元素的约束，答案即不能被 $3$ 整除的个数。
>
> 遍历计数 $x\bmod 3\neq 0$ 的元素。

我们直接遍历数组 $\textit{nums}$，对于每个元素 $x$，如果 $x \bmod 3 \neq 0$，那么有两种情况：

- 如果 $x \bmod 3 = 1$，我们可以将 $x$ 减少 $1$，使其变为 $x - 1$，此时 $x - 1$ 可以被 $3$ 整除。
- 如果 $x \bmod 3 = 2$，我们可以将 $x$ 增加 $1$，使其变为 $x + 1$，此时 $x + 1$ 可以被 $3$ 整除。

因此，我们只需要统计数组中不能被 $3$ 整除的元素个数，即可得到最少操作次数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> One operation adds or subtracts one from a single value. Remainder $1$ needs a decrement, remainder $2$ an increment, remainder $0$ nothing.
>
> Elements never interact, so the answer is the count of non-multiples of $3$.
>
> Sum the predicate $x\bmod 3\neq 0$.

We directly iterate through the array $\textit{nums}$. For each element $x$, if $x \bmod 3 \neq 0$, there are two cases:

- If $x \bmod 3 = 1$, we can decrease $x$ by $1$ to make it $x - 1$, which is divisible by $3$.
- If $x \bmod 3 = 2$, we can increase $x$ by $1$ to make it $x + 1$, which is divisible by $3$.

Therefore, we only need to count the number of elements in the array that are not divisible by $3$ to get the minimum number of operations.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化操作数 ans = 0"]
    A --> B["遍历元素 x"]
    B --> C{"x % 3 ≠ 0?"}
    C -->|"是"| D["只需加或减 1 即可整除, ans += 1"]
    C -->|"否"| B
    D --> B
    B --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3190 Find Minimum Operations to Make All Elements Divisible by Three.js](./3190%20Find%20Minimum%20Operations%20to%20Make%20All%20Elements%20Divisible%20by%20Three.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumOperations(nums) {
    return nums.reduce((acc, x)=>acc + (x % 3 !== 0 ? 1 : 0), 0);
}
```

### Go

> 源码：[3190 Find Minimum Operations to Make All Elements Divisible by Three.go](./3190%20Find%20Minimum%20Operations%20to%20Make%20All%20Elements%20Divisible%20by%20Three.go)

```go
// @desc see:https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/

func minimumOperations(nums []int) (ans int) {
	for _, x := range nums {
		if x%3 != 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3190 Find Minimum Operations to Make All Elements Divisible by Three.rs](./3190%20Find%20Minimum%20Operations%20to%20Make%20All%20Elements%20Divisible%20by%20Three.rs)

```rust
// @desc see:https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>) -> i32 {
        nums.iter().filter(|&&x| x % 3 != 0).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3190](https://leetcode.cn/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/) · [LeetCode #3190](https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/)。
