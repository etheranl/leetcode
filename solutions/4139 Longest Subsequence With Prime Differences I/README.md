# [4139. 质数差的最长子序列 I (Longest Subsequence With Prime Differences I)](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`贪心`、`脑筋急转弯`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/description/) | 源码：[JavaScript](./4139%20Longest%20Subsequence%20With%20Prime%20Differences%20I.js) · [Go](./4139%20Longest%20Subsequence%20With%20Prime%20Differences%20I.go) · [Rust](./4139%20Longest%20Subsequence%20With%20Prime%20Differences%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果&nbsp;<code>nums</code> 的一个&nbsp;<strong>子序列&nbsp;</strong>中每一对&nbsp;<strong>相邻&nbsp;</strong>元素在原数组中的&nbsp;<strong>下标&nbsp;</strong>差值都是一个&nbsp;<strong>质数 </strong>，那么称它是一个好子序列。</p>

<p>换句话说，如果一个子序列是 <code>[nums[i<sub>1</sub>], nums[i<sub>2</sub>], ..., nums[i<sub>k</sub>]]</code>，其中 <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub></code>，那么对于每个 <code>2 &lt;= j &lt;= k</code>，<code>i<sub>j</sub> - i<sub>j-1</sub></code> 必须是质数。</p>

<p>仅包含单个元素的子序列总是被认为是好子序列。</p>

<p>返回 <code>nums</code> 的&nbsp;<strong>最长好子序列&nbsp;</strong>的长度。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子序列&nbsp;</strong>是指从另一个数组中删除一些或不删除元素，且不改变其余元素顺序而衍生出来的数组。</li>
	<li><strong>质数&nbsp;</strong>是指大于 1 的自然数，且只有 1 和它自身两个因数。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,20,11]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[5, 11]</code>。</li>
	<li>选中的元素下标分别为 0 和 2。</li>
	<li>它们的下标差值为 <code>2 - 0 = 2</code>，这是一个质数。</li>
	<li>因此，答案为 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [12,5,10,13,15,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的最长好子序列之一是 <code>[12, 13, 6]</code>。</li>
	<li>选中的元素下标分别为 0、3 和 5。</li>
	<li>相邻元素之间的下标差值分别为 <code>3 - 0 = 3</code> 和 <code>5 - 3 = 2</code>，两者均为质数。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学（贪心构造）

> **思考**
>
> 条件只约束相邻所选元素的**下标之差**为质数，与数组里的具体数值完全无关。
>
> 为了在 $[0, n - 1]$ 内塞进尽可能多的下标，每一步跨度应尽可能小。最小的质数是 $2$，因此相邻下标差至少为 $2$；而直接全选偶数下标恰好每步都差 $2$，同时达到上界。

设数组长度为 $n$，好子序列所选下标为 $0 \le i_1 < i_2 < \dots < i_k \le n - 1$。

- **上界**：因为每个质数均不小于 $2$，所以

$$
n - 1 \ge i_k - i_1 = \sum_{j=2}^{k} (i_j - i_{j-1}) \ge 2(k - 1) \implies k \le \left\lfloor \frac{n - 1}{2} \right\rfloor + 1 = \left\lfloor \frac{n + 1}{2} \right\rfloor
$$

- **构造可达**：取所有偶数下标 $0, 2, 4, \dots, 2\left(\lfloor (n + 1) / 2 \rfloor - 1\right)$，相邻下标差恒为质数 $2$，长度恰好为 $\lfloor (n + 1) / 2 \rfloor$。

因此直接返回 `(nums.length + 1) >> 1` 即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Math (Greedy Construction)

> **Thinking**
>
> The condition only constrains the **difference between indices** of adjacent chosen elements to be a prime number; it has nothing to do with the actual element values in the array.
>
> To pack as many indices as possible within $[0, n - 1]$, each step should be as small as possible. The smallest prime is $2$, so adjacent index differences must be at least $2$; picking all even indices achieves a step of $2$ at every step, hitting the upper bound.

Let the array length be $n$, and let the chosen indices of a good subsequence be $0 \le i_1 < i_2 < \dots < i_k \le n - 1$.

- **Upper bound**: Since every prime is at least $2$,

$$
n - 1 \ge i_k - i_1 = \sum_{j=2}^{k} (i_j - i_{j-1}) \ge 2(k - 1) \implies k \le \left\lfloor \frac{n - 1}{2} \right\rfloor + 1 = \left\lfloor \frac{n + 1}{2} \right\rfloor
$$

- **Achievability**: Choosing all even indices $0, 2, 4, \dots, 2\left(\lfloor (n + 1) / 2 \rfloor - 1\right)$ gives an adjacent index difference of the prime $2$ everywhere and a length of exactly $\lfloor (n + 1) / 2 \rfloor$.

Therefore, simply return `(nums.length + 1) >> 1`.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["由最小质数为 2 推知相邻选中下标差至少为 2"]
    A --> B["贪心全选所有偶数下标 0, 2, 4, ... 恰好每步差 2"]
    B --> C["计算最大可选个数 (nums.length + 1) 右移 1 位"]
    C --> Z(["返回最长子序列长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4139 Longest Subsequence With Prime Differences I.js](./4139%20Longest%20Subsequence%20With%20Prime%20Differences%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function(nums) {
  return (nums.length + 1) >> 1;
};
```

### Go

> 源码：[4139 Longest Subsequence With Prime Differences I.go](./4139%20Longest%20Subsequence%20With%20Prime%20Differences%20I.go)

```go
// @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/description/

func longestGoodSubsequence(nums []int) int {
	return (len(nums) + 1) >> 1
}
```

### Rust

> 源码：[4139 Longest Subsequence With Prime Differences I.rs](./4139%20Longest%20Subsequence%20With%20Prime%20Differences%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/description/

impl Solution {
    pub fn longest_good_subsequence(nums: Vec<i32>) -> i32 {
        ((nums.len() + 1) / 2) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目来源：[力扣中文 #4139](https://leetcode.cn/problems/longest-subsequence-with-prime-differences-i/description/) · [LeetCode #4139](https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/description/)。
