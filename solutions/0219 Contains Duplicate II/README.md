# [219. 存在重复元素 II (Contains Duplicate II)](https://leetcode.cn/problems/contains-duplicate-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/contains-duplicate-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/contains-duplicate-ii/description/) | 源码：[JavaScript](./219%20Contains%20Duplicate%20II.js) · [Go](./219%20Contains%20Duplicate%20II.go) · [Rust](./219%20Contains%20Duplicate%20II.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> 和一个整数&nbsp;<code>k</code> ，判断数组中是否存在两个 <strong>不同的索引</strong><em>&nbsp;</em><code>i</code>&nbsp;和<em>&nbsp;</em><code>j</code> ，满足 <code>nums[i] == nums[j]</code> 且 <code>abs(i - j) &lt;= k</code> 。如果存在，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,1], k<em> </em>= 3
<strong>输出：</strong>true</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,0,1,1], k<em> </em>=<em> </em>1
<strong>输出：</strong>true</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,1,2,3], k<em> </em>=<em> </em>2
<strong>输出：</strong>false</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 除值相等外，还要求下标差不超过 $k$。排序会打乱下标，需额外记录位置。
>
> 哈希表保存每个值最近一次出现的下标，扫到相同值时检查间距即可。

我们用一个哈希表 $d$ 存放最近遍历到的数以及对应的下标。

遍历数组 $\textit{nums}$，对于当前遍历到的元素 $\textit{nums}[i]$，如果在哈希表中存在，并且下标与当前元素的下标之差不超过 $k$，则返回 $\textit{true}$，否则将当前元素加入哈希表中。

遍历结束后，返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We need equal values whose indices differ by at most $k$. Sorting would scramble indices.
>
> A hash map stores the last index of each value; on a repeat we only check the gap.

We use a hash table $d$ to store the recently traversed numbers and their corresponding indices.

Traverse the array $\textit{nums}$. For the current element $\textit{nums}[i]$, if it exists in the hash table and the difference between the indices is no more than $k$, return $\textit{true}$. Otherwise, add the current element to the hash table.

After traversing, return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与距离上限 k"]) --> A["初始化哈希表 last 记录最近下标"]
    A --> B["顺序遍历元素 x = nums[i]"]
    B --> C{"last 含 x 且 i - last[x] ≤ k ?"}
    C -->|"是"| Z(["返回 true"])
    C -->|"否"| D["更新 last[x] = i"]
    D --> E{"还有下一元素?"}
    E -->|"是"| B
    E -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[219 Contains Duplicate II.js](./219%20Contains%20Duplicate%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/contains-duplicate-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function (nums, k) {
  const last = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (last.has(nums[i]) && i - last.get(nums[i]) <= k) return true;
    last.set(nums[i], i);
  }
  return false;
};
```

### Go

> 源码：[219 Contains Duplicate II.go](./219%20Contains%20Duplicate%20II.go)

```go
// @desc see:https://leetcode.com/problems/contains-duplicate-ii/description/

func containsNearbyDuplicate(nums []int, k int) bool {
	d := map[int]int{}
	for i, x := range nums {
		if j, ok := d[x]; ok && i-j <= k {
			return true
		}
		d[x] = i
	}
	return false
}
```

### Rust

> 源码：[219 Contains Duplicate II.rs](./219%20Contains%20Duplicate%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/contains-duplicate-ii/description/

use std::collections::HashMap;
use std::ops::ControlFlow;

impl Solution {
    pub fn contains_nearby_duplicate(nums: Vec<i32>, k: i32) -> bool {
        let mut indices = HashMap::with_capacity(nums.len());

        (0..)
            .zip(nums)
            .try_for_each(|(i, num)| {
                if let Some(old_index) = indices.insert(num, i)
                    && i - old_index <= k
                {
                    ControlFlow::Break(())
                } else {
                    ControlFlow::Continue(())
                }
            })
            .is_break()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #219](https://leetcode.cn/problems/contains-duplicate-ii/description/) · [LeetCode #219](https://leetcode.com/problems/contains-duplicate-ii/description/)。
