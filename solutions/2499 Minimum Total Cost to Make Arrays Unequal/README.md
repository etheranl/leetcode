# [2499. 让数组不相等的最小总代价 (Minimum Total Cost to Make Arrays Unequal)](https://leetcode.cn/problems/minimum-total-cost-to-make-arrays-unequal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-total-cost-to-make-arrays-unequal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/description/) | 源码：[JavaScript](./2499%20Minimum%20Total%20Cost%20to%20Make%20Arrays%20Unequal.js) · [Go](./2499%20Minimum%20Total%20Cost%20to%20Make%20Arrays%20Unequal.go) · [Rust](./2499%20Minimum%20Total%20Cost%20to%20Make%20Arrays%20Unequal.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;，两者长度都为&nbsp;<code>n</code>&nbsp;。</p>

<p>每次操作中，你可以选择交换 <code>nums1</code>&nbsp;中任意两个下标处的值。操作的 <strong>开销</strong>&nbsp;为两个下标的 <strong>和</strong>&nbsp;。</p>

<p>你的目标是对于所有的 <code>0 &lt;= i &lt;= n - 1</code>&nbsp;，都满足&nbsp;<code>nums1[i] != nums2[i]</code>&nbsp;，你可以进行 <strong>任意次</strong>&nbsp;操作，请你返回达到这个目标的 <strong>最小</strong>&nbsp;总代价。</p>

<p>请你返回让<em>&nbsp;</em><code>nums1</code> 和&nbsp;<code>nums2</code><em>&nbsp;</em>满足上述条件的 <strong>最小总代价</strong> ，如果无法达成目标，返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,2,3,4,5], nums2 = [1,2,3,4,5]
<b>输出：</b>10
<b>解释：</b>
实现目标的其中一种方法为：
- 交换下标为 0 和 3 的两个值，代价为 0 + 3 = 3 。现在 nums1 = [4,2,3,1,5] 。
- 交换下标为 1 和 2 的两个值，代价为 1 + 2 = 3 。现在 nums1 = [4,3,2,1,5] 。
- 交换下标为 0 和 4 的两个值，代价为 0 + 4 = 4 。现在 nums1 = [5,3,2,1,4] 。
最后，对于每个下标 i ，都有 nums1[i] != nums2[i] 。总代价为 10 。
还有别的交换值的方法，但是无法得到代价和小于 10 的方案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums1 = [2,2,2,1,3], nums2 = [1,2,2,3,3]
<b>输出：</b>10
<b>解释：</b>
实现目标的一种方法为：
- 交换下标为 2 和 3 的两个值，代价为 2 + 3 = 5 。现在 nums1 = [2,2,1,2,3] 。
- 交换下标为 1 和 4 的两个值，代价为 1 + 4 = 5 。现在 nums1 = [2,3,1,2,2] 。
总代价为 10 ，是所有方案中的最小代价。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,2,2], nums2 = [1,2,2]
<b>输出：</b>-1
<b>解释：</b>
不管怎么操作，都无法满足题目要求。
所以返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 相等位置必须换出去，下标之和先计入这些强制交换。若某值在强制位置中超过一半，则无法在内部两两交换消化，还得到其他位置找与该值无关的一对，再累加那些下标。
>
> 先统计 $a_i=b_i$ 的次数；若最大频次 $v$ 满足 $2v>\textit{same}$，超额 $2v-\textit{same}$ 必须向外交换。再扫 $a\ne b$ 且两端都不是该主导值的位置。仍有剩余则无解。

我们先同时遍历数组 `nums1` 和 `nums2`，统计相同位置上的值相同的个数 $\textit{same}$，这些位置上的值必须交换，因此，将这些位置下标累加到答案中。另外，用数组或哈希表 `cnt` 统计这些相同值的出现次数。

如果所有相同值的出现次数均不超过 $\textit{same}$ 的一半，那么意味着，我们可以在其内部，通过两两交换，使得对应位置上的值不同，而这些交换，已经在上面累加下标时计入了答案中了，无需额外的代价。否则，如果某个值的出现次数超过 $\textit{same}$ 的一半，那么对于这个值就是多出的个数，我们需要在数组的其他位置上找到合适的，进行交换。这里我们可以直接遍历一遍数组得出。

如果最终还有剩余位置未能交换，说明无法达成目标，返回 $-1$ 即可，否则返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums1}$ 或 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Positions where the two arrays already match must be swapped away; their indices are paid first. If one value occupies more than half of those positions, they cannot pair among themselves and extra swaps with other indices are required.
>
> Count equal positions. If the leading frequency $v$ has $2v>\textit{same}$, $2v-\textit{same}$ extras must go outside. Then take $a\ne b$ positions that avoid that leading value. Leftover extras mean impossible.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["扫描相等位置累计下标和 ans 并统计主导众数"]
    A --> B{"2 × 众数频次 v 大于冲突总数 same?"}
    B -->|"否"| Z(["直接返回累计代价 ans"])
    B -->|"是"| C["计算需向外交换的超额数 need = 2v - same"]
    C --> D["遍历非冲突且两数均非众数的位置累加下标并递减 need"]
    D --> E{"最终 need 归零?"}
    E -->|"是"| Z
    E -->|"否"| F(["无解返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2499 Minimum Total Cost to Make Arrays Unequal.js](./2499%20Minimum%20Total%20Cost%20to%20Make%20Arrays%20Unequal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minimumTotalCost = function(nums1, nums2) {
  const n = nums1.length;
  const conflictIndices = [];
  const valueCount = new Map();

  for (let i = 0; i < n; i++) {
    if (nums1[i] === nums2[i]) {
      conflictIndices.push(i);
      valueCount.set(nums1[i], (valueCount.get(nums1[i]) || 0) + 1);
    }
  }

  if (conflictIndices.length === 0) return 0;

  let dominantValue = -1;
  let maxCount = 0;

  for (const [value, count] of valueCount) {
    if (count > maxCount) {
      maxCount = count;
      dominantValue = value;
    }
  }

  const swapsNeeded = conflictIndices.length;
  let helpersNeeded = Math.max(0, 2 * maxCount - swapsNeeded);

  const helperIndices = [];
  for (let i = 0; i < n && helpersNeeded > 0; i++) {
    if (nums1[i] !== nums2[i] && nums1[i] !== dominantValue && nums2[i] !== dominantValue) {
      helperIndices.push(i);
      helpersNeeded--;
    }
  }

  if (helpersNeeded > 0) return -1;

  const allIndices = [...conflictIndices, ...helperIndices];
  allIndices.sort((a, b) => a - b);

  let result = 0;
  for (let i = 0; i < allIndices.length; i++) {
    result += allIndices[i];
  }

  return result;
};
```

### Go

> 源码：[2499 Minimum Total Cost to Make Arrays Unequal.go](./2499%20Minimum%20Total%20Cost%20to%20Make%20Arrays%20Unequal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/description/

func minimumTotalCost(nums1 []int, nums2 []int) (ans int64) {
	same, n := 0, len(nums1)
	cnt := make([]int, n+1)
	for i, a := range nums1 {
		b := nums2[i]
		if a == b {
			same++
			ans += int64(i)
			cnt[a]++
		}
	}
	var m, lead int
	for i, v := range cnt {
		if t := v*2 - same; t > 0 {
			m = t
			lead = i
			break
		}
	}
	for i, a := range nums1 {
		b := nums2[i]
		if m > 0 && a != b && a != lead && b != lead {
			ans += int64(i)
			m--
		}
	}
	if m > 0 {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[2499 Minimum Total Cost to Make Arrays Unequal.rs](./2499%20Minimum%20Total%20Cost%20to%20Make%20Arrays%20Unequal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/description/

impl Solution {
    pub fn minimum_total_cost(nums1: Vec<i32>, nums2: Vec<i32>) -> i64 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2499](https://leetcode.cn/problems/minimum-total-cost-to-make-arrays-unequal/description/) · [LeetCode #2499](https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/description/)。
