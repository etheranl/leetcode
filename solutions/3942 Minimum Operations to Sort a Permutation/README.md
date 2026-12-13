# [3942. 排序排列的最少操作数 (Minimum Operations to Sort a Permutation)](https://leetcode.cn/problems/minimum-operations-to-sort-a-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-sort-a-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/description/) | 源码：[JavaScript](./3942%20Minimum%20Operations%20to%20Sort%20a%20Permutation.js) · [Go](./3942%20Minimum%20Operations%20to%20Sort%20a%20Permutation.go) · [Rust](./3942%20Minimum%20Operations%20to%20Sort%20a%20Permutation.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums</code> 是区间 <code>[0..n - 1]</code> 中所有数字的一个<strong>排列</strong>。</p>

<p>你<strong>&nbsp;只能&nbsp;</strong>执行以下操作：</p>

<ul>
	<li><strong>反转&nbsp;</strong>整个数组。</li>
	<li><strong>左旋一位</strong>：将第一个元素移动到数组末尾，其余元素整体向左移动一位。</li>
</ul>

<p>返回将数组按<strong>&nbsp;递增&nbsp;</strong>顺序排序所需的<strong>&nbsp;最少</strong>&nbsp;操作次数。如果仅使用给定操作无法将数组排序，则返回 <code>-1</code>。</p>

<p><strong>排列&nbsp;</strong>是数组中所有元素的一种重新排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>左旋一位：<code>[2, 1, 0]</code></li>
	<li>反转数组：<code>[0, 1, 2]</code></li>
</ul>

<p>数组在 2 次操作后变为有序，这是最少操作次数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>反转数组：<code>[2, 0, 1]</code></li>
	<li>左旋一位：<code>[0, 1, 2]</code></li>
</ul>

<p>数组在 2 次操作后变为有序，这是最少操作次数。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,0,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>无法将该数组变为 <code>[0, 1, 2, 3]</code>。因此答案为 <code>-1</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= n - 1</code></li>
	<li><code>nums</code> 是从 0 到 <code>n - 1</code> 的整数排列。</li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 允许的操作是旋转与翻转的组合，并不能任意重排。排列若能排序，从 $0$ 出发沿环看必须是单调递增或沿反方向单调递增。
>
> 找到 $0$ 的位置 $\textit{zero}$，检查步长 $+1$ 与 $-1$ 两种环序是否递增。对每种合法方向，旋转次数与「先翻再旋再翻」的次数可直接由 $\textit{zero}$ 与 $n$ 算出，取最小；两种方向都不成立则无法排序。
>
> 验证为 $O(n)$，无需模拟每一步操作。

我们首先找到数字 0 在数组中的位置，记为 $\textit{zero}$。

接下来，我们需要检查从数字 0 开始，向右是否递增，以及从数字 0 开始，向左是否递增。

如果从数字 0 开始，向右递增，那么我们可以通过以下两种方式将数组排序：

- 直接旋转：将数组左旋 $\textit{zero}$ 位。
- 先翻转，再旋转，再翻转回来：先反转数组，然后将数组左旋 $n - \textit{zero}$ 位，最后再反转数组。

如果从数字 0 开始，向左递增，那么我们可以通过以下两种方式将数组排序：

- 先旋转，再翻转：先将数组左旋 $\textit{zero} + 1$ 位，将数字 0 移动到数组末尾，然后再反转数组。
- 先翻转，再旋转：先反转数组，然后将数组左旋 $n - \textit{zero} - 1$ 位，将数字 0 移动到数组开头。

我们计算上述四种方式的操作次数，并返回其中的最小值。如果无法将数组排序，则返回 -1。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> The allowed operations are combinations of rotate and reverse, not arbitrary permutations. If the array can be sorted, the cyclic order starting at $0$ must be increasing in one direction or the other.
>
> Locate $0$ at $\textit{zero}$ and test step $+1$ and step $-1$. For each valid direction the rotate count and the “reverse–rotate–reverse” count follow from $\textit{zero}$ and $n$; take the minimum, or report impossible if neither direction is sorted.
>
> The check is $O(n)$ and never simulates the operations step by step.

We first find the position of `0` in the array, denoted as $\textit{zero}$.

Next, we check whether the sequence is increasing when traversing right from `0`, and whether it is increasing when traversing left from `0`.

If it is increasing to the right from `0`, we can sort the array in either of the following two ways:

- Rotate directly: left-rotate the array by $\textit{zero}$ positions.
- Reverse, rotate, then reverse back: reverse the array, left-rotate it by $n - \textit{zero}$ positions, then reverse it again.

If it is increasing to the left from `0`, we can sort the array in either of the following two ways:

- Rotate, then reverse: left-rotate the array by $\textit{zero} + 1$ positions to move `0` to the end, then reverse the array.
- Reverse, then rotate: reverse the array, then left-rotate it by $n - \textit{zero} - 1$ positions to move `0` to the beginning.

We compute the number of operations for all four methods above and return the minimum. If sorting is impossible, return `-1`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums"]) --> A["查找元素 0 的所在下标 zero"]
    A --> B["分别按步长 +1 与 -1 绕环验证单调递增"]
    B --> C{"存在合法单调环方向?"}
    C -->|"否"| D(["返回 -1 表示无法排序"])
    C -->|"是"| E["由 zero 与 n 直接算出纯旋转及翻转组合次数"]
    E --> Z(["返回各合法方案中的最小操作数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3942 Minimum Operations to Sort a Permutation.js](./3942%20Minimum%20Operations%20to%20Sort%20a%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const n = nums.length;
    const zero = nums.indexOf(0);
    const check = (step)=>{
        for(let i = 1; i < n; i++){
            const prev = (zero + (i - 1) * step + n) % n;
            const curr = (zero + i * step + n) % n;
            if (nums[prev] > nums[curr]) {
                return false;
            }
        }
        return true;
    };
    let ans = Number.MAX_SAFE_INTEGER;
    if (check(1)) {
        ans = Math.min(ans, zero);
        ans = Math.min(ans, n - zero + 2);
    }
    if (check(-1)) {
        ans = Math.min(ans, zero + 2);
        ans = Math.min(ans, n - zero);
    }
    return ans === Number.MAX_SAFE_INTEGER ? -1 : ans;
}
```

### Go

> 源码：[3942 Minimum Operations to Sort a Permutation.go](./3942%20Minimum%20Operations%20to%20Sort%20a%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/description/

func minOperations(nums []int) int {
	n := len(nums)

	zero := 0
	for i, x := range nums {
		if x == 0 {
			zero = i
			break
		}
	}

	check := func(step int) bool {
		for i := 1; i < n; i++ {
			prev := (zero + (i-1)*step + n) % n
			curr := (zero + i*step + n) % n

			if nums[prev] > nums[curr] {
				return false
			}
		}

		return true
	}

	ans := math.MaxInt

	if check(1) {
		ans = min(ans, zero)
		ans = min(ans, n-zero+2)
	}

	if check(-1) {
		ans = min(ans, zero+2)
		ans = min(ans, n-zero)
	}

	if ans == math.MaxInt {
		return -1
	}

	return ans
}
```

### Rust

> 源码：[3942 Minimum Operations to Sort a Permutation.rs](./3942%20Minimum%20Operations%20to%20Sort%20a%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len() as i32;
        let zero = nums.iter().position(|&x| x == 0).unwrap() as i32;

        let check = |step: i32| -> bool {
            for i in 1..n {
                let prev = (zero + (i - 1) * step + n) % n;
                let curr = (zero + i * step + n) % n;
                if nums[prev as usize] > nums[curr as usize] {
                    return false;
                }
            }
            true
        };

        let mut ans = i32::MAX;

        if check(1) {
            ans = ans.min(zero);
            ans = ans.min(n - zero + 2);
        }

        if check(-1) {
            ans = ans.min(zero + 2);
            ans = ans.min(n - zero);
        }

        if ans == i32::MAX {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3942](https://leetcode.cn/problems/minimum-operations-to-sort-a-permutation/description/) · [LeetCode #3942](https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/description/)。
