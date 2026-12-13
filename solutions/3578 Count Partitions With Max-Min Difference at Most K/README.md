# [3578. 统计极差最大为 K 的分割方式数 (Count Partitions With Max-Min Difference at Most K)](https://leetcode.cn/problems/count-partitions-with-max-min-difference-at-most-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`动态规划`、`前缀和`、`滑动窗口`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/count-partitions-with-max-min-difference-at-most-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/description/) | 源码：[JavaScript](./3578%20Count%20Partitions%20With%20Max-Min%20Difference%20at%20Most%20K.js) · [Go](./3578%20Count%20Partitions%20With%20Max-Min%20Difference%20at%20Most%20K.go) · [Rust](./3578%20Count%20Partitions%20With%20Max-Min%20Difference%20at%20Most%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。你的任务是将 <code>nums</code> 分割成一个或多个&nbsp;<strong>非空&nbsp;</strong>的连续子段，使得每个子段的&nbsp;<strong>最大值&nbsp;</strong>与&nbsp;<strong>最小值&nbsp;</strong>之间的差值&nbsp;<strong>不超过</strong> <code>k</code>。</p>

<p>返回在此条件下将 <code>nums</code> 分割的总方法数。</p>

<p>由于答案可能非常大，返回结果需要对 <code>10<sup>9</sup> + 7</code> 取余数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,4,1,3,7], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>共有 6 种有效的分割方式，使得每个子段中的最大值与最小值之差不超过 <code>k = 4</code>：</p>

<ul>
	<li><code>[[9], [4], [1], [3], [7]]</code></li>
	<li><code>[[9], [4], [1], [3, 7]]</code></li>
	<li><code>[[9], [4], [1, 3], [7]]</code></li>
	<li><code>[[9], [4, 1], [3], [7]]</code></li>
	<li><code>[[9], [4, 1], [3, 7]]</code></li>
	<li><code>[[9], [4, 1, 3], [7]]</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,3,4], k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>共有 2 种有效的分割方式，满足给定条件：</p>

<ul>
	<li><code>[[3], [3], [4]]</code></li>
	<li><code>[[3, 3], [4]]</code></li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 双指针 + 有序集合

> **思考**
>
> 划分的每段最大最小差 $\le k$，方案数对模取余。 $f[r]$ 为前 $r$ 个元素的划分数，最后一段是某个 $[l,r]$，故 $f[r]=\sum f[j]$（ $j$ 使 $[j+1,r]$ 合法）。
>
> 合法左端随 $r$ 单调右移：用有序集合维护窗口最值，差值超过 $k$ 就右移 $l$。前缀和 $g$ 把上述求和降到 $O(1)$。

我们定义 $f[i]$ 表示将前 $i$ 个元素分割的方案数。如果一个数组满足最大值与最小值之差不超过 $k$，那么它的子数组也满足这个条件。因此，我们可以使用双指针来维护一个滑动窗口，表示当前的子数组。

当我们遍历到第 $r$ 个元素时，我们需要找到左指针 $l$，使得从 $l$ 到 $r$ 的子数组满足最大值与最小值之差不超过 $k$。我们可以使用有序集合来维护当前窗口内的元素，以便快速获取最大值和最小值。

每次添加一个新元素时，我们将其添加到有序集合中，并检查当前窗口的最大值和最小值之差。如果超过了 $k$，我们就移动左指针 $l$，直到满足条件为止。那么，以第 $r$ 个元素结尾的分割方案数为 $f[l - 1] + f[l] + \ldots + f[r - 1]$。我们可以使用前缀和数组来快速计算这个值。

答案为 $f[n]$，其中 $n$ 是数组的长度。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Two Pointers + Ordered Set

> **Thinking**
>
> Every part of a partition must have $\max-\min \le k$. $f[r]$ is the number of ways to partition the prefix of length $r$; the last part is some $[l,r]$, so $f[r]$ sums $f[j]$ over legal last parts.
>
> The legal left end only moves right: an ordered set stores the window extrema and advances $l$ when the gap exceeds $k$. A prefix sum $g$ evaluates the range sum in $O(1)$.

We define $f[i]$ as the number of ways to partition the first $i$ elements. If an array satisfies that the difference between its maximum and minimum values does not exceed $k$, then any of its subarrays also satisfies this condition. Therefore, we can use two pointers to maintain a sliding window representing the current subarray.

When we reach the $r$-th element, we need to find the left pointer $l$ such that the subarray from $l$ to $r$ satisfies that the difference between the maximum and minimum values does not exceed $k$. We can use an ordered set to maintain the elements in the current window, so that we can quickly get the maximum and minimum values.

Each time we add a new element, we insert it into the ordered set and check the difference between the maximum and minimum values in the current window. If it exceeds $k$, we move the left pointer $l$ until the condition is satisfied. The number of partition ways ending at the $r$-th element is $f[l - 1] + f[l] + \ldots + f[r - 1]$. We can use a prefix sum array to quickly calculate this value.

The answer is $f[n]$, where $n$ is the length of the array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与极差上限 k"]) --> A["初始化 dp[0] = 1, sum = 1 及单调最小/最大队列"]
    A --> B["右指针 right 入队并维护两单调队列"]
    B --> C{"队头最大值 - 最小值 大于 k?"}
    C -->|"是"| D["左指针 left 右移并从 sum 减去 dp[left]"]
    D --> C
    C -->|"否"| E["令 dp[right+1] = sum 并累加到 sum"]
    E --> F{"right 到达末尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 dp[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3578 Count Partitions With Max-Min Difference at Most K.js](./3578%20Count%20Partitions%20With%20Max-Min%20Difference%20at%20Most%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countPartitions = function(nums, k) {
  const MOD = 1e9 + 7;
  const n = nums.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;

  let sum = 1;
  const minQueue = [];
  const maxQueue = [];

  for (let left = 0, right = 0; right < n; right++) {
    while (maxQueue.length && nums[right] > nums[maxQueue.at(-1)]) maxQueue.pop();
    maxQueue.push(right);

    while (minQueue.length && nums[right] < nums[minQueue.at(-1)]) minQueue.pop();
    minQueue.push(right);

    while (nums[maxQueue[0]] - nums[minQueue[0]] > k) {
      sum = (sum - dp[left++] + MOD) % MOD;
      if (minQueue[0] < left) minQueue.shift();
      if (maxQueue[0] < left) maxQueue.shift();
    }

    dp[right + 1] = sum;
    sum = (sum + dp[right + 1]) % MOD;
  }

  return dp[n];
};
```

### Go

> 源码：[3578 Count Partitions With Max-Min Difference at Most K.go](./3578%20Count%20Partitions%20With%20Max-Min%20Difference%20at%20Most%20K.go)

```go
// @desc see:https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/description/

func countPartitions(nums []int, k int) int {
	const mod int = 1e9 + 7
	sl := redblacktree.New[int, int]()
	merge := func(st *redblacktree.Tree[int, int], x, v int) {
		c, _ := st.Get(x)
		if c+v == 0 {
			st.Remove(x)
		} else {
			st.Put(x, c+v)
		}
	}
	n := len(nums)
	f := make([]int, n+1)
	g := make([]int, n+1)
	f[0], g[0] = 1, 1
	for l, r := 1, 1; r <= n; r++ {
		merge(sl, nums[r-1], 1)
		for sl.Right().Key-sl.Left().Key > k {
			merge(sl, nums[l-1], -1)
			l++
		}
		f[r] = g[r-1]
		if l >= 2 {
			f[r] = (f[r] - g[l-2] + mod) % mod
		}
		g[r] = (g[r-1] + f[r]) % mod
	}
	return f[n]
}
```

### Rust

> 源码：[3578 Count Partitions With Max-Min Difference at Most K.rs](./3578%20Count%20Partitions%20With%20Max-Min%20Difference%20at%20Most%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn count_partitions(nums: Vec<i32>, k: i32) -> i32 {
        const mod_val: i32 = 1_000_000_007;
        let n = nums.len();
        let mut f = vec![0; n + 1];
        let mut g = vec![0; n + 1];
        f[0] = 1;
        g[0] = 1;
        let mut sl = BTreeMap::new();
        let mut l = 1;
        for r in 1..=n {
            let x = nums[r - 1];
            *sl.entry(x).or_insert(0) += 1;
            while sl.keys().last().unwrap() - sl.keys().next().unwrap() > k {
                let val = nums[l - 1];
                if let Some(cnt) = sl.get_mut(&val) {
                    *cnt -= 1;
                    if *cnt == 0 {
                        sl.remove(&val);
                    }
                }
                l += 1;
            }
            f[r] = (g[r - 1] - if l >= 2 { g[l - 2] } else { 0 } + mod_val) % mod_val;
            g[r] = (g[r - 1] + f[r]) % mod_val;
        }
        f[n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3578](https://leetcode.cn/problems/count-partitions-with-max-min-difference-at-most-k/description/) · [LeetCode #3578](https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/description/)。
