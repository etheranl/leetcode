# [2670. 找出不同元素数目差数组 (Find the Distinct Difference Array)](https://leetcode.cn/problems/find-the-distinct-difference-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-distinct-difference-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-distinct-difference-array/description/) | 源码：[JavaScript](./2670%20Find%20the%20Distinct%20Difference%20Array.js) · [Go](./2670%20Find%20the%20Distinct%20Difference%20Array.go) · [Rust](./2670%20Find%20the%20Distinct%20Difference%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>nums</code> ，数组长度为 <code>n</code> 。</p>

<p><code>nums</code> 的 <strong>不同元素数目差</strong> 数组可以用一个长度为 <code>n</code> 的数组 <code>diff</code> 表示，其中 <code>diff[i]</code> 等于前缀 <code>nums[0, ..., i]</code> 中不同元素的数目 <strong>减去</strong> 后缀 <code>nums[i + 1, ..., n - 1]</code> 中不同元素的数目。</p>

<p>返回<em> </em><code>nums</code> 的 <strong>不同元素数目差</strong> 数组。</p>

<p>注意 <code>nums[i, ..., j]</code> 表示 <code>nums</code> 的一个从下标 <code>i</code> 开始到下标 <code>j</code> 结束的子数组（包含下标 <code>i</code> 和 <code>j</code> 对应元素）。特别需要说明的是，如果 <code>i &gt; j</code> ，则 <code>nums[i, ..., j]</code> 表示一个空子数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5]
<strong>输出：</strong>[-3,-1,1,3,5]
<strong>解释：
</strong>对于 i = 0，前缀中有 1 个不同的元素，而在后缀中有 4 个不同的元素。因此，diff[0] = 1 - 4 = -3 。
对于 i = 1，前缀中有 2 个不同的元素，而在后缀中有 3 个不同的元素。因此，diff[1] = 2 - 3 = -1 。
对于 i = 2，前缀中有 3 个不同的元素，而在后缀中有 2 个不同的元素。因此，diff[2] = 3 - 2 = 1 。
对于 i = 3，前缀中有 4 个不同的元素，而在后缀中有 1 个不同的元素。因此，diff[3] = 4 - 1 = 3 。
对于 i = 4，前缀中有 5 个不同的元素，而在后缀中有 0 个不同的元素。因此，diff[4] = 5 - 0 = 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,3,4,2]
<strong>输出：</strong>[-2,-1,0,2,3]
<strong>解释：</strong>
对于 i = 0，前缀中有 1 个不同的元素，而在后缀中有 3 个不同的元素。因此，diff[0] = 1 - 3 = -2 。
对于 i = 1，前缀中有 2 个不同的元素，而在后缀中有 3 个不同的元素。因此，diff[1] = 2 - 3 = -1 。
对于 i = 2，前缀中有 2 个不同的元素，而在后缀中有 2 个不同的元素。因此，diff[2] = 2 - 2 = 0 。
对于 i = 3，前缀中有 3 个不同的元素，而在后缀中有 1 个不同的元素。因此，diff[3] = 3 - 1 = 2 。
对于 i = 4，前缀中有 3 个不同的元素，而在后缀中有 0 个不同的元素。因此，diff[4] = 3 - 0 = 3 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length&nbsp;&lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 预处理后缀

> **思考**
>
> 每位要前缀不同数减后缀不同数。若每个 $i$ 都重建两个集合， $n \le 50$ 勉强，但重复计数可预处理。
>
> 先自右向左用集合得到后缀不同数 $\textit{suf}[i]$，再自左向右维护前缀集合，答案为 $|s|-\textit{suf}[i+1]$。

我们可以预处理出一个后缀数组 $\textit{suf}$，其中 $\textit{suf}[i]$ 表示后缀 $\textit{nums}[i, ..., n - 1]$ 中不同元素的数目，在预处理过程中，我们使用一个哈希表 $s$ 来维护后缀中出现过的元素，这样我们就可以在 $O(1)$ 的时间内查询后缀中不同元素的数目。

预处理完后缀数组 $\textit{suf}$ 后，我们清空哈希表 $s$，然后再次遍历数组 $\textit{nums}$，用哈希表 $s$ 来维护前缀中出现过的元素，那么位置 $i$ 的答案就是 $s$ 中不同元素的数目减去 $\textit{suf}[i + 1]$，即 $|s| - \textit{suf}[i + 1]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Preprocessed Suffix

> **Thinking**
>
> Each index needs distinct counts of its prefix minus its suffix. Rebuilding two sets per $i$ is wasteful even for $n \le 50$.
>
> A right-to-left set fills suffix distinct counts $\textit{suf}[i]$; a second left-to-right pass yields $|s|-\textit{suf}[i+1]$.

We can preprocess a suffix array $\textit{suf}$, where $\textit{suf}[i]$ represents the number of distinct elements in the suffix $\textit{nums}[i, ..., n - 1]$. During the preprocessing, we use a hash table $s$ to maintain the elements that have appeared in the suffix, so we can query the number of distinct elements in the suffix in $O(1)$ time.

After preprocessing the suffix array $\textit{suf}$, we clear the hash table $s$, and then traverse the array $\textit{nums}$ again, using the hash table $s$ to maintain the elements that have appeared in the prefix. The answer at position $i$ is the number of distinct elements in $s$ minus $\textit{suf}[i + 1]$, that is, $s.\textit{size}() - \textit{suf}[i + 1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["倒序遍历用集合 s 统计 suf[i]"]
    A --> B["清空集合 s，正序遍历 i = 0..n-1"]
    B --> C["将 nums[i] 加入前缀集合 s"]
    C --> D["计算 ans[i] = s.size - suf[i+1]"]
    D --> E{"遍历完所有元素?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回差异数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2670 Find the Distinct Difference Array.js](./2670%20Find%20the%20Distinct%20Difference%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-distinct-difference-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function distinctDifferenceArray(nums) {
    const n = nums.length;
    const suf = Array(n + 1).fill(0);
    const s = new Set();
    for(let i = n - 1; i >= 0; --i){
        s.add(nums[i]);
        suf[i] = s.size;
    }
    s.clear();
    const ans = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        s.add(nums[i]);
        ans[i] = s.size - suf[i + 1];
    }
    return ans;
}
```

### Go

> 源码：[2670 Find the Distinct Difference Array.go](./2670%20Find%20the%20Distinct%20Difference%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-distinct-difference-array/description/

func distinctDifferenceArray(nums []int) []int {
	n := len(nums)
	suf := make([]int, n+1)
	s := map[int]bool{}
	for i := n - 1; i >= 0; i-- {
		s[nums[i]] = true
		suf[i] = len(s)
	}
	ans := make([]int, n)
	s = map[int]bool{}
	for i, x := range nums {
		s[x] = true
		ans[i] = len(s) - suf[i+1]
	}
	return ans
}
```

### Rust

> 源码：[2670 Find the Distinct Difference Array.rs](./2670%20Find%20the%20Distinct%20Difference%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-distinct-difference-array/description/

use std::collections::HashSet;

impl Solution {
    pub fn distinct_difference_array(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut suf = vec![0; n + 1];
        let mut s = HashSet::new();

        for i in (0..n).rev() {
            s.insert(nums[i]);
            suf[i] = s.len();
        }

        let mut ans = Vec::new();
        s.clear();
        for i in 0..n {
            s.insert(nums[i]);
            ans.push(s.len() as i32 - suf[i + 1] as i32);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2670](https://leetcode.cn/problems/find-the-distinct-difference-array/description/) · [LeetCode #2670](https://leetcode.com/problems/find-the-distinct-difference-array/description/)。
