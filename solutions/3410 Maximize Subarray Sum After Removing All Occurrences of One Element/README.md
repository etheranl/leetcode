# [3410. 删除所有值为某个元素后的最大子数组和 (Maximize Subarray Sum After Removing All Occurrences of One Element)](https://leetcode.cn/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`分治`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/) | 源码：[JavaScript](./3410%20Maximize%20Subarray%20Sum%20After%20Removing%20All%20Occurrences%20of%20One%20Element.js) · [Go](./3410%20Maximize%20Subarray%20Sum%20After%20Removing%20All%20Occurrences%20of%20One%20Element.go) · [Rust](./3410%20Maximize%20Subarray%20Sum%20After%20Removing%20All%20Occurrences%20of%20One%20Element.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>你可以对数组执行以下操作 <strong>至多</strong>&nbsp;一次：</p>

<ul>
	<li>选择&nbsp;<code>nums</code>&nbsp;中存在的&nbsp;<strong>任意</strong>&nbsp;整数&nbsp;<code>X</code>&nbsp;，确保删除所有值为 <code>X</code>&nbsp;的元素后剩下数组&nbsp;<strong>非空</strong>&nbsp;。</li>
	<li>将数组中 <strong>所有</strong> 值为&nbsp;<code>X</code>&nbsp;的元素都删除。</li>
</ul>

<p>请你返回 <strong>所有</strong>&nbsp;可能得到的数组中 <strong>最大</strong>&nbsp;<span data-keyword="subarray-nonempty">子数组</span> 和为多少。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [-3,2,-2,-1,3,-2,3]</span></p>

<p><span class="example-io"><b>输出：</b>7</span></p>

<p><b>解释：</b></p>

<p>我们执行至多一次操作后可以得到以下数组：</p>

<ul>
	<li>原数组是&nbsp;<code>nums = [<span class="example-io">-3, 2, -2, -1, <u><strong>3, -2, 3</strong></u></span>]</code>&nbsp;。最大子数组和为&nbsp;<code>3 + (-2) + 3 = 4</code>&nbsp;。</li>
	<li>删除所有&nbsp;<code>X = -3</code>&nbsp;后得到&nbsp;<code>nums = [2, -2, -1, <strong><u><span class="example-io">3, -2, 3</span></u></strong>]</code>&nbsp;。最大子数组和为&nbsp;<code>3 + (-2) + 3 = 4</code>&nbsp;。</li>
	<li>删除所有&nbsp;<code>X = -2</code>&nbsp;后得到&nbsp;<code>nums = [<span class="example-io">-3, <strong><u>2, -1, 3, 3</u></strong></span>]</code>&nbsp;。最大子数组和为&nbsp;<code>2 + (-1) + 3 + 3 = 7</code>&nbsp;。</li>
	<li>删除所有&nbsp;<code>X = -1</code>&nbsp;后得到&nbsp;<code>nums = [<span class="example-io">-3, 2, -2, <strong><u>3, -2, 3</u></strong></span>]</code>&nbsp;。最大子数组和为&nbsp;<code>3 + (-2) + 3 = 4</code>&nbsp;。</li>
	<li>删除所有&nbsp;<code>X = 3</code>&nbsp;后得到&nbsp;<code>nums = [<span class="example-io">-3, <u><strong>2</strong></u>, -2, -1, -2</span>]</code>&nbsp;。最大子数组和为 2 。</li>
</ul>

<p>输出为&nbsp;<code>max(4, 4, 7, 4, 2) = 7</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>10</span></p>

<p><strong>解释：</strong></p>

<p>最优操作是不删除任何元素。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>6</sup> &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 普通最大子段和可用 Kadane 在线性时间内求出。本题允许删掉某一种值的全部出现，等价于把这些位置视为不存在后再做最大子段和。
>
> $n\le 10^5$，不能对每个不同值重建数组。需要把「删掉值 $x$」的影响表示成对原数组贡献的修改。
>
> 若 $x$ 非负，删除只会减小或切断子段，最优往往是不删；若 $x$ 为负，删除相当于把若干负贡献抹去。按值分组下标，用线段树或前后缀 Kadane 合并被 $x$ 切开的各段，取所有选择中的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Ordinary maximum subarray sum is linear via Kadane. Here we may delete every occurrence of one value, i.e. pretend those positions are gone and then take a maximum subarray.
>
> With $n\le 10^5$ we cannot rebuild the array for every distinct value. Deleting $x$ must be expressed as a modification of the original contributions.
>
> Deleting a nonnegative $x$ cannot help. Deleting a negative $x$ removes several negative contributions. Group indices by value and merge the Kadane segments that $x$ used to split, then take the best over all choices of $x$ (including deleting nothing).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["维护总前缀和 curr 与全局最小前缀 mn"]
    A --> B["同步执行标准 Kadane 更新不删元素最优解"]
    B --> C{"当前元素 x 小于 0?"}
    C -->|"是"| D["合并删除 x 后的修正前缀最小值 mn1[x]"]
    C -->|"否"| E["更新全部候选最小前缀基准 mn"]
    D --> E
    E --> Z(["返回遍历中记录的最大子数组和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3410 Maximize Subarray Sum After Removing All Occurrences of One Element.js](./3410%20Maximize%20Subarray%20Sum%20After%20Removing%20All%20Occurrences%20of%20One%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarraySum = function(nums) {
    let result = -Infinity;
    let curr = 0;
    let mn = 0;
    let mn0 = 0;
    const mn1 = new Map();
    for (const x of nums) {
        curr += x;
        if (curr - mn > result) result = curr - mn;
        if (x < 0) {
            const prev = mn1.get(x) ?? 0;
            const next = (prev < mn0 ? prev : mn0) + x;
            mn1.set(x, next);
            if (next < mn) mn = next;
        }
        if (curr < mn0) mn0 = curr;
        if (mn0 < mn) mn = mn0;
    }
    return result;
};
```

### Go

> 源码：[3410 Maximize Subarray Sum After Removing All Occurrences of One Element.go](./3410%20Maximize%20Subarray%20Sum%20After%20Removing%20All%20Occurrences%20of%20One%20Element.go)

```go
// @desc see:https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/

import "math"

func maxSubarraySum(nums []int) int64 {
	result := int64(math.MinInt64)
	var curr, mn, mn0 int64
	mn1 := make(map[int]int64)

	for _, x := range nums {
		xi := int64(x)
		curr += xi
		if curr-mn > result {
			result = curr - mn
		}
		if x < 0 {
			prev := mn1[x]
			next := min(prev, mn0) + xi
			mn1[x] = next
			if next < mn {
				mn = next
			}
		}
		if curr < mn0 {
			mn0 = curr
		}
		if mn0 < mn {
			mn = mn0
		}
	}
	return result
}
```

### Rust

> 源码：[3410 Maximize Subarray Sum After Removing All Occurrences of One Element.rs](./3410%20Maximize%20Subarray%20Sum%20After%20Removing%20All%20Occurrences%20of%20One%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_subarray_sum(nums: Vec<i32>) -> i64 {
        let mut result = i64::MIN;
        let mut curr = 0i64;
        let mut mn = 0i64;
        let mut mn0 = 0i64;
        let mut mn1: HashMap<i32, i64> = HashMap::new();

        for x in nums {
            let x64 = x as i64;
            curr += x64;
            result = result.max(curr - mn);
            if x < 0 {
                let prev = mn1.get(&x).copied().unwrap_or(0);
                let next = prev.min(mn0) + x64;
                mn1.insert(x, next);
                mn = mn.min(next);
            }
            mn0 = mn0.min(curr);
            mn = mn.min(mn0);
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3410](https://leetcode.cn/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/) · [LeetCode #3410](https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/)。
