# [3587. 最小相邻交换至奇偶交替 (Minimum Adjacent Swaps to Alternate Parity)](https://leetcode.cn/problems/minimum-adjacent-swaps-to-alternate-parity/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-adjacent-swaps-to-alternate-parity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/description/) | 源码：[JavaScript](./3587%20Minimum%20Adjacent%20Swaps%20to%20Alternate%20Parity.js) · [Go](./3587%20Minimum%20Adjacent%20Swaps%20to%20Alternate%20Parity.go) · [Rust](./3587%20Minimum%20Adjacent%20Swaps%20to%20Alternate%20Parity.rs)

## 题目描述

<p>给你一个由互不相同的整数组成的数组 <code>nums</code>&nbsp;。</p>

<p>在一次操作中，你可以交换任意两个&nbsp;<strong>相邻&nbsp;</strong>元素。</p>

<p>在一个排列中，当所有相邻元素的奇偶性交替出现，我们认为该排列是 <strong>有效排列</strong>。这意味着每对相邻元素中一个是偶数，一个是奇数。</p>

<p>请返回将 <code>nums</code> 变成任意一种&nbsp;<strong>有效排列</strong>&nbsp;所需的最小相邻交换次数。</p>

<p>如果无法重排 <code>nums</code> 来获得有效排列，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4,6,5,7]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>将 5 和 6 交换，数组变成&nbsp; <code>[2,4,5,6,7]</code></p>

<p>将 5 和 4&nbsp;交换，数组变成&nbsp; <code>[2,5,4,6,7]</code></p>

<p>将 6&nbsp;和 7&nbsp;交换，数组变成&nbsp;&nbsp;<code>[2,5,4,7,6]</code>。此时是一个有效排列。因此答案是 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4,5,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>将 4&nbsp;和 5&nbsp;交换，数组变成 <code>[2,5,4,7]</code>。此时是一个有效排列。因此答案是 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>数组已经是有效排列，因此不需要任何操作。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><b>输入：</b>&nbsp;<span class="example-io">nums = [4,5,6,8]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<p>没有任何一种排列可以满足奇偶交替的要求，因此返回 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code>&nbsp;中的所有元素都是 <strong>唯一</strong> 的</li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论 + 贪心

> **思考**
>
> 奇偶交替的排列至多两种模板：偶位放偶数或偶位放奇数。两类个数之差超过 $1$ 则不可能。
>
> 记录奇数、偶数的现下标，将它们匹配到模板位置 $0,2,4,\ldots$，相邻交换次数等于下标差之和。个数相等时两种模板都算并取较小值。

对于一个有效排列，奇数和偶数的个数只能相差 1 或者相等。因此，如果奇数和偶数的个数相差超过 1，则无法构成有效排列，直接返回 -1。

我们用一个数组 $\textit{pos}$ 来存储奇数和偶数的下标，其中 $\textit{pos}[0]$ 存储偶数的下标，而 $\textit{pos}[1]$ 存储奇数的下标。

如果奇数和偶数的个数相等，则可以有两种有效排列：奇数在偶数前面，或者偶数在奇数前面。我们可以计算这两种排列的交换次数，取最小值。

如果奇数的个数大于偶数的个数，则只有一种有效排列，即奇数在偶数前面。此时，我们只需要计算这种排列的交换次数。

因此，我们定义一个函数 $\textit{calc}(k)$，其中 $k$ 表示第一个元素的奇偶性（0 表示偶数，1 表示奇数）。该函数计算从当前排列到以 $k$ 开头的有效排列所需的交换次数。我们只需要遍历 $\textit{pos}[k]$ 中的下标，计算每个下标与其在有效排列中的位置之间的差值之和。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Case Analysis + Greedy

> **Thinking**
>
> An alternating-parity permutation has at most two templates: even indices even, or even indices odd. If the two counts differ by more than $1$, it is impossible.
>
> Store the current indices of each parity and match them to the template slots $0,2,4,\ldots$. Adjacent swaps equal the sum of index gaps. When the counts are equal, try both templates and keep the smaller sum.

For a valid arrangement, the number of odd and even numbers can only differ by 1 or be equal. Therefore, if the difference between the number of odd and even numbers is greater than 1, it is impossible to form a valid arrangement, and we should return -1 directly.

We use an array $\textit{pos}$ to store the indices of odd and even numbers, where $\textit{pos}[0]$ stores the indices of even numbers and $\textit{pos}[1]$ stores the indices of odd numbers.

If the number of odd and even numbers is equal, there are two valid arrangements: odd numbers before even numbers, or even numbers before odd numbers. We can calculate the number of swaps required for both arrangements and take the minimum.

If the number of odd numbers is greater than the number of even numbers, there is only one valid arrangement, which is odd numbers before even numbers. In this case, we only need to calculate the number of swaps for this arrangement.

Therefore, we define a function $\textit{calc}(k)$, where $k$ indicates the parity of the first element (0 for even, 1 for odd). This function calculates the number of swaps needed to transform the current arrangement into a valid arrangement starting with $k$. We just need to iterate over the indices in $\textit{pos}[k]$ and sum the differences between each index and its position in the valid arrangement.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["分别收集偶数与奇数的下标列表 pos[0], pos[1]"]
    A --> B{"两类个数差 大于 1?"}
    B -->|"是"| Z(["无法交替返回 -1"])
    B -->|"否"| C["定义 calc 计算把某类放到偶数位 0,2,4 的下标差和"]
    C --> D{"两类个数是否相等?"}
    D -->|"是"| E(["取 calc(0) 与 calc(1) 的较小值"])
    D -->|"否"| F(["返回数量较多一类放偶数位的 calc 结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3587 Minimum Adjacent Swaps to Alternate Parity.js](./3587%20Minimum%20Adjacent%20Swaps%20to%20Alternate%20Parity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minSwaps(nums) {
    const pos = [
        [],
        []
    ];
    for(let i = 0; i < nums.length; ++i){
        pos[nums[i] & 1].push(i);
    }
    if (Math.abs(pos[0].length - pos[1].length) > 1) {
        return -1;
    }
    const calc = (k)=>{
        let res = 0;
        for(let i = 0; i < nums.length; i += 2){
            res += Math.abs(pos[k][i >> 1] - i);
        }
        return res;
    };
    if (pos[0].length > pos[1].length) {
        return calc(0);
    }
    if (pos[0].length < pos[1].length) {
        return calc(1);
    }
    return Math.min(calc(0), calc(1));
}
```

### Go

> 源码：[3587 Minimum Adjacent Swaps to Alternate Parity.go](./3587%20Minimum%20Adjacent%20Swaps%20to%20Alternate%20Parity.go)

```go
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/description/

func minSwaps(nums []int) int {
	pos := [2][]int{}
	for i, x := range nums {
		pos[x&1] = append(pos[x&1], i)
	}
	if abs(len(pos[0])-len(pos[1])) > 1 {
		return -1
	}
	calc := func(k int) int {
		res := 0
		for i := 0; i < len(nums); i += 2 {
			res += abs(pos[k][i/2] - i)
		}
		return res
	}
	if len(pos[0]) > len(pos[1]) {
		return calc(0)
	}
	if len(pos[0]) < len(pos[1]) {
		return calc(1)
	}
	return min(calc(0), calc(1))
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3587 Minimum Adjacent Swaps to Alternate Parity.rs](./3587%20Minimum%20Adjacent%20Swaps%20to%20Alternate%20Parity.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/description/

impl Solution {
    pub fn min_swaps(nums: Vec<i32>) -> i32 {
        let n = nums.len() as i32;
        let mut target = 0;
        let mut cost_1 = 0;
        let mut cost_2 = 0;

        (0..).zip(nums).for_each(|(i, num)| {
            if num & 1 == 0 {
                cost_1 += i32::abs_diff(i, target);
                cost_2 += i32::abs_diff(i, target + 1);
                target += 2;
            }
        });

        match target - n {
            -1 => cost_2,
            0 => u32::min(cost_1, cost_2),
            1 => cost_1,
            _ => u32::MAX,
        }
        .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3587](https://leetcode.cn/problems/minimum-adjacent-swaps-to-alternate-parity/description/) · [LeetCode #3587](https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/description/)。
