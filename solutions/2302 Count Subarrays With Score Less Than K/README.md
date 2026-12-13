# [2302. 统计得分小于 K 的子数组数目 (Count Subarrays With Score Less Than K)](https://leetcode.cn/problems/count-subarrays-with-score-less-than-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-score-less-than-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-score-less-than-k/description/) | 源码：[JavaScript](./2302%20Count%20Subarrays%20With%20Score%20Less%20Than%20K.js) · [Go](./2302%20Count%20Subarrays%20With%20Score%20Less%20Than%20K.go) · [Rust](./2302%20Count%20Subarrays%20With%20Score%20Less%20Than%20K.rs)

## 题目描述

<p>一个数组的 <strong>分数</strong>&nbsp;定义为数组之和 <strong>乘以</strong>&nbsp;数组的长度。</p>

<ul>
	<li>比方说，<code>[1, 2, 3, 4, 5]</code>&nbsp;的分数为&nbsp;<code>(1 + 2 + 3 + 4 + 5) * 5 = 75</code>&nbsp;。</li>
</ul>

<p>给你一个正整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，请你返回&nbsp;<code>nums</code>&nbsp;中分数&nbsp;<strong>严格小于&nbsp;</strong><code>k</code>&nbsp;的&nbsp;<strong>非空整数子数组数目</strong>。</p>

<p><strong>子数组</strong> 是数组中的一个连续元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,4,3,5], k = 10
<b>输出：</b>6
<strong>解释：</strong>
有 6 个子数组的分数小于 10 ：
- [2] 分数为 2 * 1 = 2 。
- [1] 分数为 1 * 1 = 1 。
- [4] 分数为 4 * 1 = 4 。
- [3] 分数为 3 * 1 = 3 。 
- [5] 分数为 5 * 1 = 5 。
- [2,1] 分数为 (2 + 1) * 2 = 6 。
注意，子数组 [1,4] 和 [4,3,5] 不符合要求，因为它们的分数分别为 10 和 36，但我们要求子数组的分数严格小于 10 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,1], k = 5
<b>输出：</b>5
<strong>解释：</strong>
除了 [1,1,1] 以外每个子数组分数都小于 5 。
[1,1,1] 分数为 (1 + 1 + 1) * 3 = 9 ，大于 5 。
所以总共有 5 个子数组得分小于 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 二分查找

> **思考**
>
> 子数组评分为和与长度之积。枚举全部子数组需 $O(n^2)$， $n \le 10^5$ 不可行。元素均为正，故固定右端后，窗口越长积分越大，合法左端构成前缀。
>
> 用前缀和把任意区间和变成常数查询，再对长度二分，找到使 $(s[i]-s[i-l])\times l < k$ 的最大 $l$。每个右端点贡献 $l$ 个子数组。

我们先计算出数组 $\textit{nums}$ 的前缀和数组 $s$，其中 $s[i]$ 表示数组 $\textit{nums}$ 前 $i$ 个元素的和。

接下来，我们枚举数组 $\textit{nums}$ 每个元素作为子数组的最后一个元素，对于每个元素，我们可以通过二分查找的方式找到最大的长度 $l$，使得 $s[i] - s[i - l] \times l < k$。那么以该元素为最后一个元素的子数组个数即为 $l$，我们将所有的 $l$ 相加即为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Search

> **Thinking**
>
> A subarray’s score is its sum times its length. Enumerating all subarrays is $O(n^2)$ and fails for $n \le 10^5$. All values are positive, so for a fixed right end a longer window has a larger score, and valid left ends form a prefix.
>
> Prefix sums answer any range sum in constant time. Binary-search the largest length $l$ with $(s[i]-s[i-l])\times l < k$. That right end contributes $l$ subarrays.

First, we calculate the prefix sum array $s$ of the array $\textit{nums}$, where $s[i]$ represents the sum of the first $i$ elements of $\textit{nums}$.

Next, we enumerate each element of $\textit{nums}$ as the last element of a subarray. For each element, we can use binary search to find the maximum length $l$ such that $s[i] - s[i - l] \times l < k$. The number of subarrays ending at this element is $l$, and summing up all $l$ gives the final answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正数数组 nums 与上限 k"]) --> A["预处理前缀和数组 s"]
    A --> B["枚举右端点 i = 1..n"]
    B --> C["二分最大合法长度 l ∈ [0, i]"]
    C --> D{"(s[i] - s[i-l]) × l 小于 k?"}
    D -->|"是"| E["尝试更大长度 l"]
    D -->|"否"| F["缩小长度上界"]
    E --> G["将最大合法长度 l 累入答案 ans"]
    F --> G
    G --> Z(["返回合格子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2302 Count Subarrays With Score Less Than K.js](./2302%20Count%20Subarrays%20With%20Score%20Less%20Than%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-score-less-than-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countSubarrays(nums, k) {
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    let ans = 0;
    for(let i = 1; i <= n; ++i){
        let [l, r] = [
            0,
            i
        ];
        while(l < r){
            const mid = l + r + 1 >> 1;
            if ((s[i] - s[i - mid]) * mid < k) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        ans += l;
    }
    return ans;
}
```

### Go

> 源码：[2302 Count Subarrays With Score Less Than K.go](./2302%20Count%20Subarrays%20With%20Score%20Less%20Than%20K.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-score-less-than-k/description/

func countSubarrays(nums []int, k int64) (ans int64) {
	n := len(nums)
	s := make([]int64, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + int64(x)
	}
	for i := 1; i <= n; i++ {
		l, r := 0, i
		for l < r {
			mid := (l + r + 1) >> 1
			if (s[i]-s[i-mid])*int64(mid) < k {
				l = mid
			} else {
				r = mid - 1
			}
		}
		ans += int64(l)
	}
	return
}
```

### Rust

> 源码：[2302 Count Subarrays With Score Less Than K.rs](./2302%20Count%20Subarrays%20With%20Score%20Less%20Than%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-score-less-than-k/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, k: i64) -> i64 {
        let n = nums.len();
        let mut s = vec![0i64; n + 1];
        for i in 0..n {
            s[i + 1] = s[i] + nums[i] as i64;
        }
        let mut ans = 0i64;
        for i in 1..=n {
            let mut l = 0;
            let mut r = i;
            while l < r {
                let mid = (l + r + 1) / 2;
                let sum = s[i] - s[i - mid];
                if sum * (mid as i64) < k {
                    l = mid;
                } else {
                    r = mid - 1;
                }
            }
            ans += l as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2302](https://leetcode.cn/problems/count-subarrays-with-score-less-than-k/description/) · [LeetCode #2302](https://leetcode.com/problems/count-subarrays-with-score-less-than-k/description/)。
