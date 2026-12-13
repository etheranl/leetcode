# [2956. 找到两个数组中的公共元素 (Find Common Elements Between Two Arrays)](https://leetcode.cn/problems/find-common-elements-between-two-arrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-common-elements-between-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-common-elements-between-two-arrays/description/) | 源码：[JavaScript](./2956%20Find%20Common%20Elements%20Between%20Two%20Arrays.js) · [Go](./2956%20Find%20Common%20Elements%20Between%20Two%20Arrays.go) · [Rust](./2956%20Find%20Common%20Elements%20Between%20Two%20Arrays.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;，它们分别含有 <code>n</code>&nbsp;和 <code>m</code>&nbsp;个元素。请你计算以下两个数值：</p>

<ul>
	<li><code>answer1</code>：使得&nbsp;<code>nums1[i]</code>&nbsp;在&nbsp;<code>nums2</code>&nbsp;中出现的下标&nbsp;<code>i</code>&nbsp;的数量。</li>
	<li><code>answer2</code>：使得&nbsp;<code>nums2[i]</code>&nbsp;在&nbsp;<code>nums1</code>&nbsp;中出现的下标&nbsp;<code>i</code>&nbsp;的数量。</li>
</ul>

<p>返回 <code>[answer1, answer2]</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [2,3,2], nums2 = [1,2]</span></p>

<p><strong>输出：</strong><span class="example-io">[2,1]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/3488_find_common_elements_between_two_arrays-t1.gif" style="width: 225px; height: 150px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [4,3,2,3,1], nums2 = [2,2,5,2,3,6]</span></p>

<p><strong>输出：</strong><span class="example-io">[3,4]</span></p>

<p><strong>解释：</strong></p>

<p><code>nums1</code>&nbsp;中下标在 1，2，3 的元素在&nbsp;<code>nums2</code>&nbsp;中也存在。所以&nbsp;<code>answer1</code>&nbsp;为&nbsp;3。</p>

<p><code>nums2</code>&nbsp;中下标在 0，1，3，4 的元素在&nbsp;<code>nums1</code>&nbsp;中也存在。所以&nbsp;<code>answer2</code>&nbsp;为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [3,4,2,3], nums2 = [1,5]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,0]</span></p>

<p><strong>解释：</strong></p>

<p><code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;中没有相同的数字，所以答案是 [0,0]。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length</code></li>
	<li><code>m == nums2.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 100</code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 分别统计「 $\textit{nums1}$ 中值也出现在 $\textit{nums2}$」与反向的个数，是成员查询而非下标对应。 $n,m \le 100$，先把两侧建成集合，再各扫一遍计数。
>
> 值域 $\le 100$，数组标记与哈希集合等价。返回二元组即可。

我们可以用两个哈希表或数组 $\textit{s1}$ 和 $\textit{s2}$ 分别记录两个数组中出现的元素。

接下来，我们创建一个长度为 $2$ 的数组 $\textit{ans}$，其中 $\textit{ans}[0]$ 表示 $\textit{nums1}$ 中出现在 $\textit{s2}$ 中的元素个数， $\textit{ans}[1]$ 表示 $\textit{nums2}$ 中出现在 $\textit{s1}$ 中的元素个数。

然后，我们遍历数组 $\textit{nums1}$ 中的每个元素 $x$，如果 $x$ 在 $\textit{s2}$ 中出现过，则将 $\textit{ans}[0]$ 加一。接着，我们遍历数组 $\textit{nums2}$ 中的每个元素 $x$，如果 $x$ 在 $\textit{s1}$ 中出现过，则将 $\textit{ans}[1]$ 加一。

最后，我们返回数组 $\textit{ans}$ 即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Count how many values of $\textit{nums1}$ occur in $\textit{nums2}$ and the opposite; this is membership, not index alignment. $n,m \le 100$, so build two sets and scan each array once.
>
> The domain is at most $100$, so a boolean array would also work. Return the pair.

We can use two hash tables or arrays $\textit{s1}$ and $\textit{s2}$ to record the elements that appear in the two arrays respectively.

Next, we create an array $\textit{ans}$ of length $2$, where $\textit{ans}[0]$ represents the number of elements in $\textit{nums1}$ that appear in $\textit{s2}$, and $\textit{ans}[1]$ represents the number of elements in $\textit{nums2}$ that appear in $\textit{s1}$.

Then, we traverse each element $x$ in the array $\textit{nums1}$. If $x$ has appeared in $\textit{s2}$, we increment $\textit{ans}[0]$. After that, we traverse each element $x$ in the array $\textit{nums2}$. If $x$ has appeared in $\textit{s1}$, we increment $\textit{ans}[1]$.

Finally, we return the array $\textit{ans}$.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums1}$ and $\textit{nums2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["分别统计 nums1 与 nums2 出现元素到集合 s1、s2"]
    A --> B["遍历 nums1，统计存在于 s2 的元素个数得 c1"]
    B --> C["遍历 nums2，统计存在于 s1 的元素个数得 c2"]
    C --> Z(["返回 [c1, c2]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2956 Find Common Elements Between Two Arrays.js](./2956%20Find%20Common%20Elements%20Between%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-common-elements-between-two-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
function findIntersectionValues(nums1, nums2) {
    const s1 = Array(101).fill(0);
    const s2 = Array(101).fill(0);
    for (const x of nums1){
        s1[x] = 1;
    }
    for (const x of nums2){
        s2[x] = 1;
    }
    const ans = Array(2).fill(0);
    for (const x of nums1){
        ans[0] += s2[x];
    }
    for (const x of nums2){
        ans[1] += s1[x];
    }
    return ans;
}
```

### Go

> 源码：[2956 Find Common Elements Between Two Arrays.go](./2956%20Find%20Common%20Elements%20Between%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/find-common-elements-between-two-arrays/description/

func findIntersectionValues(nums1 []int, nums2 []int) []int {
	s1 := [101]int{}
	s2 := [101]int{}
	for _, x := range nums1 {
		s1[x] = 1
	}
	for _, x := range nums2 {
		s2[x] = 1
	}
	ans := make([]int, 2)
	for _, x := range nums1 {
		ans[0] += s2[x]
	}
	for _, x := range nums2 {
		ans[1] += s1[x]
	}
	return ans
}
```

### Rust

> 源码：[2956 Find Common Elements Between Two Arrays.rs](./2956%20Find%20Common%20Elements%20Between%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/find-common-elements-between-two-arrays/description/

impl Solution {
    fn check(count: &[i32], target: &[i32]) -> i32 {
        let mut buffer = [false; 100];

        for &x in target {
            buffer[x.cast_unsigned() as usize - 1] = true;
        }

        count.iter().filter(|&x| buffer[x.cast_unsigned() as usize - 1]).count() as _
    }

    pub fn find_intersection_values(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<i32> {
        vec![Self::check(&nums1, &nums2), Self::check(&nums2, &nums1)]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2956](https://leetcode.cn/problems/find-common-elements-between-two-arrays/description/) · [LeetCode #2956](https://leetcode.com/problems/find-common-elements-between-two-arrays/description/)。
