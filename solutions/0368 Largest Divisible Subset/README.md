# [368. 最大整除子集 (Largest Divisible Subset)](https://leetcode.cn/problems/largest-divisible-subset/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-divisible-subset/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-divisible-subset/description/) | 源码：[JavaScript](./368%20Largest%20Divisible%20Subset.js) · [Go](./368%20Largest%20Divisible%20Subset.go) · [Rust](./368%20Largest%20Divisible%20Subset.rs)

## 题目描述

给你一个由 <strong>无重复</strong> 正整数组成的集合 <code>nums</code> ，请你找出并返回其中最大的整除子集 <code>answer</code> ，子集中每一元素对 <code>(answer[i], answer[j])</code> 都应当满足：
<ul>
	<li><code>answer[i] % answer[j] == 0</code> ，或</li>
	<li><code>answer[j] % answer[i] == 0</code></li>
</ul>

<p>如果存在多个有效解子集，返回其中任何一个均可。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>[1,2]
<strong>解释：</strong>[1,3] 也会被视为正确答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,4,8]
<strong>输出：</strong>[1,2,4,8]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 1000</code></li>
	<li><code>1 <= nums[i] <= 2 * 10<sup>9</sup></code></li>
	<li><code>nums</code> 中的所有整数 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 动态规划

> **思考**
>
> 最大子集须任意两数互相整除。无序时整除关系不构成链。排序后只需看较大数是否整除较小数，转移与 LIS 相同。
>
> $f[i]$ 为以 $\textit{nums}[i]$ 为最大元的最长整除子集。 $\textit{nums}[i]\% \textit{nums}[j]=0$ 则可接 $f[j]+1$。记下最大 $f$ 的下标，再倒序按长度递减还原元素。

我们先对数组进行排序，这样可以保证对于任意的 $i \lt j$，如果 $\textit{nums}[i]$ 可以整除 $\textit{nums}[j]$，那么 $\textit{nums}[i]$ 一定在 $\textit{nums}[j]$ 的左边。

接下来，我们定义 $f[i]$ 表示以 $\textit{nums}[i]$ 为最大元素的最大整除子集的大小，初始时 $f[i]=1$。

对于每一个 $i$，我们从左往右枚举 $j$，如果 $\textit{nums}[i]$ 可以被 $\textit{nums}[j]$ 整除，那么 $f[i]$ 可以从 $f[j]$ 转移而来，我们更新 $f[i]=\max(f[i], f[j]+1)$。过程中，我们记录 $f[i]$ 的最大值的下标 $k$ 以及对应的子集大小 $m$。

最后，我们从 $k$ 开始倒序遍历，如果 $\textit{nums}[k]$ 可以被 $\textit{nums}[i]$ 整除，且 $f[i]=m$，那么 $\textit{nums}[i]$ 就是一个整除子集的元素，我们将 $\textit{nums}[i]$ 加入答案，并将 $m$ 减 $1$，同时更新 $k=i$。继续倒序遍历，直到 $m=0$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Any two numbers in the subset must divide each other. Unsorted values do not form a chain. After sorting, a larger value only needs to be a multiple of a smaller one — the same shape as LIS.
>
> $f[i]$ is the longest divisible subset ending at $\textit{nums}[i]$. If $\textit{nums}[i]\% \textit{nums}[j]=0$, take $f[j]+1$. Remember the best index and walk backward, peeling length $m,m-1,\ldots$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互异整数数组 nums"]) --> A["升序排序并初始化 dp[i] = 1, prev[i] = -1"]
    A --> B["外层枚举下标 i，内层枚举 j 小于 i"]
    B --> C{"nums[i] % nums[j] == 0 且 dp[j] + 1 大于 dp[i]?"}
    C -->|"是"| D["更新 dp[i] = dp[j] + 1 与前驱 prev[i] = j"]
    C -->|"否"| E["继续枚举并维护最大 dp 下标 best"]
    D --> E
    E --> F["从 best 沿 prev 链倒推收集所有元素"]
    F --> Z(["返回最长整除子集"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[368 Largest Divisible Subset.js](./368%20Largest%20Divisible%20Subset.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-divisible-subset/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var largestDivisibleSubset = function (nums) {
  nums.sort((a, b) => a - b);
  const n = nums.length, dp = new Array(n).fill(1), prev = new Array(n).fill(-1);
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] % nums[j] === 0 && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    if (dp[i] > dp[best]) best = i;
  }
  const result = [];
  for (let i = best; i >= 0; i = prev[i]) result.push(nums[i]);
  return result.reverse();
};
```

### Go

> 源码：[368 Largest Divisible Subset.go](./368%20Largest%20Divisible%20Subset.go)

```go
// @desc see:https://leetcode.com/problems/largest-divisible-subset/description/

func largestDivisibleSubset(nums []int) (ans []int) {
	sort.Ints(nums)
	n := len(nums)
	f := make([]int, n)
	k := 0
	for i := 0; i < n; i++ {
		f[i] = 1
		for j := 0; j < i; j++ {
			if nums[i]%nums[j] == 0 {
				f[i] = max(f[i], f[j]+1)
			}
		}
		if f[k] < f[i] {
			k = i
		}
	}
	m := f[k]
	for i := k; m > 0; i-- {
		if nums[k]%nums[i] == 0 && f[i] == m {
			ans = append(ans, nums[i])
			k = i
			m--
		}
	}
	return
}
```

### Rust

> 源码：[368 Largest Divisible Subset.rs](./368%20Largest%20Divisible%20Subset.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-divisible-subset/description/

impl Solution {
    pub fn largest_divisible_subset(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        nums.sort();

        let n = nums.len();
        let mut f = vec![1; n];
        let mut k = 0;

        for i in 0..n {
            for j in 0..i {
                if nums[i] % nums[j] == 0 {
                    f[i] = f[i].max(f[j] + 1);
                }
            }
            if f[k] < f[i] {
                k = i;
            }
        }

        let mut m = f[k];
        let mut ans = Vec::new();

        for i in (0..=k).rev() {
            if nums[k] % nums[i] == 0 && f[i] == m {
                ans.push(nums[i]);
                k = i;
                m -= 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #368](https://leetcode.cn/problems/largest-divisible-subset/description/) · [LeetCode #368](https://leetcode.com/problems/largest-divisible-subset/description/)。
