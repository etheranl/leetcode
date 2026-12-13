# [3046. 分割数组 (Split the Array)](https://leetcode.cn/problems/split-the-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/split-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-the-array/description/) | 源码：[JavaScript](./3046%20Split%20the%20Array.js) · [Go](./3046%20Split%20the%20Array.go) · [Rust](./3046%20Split%20the%20Array.rs)

## 题目描述

<p>给你一个长度为 <strong>偶数 </strong>的整数数组 <code>nums</code> 。你需要将这个数组分割成 <code>nums1</code> 和 <code>nums2</code> 两部分，要求：</p>

<ul>
	<li><code>nums1.length == nums2.length == nums.length / 2</code> 。</li>
	<li><code>nums1</code> 应包含 <strong>互不相同</strong><strong> </strong>的元素。</li>
	<li><code>nums2</code>也应包含<strong> 互不相同</strong> 的元素。</li>
</ul>

<p>如果能够分割数组就返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,2,2,3,4]
<strong>输出：</strong>true
<strong>解释：</strong>分割 nums 的可行方案之一是 nums1 = [1,2,3] 和 nums2 = [1,2,4] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,1]
<strong>输出：</strong>false
<strong>解释：</strong>分割 nums 的唯一可行方案是 nums1 = [1,1] 和 nums2 = [1,1] 。但 nums1 和 nums2 都不是由互不相同的元素构成。因此，返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>nums.length % 2 == 0</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 把数组分成两个等长子集，各自元素互异。 $n \le 100$。
>
> 每个值最多出现两次，才能分别放进两个子集；出现三次则必在某一侧重复。
>
> 因此只需看最大频次是否小于 $3$。

根据题意，我们需要将数组分成两部分，每部分的元素都是互不相同的。因此，我们可以统计数组中每个元素的出现次数，如果某个元素出现的次数大于等于 $3$ 次，那么就无法满足题意。否则，我们可以将数组分成两部分。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We split the array into two equal-sized subsets of distinct elements. $n \le 100$.
>
> A value may appear at most twice, once in each subset; a third copy forces a repeat on one side.
>
> It is enough to test that the maximum frequency is less than $3$.

According to the problem, we need to divide the array into two parts, and the elements in each part are all distinct. Therefore, we can count the occurrence of each element in the array. If an element appears three or more times, it cannot satisfy the problem's requirements. Otherwise, we can divide the array into two parts.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化频次表 cnt"]
    A --> B["遍历元素 x, 令 cnt[x] 加 1"]
    B --> C{"cnt[x] ≥ 3?"}
    C -->|"是"| Z(["返回 false"])
    C -->|"否"| D{"遍历完所有元素?"}
    D -->|"否"| B
    D -->|"是"| E(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3046 Split the Array.js](./3046%20Split%20the%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-the-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isPossibleToSplit(nums) {
    const cnt = Array(101).fill(0);
    for (const x of nums){
        if (++cnt[x] >= 3) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[3046 Split the Array.go](./3046%20Split%20the%20Array.go)

```go
// @desc see:https://leetcode.com/problems/split-the-array/description/

func isPossibleToSplit(nums []int) bool {
	cnt := [101]int{}
	for _, x := range nums {
		cnt[x]++
		if cnt[x] >= 3 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3046 Split the Array.rs](./3046%20Split%20the%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/split-the-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn is_possible_to_split(nums: Vec<i32>) -> bool {
        let mut cnt = HashMap::new();
        for &x in &nums {
            *cnt.entry(x).or_insert(0) += 1;
        }
        *cnt.values().max().unwrap_or(&0) < 3
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3046](https://leetcode.cn/problems/split-the-array/description/) · [LeetCode #3046](https://leetcode.com/problems/split-the-array/description/)。
