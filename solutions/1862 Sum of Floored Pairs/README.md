# [1862. 向下取整数对和 (Sum of Floored Pairs)](https://leetcode.cn/problems/sum-of-floored-pairs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`二分查找`、`计数`、`枚举`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-floored-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-floored-pairs/description/) | 源码：[JavaScript](./1862%20Sum%20of%20Floored%20Pairs.js) · [Go](./1862%20Sum%20of%20Floored%20Pairs.go) · [Rust](./1862%20Sum%20of%20Floored%20Pairs.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，请你返回所有下标对 <code>0 &lt;= i, j &lt; nums.length</code> 的 <code>floor(nums[i] / nums[j])</code> 结果之和。由于答案可能会很大，请你返回答案对<code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>函数 <code>floor()</code> 返回输入数字的整数部分。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,5,9]
<b>输出：</b>10
<strong>解释：</strong>
floor(2 / 5) = floor(2 / 9) = floor(5 / 9) = 0
floor(2 / 2) = floor(5 / 5) = floor(9 / 9) = 1
floor(5 / 2) = 2
floor(9 / 2) = 4
floor(9 / 5) = 1
我们计算每一个数对商向下取整的结果并求和得到 10 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [7,7,7,7,7,7,7]
<b>输出：</b>49
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：值域前缀和 + 优化枚举

> **思考**
>
> 求 $\sum_{i,j}\lfloor \textit{nums}[i]/\textit{nums}[j]\rfloor$。枚举数对为 $O(n^2)$， $n\le 10^5$ 不可行。
>
> 值域不超过 $10^5$，先对值做频次前缀和。枚举分母 $y$ 与商 $d$，落在 $[dy,dy+y)$ 的分子个数可由前缀和一次取出，再乘 $\textit{cnt}[y]\cdot d$。调和级数枚举总复杂度 $O(M \log M)$。

我们先统计数组 $\textit{nums}$ 中每个元素出现的次数，记录在数组 $\textit{cnt}$ 中，然后计算数组 $\textit{cnt}$ 的前缀和，记录在数组 $s$ 中，即 $s[i]$ 表示小于等于 $i$ 的元素的个数。

接下来，我们枚举分母 $y$ 以及商 $d$，利用前缀和数组计算得到分子的个数 $s[\min(mx, d \times y + y - 1)] - s[d \times y - 1]$，其中 $mx$ 表示数组 $\textit{nums}$ 中的最大值。那么，我们将分子的个数，乘以分母的个数 $\textit{cnt}[y]$，再乘以商 $d$，就可以得到所有满足条件的分式的值，将这些值累加起来，就可以得到答案。

时间复杂度 $O(M \log M)$，空间复杂度 $O(M)$。其中 $M$ 表示数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Prefix Sum of Value Range + Optimized Enumeration

> **Thinking**
>
> We need $\sum_{i,j}\lfloor \textit{nums}[i]/\textit{nums}[j]\rfloor$. Pair enumeration is $O(n^2)$ and too slow for $n\le 10^5$.
>
> Values are at most $10^5$, so build a prefix of frequencies. For each denominator $y$ and quotient $d$, the count of numerators in $[dy,dy+y)$ is a prefix difference, multiplied by $\textit{cnt}[y]\cdot d$. The harmonic enumeration is $O(M \log M)$.

First, we count the occurrences of each element in the array $\textit{nums}$ and record them in the array $\textit{cnt}$. Then, we calculate the prefix sum of the array $\textit{cnt}$ and record it in the array $s$, i.e., $s[i]$ represents the count of elements less than or equal to $i$.

Next, we enumerate the denominator $y$ and the quotient $d$. Using the prefix sum array, we can calculate the count of the numerator $s[\min(mx, d \times y + y - 1)] - s[d \times y - 1]$, where $mx$ represents the maximum value in the array $\textit{nums}$. Then, we multiply the count of the numerator by the count of the denominator $\textit{cnt}[y]$, and then multiply by the quotient $d$. This gives us the value of all fractions that meet the conditions. By summing these values, we can get the answer.

The time complexity is $O(M \log M)$, and the space complexity is $O(M)$, where $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["统计值域频次 cnt 并计算前缀和 s"]) --> A["枚举存在元素的分母 y = 1..mx"]
    A --> B["枚举商 d = 1, 2, ... (d·y ≤ mx)"]
    B --> C["用 s[min(mx, d·y+y-1)] - s[d·y-1] 求区间分子个数"]
    C --> D["累加 cnt[y] × d × 分子个数 到 ans (取模)"]
    D --> B
    A -->|"枚举完成"| Z(["返回总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1862 Sum of Floored Pairs.js](./1862%20Sum%20of%20Floored%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-floored-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumOfFlooredPairs(nums) {
    const mx = Math.max(...nums);
    const cnt = Array(mx + 1).fill(0);
    const s = Array(mx + 1).fill(0);
    for (const x of nums){
        ++cnt[x];
    }
    for(let i = 1; i <= mx; ++i){
        s[i] = s[i - 1] + cnt[i];
    }
    let ans = 0;
    const mod = 1e9 + 7;
    for(let y = 1; y <= mx; ++y){
        if (cnt[y]) {
            for(let d = 1; d * y <= mx; ++d){
                ans += cnt[y] * d * (s[Math.min((d + 1) * y - 1, mx)] - s[d * y - 1]);
                ans %= mod;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1862 Sum of Floored Pairs.go](./1862%20Sum%20of%20Floored%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-floored-pairs/description/

func sumOfFlooredPairs(nums []int) (ans int) {
	mx := slices.Max(nums)
	cnt := make([]int, mx+1)
	s := make([]int, mx+1)
	for _, x := range nums {
		cnt[x]++
	}
	for i := 1; i <= mx; i++ {
		s[i] = s[i-1] + cnt[i]
	}
	const mod int = 1e9 + 7
	for y := 1; y <= mx; y++ {
		if cnt[y] > 0 {
			for d := 1; d*y <= mx; d++ {
				ans += d * cnt[y] * (s[min((d+1)*y-1, mx)] - s[d*y-1])
				ans %= mod
			}
		}
	}
	return
}
```

### Rust

> 源码：[1862 Sum of Floored Pairs.rs](./1862%20Sum%20of%20Floored%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-floored-pairs/description/

impl Solution {
    pub fn sum_of_floored_pairs(nums: Vec<i32>) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let mut mx = 0;
        for &x in nums.iter() {
            mx = mx.max(x);
        }

        let mut cnt = vec![0; (mx + 1) as usize];
        let mut s = vec![0; (mx + 1) as usize];

        for &x in nums.iter() {
            cnt[x as usize] += 1;
        }

        for i in 1..=mx as usize {
            s[i] = s[i - 1] + cnt[i];
        }

        let mut ans = 0;
        for y in 1..=mx as usize {
            if cnt[y] > 0 {
                let mut d = 1;
                while d * y <= (mx as usize) {
                    ans += ((cnt[y] as i64)
                        * (d as i64)
                        * (s[std::cmp::min(mx as usize, d * y + y - 1)] - s[d * y - 1]))
                        % (MOD as i64);
                    ans %= MOD as i64;
                    d += 1;
                }
            }
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1862](https://leetcode.cn/problems/sum-of-floored-pairs/description/) · [LeetCode #1862](https://leetcode.com/problems/sum-of-floored-pairs/description/)。
