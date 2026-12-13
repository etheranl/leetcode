# [3375. 使数组的值全部为 K 的最少操作次数 (Minimum Operations to Make Array Values Equal to K)](https://leetcode.cn/problems/minimum-operations-to-make-array-values-equal-to-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-values-equal-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/description/) | 源码：[JavaScript](./3375%20Minimum%20Operations%20to%20Make%20Array%20Values%20Equal%20to%20K.js) · [Go](./3375%20Minimum%20Operations%20to%20Make%20Array%20Values%20Equal%20to%20K.go) · [Rust](./3375%20Minimum%20Operations%20to%20Make%20Array%20Values%20Equal%20to%20K.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>如果一个数组中所有 <strong>严格大于</strong>&nbsp;<code>h</code>&nbsp;的整数值都 <strong>相等</strong>&nbsp;，那么我们称整数&nbsp;<code>h</code>&nbsp;是 <strong>合法的</strong>&nbsp;。</p>

<p>比方说，如果&nbsp;<code>nums = [10, 8, 10, 8]</code>&nbsp;，那么&nbsp;<code>h = 9</code>&nbsp;是一个 <strong>合法</strong>&nbsp;整数，因为所有满足&nbsp;<code>nums[i] &gt; 9</code>&nbsp;的数都等于 10 ，但是 5 不是 <strong>合法</strong>&nbsp;整数。</p>

<p>你可以对 <code>nums</code>&nbsp;执行以下操作：</p>

<ul>
	<li>选择一个整数&nbsp;<code>h</code>&nbsp;，它对于 <strong>当前</strong>&nbsp;<code>nums</code>&nbsp;中的值是合法的。</li>
	<li>对于每个下标 <code>i</code>&nbsp;，如果它满足&nbsp;<code>nums[i] &gt; h</code>&nbsp;，那么将&nbsp;<code>nums[i]</code>&nbsp;变为&nbsp;<code>h</code>&nbsp;。</li>
</ul>

<p>你的目标是将 <code>nums</code>&nbsp;中的所有元素都变为 <code>k</code>&nbsp;，请你返回 <strong>最少</strong>&nbsp;操作次数。如果无法将所有元素都变&nbsp;<code>k</code>&nbsp;，那么返回 -1 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,2,5,4,5], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>依次选择合法整数 4 和 2 ，将数组全部变为 2 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,1,2], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><strong>解释：</strong></p>

<p>没法将所有值变为 2 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [9,7,5,3], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>依次选择合法整数 7 ，5 ，3 和 1 ，将数组全部变为 1 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100 </code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每次把所有大于当前次大值 $h$ 的数改成 $h$，最终要变成 $k$。操作只会变小，故若存在小于 $k$ 的数则无解。
>
> 每次操作恰好消灭当前最大值这一档。不同的大于 $k$ 的值各需一次操作；若最小值已经是 $k$，则这一档不必再改。
>
> 因此用集合去重后，答案为不同值个数减去 $[mi=k]$。

根据题目描述，我们每次可以选择当前数组中的次大值作为合法整数 $h$，将所有大于 $h$ 的数都变为 $h$，这样可以使得操作次数最少。另外，由于操作会使得数字变小，因此，如果当前数组中存在小于 $k$ 的数，那么我们就无法将所有数都变为 $k$，直接返回 -1 即可。

我们遍历数组 $\textit{nums}$，对于当前的数 $x$，如果 $x < k$，直接返回 -1；否则，我们将 $x$ 加入哈希表中，并且更新当前数组中的最小值 $mi$。最后，我们返回哈希表的大小减去 1（如果 $mi = k$，则需要减去 1）。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Each operation rewrites every value above the current second-maximum $h$ to $h$, and we want everything equal to $k$. Values only shrink, so an entry below $k$ is impossible.
>
> Each operation removes one distinct value above $k$. If the minimum is already $k$, that bucket needs no operation.
>
> After taking the set of values, the answer is the set size minus $[mi=k]$.

According to the problem description, we can choose the second largest value in the current array as the valid integer $h$ each time, and change all numbers greater than $h$ to $h$. This minimizes the number of operations. Additionally, since the operation reduces the numbers, if there are numbers in the current array smaller than $k$, we cannot make all numbers equal to $k$, so we directly return -1.

We iterate through the array $\textit{nums}$. For the current number $x$, if $x < k$, we directly return -1. Otherwise, we add $x$ to the hash table and update the minimum value $mi$ in the current array. Finally, we return the size of the hash table minus 1 (if $mi = k$, we need to subtract 1).

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标 k"]) --> A["初始化含 k 的去重集合 s"]
    A --> B["遍历数组元素 x"]
    B --> C{"x 小于 k?"}
    C -->|"是"| D(["无法达成返回 -1"])
    C -->|"否"| E["将 x 加入集合 s"]
    E --> B
    B --> Z(["返回不同层数 s.size - 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3375 Minimum Operations to Make Array Values Equal to K.js](./3375%20Minimum%20Operations%20to%20Make%20Array%20Values%20Equal%20to%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, k) {
    const s = new Set([k]);
    for (const x of nums) {
        if (x < k) return -1;
        s.add(x);
    }
    return s.size - 1;
}
```

### Go

> 源码：[3375 Minimum Operations to Make Array Values Equal to K.go](./3375%20Minimum%20Operations%20to%20Make%20Array%20Values%20Equal%20to%20K.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/description/

func minOperations(nums []int, k int) int {
	mi := 1 << 30
	s := map[int]bool{}
	for _, x := range nums {
		if x < k {
			return -1
		}
		s[x] = true
		mi = min(mi, x)
	}
	if mi == k {
		return len(s) - 1
	}
	return len(s)
}
```

### Rust

> 源码：[3375 Minimum Operations to Make Array Values Equal to K.rs](./3375%20Minimum%20Operations%20to%20Make%20Array%20Values%20Equal%20to%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        use std::collections::HashSet;

        let mut s = HashSet::new();
        let mut mi = i32::MAX;

        for &x in &nums {
            if x < k {
                return -1;
            }
            s.insert(x);
            mi = mi.min(x);
        }

        (s.len() as i32) - if mi == k { 1 } else { 0 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3375](https://leetcode.cn/problems/minimum-operations-to-make-array-values-equal-to-k/description/) · [LeetCode #3375](https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/description/)。
