# [1498. 满足条件的子序列数目 (Number of Subsequences That Satisfy the Given Sum Condition)](https://leetcode.cn/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/description/) | 源码：[JavaScript](./1498%20Number%20of%20Subsequences%20That%20Satisfy%20the%20Given%20Sum%20Condition.js) · [Go](./1498%20Number%20of%20Subsequences%20That%20Satisfy%20the%20Given%20Sum%20Condition.go) · [Rust](./1498%20Number%20of%20Subsequences%20That%20Satisfy%20the%20Given%20Sum%20Condition.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>target</code> 。</p>

<p>请你统计并返回 <code>nums</code> 中能满足其最小元素与最大元素的 <strong>和</strong> 小于或等于 <code>target</code> 的 <strong>非空</strong> 子序列的数目。</p>

<p>由于答案可能很大，请将结果对<meta charset="UTF-8" />&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code>&nbsp;取余后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,5,6,7], target = 9
<strong>输出：</strong>4
<strong>解释：</strong>有 4 个子序列满足该条件。
[3] -&gt; 最小元素 + 最大元素 &lt;= target (3 + 3 &lt;= 9)
[3,5] -&gt; (3 + 5 &lt;= 9)
[3,5,6] -&gt; (3 + 6 &lt;= 9)
[3,6] -&gt; (3 + 6 &lt;= 9)
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,3,6,8], target = 10
<strong>输出：</strong>6
<strong>解释：</strong>有 6 个子序列满足该条件。（nums 中可以有重复数字）
[3] , [3] , [3,3], [3,6] , [3,6] , [3,3,6]</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,3,4,6,7], target = 12
<strong>输出：</strong>61
<strong>解释：</strong>共有 63 个非空子序列，其中 2 个不满足条件（[6,7], [7]）
有效序列总数为（63 - 2 = 61）
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= target &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 子序列只关心最小与最大，排序不改变可组成的最值对。 $n\le 10^5$，枚举最小值 $\textit{nums}[i]$，二分最大合法 $\textit{nums}[j]$，中间元素可任意选，方案为 $2^{j-i}$。
>
> 预处理二的幂以免重复计算。若 $2\cdot \textit{nums}[i]>\textit{target}$，更大的最小值已不可能。

由于题目中描述的是子序列，并且涉及到最小元素与最大元素的和，因此我们可以先对数组 $\textit{nums}$ 进行排序。

然后我们枚举最小元素 $\textit{nums}[i]$，对于每个 $\textit{nums}[i]$，我们可以在 $\textit{nums}[i + 1]$ 到 $\textit{nums}[n - 1]$ 中找到最大元素 $\textit{nums}[j]$，使得 $\textit{nums}[i] + \textit{nums}[j] \leq \textit{target}$，此时满足条件的子序列数目为 $2^{j - i}$，其中 $2^{j - i}$ 表示从 $\textit{nums}[i + 1]$ 到 $\textit{nums}[j]$ 的所有子序列的数目。我们将所有的子序列数目累加即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> A subsequence is judged only by its min and max, so sorting does not change those pairs. $n\le 10^5$. Fix the minimum $\textit{nums}[i]$, binary-search the largest legal $\textit{nums}[j]$, and multiply by $2^{j-i}$ for free choices in between.
>
> Precompute powers of two. Once $2\cdot \textit{nums}[i]>\textit{target}$, larger minima are impossible.

Since the problem is about subsequences and involves the sum of the minimum and maximum elements, we can first sort the array $\textit{nums}$.

Then we enumerate the minimum element $\textit{nums}[i]$. For each $\textit{nums}[i]$, we can find the maximum element $\textit{nums}[j]$ in $\textit{nums}[i + 1]$ to $\textit{nums}[n - 1]$ such that $\textit{nums}[i] + \textit{nums}[j] \leq \textit{target}$. The number of valid subsequences in this case is $2^{j - i}$, where $2^{j - i}$ represents all possible subsequences from $\textit{nums}[i + 1]$ to $\textit{nums}[j]$. We sum up the counts of all such subsequences.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["升序排序 nums 并预处理 2 的幂 f"]
    A --> B["枚举左端 nums[i] 且 2 * nums[i] ≤ target"]
    B --> C["二分查找最大下标 j 使 nums[i] + nums[j] ≤ target"]
    C --> D["答案累加 f[j - i] 并对 10^9 + 7 取模"]
    D --> B
    B --> Z(["返回子序列总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1498 Number of Subsequences That Satisfy the Given Sum Condition.js](./1498%20Number%20of%20Subsequences%20That%20Satisfy%20the%20Given%20Sum%20Condition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function numSubseq(nums, target) {
    nums.sort((a, b)=>a - b);
    const mod = 1e9 + 7;
    const n = nums.length;
    const f = Array(n + 1).fill(1);
    for(let i = 1; i <= n; ++i){
        f[i] = f[i - 1] * 2 % mod;
    }
    let ans = 0;
    for(let i = 0; i < n && nums[i] * 2 <= target; ++i){
        const j = search(nums, target - nums[i], i + 1) - 1;
        if (j >= i) {
            ans = (ans + f[j - i]) % mod;
        }
    }
    return ans;
}
function search(nums, x, left) {
    let right = nums.length;
    while(left < right){
        const mid = left + right >> 1;
        if (nums[mid] > x) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

### Go

> 源码：[1498 Number of Subsequences That Satisfy the Given Sum Condition.go](./1498%20Number%20of%20Subsequences%20That%20Satisfy%20the%20Given%20Sum%20Condition.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/description/

func numSubseq(nums []int, target int) (ans int) {
	sort.Ints(nums)
	n := len(nums)
	f := make([]int, n+1)
	f[0] = 1
	const mod int = 1e9 + 7
	for i := 1; i <= n; i++ {
		f[i] = f[i-1] * 2 % mod
	}
	for i, x := range nums {
		if x*2 > target {
			break
		}
		j := sort.SearchInts(nums[i+1:], target-x+1) + i
		ans = (ans + f[j-i]) % mod
	}
	return
}
```

### Rust

> 源码：[1498 Number of Subsequences That Satisfy the Given Sum Condition.rs](./1498%20Number%20of%20Subsequences%20That%20Satisfy%20the%20Given%20Sum%20Condition.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/description/

impl Solution {
    pub fn num_subseq(mut nums: Vec<i32>, target: i32) -> i32 {
        nums.sort();
        const MOD: i32 = 1_000_000_007;
        let n = nums.len();
        let mut f = vec![1; n + 1];
        for i in 1..=n {
            f[i] = (f[i - 1] * 2) % MOD;
        }
        let mut ans = 0;
        for i in 0..n {
            if nums[i] * 2 > target {
                break;
            }
            let mut l = i + 1;
            let mut r = n;
            while l < r {
                let m = (l + r) / 2;
                if nums[m] > target - nums[i] {
                    r = m;
                } else {
                    l = m + 1;
                }
            }
            let j = l - 1;
            ans = (ans + f[j - i]) % MOD;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1498](https://leetcode.cn/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/description/) · [LeetCode #1498](https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/description/)。
