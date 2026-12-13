# [2099. 找到和最大的长度为 K 的子序列 (Find Subsequence of Length K With the Largest Sum)](https://leetcode.cn/problems/find-subsequence-of-length-k-with-the-largest-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-subsequence-of-length-k-with-the-largest-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/description/) | 源码：[JavaScript](./2099%20Find%20Subsequence%20of%20Length%20K%20With%20the%20Largest%20Sum.js) · [Go](./2099%20Find%20Subsequence%20of%20Length%20K%20With%20the%20Largest%20Sum.go) · [Rust](./2099%20Find%20Subsequence%20of%20Length%20K%20With%20the%20Largest%20Sum.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。你需要找到&nbsp;<code>nums</code>&nbsp;中长度为 <code>k</code>&nbsp;的 <strong>子序列</strong>&nbsp;，且这个子序列的&nbsp;<strong>和最大&nbsp;</strong>。</p>

<p>请你返回 <strong>任意</strong> 一个长度为&nbsp;<code>k</code>&nbsp;的整数子序列。</p>

<p><strong>子序列</strong>&nbsp;定义为从一个数组里删除一些元素后，不改变剩下元素的顺序得到的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,1,3,3], k = 2
<b>输出：</b>[3,3]
<strong>解释：</strong>
子序列有最大和：3 + 3 = 6 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [-1,-2,3,4], k = 3
<b>输出：</b>[-1,3,4]
<b>解释：</b>
子序列有最大和：-1 + 3 + 4 = 6 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [3,4,3,3], k = 2
<b>输出：</b>[3,4]
<strong>解释：</strong>
子序列有最大和：3 + 4 = 7 。
另一个可行的子序列为 [4, 3] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 要和最大且保持相对顺序。等价于选出值最大的 $k$ 个下标，再按原下标排序。 $n \le 1000$，对下标按值排序即可。
>
> 取排序后的最后 $k$ 个下标，再按位置升序读出元素。

我们先创建一个索引数组 $\textit{idx}$，数组中的每个元素是数组 $\textit{nums}$ 的下标。然后我们根据数组 $\textit{nums}$ 的值对索引数组 $\textit{idx}$ 进行排序，排序的规则是 $\textit{nums}[i] < \textit{nums}[j]$，其中 $i$ 和 $j$ 是索引数组 $\textit{idx}$ 中的两个下标。

排序完成后，我们取索引数组 $\textit{idx}$ 的最后 $k$ 个元素，这 $k$ 个元素对应的就是数组 $\textit{nums}$ 中最大的 $k$ 个元素。然后我们对这 $k$ 个下标进行排序，得到的就是最大的 $k$ 个元素在数组 $\textit{nums}$ 中的顺序。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Maximum sum with original order means the $k$ largest values, then sorted by index. $n \le 1000$, so sort indices by value.
>
> Keep the last $k$ indices and emit $\textit{nums}$ in increasing index order.

First, we create an index array $\textit{idx}$, where each element is an index of the array $\textit{nums}$. Then, we sort the index array $\textit{idx}$ based on the values in $\textit{nums}$, with the sorting rule being $\textit{nums}[i] < \textit{nums}[j]$, where $i$ and $j$ are two indices in the index array $\textit{idx}$.

After sorting, we take the last $k$ elements of the index array $\textit{idx}$. These $k$ elements correspond to the largest $k$ elements in the array $\textit{nums}$. Then, we sort these $k$ indices to get the order of the largest $k$ elements in the array $\textit{nums}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与长度 k"]) --> A["创建下标数组 idx = [0..n - 1]"]
    A --> B["按元素值 nums[i] 对 idx 升序排序"]
    B --> C["截取最后 k 个最大元素对应的下标子数组"]
    C --> D["按原下标大小升序重排这 k 个下标并映射为元素值"]
    D --> Z(["返回子序列结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2099 Find Subsequence of Length K With the Largest Sum.js](./2099%20Find%20Subsequence%20of%20Length%20K%20With%20the%20Largest%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function maxSubsequence(nums, k) {
    const n = nums.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>nums[i] - nums[j]);
    return idx.slice(n - k).sort((i, j)=>i - j).map((i)=>nums[i]);
}
```

### Go

> 源码：[2099 Find Subsequence of Length K With the Largest Sum.go](./2099%20Find%20Subsequence%20of%20Length%20K%20With%20the%20Largest%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/description/

func maxSubsequence(nums []int, k int) []int {
	idx := slices.Clone(make([]int, len(nums)))
	for i := range idx {
		idx[i] = i
	}
	slices.SortFunc(idx, func(i, j int) int { return nums[i] - nums[j] })
	slices.Sort(idx[len(idx)-k:])
	ans := make([]int, k)
	for i := range ans {
		ans[i] = nums[idx[len(idx)-k+i]]
	}
	return ans
}
```

### Rust

> 源码：[2099 Find Subsequence of Length K With the Largest Sum.rs](./2099%20Find%20Subsequence%20of%20Length%20K%20With%20the%20Largest%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/description/

impl Solution {
    pub fn max_subsequence(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let n = nums.len();
        let k = k as usize;
        let mut idx: Vec<usize> = (0..n).collect();

        idx.sort_by_key(|&i| nums[i]);
        idx[n - k..].sort();

        let mut ans = Vec::with_capacity(k);
        for i in n - k..n {
            ans.push(nums[idx[i]]);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2099](https://leetcode.cn/problems/find-subsequence-of-length-k-with-the-largest-sum/description/) · [LeetCode #2099](https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/description/)。
