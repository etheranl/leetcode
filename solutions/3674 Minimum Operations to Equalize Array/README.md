# [3674. 数组元素相等的最小操作次数 (Minimum Operations to Equalize Array)](https://leetcode.cn/problems/minimum-operations-to-equalize-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`脑筋急转弯`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-equalize-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-equalize-array/description/) | 源码：[JavaScript](./3674%20Minimum%20Operations%20to%20Equalize%20Array.js) · [Go](./3674%20Minimum%20Operations%20to%20Equalize%20Array.go) · [Rust](./3674%20Minimum%20Operations%20to%20Equalize%20Array.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>在一次操作中，可以选择任意子数组 <code>nums[l...r]</code> （<code>0 &lt;= l &lt;= r &lt; n</code>），并将该子数组中的每个元素&nbsp;<strong>替换&nbsp;</strong>为所有元素的&nbsp;<strong>按位与（bitwise AND）</strong>结果。</p>

<p>返回使数组 <code>nums</code> 中所有元素相等所需的最小操作次数。</p>

<p><strong>子数组&nbsp;</strong>是数组中连续的、非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>选择 <code>nums[0...1]</code>：<code>(1 AND 2) = 0</code>，因此数组变为 <code>[0, 0]</code>，所有元素在一次操作后相等。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,5,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 本身是 <code>[5, 5, 5]</code>，所有元素已经相等，因此不需要任何操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 一次操作可把任意子数组全部改成该段的 $\gcd$。若数组已全相等则无需操作；否则对整段操作一次即可变成 $\gcd$。
>
> 因此答案只可能是 $0$ 或 $1$。扫描是否存在与首元素不同的值即可。
>
> $n\le 100$，一次遍历足够。

如果 $\textit{nums}$ 中所有元素都相等，则不需要任何操作；否则，选择整个数组作为子数组进行一次操作即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> One operation replaces a subarray by its $\gcd$. If every entry is already equal, no operation is needed; otherwise one operation on the whole array equalizes it.
>
> The answer is therefore $0$ or $1$. A scan that looks for a value different from the first element decides which.
>
> $n\le 100$ is a single pass.

If all elements in $\textit{nums}$ are equal, no operations are needed; otherwise, we can select the entire array as a subarray and perform one operation.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历元素 x 检查是否全等于 nums[0]"]
    A --> B{"存在不等于 nums[0] 的元素?"}
    B -->|"是"| C(["对全数组执行 1 次 GCD 操作, 返回 1"])
    B -->|"否"| D(["已全部相等, 返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3674 Minimum Operations to Equalize Array.js](./3674%20Minimum%20Operations%20to%20Equalize%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    for (const x of nums){
        if (x !== nums[0]) {
            return 1;
        }
    }
    return 0;
}
```

### Go

> 源码：[3674 Minimum Operations to Equalize Array.go](./3674%20Minimum%20Operations%20to%20Equalize%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-array/description/

func minOperations(nums []int) int {
	for _, x := range nums {
		if x != nums[0] {
			return 1
		}
	}
	return 0
}
```

### Rust

> 源码：[3674 Minimum Operations to Equalize Array.rs](./3674%20Minimum%20Operations%20to%20Equalize%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-array/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut iter = nums.iter().copied();

        i32::from(iter.next().is_some_and(|first| iter.any(|x| x != first)))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3674](https://leetcode.cn/problems/minimum-operations-to-equalize-array/description/) · [LeetCode #3674](https://leetcode.com/problems/minimum-operations-to-equalize-array/description/)。
