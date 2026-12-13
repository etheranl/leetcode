# [525. 连续数组 (Contiguous Array)](https://leetcode.cn/problems/contiguous-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/contiguous-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/contiguous-array/description/) | 源码：[JavaScript](./525%20Contiguous%20Array.js) · [Go](./525%20Contiguous%20Array.go) · [Rust](./525%20Contiguous%20Array.rs)

## 题目描述

<p>给定一个二进制数组 <code>nums</code> , 找到含有相同数量的 <code>0</code> 和 <code>1</code> 的最长连续子数组，并返回该子数组的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1]
<strong>输出：</strong>2
<strong>说明：</strong>[0, 1] 是具有相同数量 0 和 1 的最长连续子数组。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,0]
<strong>输出：</strong>2
<strong>说明：</strong>[0, 1] (或 [1, 0]) 是具有相同数量 0 和 1 的最长连续子数组。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [0,1,1,1,1,1,0,0,0]
<b>输出：</b>6
<b>解释：</b>[1,1,1,0,0,0] 是具有相同数量 0 和 1 的最长连续子数组。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code> 不是 <code>0</code> 就是 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 要最长的 $0$、 $1$ 个数相等的子数组。枚举两端再计数是 $O(n^2)$，在 $n \le 10^5$ 下过慢。
>
> 把 $0$ 看成 $-1$ 后，和为 $0$ 的子数组即 $0$、 $1$ 个数相等。前缀和相同的两个位置夹出一段平衡子数组。哈希表记下每个前缀和首次出现的下标，再次遇到时用间距更新答案。 $0$ 预置为 $-1$，以覆盖从开头出发的段。

根据题目描述，我们可以将数组中的 $0$ 视作 $-1$，这样当遇到 $0$ 时，前缀和 $s$ 就会减一，当遇到 $1$ 时，前缀和 $s$ 就会加一。因此，假设前缀和 $s$ 在下标 $j$ 和 $i$ 处的值相等，其中 $j < i$，那么从下标 $j + 1$ 到 $i$ 的子数组中 $0$ 和 $1$ 的数量就是相等的。

我们使用哈希表存储所有的前缀和以及它们第一次出现的下标，初始时，我们将 $0$ 的前缀和映射到 $-1$。

遍历数组，计算前缀和 $s$，如果 $s$ 已经在哈希表中，那么我们就找到了一个和为 $0$ 的子数组，其长度为 $i - d[s]$，其中 $d[s]$ 是哈希表中保存的 $s$ 第一次出现的下标。如果 $s$ 不在哈希表中，我们将 $s$ 与它的下标 $i$ 存入哈希表。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> We want the longest subarray with equally many $0$s and $1$s. Checking all pairs is $O(n^2)$ and too slow for $n \le 10^5$.
>
> Treat $0$ as $-1$; a zero-sum subarray is balanced. Equal prefix sums bound such a segment. Store the first index of each prefix; a later repeat updates the length. Seed $0$ at $-1$ so prefixes from the start are covered.

According to the problem description, we can treat $0$s in the array as $-1$. In this way, when encountering a $0$, the prefix sum $s$ will decrease by one, and when encountering a $1$, the prefix sum $s$ will increase by one. Therefore, suppose the prefix sum $s$ is equal at indices $j$ and $i$, where $j < i$, then the subarray from index $j + 1$ to $i$ has an equal number of $0$s and $1$s.

We use a hash table to store all prefix sums and their first occurrence indices. Initially, we map the prefix sum of $0$ to $-1$.

As we iterate through the array, we calculate the prefix sum $s$. If $s$ is already in the hash table, then we have found a subarray with a sum of $0$, and its length is $i - d[s]$, where $d[s]$ is the index where $s$ first appeared in the hash table. If $s$ is not in the hash table, we store $s$ and its index $i$ in the hash table.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 nums"]) --> A["初始化表 first = {0: -1}, balance = 0, best = 0"]
    A --> B["遍历下标 i: 遇 1 则 balance 加 1, 遇 0 则减 1"]
    B --> C{"first 中是否已存在 balance?"}
    C -->|"是"| D["更新最长长度 best = max(best, i - first[balance])"]
    C -->|"否"| E["存入首次下标 first[balance] = i"]
    D --> F(["遍历完毕返回 best"])
    E --> F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[525 Contiguous Array.js](./525%20Contiguous%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/contiguous-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxLength = function (nums) {
  const first = new Map([[0, -1]]);
  let balance = 0, best = 0;
  for (let i = 0; i < nums.length; i++) {
    balance += nums[i] ? 1 : -1;
    if (first.has(balance)) best = Math.max(best, i - first.get(balance));
    else first.set(balance, i);
  }
  return best;
};
```

### Go

> 源码：[525 Contiguous Array.go](./525%20Contiguous%20Array.go)

```go
// @desc see:https://leetcode.com/problems/contiguous-array/description/

func findMaxLength(nums []int) int {
	d := map[int]int{0: -1}
	ans, s := 0, 0
	for i, x := range nums {
		if x == 0 {
			x = -1
		}
		s += x
		if j, ok := d[s]; ok {
			ans = max(ans, i-j)
		} else {
			d[s] = i
		}
	}
	return ans
}
```

### Rust

> 源码：[525 Contiguous Array.rs](./525%20Contiguous%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/contiguous-array/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn find_max_length(nums: Vec<i32>) -> i32 {
        let mut sum = 0;
        let mut indices = HashMap::with_capacity(nums.len());
        let mut result = 0;

        indices.insert(0, -1);

        for (i, num) in (0..).zip(nums) {
            sum += if num == 0 { -1 } else { 1 };

            match indices.entry(sum) {
                Entry::Occupied(entry) => result = result.max(i - entry.get()),
                Entry::Vacant(entry) => {
                    entry.insert(i);
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #525](https://leetcode.cn/problems/contiguous-array/description/) · [LeetCode #525](https://leetcode.com/problems/contiguous-array/description/)。
