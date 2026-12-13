# [2389. 和有限的最长子序列 (Longest Subsequence With Limited Sum)](https://leetcode.cn/problems/longest-subsequence-with-limited-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subsequence-with-limited-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subsequence-with-limited-sum/description/) | 源码：[JavaScript](./2389%20Longest%20Subsequence%20With%20Limited%20Sum.js) · [Go](./2389%20Longest%20Subsequence%20With%20Limited%20Sum.go) · [Rust](./2389%20Longest%20Subsequence%20With%20Limited%20Sum.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组 <code>nums</code> ，和一个长度为 <code>m</code> 的整数数组 <code>queries</code> 。</p>

<p>返回一个长度为 <code>m</code> 的数组<em> </em><code>answer</code><em> </em>，其中<em> </em><code>answer[i]</code><em> </em>是 <code>nums</code> 中<span style=""> </span>元素之和小于等于 <code>queries[i]</code> 的 <strong>子序列</strong> 的 <strong>最大</strong> 长度<span style="">&nbsp;</span><span style=""> </span>。</p>

<p><strong>子序列</strong> 是由一个数组删除某些元素（也可以不删除）但不改变剩余元素顺序得到的一个数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,5,2,1], queries = [3,10,21]
<strong>输出：</strong>[2,3,4]
<strong>解释：</strong>queries 对应的 answer 如下：
- 子序列 [2,1] 的和小于或等于 3 。可以证明满足题目要求的子序列的最大长度是 2 ，所以 answer[0] = 2 。
- 子序列 [4,5,1] 的和小于或等于 10 。可以证明满足题目要求的子序列的最大长度是 3 ，所以 answer[1] = 3 。
- 子序列 [4,5,2,1] 的和小于或等于 21 。可以证明满足题目要求的子序列的最大长度是 4 ，所以 answer[2] = 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,4,5], queries = [1]
<strong>输出：</strong>[0]
<strong>解释：</strong>空子序列是唯一一个满足元素和小于或等于 1 的子序列，所以 answer[0] = 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>m == queries.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i], queries[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀和 + 二分查找

> **思考**
>
> 子序列和不超过查询值且尽量长，应取最小的若干元素。 $n,m \le 1000$，排序后前缀和即可。
>
> 升序后前缀 $s[j]$ 是选 $j+1$ 个最小元的和。对每个查询二分第一个超过上限的位置，下标即最大长度。

根据题目描述，对于每个 $\textit{queries}[i]$，我们需要找到一个子序列，使得该子序列的元素和不超过 $\textit{queries}[i]$，且该子序列的长度最大化。显然，我们应该选择尽可能小的元素，这样才能使得子序列的长度最大化。

因此，我们可以先将数组 $\textit{nums}$ 进行升序排序，然后对于每个 $\textit{queries}[i]$，我们可以使用二分查找，找到最小的下标 $j$，使得 $\textit{nums}[0] + \textit{nums}[1] + \cdots + \textit{nums}[j] > \textit{queries}[i]$。此时 $\textit{nums}[0] + \textit{nums}[1] + \cdots + \textit{nums}[j - 1]$ 就是满足条件的子序列的元素和，且该子序列的长度为 $j$。因此，我们可以将 $j$ 加入答案数组中。

时间复杂度 $O((n + m) \log n)$，空间复杂度 $O(n)$ 或 $O(\log n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Prefix Sum + Binary Search

> **Thinking**
>
> The longest subsequence under a sum cap uses the smallest elements. $n,m \le 1000$, so a sort plus prefix sums is enough.
>
> After sorting, prefix $s[j]$ is the sum of the $j+1$ smallest. Binary-search the first prefix exceeding the query; that index is the length.

According to the problem description, for each $\textit{queries}[i]$, we need to find a subsequence such that the sum of its elements does not exceed $\textit{queries}[i]$ and the length of the subsequence is maximized. Obviously, we should choose the smallest possible elements to maximize the length of the subsequence.

Therefore, we can first sort the array $\textit{nums}$ in ascending order, and then for each $\textit{queries}[i]$, we can use binary search to find the smallest index $j$ such that $\textit{nums}[0] + \textit{nums}[1] + \cdots + \textit{nums}[j] > \textit{queries}[i]$. At this point, $\textit{nums}[0] + \textit{nums}[1] + \cdots + \textit{nums}[j - 1]$ is the sum of the elements of the subsequence that meets the condition, and the length of this subsequence is $j$. Therefore, we can add $j$ to the answer array.

The time complexity is $O((n + m) \log n)$, and the space complexity is $O(n)$ or $O(\log n)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与查询数组 queries"]) --> A["升序排序 nums 并构建前缀和 prefixSums"]
    A --> B["遍历每个查询上限 q"]
    B --> C["在 prefixSums 中二分第一个大于 q 的下标"]
    C --> D["前一位下标即为和不超过 q 的最大长度"]
    D --> E{"是否还有未处理的查询?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回各查询对应的最长子序列长度数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2389 Longest Subsequence With Limited Sum.js](./2389%20Longest%20Subsequence%20With%20Limited%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-limited-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var answerQueries = function(nums, queries) {
  nums.sort((a, b) => a - b);
  const prefixSums = [0];
  for (const num of nums) {
    prefixSums.push(prefixSums.at(-1) + num);
  }

  const result = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = Math.floor((left + right + 1) / 2);
      if (prefixSums[mid] <= queries[i]) {
        left = mid;
      } else {
        right = mid - 1;
      }
    }
    result[i] = left;
  }

  return result;
};
```

### Go

> 源码：[2389 Longest Subsequence With Limited Sum.go](./2389%20Longest%20Subsequence%20With%20Limited%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/longest-subsequence-with-limited-sum/description/

func answerQueries(nums []int, queries []int) (ans []int) {
	sort.Ints(nums)
	for i := 1; i < len(nums); i++ {
		nums[i] += nums[i-1]
	}
	for _, q := range queries {
		ans = append(ans, sort.SearchInts(nums, q+1))
	}
	return
}
```

### Rust

> 源码：[2389 Longest Subsequence With Limited Sum.rs](./2389%20Longest%20Subsequence%20With%20Limited%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subsequence-with-limited-sum/description/

impl Solution {
    pub fn answer_queries(mut nums: Vec<i32>, queries: Vec<i32>) -> Vec<i32> {
        nums.sort();

        for i in 1..nums.len() {
            nums[i] += nums[i - 1];
        }

        queries
            .iter()
            .map(|&q| match nums.binary_search(&q) {
                Ok(idx) => idx as i32 + 1,
                Err(idx) => idx as i32,
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2389](https://leetcode.cn/problems/longest-subsequence-with-limited-sum/description/) · [LeetCode #2389](https://leetcode.com/problems/longest-subsequence-with-limited-sum/description/)。
