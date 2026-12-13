# [2215. 找出两数组的不同 (Find the Difference of Two Arrays)](https://leetcode.cn/problems/find-the-difference-of-two-arrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-difference-of-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-difference-of-two-arrays/description/) | 源码：[JavaScript](./2215%20Find%20the%20Difference%20of%20Two%20Arrays.js) · [Go](./2215%20Find%20the%20Difference%20of%20Two%20Arrays.go) · [Rust](./2215%20Find%20the%20Difference%20of%20Two%20Arrays.rs)

## 题目描述

<p>给你两个下标从 <code>0</code> 开始的整数数组 <code>nums1</code> 和 <code>nums2</code> ，请你返回一个长度为 <code>2</code> 的列表 <code>answer</code> ，其中：</p>

<ul>
	<li><code>answer[0]</code> 是 <code>nums1</code> 中所有<strong> 不 </strong>存在于 <code>nums2</code> 中的 <strong>不同</strong> 整数组成的列表。</li>
	<li><code>answer[1]</code> 是 <code>nums2</code> 中所有<strong> 不 </strong>存在于 <code>nums1</code> 中的 <strong>不同</strong> 整数组成的列表。</li>
</ul>

<p><strong>注意：</strong>列表中的整数可以按 <strong>任意</strong> 顺序返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,3], nums2 = [2,4,6]
<strong>输出：</strong>[[1,3],[4,6]]
<strong>解释：
</strong>对于 nums1 ，nums1[1] = 2 出现在 nums2 中下标 0 处，然而 nums1[0] = 1 和 nums1[2] = 3 没有出现在 nums2 中。因此，answer[0] = [1,3]。
对于 nums2 ，nums2[0] = 2 出现在 nums1 中下标 1 处，然而 nums2[1] = 4 和 nums2[2] = 6 没有出现在 nums1 中。因此，answer[1] = [4,6]。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,3,3], nums2 = [1,1,2,2]
<strong>输出：</strong>[[3],[]]
<strong>解释：
</strong>对于 nums1 ，nums1[2] 和 nums1[3] 没有出现在 nums2 中。由于 nums1[2] == nums1[3] ，二者的值只需要在 answer[0] 中出现一次，故 answer[0] = [3]。
nums2 中的每个整数都在 nums1 中出现，因此，answer[1] = [] 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 1000</code></li>
	<li><code>-1000 &lt;= nums1[i], nums2[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 要分别给出只在 $\textit{nums1}$ 中出现、以及只在 $\textit{nums2}$ 中出现的不同元素。若对每个值都去另一数组线性查找， $n \le 10^3$ 可以过，但重复元素会被反复判断。
>
> 先把两个数组转成集合，去重后做差： $s_1 \setminus s_2$ 与 $s_2 \setminus s_1$。哈希集合上的成员判断是期望常数时间，一次遍历即可。

我们定义两个哈希表 $\textit{s1}$ 和 $\textit{s2}$ 分别存储数组 $\textit{nums1}$ 和 $\textit{nums2}$ 中的元素。然后遍历 $\textit{s1}$ 中的每个元素，如果该元素不在 $\textit{s2}$ 中，那么将其加入到答案的第一个列表中。同理，遍历 $\textit{s2}$ 中的每个元素，如果该元素不在 $\textit{s1}$ 中，那么将其加入到答案的第二个列表中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We need the distinct values that appear in only $\textit{nums1}$, and those that appear in only $\textit{nums2}$. Linear search of the other array for every value would pass for $n \le 10^3$, but duplicates would be tested repeatedly.
>
> Convert both arrays to sets and take differences: $s_1 \setminus s_2$ and $s_2 \setminus s_1$. Membership in a hash set is expected constant time.

We define two hash tables $\textit{s1}$ and $\textit{s2}$ to store the elements in arrays $\textit{nums1}$ and $\textit{nums2}$ respectively. Then we traverse each element in $\textit{s1}$. If this element is not in $\textit{s2}$, we add it to the first list in the answer. Similarly, we traverse each element in $\textit{s2}$. If this element is not in $\textit{s1}$, we add it to the second list in the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["用哈希集合 s1、s2 分别去重存储两数组"]
    A --> B["遍历 nums1 从集合 s2 中删除共有元素"]
    B --> C["遍历 nums2 从集合 s1 中删除共有元素"]
    C --> D["将差集 s1 与 s2 转为列表"]
    D --> Z(["返回二维结果 [s1, s2]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2215 Find the Difference of Two Arrays.js](./2215%20Find%20the%20Difference%20of%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-difference-of-two-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[][]}
 */
var findDifference = function (nums1, nums2) {
    const s1 = new Set(nums1);
    const s2 = new Set(nums2);
    nums1.forEach(num => s2.delete(num));
    nums2.forEach(num => s1.delete(num));
    return [Array.from(s1), Array.from(s2)];
};
```

### Go

> 源码：[2215 Find the Difference of Two Arrays.go](./2215%20Find%20the%20Difference%20of%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/find-the-difference-of-two-arrays/description/

func findDifference(nums1 []int, nums2 []int) [][]int {
	s1, s2 := make(map[int]bool), make(map[int]bool)
	for _, v := range nums1 {
		s1[v] = true
	}
	for _, v := range nums2 {
		s2[v] = true
	}
	ans := make([][]int, 2)
	for v := range s1 {
		if !s2[v] {
			ans[0] = append(ans[0], v)
		}
	}
	for v := range s2 {
		if !s1[v] {
			ans[1] = append(ans[1], v)
		}
	}
	return ans
}
```

### Rust

> 源码：[2215 Find the Difference of Two Arrays.rs](./2215%20Find%20the%20Difference%20of%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-difference-of-two-arrays/description/

use std::collections::HashSet;
impl Solution {
    pub fn find_difference(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<Vec<i32>> {
        vec![
            nums1
                .iter()
                .filter_map(|&v| if nums2.contains(&v) { None } else { Some(v) })
                .collect::<HashSet<i32>>()
                .into_iter()
                .collect(),
            nums2
                .iter()
                .filter_map(|&v| if nums1.contains(&v) { None } else { Some(v) })
                .collect::<HashSet<i32>>()
                .into_iter()
                .collect(),
        ]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2215](https://leetcode.cn/problems/find-the-difference-of-two-arrays/description/) · [LeetCode #2215](https://leetcode.com/problems/find-the-difference-of-two-arrays/description/)。
