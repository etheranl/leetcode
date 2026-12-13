# [2357. 使数组中所有元素都等于零 (Make Array Zero by Subtracting Equal Amounts)](https://leetcode.cn/problems/make-array-zero-by-subtracting-equal-amounts/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/make-array-zero-by-subtracting-equal-amounts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/description/) | 源码：[JavaScript](./2357%20Make%20Array%20Zero%20by%20Subtracting%20Equal%20Amounts.js) · [Go](./2357%20Make%20Array%20Zero%20by%20Subtracting%20Equal%20Amounts.go) · [Rust](./2357%20Make%20Array%20Zero%20by%20Subtracting%20Equal%20Amounts.rs)

## 题目描述

<p>给你一个非负整数数组 <code>nums</code> 。在一步操作中，你必须：</p>

<ul>
	<li>选出一个正整数 <code>x</code> ，<code>x</code> 需要小于或等于 <code>nums</code> 中 <strong>最小</strong> 的 <strong>非零</strong> 元素。</li>
	<li><code>nums</code> 中的每个正整数都减去 <code>x</code>。</li>
</ul>

<p>返回使 <code>nums</code> 中所有元素都等于<em> </em><code>0</code> 需要的 <strong>最少</strong> 操作数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5,0,3,5]
<strong>输出：</strong>3
<strong>解释：</strong>
第一步操作：选出 x = 1 ，之后 nums = [0,4,0,2,4] 。
第二步操作：选出 x = 2 ，之后 nums = [0,2,0,0,2] 。
第三步操作：选出 x = 2 ，之后 nums = [0,0,0,0,0] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0]
<strong>输出：</strong>0
<strong>解释：</strong>nums 中的每个元素都已经是 0 ，所以不需要执行任何操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 每次选一个正数 $x$ 并从所有 $\ge x$ 的元素中减去 $x$，等价于消去一种正值。 $n \le 100$，统计不同正数即可。
>
> 零不被操作改变，也不产生新的正值种类。答案等于集合 $\{x \in \textit{nums}: x>0\}$ 的大小。

我们观察到，每一次操作，都可以把数组 $\textit{nums}$ 中相同且非零的元素减少到 $0$，因此，我们只需要统计数组 $\textit{nums}$ 中有多少个不同的非零元素，即为最少操作数。统计不同的非零元素，可以使用哈希表或数组来实现。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Each move picks a positive $x$ and subtracts it from every entry $\ge x$, which removes one distinct positive value. $n \le 100$, so counting those values is enough.
>
> Zeros never change and never create new positives. The answer is the size of $\{x \in \textit{nums}: x>0\}$.

We observe that in each operation, all identical nonzero elements in the array $\textit{nums}$ can be reduced to $0$. Therefore, we only need to count the number of distinct nonzero elements in $\textit{nums}$, which is the minimum number of operations required. To count the distinct nonzero elements, we can use a hash table or an array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将 nums 元素放入集合 Set 去重"]
    A --> B["从 Set 中移除元素 0"]
    B --> C["统计 Set 中剩余不同正数个数"]
    C --> Z(["返回集合大小作为最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2357 Make Array Zero by Subtracting Equal Amounts.js](./2357%20Make%20Array%20Zero%20by%20Subtracting%20Equal%20Amounts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumOperations(nums) {
    const s = new Set(nums);
    s.delete(0);
    return s.size;
}
```

### Go

> 源码：[2357 Make Array Zero by Subtracting Equal Amounts.go](./2357%20Make%20Array%20Zero%20by%20Subtracting%20Equal%20Amounts.go)

```go
// @desc see:https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/description/

func minimumOperations(nums []int) (ans int) {
	s := [101]bool{true}
	for _, x := range nums {
		if !s[x] {
			s[x] = true
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2357 Make Array Zero by Subtracting Equal Amounts.rs](./2357%20Make%20Array%20Zero%20by%20Subtracting%20Equal%20Amounts.rs)

```rust
// @desc see:https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/description/

use std::collections::HashSet;
impl Solution {
    pub fn minimum_operations(nums: Vec<i32>) -> i32 {
        let mut s = nums.iter().collect::<HashSet<&i32>>();
        s.remove(&0);
        s.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2357](https://leetcode.cn/problems/make-array-zero-by-subtracting-equal-amounts/description/) · [LeetCode #2357](https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/description/)。
