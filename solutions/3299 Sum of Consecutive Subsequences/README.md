# [3299. 连续子序列的和 (Sum of Consecutive Subsequences) 🔒](https://leetcode.cn/problems/sum-of-consecutive-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-consecutive-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-consecutive-subsequences/description/) | 源码：[JavaScript](./3299%20Sum%20of%20Consecutive%20Subsequences.js) · [Go](./3299%20Sum%20of%20Consecutive%20Subsequences.go) · [Rust](./3299%20Sum%20of%20Consecutive%20Subsequences.rs)

## 题目描述

<p>如果一个长度为&nbsp;<code>n</code>&nbsp;的数组&nbsp;<code>arr</code>&nbsp;符合下面其中一个条件，可以称它 <strong>连续</strong>：</p>

<ul>
	<li>对于所有的&nbsp;<code>1 &lt;= i &lt; n</code>，<code>arr[i] - arr[i - 1] == 1</code>。</li>
	<li>对于所有的&nbsp;<code>1 &lt;= i &lt; n</code>，<code>arr[i] - arr[i - 1] == -1</code>。</li>
</ul>

<p>数组的 <strong>值</strong> 是其元素的和。</p>

<p>例如，<code>[3, 4, 5]</code>&nbsp;是一个值为 12 的连续数组，并且&nbsp;<code>[9, 8]</code>&nbsp;是另一个值为 17 的连续数组。而&nbsp;<code>[3, 4, 3]</code> 和&nbsp;<code>[8, 6]</code>&nbsp;都不连续。</p>

<p>给定一个整数数组&nbsp;<code>nums</code>，返回所有 <strong>连续</strong>&nbsp;非空&nbsp;<span data-keyword="subsequence-array">子序列</span>&nbsp;的 <strong>值</strong>&nbsp;之和。</p>

<p>由于答案可能很大，返回它对&nbsp;<code>10<sup>9 </sup>+ 7</code>&nbsp;<strong>取模</strong>&nbsp;的值。</p>

<p><strong>注意</strong>&nbsp;长度为 1 的数组也被认为是连续的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2]</span></p>

<p><strong>输出：</strong><span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>连续子序列为&nbsp;<code>[1]</code>，<code>[2]</code>，<code>[1, 2]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,4,2,3]</span></p>

<p><span class="example-io"><b>输出：</b>31</span></p>

<p><strong>解释：</strong></p>

<p>连续子序列为：<code>[1]</code>，<code>[4]</code>，<code>[2]</code>，<code>[3]</code>，<code>[1, 2]</code>，<code>[2, 3]</code>，<code>[4, 3]</code>，<code>[1, 2, 3]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举贡献

> **思考**
>
> 连续子序列指相邻元素差为 $1$ 或 $-1$ 的子序列（不必下标连续），长度至少 $2$ 的贡献再加全部单点。 $n\le 10^5$，枚举子序列不可行。一个元素的贡献等于它出现在多少条递增/递减链中。
>
> 对递增：左侧以 $x-1$ 结尾的链数与右侧以 $x+1$ 开头的链数相乘再加两侧单独延伸。哈希表从左、从右各扫一次得到 $\textit{left},\textit{right}$，贡献 $(l+r+lr)\times x$。递减把数组反转后再算一遍，最后加上全数组之和。

我们不妨统计每个元素 $\textit{nums}[i]$ 在多少个长度大于 $1$ 的连续子序列中出现，那么其个数乘以 $\textit{nums}[i]$ 就是 $\textit{nums}[i]$ 在所有长度大于 $1$ 的连续子序列中的贡献。我们将其累加，再加上所有元素的和，即为答案。

我们可以先统计连续递增子序列对答案的贡献，再统计连续递减子序列对答案的贡献，最后再加上所有元素的和即可。

在实现上，我们定义一个函数 $\textit{calc}(\textit{nums})$，其中 $\textit{nums}$ 是一个数组，返回 $\textit{nums}$ 所有长度大于 $1$ 的连续子序列的和。

在函数中，我们可以使用两个数组 $\textit{left}$ 和 $\textit{right}$ 分别记录每个元素 $\textit{nums}[i]$ 的左侧以 $\textit{nums}[i] - 1$ 结尾的连续递增子序列的个数，以及右侧以 $\textit{nums}[i] + 1$ 开头的连续递增子序列的个数。这样，我们就可以在 $O(n)$ 的时间复杂度内计算出 $\textit{nums}$ 在所有长度大于 $1$ 的连续子序列中的贡献。每次更新后把个数对 $10^9 + 7$ 取模。后面只用加法和乘法把这些个数计入同样取模的答案，因此结果不变，中间值也不会超出 64 位整数。

在主函数中，我们首先调用 $\textit{calc}(\textit{nums})$ 计算出连续递增子序列对答案的贡献，然后将 $\textit{nums}$ 反转后再次调用 $\textit{calc}(\textit{nums})$ 计算出连续递减子序列对答案的贡献，最后再加上所有元素的和即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration of Contributions

> **Thinking**
>
> A consecutive subsequence changes by $\pm 1$ at each step (indices need not be adjacent). We want length-at-least-$2$ contributions plus every singleton. $n\le 10^5$ forbids listing subsequences. An element's contribution is the number of increasing or decreasing chains that contain it.
>
> For increasing chains, multiply the number of chains ending at $x-1$ on the left by those starting at $x+1$ on the right, plus the one-sided extensions. Two hash-map scans fill $\textit{left}$ and $\textit{right}$; add $(l+r+lr)\times x$. Reverse the array for decreasing chains, then add the sum of all elements.

Let us count how many times each element $\textit{nums}[i]$ appears in a continuous subsequence of length greater than 1. Then, multiplying this count by $\textit{nums}[i]$ gives the contribution of $\textit{nums}[i]$ in all continuous subsequences of length greater than 1. We sum these contributions, and adding the sum of all elements, we get the answer.

We can first compute the contribution of strictly increasing subsequences, then the contribution of strictly decreasing subsequences, and finally add the sum of all elements.

To implement this, we define a function $\textit{calc}(\textit{nums})$, where $\textit{nums}$ is an array. This function returns the sum of all continuous subsequences of length greater than 1 in $\textit{nums}$.

In the function, we can use two arrays, $\textit{left}$ and $\textit{right}$, to record the number of strictly increasing subsequences ending with $\textit{nums}[i] - 1$ on the left of each element $\textit{nums}[i]$, and the number of strictly increasing subsequences starting with $\textit{nums}[i] + 1$ on the right of each element $\textit{nums}[i]$. In this way, we can calculate the contribution of $\textit{nums}$ in all continuous subsequences of length greater than 1 in $O(n)$ time complexity. Each count is reduced modulo $10^9 + 7$ on update. Later steps only add and multiply these counts into a sum reduced by the same modulus, so the answer is unchanged and every intermediate value stays inside a 64-bit integer.

In the main function, we first call $\textit{calc}(\textit{nums})$ to compute the contribution of strictly increasing subsequences, then reverse $\textit{nums}$ and call $\textit{calc}(\textit{nums})$ again to compute the contribution of strictly decreasing subsequences. Finally, adding the sum of all elements gives the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["累加全部单元素和 singleSum"]
    A --> B["调用双向扫描统计公差为 +1 与 -1 的链贡献"]
    B --> C["从左到右算以 x - d 结尾链数 left[i]"]
    C --> D["从右到左算以 x + d 开头链数 right[i]"]
    D --> E["累加各位置贡献 (l + r + l * r) * x"]
    E --> F["合并递增和、递减和与 singleSum"]
    F --> Z(["对 10^9 + 7 取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3299 Sum of Consecutive Subsequences.js](./3299%20Sum%20of%20Consecutive%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-consecutive-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var getSum = function(nums) {
  const MOD = 1e9 + 7;
  const singleElementSum = nums.reduce((sum, num) => (sum + num) % MOD, 0);

  return (getSubSum(nums, 1) + getSubSum(nums, -1) + singleElementSum) % MOD;

  function getSubSum(nums, direction) {
    const count = new Array(100002).fill(0);
    const sum = new Array(100002).fill(0);
    let result = 0;

    for (const num of nums) {
      const prev = num - direction;
      const sumAtNum = (sum[prev] + num * (count[prev] + 1)) % MOD;
      result = (result + sumAtNum - num + MOD) % MOD;
      sum[num] = (sum[num] + sumAtNum) % MOD;
      count[num] = (count[num] + count[prev] + 1) % MOD;
    }

    return result;
  }
};
```

### Go

> 源码：[3299 Sum of Consecutive Subsequences.go](./3299%20Sum%20of%20Consecutive%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-consecutive-subsequences/description/

func getSum(nums []int) int {
	const mod = 1e9 + 7

	calc := func(nums []int) int64 {
		n := len(nums)
		left := make([]int64, n)
		right := make([]int64, n)
		cnt := make(map[int]int64)

		for i := 1; i < n; i++ {
			cnt[nums[i-1]] = (cnt[nums[i-1]] + 1 + cnt[nums[i-1]-1]) % mod
			left[i] = cnt[nums[i]-1]
		}

		cnt = make(map[int]int64)

		for i := n - 2; i >= 0; i-- {
			cnt[nums[i+1]] = (cnt[nums[i+1]] + 1 + cnt[nums[i+1]+1]) % mod
			right[i] = cnt[nums[i]+1]
		}

		var ans int64
		for i, x := range nums {
			ans = (ans + (left[i]+right[i]+(left[i]*right[i]%mod))*int64(x)%mod) % mod
		}
		return ans
	}

	x := calc(nums)
	for i, j := 0, len(nums)-1; i < j; i, j = i+1, j-1 {
		nums[i], nums[j] = nums[j], nums[i]
	}
	y := calc(nums)
	s := int64(0)
	for _, num := range nums {
		s += int64(num)
	}
	return int((x + y + s) % mod)
}
```

### Rust

> 源码：[3299 Sum of Consecutive Subsequences.rs](./3299%20Sum%20of%20Consecutive%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-consecutive-subsequences/description/

use std::collections::HashMap;

impl Solution {
    pub fn get_sum(mut nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn calc(nums: &[i32]) -> i64 {
            let n = nums.len();
            let mut left = vec![0i64; n];
            let mut right = vec![0i64; n];
            let mut cnt: HashMap<i64, i64> = HashMap::new();

            for i in 1..n {
                let prev = nums[i - 1] as i64;
                let add = 1 + *cnt.get(&(prev - 1)).unwrap_or(&0);
                let entry = cnt.entry(prev).or_insert(0);
                *entry = (*entry + add) % MOD;
                left[i] = *cnt.get(&(nums[i] as i64 - 1)).unwrap_or(&0);
            }

            cnt.clear();
            for i in (0..n.saturating_sub(1)).rev() {
                let nxt = nums[i + 1] as i64;
                let add = 1 + *cnt.get(&(nxt + 1)).unwrap_or(&0);
                let entry = cnt.entry(nxt).or_insert(0);
                *entry = (*entry + add) % MOD;
                right[i] = *cnt.get(&(nums[i] as i64 + 1)).unwrap_or(&0);
            }

            let mut ans = 0i64;
            for (i, &x) in nums.iter().enumerate() {
                let ways = (left[i] + right[i] + (left[i] * right[i] % MOD)) % MOD;
                ans = (ans + ways * (x as i64) % MOD) % MOD;
            }
            ans
        }

        let x = calc(&nums);
        nums.reverse();
        let y = calc(&nums);
        let s: i64 = nums.iter().map(|&v| v as i64).sum::<i64>() % MOD;
        (((x + y + s) % MOD + MOD) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3299](https://leetcode.cn/problems/sum-of-consecutive-subsequences/description/) · [LeetCode #3299](https://leetcode.com/problems/sum-of-consecutive-subsequences/description/)。
