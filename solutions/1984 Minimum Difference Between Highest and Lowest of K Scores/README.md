# [1984. 学生分数的最小差值 (Minimum Difference Between Highest and Lowest of K Scores)](https://leetcode.cn/problems/minimum-difference-between-highest-and-lowest-of-k-scores/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-difference-between-highest-and-lowest-of-k-scores/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/description/) | 源码：[JavaScript](./1984%20Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.js) · [Go](./1984%20Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.go) · [Rust](./1984%20Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.rs)

## 题目描述

<p>给你一个 <strong>下标从 0 开始</strong> 的整数数组 <code>nums</code> ，其中 <code>nums[i]</code> 表示第 <code>i</code> 名学生的分数。另给你一个整数 <code>k</code> 。</p>

<p>从数组中选出任意 <code>k</code> 名学生的分数，使这 <code>k</code> 个分数间 <strong>最高分</strong> 和 <strong>最低分</strong> 的 <strong>差值</strong> 达到<strong> 最小化</strong> 。</p>

<p>返回可能的 <strong>最小差值</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [90], k = 1
<strong>输出：</strong>0
<strong>解释：</strong>选出 1 名学生的分数，仅有 1 种方法：
- [<em><strong>90</strong></em>] 最高分和最低分之间的差值是 90 - 90 = 0
可能的最小差值是 0
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [9,4,1,7], k = 2
<strong>输出：</strong>2
<strong>解释：</strong>选出 2 名学生的分数，有 6 种方法：
- [<em><strong>9</strong></em>,<em><strong>4</strong></em>,1,7] 最高分和最低分之间的差值是 9 - 4 = 5
- [<em><strong>9</strong></em>,4,<em><strong>1</strong></em>,7] 最高分和最低分之间的差值是 9 - 1 = 8
- [<em><strong>9</strong></em>,4,1,<em><strong>7</strong></em>] 最高分和最低分之间的差值是 9 - 7 = 2
- [9,<em><strong>4</strong></em>,<em><strong>1</strong></em>,7] 最高分和最低分之间的差值是 4 - 1 = 3
- [9,<em><strong>4</strong></em>,1,<em><strong>7</strong></em>] 最高分和最低分之间的差值是 7 - 4 = 3
- [9,4,<em><strong>1</strong></em>,<em><strong>7</strong></em>] 最高分和最低分之间的差值是 7 - 1 = 6
可能的最小差值是 2</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 滑动窗口

> **思考**
>
> 选 $k$ 个分数使最大最小之差最小。排序后最优的 $k$ 个必连续，否则两端只会更远。
>
> 对每个窗口 $\textit{nums}[i+k-1]-\textit{nums}[i]$ 取最小。

我们可以将学生的分数按照升序排序，然后使用滑动窗口的方法，每次取大小为 $k$ 的窗口，计算窗口内的最大值和最小值的差值，最后取所有窗口的差值的最小值。

为什么是取连续的 $k$ 个学生的分数呢？因为如果不连续，那么最大值和最小值的差值可能不变，或者变大，但一定不会变小。因此，我们只需要考虑排序后的连续的 $k$ 个学生的分数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是学生的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Sliding Window

> **Thinking**
>
> We choose $k$ scores minimizing max minus min. After sorting, an optimal $k$-set is contiguous; skipping values only widens the ends.
>
> The answer is the minimum of $\textit{nums}[i+k-1]-\textit{nums}[i]$.

We can sort the students' scores in ascending order, then use a sliding window of size $k$ to calculate the difference between the maximum and minimum values in the window, and finally take the minimum of the differences of all windows.

Why do we take the scores of $k$ consecutive students? Because if they are not consecutive, the difference between the maximum and minimum values may remain the same or increase, but it will definitely not decrease. Therefore, we only need to consider the scores of $k$ consecutive students after sorting.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of students.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入分数数组 nums 与 k"]) --> A["将 nums 按升序排序"]
    A --> B["初始化最小差值 ans = nums[n - 1] - nums[0]"]
    B --> C["滑动窗口枚举起点 i（窗口长度 k）"]
    C --> D["计算窗口极差 nums[i + k - 1] - nums[i]"]
    D --> E["更新 ans = min(ans, 窗口极差)"]
    E --> C
    C -->|"滑过所有窗口"| Z(["返回最小差值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1984 Minimum Difference Between Highest and Lowest of K Scores.js](./1984%20Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minimumDifference(nums, k) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let ans = nums[n - 1] - nums[0];
    for(let i = 0; i + k - 1 < n; i++){
        ans = Math.min(nums[i + k - 1] - nums[i], ans);
    }
    return ans;
}
```

### Go

> 源码：[1984 Minimum Difference Between Highest and Lowest of K Scores.go](./1984%20Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.go)

```go
// @desc see:https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/description/

func minimumDifference(nums []int, k int) int {
	sort.Ints(nums)
	ans := 100000
	for i := 0; i < len(nums)-k+1; i++ {
		ans = min(ans, nums[i+k-1]-nums[i])
	}
	return ans
}
```

### Rust

> 源码：[1984 Minimum Difference Between Highest and Lowest of K Scores.rs](./1984%20Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/description/

impl Solution {
    pub fn minimum_difference(mut nums: Vec<i32>, k: i32) -> i32 {
        nums.sort();
        let k = k as usize;
        let mut res = i32::MAX;
        for i in 0..=nums.len() - k {
            res = res.min(nums[i + k - 1] - nums[i]);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1984](https://leetcode.cn/problems/minimum-difference-between-highest-and-lowest-of-k-scores/description/) · [LeetCode #1984](https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/description/)。
