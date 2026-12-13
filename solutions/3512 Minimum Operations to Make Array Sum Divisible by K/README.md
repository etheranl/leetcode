# [3512. 使数组和能被 K 整除的最少操作次数 (Minimum Operations to Make Array Sum Divisible by K)](https://leetcode.cn/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/) | 源码：[JavaScript](./3512%20Minimum%20Operations%20to%20Make%20Array%20Sum%20Divisible%20by%20K.js) · [Go](./3512%20Minimum%20Operations%20to%20Make%20Array%20Sum%20Divisible%20by%20K.go) · [Rust](./3512%20Minimum%20Operations%20to%20Make%20Array%20Sum%20Divisible%20by%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。你可以执行以下操作任意次：</p>

<ul>
	<li>选择一个下标&nbsp;<code>i</code>，并将 <code>nums[i]</code> 替换为 <code>nums[i] - 1</code>。</li>
</ul>

<p>返回使数组元素之和能被 <code>k</code> 整除所需的<strong>最小</strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,9,7], k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对 <code>nums[1] = 9</code> 执行 4 次操作。现在 <code>nums = [3, 5, 7]</code>。</li>
	<li>数组之和为 15，可以被 5 整除。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,1,3], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组之和为 8，已经可以被 4 整除。因此不需要操作。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,2], k = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对 <code>nums[0] = 3</code> 执行 3 次操作，对 <code>nums[1] = 2</code> 执行 2 次操作。现在 <code>nums = [0, 0]</code>。</li>
	<li>数组之和为 0，可以被 6 整除。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：求和取模

> **思考**
>
> 每次操作使某个元素减 $1$，总和随之减 $1$。目标是总和能被 $k$ 整除，故最少次数等于 $S \bmod k$。
>
> 一次遍历求和再取模即可，不必模拟每次减一。

题目实际上是求数组元素之和对 $k$ 取模的结果。因此，我们只需要遍历数组，计算出所有元素之和，然后对 $k$ 取模，最后返回这个结果即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sum and Modulo

> **Thinking**
>
> Each operation decreases one element by $1$, hence the total sum by $1$. The sum is divisible by $k$ after exactly $S \bmod k$ operations.
>
> A single pass that sums and reduces modulo $k$ is enough; there is no need to simulate each decrement.

The problem essentially asks for the result of the sum of the array elements modulo $k$. Therefore, we only need to iterate through the array, calculate the sum of all elements, and then take the modulo $k$. Finally, return this result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["初始化累加和 sum = 0"]
    A --> B["遍历 nums 累加所有元素"]
    B --> C["计算余数 rem = sum mod k"]
    C --> Z(["返回最少操作次数 rem"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3512 Minimum Operations to Make Array Sum Divisible by K.js](./3512%20Minimum%20Operations%20to%20Make%20Array%20Sum%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, k) {
    return nums.reduce((acc, x)=>acc + x, 0) % k;
}
```

### Go

> 源码：[3512 Minimum Operations to Make Array Sum Divisible by K.go](./3512%20Minimum%20Operations%20to%20Make%20Array%20Sum%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/

func minOperations(nums []int, k int) (ans int) {
	for _, x := range nums {
		ans = (ans + x) % k
	}
	return
}
```

### Rust

> 源码：[3512 Minimum Operations to Make Array Sum Divisible by K.rs](./3512%20Minimum%20Operations%20to%20Make%20Array%20Sum%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        nums.iter().sum::<i32>() % k
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3512](https://leetcode.cn/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/) · [LeetCode #3512](https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/)。
