# [2918. 数组的最小相等和 (Minimum Equal Sum of Two Arrays After Replacing Zeros)](https://leetcode.cn/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/description/) | 源码：[JavaScript](./2918%20Minimum%20Equal%20Sum%20of%20Two%20Arrays%20After%20Replacing%20Zeros.js) · [Go](./2918%20Minimum%20Equal%20Sum%20of%20Two%20Arrays%20After%20Replacing%20Zeros.go) · [Rust](./2918%20Minimum%20Equal%20Sum%20of%20Two%20Arrays%20After%20Replacing%20Zeros.rs)

## 题目描述

<p>给你两个由正整数和 <code>0</code> 组成的数组 <code>nums1</code> 和 <code>nums2</code> 。</p>

<p>你必须将两个数组中的<strong> 所有</strong> <code>0</code> 替换为 <strong>严格</strong> 正整数，并且满足两个数组中所有元素的和 <strong>相等</strong> 。</p>

<p>返回 <strong>最小</strong> 相等和 ，如果无法使两数组相等，则返回 <code>-1</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [3,2,0,1,0], nums2 = [6,5,0]
<strong>输出：</strong>12
<strong>解释：</strong>可以按下述方式替换数组中的 0 ：
- 用 2 和 4 替换 nums1 中的两个 0 。得到 nums1 = [3,2,2,1,4] 。
- 用 1 替换 nums2 中的一个 0 。得到 nums2 = [6,5,1] 。
两个数组的元素和相等，都等于 12 。可以证明这是可以获得的最小相等和。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,0,2,0], nums2 = [1,4]
<strong>输出：</strong>-1
<strong>解释：</strong>无法使两个数组的和相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> 每个 $0$ 至少换成 $1$，故两数组可达和的下界分别是把 $0$ 都看成 $1$ 后的 $s_1,s_2$。若无 $0$，和便固定，无法再抬升。
>
> 不妨设 $s_1 \le s_2$。相等则答案即该值；若 $s_1 < s_2$，则较小一侧必须仍有 $0$ 才能补齐到 $s_2$，否则无解。把零个数与求和一并扫描即可判定。

我们记把数组中的 $0$ 视为 $1$，统计两个数组的和，分别记为 $s_1$ 和 $s_2$。不妨设 $s_1 \le s_2$。

- 如果 $s_1 = s_2$，那么答案就是 $s_1$。
- 如果 $s_1 \lt s_2$，那么 $\textit{nums1}$ 中必须存在 $0$，才能使得两个数组的和相等，此时的答案就是 $s_2$。否则，说明无法使两个数组的和相等，返回 $-1$。

时间复杂度 $O(n + m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> Each zero becomes at least $1$, so the lower bounds $s_1,s_2$ are the sums after treating zeros as ones. An array with no zero cannot increase its sum.
>
> Assume $s_1 \le s_2$. Equality yields that common value; if $s_1 < s_2$, the smaller array must still contain a zero to reach $s_2$, otherwise the instance is impossible. One pass that sums and counts zeros decides the cases.

We consider the case where we treat all $0$s in the array as $1$s, and calculate the sum of the two arrays separately, denoted as $s_1$ and $s_2$. Without loss of generality, we assume that $s_1 \le s_2$.

- If $s_1 = s_2$, then the answer is $s_1$.
- If $s_1 \lt s_2$, then there must exist a $0$ in $\textit{nums1}$ to make the sum of the two arrays equal. In this case, the answer is $s_2$. Otherwise, it means that it is impossible to make the sum of the two arrays equal, and we return $-1$.

The time complexity is $O(n + m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums1}$ and $\textit{nums2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["将 0 视作 1 求最小和 s1, s2 并记是否含 0"]
    A --> B["交换保证 s1 ≤ s2"]
    B --> C{"s1 == s2?"}
    C -->|"是"| Z1(["直接返回相等和 s1"])
    C -->|"否"| D{"较小和一侧含有 0?"}
    D -->|"是"| Z2(["可补齐差值返回 s2"])
    D -->|"否"| Z3(["无法增大较小和返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2918 Minimum Equal Sum of Two Arrays After Replacing Zeros.js](./2918%20Minimum%20Equal%20Sum%20of%20Two%20Arrays%20After%20Replacing%20Zeros.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minSum(nums1, nums2) {
    let [s1, s2] = [
        0,
        0
    ];
    let hasZero = false;
    for (const x of nums1){
        if (x === 0) {
            hasZero = true;
        }
        s1 += Math.max(x, 1);
    }
    for (const x of nums2){
        s2 += Math.max(x, 1);
    }
    if (s1 > s2) {
        return minSum(nums2, nums1);
    }
    if (s1 === s2) {
        return s1;
    }
    return hasZero ? s2 : -1;
}
```

### Go

> 源码：[2918 Minimum Equal Sum of Two Arrays After Replacing Zeros.go](./2918%20Minimum%20Equal%20Sum%20of%20Two%20Arrays%20After%20Replacing%20Zeros.go)

```go
// @desc see:https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/description/

func minSum(nums1 []int, nums2 []int) int64 {
	s1, s2 := 0, 0
	hasZero := false
	for _, x := range nums1 {
		if x == 0 {
			hasZero = true
		}
		s1 += max(x, 1)
	}
	for _, x := range nums2 {
		s2 += max(x, 1)
	}
	if s1 > s2 {
		return minSum(nums2, nums1)
	}
	if s1 == s2 {
		return int64(s1)
	}
	if hasZero {
		return int64(s2)
	}
	return -1
}
```

### Rust

> 源码：[2918 Minimum Equal Sum of Two Arrays After Replacing Zeros.rs](./2918%20Minimum%20Equal%20Sum%20of%20Two%20Arrays%20After%20Replacing%20Zeros.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/description/

impl Solution {
    fn analyze(nums: &[u32]) -> (u64, u64) {
        let mut zeroes = 0;
        let mut sum = 0;

        for &num in nums {
            zeroes += u32::from(num == 0);
            sum += u64::from(num);
        }

        if zeroes == 0 {
            (sum, sum)
        } else {
            (sum + u64::from(zeroes), u64::MAX)
        }
    }

    pub fn min_sum(nums1: Vec<i32>, nums2: Vec<i32>) -> i64 {
        let nums1 = nums1.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let nums2 = nums2.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let (min1, max1) = Self::analyze(&nums1);
        let (min2, max2) = Self::analyze(&nums2);

        (if max1 < min2 || max2 < min1 {
            u64::MAX
        } else {
            min1.max(min2)
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2918](https://leetcode.cn/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/description/) · [LeetCode #2918](https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/description/)。
