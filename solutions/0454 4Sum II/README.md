# [454. 四数相加 II (4Sum II)](https://leetcode.cn/problems/4sum-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/4sum-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/4sum-ii/description/) | 源码：[JavaScript](./454%204Sum%20II.js) · [Go](./454%204Sum%20II.go) · [Rust](./454%204Sum%20II.rs)

## 题目描述

<p>给你四个整数数组 <code>nums1</code>、<code>nums2</code>、<code>nums3</code> 和 <code>nums4</code> ，数组长度都是 <code>n</code> ，请你计算有多少个元组 <code>(i, j, k, l)</code> 能满足：</p>

<ul>
	<li><code>0 &lt;= i, j, k, l &lt; n</code></li>
	<li><code>nums1[i] + nums2[j] + nums3[k] + nums4[l] == 0</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2], nums2 = [-2,-1], nums3 = [-1,2], nums4 = [0,2]
<strong>输出：</strong>2
<strong>解释：</strong>
两个元组如下：
1. (0, 0, 0, 1) -&gt; nums1[0] + nums2[0] + nums3[0] + nums4[1] = 1 + (-2) + (-1) + 2 = 0
2. (1, 1, 0, 0) -&gt; nums1[1] + nums2[1] + nums3[0] + nums4[0] = 2 + (-1) + (-1) + 0 = 0
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [0], nums2 = [0], nums3 = [0], nums4 = [0]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p>&nbsp; <strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length</code></li>
	<li><code>n == nums2.length</code></li>
	<li><code>n == nums3.length</code></li>
	<li><code>n == nums4.length</code></li>
	<li><code>1 &lt;= n &lt;= 200</code></li>
	<li><code>-2<sup>28</sup> &lt;= nums1[i], nums2[i], nums3[i], nums4[i] &lt;= 2<sup>28</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 四重循环是 $O(n^4)$， $n\le 200$ 不可行。和为 $0$ 可拆成两对： $(a+b)+(c+d)=0$。
>
> 哈希表统计 $\textit{nums1},\textit{nums2}$ 所有两两和的次数，再枚举 $c,d$ 累加 $\textit{cnt}[-(c+d)]$。
>
> 两两枚举是 $O(n^2)$，把四元组查找变成哈希查询。

我们可以将数组 $\textit{nums1}$ 和 $\textit{nums2}$ 中的元素 $a$ 和 $b$ 相加，将所有可能的和存储在哈希表 $\textit{cnt}$ 中，其中键为两数之和，值为两数之和出现的次数。

然后我们遍历数组 $\textit{nums3}$ 和 $\textit{nums4}$ 中的元素 $c$ 和 $d$，令 $c+d$ 为目标值，那么答案即为 $\textit{cnt}[-(c+d)]$ 的累加和。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Four nested loops are $O(n^4)$ and $n\le 200$ is too large. A zero sum splits as $(a+b)+(c+d)=0$.
>
> Count every pair sum from $\textit{nums1}$ and $\textit{nums2}$, then enumerate $c,d$ and add $\textit{cnt}[-(c+d)]$.
>
> The $O(n^2)$ pair enumeration turns a 4-tuple search into a hash lookup.

We can add the elements $a$ and $b$ in arrays $\textit{nums1}$ and $\textit{nums2}$ respectively, and store all possible sums in a hash table $\textit{cnt}$, where the key is the sum of the two numbers, and the value is the count of the sum.

Then we iterate through the elements $c$ and $d$ in arrays $\textit{nums3}$ and $\textit{nums4}$, let $c+d$ be the target value, then the answer is the cumulative sum of $\textit{cnt}[-(c+d)]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入四个整数数组 nums1 到 nums4"]) --> A["建哈希表 sums 统计所有 a + b 出现的次数"]
    A --> B["初始化总计数 count = 0"]
    B --> C["双重循环枚举 nums3 与 nums4 的元素 c d"]
    C --> D["查询 sums[-(c + d)] 并累加至 count"]
    D --> C
    C -->|"枚举结束"| Z(["返回四元组数量 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[454 4Sum II.js](./454%204Sum%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/4sum-ii/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[]} nums3
 * @param {number[]} nums4
 * @return {number}
 */
var fourSumCount = function (nums1, nums2, nums3, nums4) {
  const sums = new Map();
  for (const a of nums1) for (const b of nums2) sums.set(a + b, (sums.get(a + b) || 0) + 1);
  let count = 0;
  for (const c of nums3) for (const d of nums4) count += sums.get(-c - d) || 0;
  return count;
};
```

### Go

> 源码：[454 4Sum II.go](./454%204Sum%20II.go)

```go
// @desc see:https://leetcode.com/problems/4sum-ii/description/

func fourSumCount(nums1 []int, nums2 []int, nums3 []int, nums4 []int) (ans int) {
	cnt := map[int]int{}
	for _, a := range nums1 {
		for _, b := range nums2 {
			cnt[a+b]++
		}
	}
	for _, c := range nums3 {
		for _, d := range nums4 {
			ans += cnt[-(c + d)]
		}
	}
	return
}
```

### Rust

> 源码：[454 4Sum II.rs](./454%204Sum%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/4sum-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn four_sum_count(
        nums1: Vec<i32>,
        nums2: Vec<i32>,
        nums3: Vec<i32>,
        nums4: Vec<i32>,
    ) -> i32 {
        let mut cnt = HashMap::new();
        for &a in &nums1 {
            for &b in &nums2 {
                *cnt.entry(a + b).or_insert(0) += 1;
            }
        }
        let mut ans = 0;
        for &c in &nums3 {
            for &d in &nums4 {
                if let Some(&count) = cnt.get(&(0 - (c + d))) {
                    ans += count;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #454](https://leetcode.cn/problems/4sum-ii/description/) · [LeetCode #454](https://leetcode.com/problems/4sum-ii/description/)。
