# [2206. 将数组划分成相等数对 (Divide Array Into Equal Pairs)](https://leetcode.cn/problems/divide-array-into-equal-pairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-array-into-equal-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-array-into-equal-pairs/description/) | 源码：[JavaScript](./2206%20Divide%20Array%20Into%20Equal%20Pairs.js) · [Go](./2206%20Divide%20Array%20Into%20Equal%20Pairs.go) · [Rust](./2206%20Divide%20Array%20Into%20Equal%20Pairs.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，它包含&nbsp;<code>2 * n</code>&nbsp;个整数。</p>

<p>你需要将&nbsp;<code>nums</code> 划分成&nbsp;<code>n</code>&nbsp;个数对，满足：</p>

<ul>
	<li>每个元素 <strong>只属于一个 </strong>数对。</li>
	<li>同一数对中的元素 <strong>相等</strong>&nbsp;。</li>
</ul>

<p>如果可以将 <code>nums</code>&nbsp;划分成 <code>n</code>&nbsp;个数对，请你返回 <code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,2,3,2,2,2]
<b>输出：</b>true
<b>解释：</b>
nums<code>&nbsp;中总共有 6 个元素，所以它们应该被划分成</code> 6 / 2 = 3 个数对。
nums 可以划分成 (2, 2) ，(3, 3) 和 (2, 2) ，满足所有要求。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4]
<b>输出：</b>false
<b>解释：</b>
无法将 nums 划分成 4 / 2 = 2 个数对且满足所有要求。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == 2 * n</code></li>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 长度为 $2n$ 的数组要分成 $n$ 对相等元素。配对方案不必输出，只需判断是否存在。若枚举所有配对， $n \le 500$ 仍会陷入组合搜索。
>
> 一对相等元素会消耗该值两次，因此每个值的出现次数必须为偶数。用计数器统计频率，检查是否全部为偶数即可。 $n$ 很小，哈希表一次遍历足够。

根据题目描述，只要数组中每个元素出现的次数都是偶数次，就可以将数组划分成 $n$ 个数对。

因此，我们可以用一个哈希表或者数组 $\textit{cnt}$ 记录每个元素出现的次数，然后遍历 $\textit{cnt}$，如果有任何一个元素出现的次数是奇数次，就返回 $\textit{false}$，否则返回 $\textit{true}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> An array of length $2n$ must split into $n$ equal pairs. The pairing itself is not required. Searching all pairings would be combinatorial even for $n \le 500$.
>
> Each pair consumes two copies of a value, so every frequency must be even. Count occurrences and test that every count is even. One pass over a hash map is enough.

According to the problem description, as long as each element in the array appears an even number of times, the array can be divided into $n$ pairs.

Therefore, we can use a hash table or an array $\textit{cnt}$ to record the number of occurrences of each element, then traverse $\textit{cnt}$. If any element appears an odd number of times, return $\textit{false}$; otherwise, return $\textit{true}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化计数数组 cnt，统计每个元素出现次数"]
    A --> B["遍历 cnt 中的频次 v"]
    B --> C{"v 为奇数（v & 1 ≠ 0）?"}
    C -->|"是"| D(["返回 false"])
    C -->|"否"| B
    B -->|"全部检查通过"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2206 Divide Array Into Equal Pairs.js](./2206%20Divide%20Array%20Into%20Equal%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-array-into-equal-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var divideArray = function (nums) {
    const cnt = Array(501).fill(0);

    for (const x of nums) {
        cnt[x]++;
    }

    for (const x of cnt) {
        if (x & 1) return false;
    }

    return true;
};
```

### Go

> 源码：[2206 Divide Array Into Equal Pairs.go](./2206%20Divide%20Array%20Into%20Equal%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/divide-array-into-equal-pairs/description/

func divideArray(nums []int) bool {
	cnt := [510]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for _, v := range cnt {
		if v%2 != 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[2206 Divide Array Into Equal Pairs.rs](./2206%20Divide%20Array%20Into%20Equal%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-array-into-equal-pairs/description/

use std::collections::HashMap;

impl Solution {
    pub fn divide_array(nums: Vec<i32>) -> bool {
        let mut cnt = HashMap::new();
        for x in nums {
            *cnt.entry(x).or_insert(0) += 1;
        }
        cnt.values().all(|&v| v % 2 == 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2206](https://leetcode.cn/problems/divide-array-into-equal-pairs/description/) · [LeetCode #2206](https://leetcode.com/problems/divide-array-into-equal-pairs/description/)。
