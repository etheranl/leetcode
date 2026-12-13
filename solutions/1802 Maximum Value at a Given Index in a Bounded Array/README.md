# [1802. 有界数组中指定下标处的最大值 (Maximum Value at a Given Index in a Bounded Array)](https://leetcode.cn/problems/maximum-value-at-a-given-index-in-a-bounded-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-at-a-given-index-in-a-bounded-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/description/) | 源码：[JavaScript](./1802%20Maximum%20Value%20at%20a%20Given%20Index%20in%20a%20Bounded%20Array.js) · [Go](./1802%20Maximum%20Value%20at%20a%20Given%20Index%20in%20a%20Bounded%20Array.go) · [Rust](./1802%20Maximum%20Value%20at%20a%20Given%20Index%20in%20a%20Bounded%20Array.rs)

## 题目描述

<p>给你三个正整数 <code>n</code>、<code>index</code> 和 <code>maxSum</code> 。你需要构造一个同时满足下述所有条件的数组 <code>nums</code>（下标 <strong>从 0 开始</strong> 计数）：</p>

<ul>
	<li><code>nums.length == n</code></li>
	<li><code>nums[i]</code> 是 <strong>正整数</strong> ，其中 <code>0 &lt;= i &lt; n</code></li>
	<li><code>abs(nums[i] - nums[i+1]) &lt;= 1</code> ，其中 <code>0 &lt;= i &lt; n-1</code></li>
	<li><code>nums</code> 中所有元素之和不超过 <code>maxSum</code></li>
	<li><code>nums[index]</code> 的值被 <strong>最大化</strong></li>
</ul>

<p>返回你所构造的数组中的 <code>nums[index]</code> 。</p>

<p>注意：<code>abs(x)</code> 等于 <code>x</code> 的前提是 <code>x &gt;= 0</code> ；否则，<code>abs(x)</code> 等于 <code>-x</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 4, index = 2,  maxSum = 6
<strong>输出：</strong>2
<strong>解释：</strong>数组 [1,1,<strong>2</strong>,1] 和 [1,2,<strong>2</strong>,1] 满足所有条件。不存在其他在指定下标处具有更大值的有效数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 6, index = 1,  maxSum = 10
<strong>输出：</strong>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= maxSum &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= index &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 在相邻差至多为 $1$、总和不超过 $\textit{maxSum}$ 的约束下，要使 $\textit{nums}[\textit{index}]$ 尽可能大。若从大到小枚举该位置的取值再构造全数组，单次校验已是 $O(n)$，而取值上界为 $\textit{maxSum}$，无法承受。
>
> 一旦确定 $\textit{nums}[\textit{index}]=x$，为使总和最小，两侧应尽量按 $x-1,x-2,\ldots$ 递减，触到 $1$ 后保持为 $1$。该最小和随 $x$ 单调递增，因此可对 $x$ 二分，并用闭式求和判断是否不超过 $\textit{maxSum}$。函数 $\textit{sum}(x,\textit{cnt})$ 按 $x$ 是否够填满 $\textit{cnt}$ 个位置分两种情形计算。

根据题目描述，如果我们确定了 $\textit{nums}[\textit{index}]$ 的值为 $x$，此时我们可以找到一个最小的数组总和。也就是说，在 $\textit{index}$ 左侧的数组元素从 $x-1$ 一直递减到 $1$，如果还有剩余的元素，那么剩余的元素都为 $1$；同理，在 $\textit{index}$ 及右侧的数组元素从 $x$ 一直递减到 $1$，如果还有剩余的元素，那么剩余的元素都为 $1$。

这样我们就可以计算出数组的总和，如果总和小于等于 $\textit{maxSum}$，那么此时的 $x$ 是合法的。随着 $x$ 的增大，数组的总和也会增大，因此我们可以使用二分查找的方法，找到一个最大的且符合条件的 $x$。

为了方便计算数组左侧、右侧的元素之和，我们定义一个函数 $\textit{sum}(x, \textit{cnt})$，表示一共有 $\textit{cnt}$ 个元素，且最大值为 $x$ 的数组的总和。函数 $\textit{sum}(x, \textit{cnt})$ 可以分为两种情况：

- 如果 $x \geq \textit{cnt}$，那么数组的总和为 $\frac{(x + x - \textit{cnt} + 1) \times \textit{cnt}}{2}$
- 如果 $x \lt \textit{cnt}$，那么数组的总和为 $\frac{(x + 1) \times x}{2} + \textit{cnt} - x$

接下来，定义二分的左边界 $\textit{left} = 1$，右边界 $\textit{right} = \textit{maxSum}$，然后二分查找 $\textit{nums}[\textit{index}]$ 的值 $\textit{mid}$，如果 $\textit{sum}(\textit{mid} - 1, \textit{index}) + \textit{sum}(\textit{mid}, n - \textit{index}) \leq \textit{maxSum}$，那么此时的 $\textit{mid}$ 是合法的，我们可以将 $\textit{left}$ 更新为 $\textit{mid}$，否则我们将 $\textit{right}$ 更新为 $\textit{mid} - 1$。

最后将 $\textit{left}$ 作为答案返回即可。

时间复杂度 $O(\log M)$，空间复杂度 $O(1)$。其中 $M=\textit{maxSum}$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> We must maximize $\textit{nums}[\textit{index}]$ subject to adjacent differences of at most $1$ and a sum cap $\textit{maxSum}$. Trying every candidate value and building the array costs $O(n)$ per check, and the value can be as large as $\textit{maxSum}$, which is too slow.
>
> Once $\textit{nums}[\textit{index}]=x$ is fixed, the cheapest array decreases as $x-1,x-2,\ldots$ on both sides and stays at $1$ afterwards. That minimum sum grows with $x$, so we binary-search $x$ and test the closed-form sum against $\textit{maxSum}$. The helper $\textit{sum}(x,\textit{cnt})$ distinguishes whether $x$ is large enough to fill all $\textit{cnt}$ positions.

According to the problem description, if we determine the value of $\textit{nums}[\textit{index}]$ as $x$, we can find a minimum array sum. That is, the elements on the left side of $\textit{index}$ in the array decrease from $x-1$ to $1$, and if there are remaining elements, the remaining elements are all $1$; similarly, the elements at $\textit{index}$ and on the right side of the array decrease from $x$ to $1$, and if there are remaining elements, the remaining elements are all $1$.

In this way, we can calculate the sum of the array. If the sum is less than or equal to $\textit{maxSum}$, then the current $x$ is valid. As $x$ increases, the sum of the array will also increase, so we can use the binary search method to find the maximum $x$ that meets the conditions.

To facilitate the calculation of the sum of the elements on the left and right sides of the array, we define a function $\textit{sum}(x, \textit{cnt})$, which represents the sum of an array with $\textit{cnt}$ elements and a maximum value of $x$. The function $\textit{sum}(x, \textit{cnt})$ can be divided into two cases:

- If $x \geq \textit{cnt}$, then the sum of the array is $\frac{(x + x - \textit{cnt} + 1) \times \textit{cnt}}{2}$
- If $x \lt \textit{cnt}$, then the sum of the array is $\frac{(x + 1) \times x}{2} + \textit{cnt} - x$

Next, define the left boundary of the binary search as $\textit{left} = 1$, the right boundary as $\textit{right} = \textit{maxSum}$, and then binary search for the value $\textit{mid}$ of $\textit{nums}[\textit{index}]$. If $\textit{sum}(\textit{mid} - 1, \textit{index}) + \textit{sum}(\textit{mid}, n - \textit{index}) \leq \textit{maxSum}$, then the current $\textit{mid}$ is valid, we can update $\textit{left}$ to $\textit{mid}$, otherwise we update $\textit{right}$ to $\textit{mid} - 1$.

Finally, return $\textit{left}$ as the answer.

The time complexity is $O(\log M)$, and the space complexity is $O(1)$, where $M=\textit{maxSum}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, index, maxSum"]) --> A["二分峰值范围 l = 1, r = maxSum"]
    A --> B{"l 小于 r?"}
    B -->|"是"| C["取上中点 mid = (l + r + 1) // 2"]
    C --> D["按等差递减至 1 补齐左右两侧，求最小总和 minSum"]
    D --> E{"minSum ≤ maxSum?"}
    E -->|"是"| F["mid 可行，抬高下界 l = mid"]
    E -->|"否"| G["超预算，收缩上界 r = mid - 1"]
    F --> B
    G --> B
    B -->|"否"| Z(["返回最大可行峰值 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1802 Maximum Value at a Given Index in a Bounded Array.js](./1802%20Maximum%20Value%20at%20a%20Given%20Index%20in%20a%20Bounded%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/description/
 */

/**
 * @param {number} n
 * @param {number} index
 * @param {number} maxSum
 * @return {number}
 */
var maxValue = function(n, index, maxSum) {
  function minSumRequired(peak) {
    const leftCount = Math.min(index, peak - 1);
    const rightCount = Math.min(n - index - 1, peak - 1);
    let sum = peak;
    sum += (peak - 1 + peak - leftCount) * leftCount / 2;
    sum += (peak - 1 + peak - rightCount) * rightCount / 2;
    sum += (index - leftCount) + (n - index - 1 - rightCount);
    return sum;
  }

  let low = 1;
  let high = maxSum;
  let result = 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (minSumRequired(mid) <= maxSum) {
      result = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return result;
};
```

### Go

> 源码：[1802 Maximum Value at a Given Index in a Bounded Array.go](./1802%20Maximum%20Value%20at%20a%20Given%20Index%20in%20a%20Bounded%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/description/

func maxValue(n int, index int, maxSum int) int {
	sum := func(x, cnt int) int {
		if x >= cnt {
			return (x + x - cnt + 1) * cnt / 2
		}
		return (x+1)*x/2 + cnt - x
	}
	return sort.Search(maxSum, func(x int) bool {
		x++
		return sum(x-1, index)+sum(x, n-index) > maxSum
	})
}
```

### Rust

> 源码：[1802 Maximum Value at a Given Index in a Bounded Array.rs](./1802%20Maximum%20Value%20at%20a%20Given%20Index%20in%20a%20Bounded%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/description/

impl Solution {
    fn get_area(start: u64, end: u64) -> u64 {
        (start + end) * (end + 1 - start) / 2
    }

    pub fn max_value(n: i32, index: i32, max_sum: i32) -> i32 {
        let n = n.cast_unsigned();
        let index = index.cast_unsigned();
        let index = index.min(n - 1 - index);
        let max_sum = max_sum.cast_unsigned() - n;
        let n_u64 = u64::from(n);
        let index_u64 = u64::from(index);
        let max_sum_u64 = u64::from(max_sum);

        (if max_sum_u64 <= (index_u64 + 1).pow(2) {
            max_sum.isqrt()
        } else {
            let threshold =
                Self::get_area(1, n_u64 - index_u64) + Self::get_area(n_u64 - index_u64 * 2, n_u64 - index_u64 - 1);

            if max_sum_u64 <= threshold {
                ((8 * (max_sum_u64 + index_u64 * (index_u64 + 1)) + 1).isqrt() as u32 - index * 2 - 1) / 2
            } else {
                n - index + (max_sum - threshold as u32) / n
            }
        } + 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1802](https://leetcode.cn/problems/maximum-value-at-a-given-index-in-a-bounded-array/description/) · [LeetCode #1802](https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/description/)。
