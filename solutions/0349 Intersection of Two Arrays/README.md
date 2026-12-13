# [349. 两个数组的交集 (Intersection of Two Arrays)](https://leetcode.cn/problems/intersection-of-two-arrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/intersection-of-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/intersection-of-two-arrays/description/) | 源码：[JavaScript](./349%20Intersection%20of%20Two%20Arrays.js) · [Go](./349%20Intersection%20of%20Two%20Arrays.go) · [Rust](./349%20Intersection%20of%20Two%20Arrays.rs)

## 题目描述

<p>给定两个数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code> ，返回 <em>它们的 <span data-keyword="array-intersection">交集</span></em>&nbsp;。输出结果中的每个元素一定是 <strong>唯一</strong> 的。我们可以 <strong>不考虑输出结果的顺序</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,2,1], nums2 = [2,2]
<strong>输出：</strong>[2]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [4,9,5], nums2 = [9,4,9,8,4]
<strong>输出：</strong>[9,4]
<strong>解释：</strong>[4,9] 也是可通过的
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 两数组的去重交集。双重循环配对数为 $O(nm)$。值域或哈希可 $O(1)$ 查询。
>
> 把一边放入集合，扫另一边并在命中后删除以免重复。代码直接求两集合之交。

我们先用哈希表或者一个长度为 $1001$ 的数组 $s$ 记录数组 $\textit{nums1}$ 中出现的元素，然后遍历数组 $\textit{nums2}$ 中每个元素，如果元素 $x$ 在 $s$ 中，那么将 $x$ 加入答案，并且从 $s$ 中移除 $x$。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n+m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> The distinct intersection of two arrays. Nested loops are $O(nm)$. A set (or a small table) answers membership in $O(1)$.
>
> Load one side into a set, scan the other, and remove on a hit to avoid duplicates. The code is simply the set intersection.

First, we use a hash table or an array $s$ of length $1001$ to record the elements that appear in the array $\textit{nums1}$. Then, we iterate through each element in the array $\textit{nums2}$. If an element $x$ is in $s$, we add $x$ to the answer and remove $x$ from $s$.

After the iteration is finished, we return the answer array.

The time complexity is $O(n+m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums1}$ and $\textit{nums2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["将 nums1 全部元素存入哈希集合 set"]
    A --> B["遍历 nums2 每个元素 num"]
    B --> C{"num 存在于 set 中?"}
    C -->|"是"| D["加入结果数组并从 set 中删除防重"]
    C -->|"否"| E["跳过继续扫描"]
    D --> B
    E --> B
    B -->|"结束"| Z(["返回去重交集数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[349 Intersection of Two Arrays.js](./349%20Intersection%20of%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/intersection-of-two-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function (nums1, nums2) {
  const set = new Set(nums1);
  return [...new Set(nums2.filter((num) => set.has(num)))];
};
```

### Go

> 源码：[349 Intersection of Two Arrays.go](./349%20Intersection%20of%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/intersection-of-two-arrays/description/

func intersection(nums1 []int, nums2 []int) (ans []int) {
	s := [1001]bool{}
	for _, x := range nums1 {
		s[x] = true
	}
	for _, x := range nums2 {
		if s[x] {
			ans = append(ans, x)
			s[x] = false
		}
	}
	return
}
```

### Rust

> 源码：[349 Intersection of Two Arrays.rs](./349%20Intersection%20of%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/intersection-of-two-arrays/description/

use std::collections::HashSet;

impl Solution {
    pub fn intersection(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<i32> {
        let nums1 = nums1.into_iter().collect::<HashSet<_>>();
        let nums2 = nums2.into_iter().collect();

        nums1.intersection(&nums2).copied().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #349](https://leetcode.cn/problems/intersection-of-two-arrays/description/) · [LeetCode #349](https://leetcode.com/problems/intersection-of-two-arrays/description/)。
