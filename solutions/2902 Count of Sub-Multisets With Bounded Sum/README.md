# [2902. 和带限制的子多重集合的数目 (Count of Sub-Multisets With Bounded Sum)](https://leetcode.cn/problems/count-of-sub-multisets-with-bounded-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`、`背包问题`、`滑动窗口`、`多重背包`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-sub-multisets-with-bounded-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/description/) | 源码：[JavaScript](./2902%20Count%20of%20Sub-Multisets%20With%20Bounded%20Sum.js) · [Go](./2902%20Count%20of%20Sub-Multisets%20With%20Bounded%20Sum.go) · [Rust](./2902%20Count%20of%20Sub-Multisets%20With%20Bounded%20Sum.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的非负整数数组&nbsp;<code>nums</code>&nbsp;和两个整数&nbsp;<code>l</code> 和&nbsp;<code>r</code>&nbsp;。</p>

<p>请你返回&nbsp;<code>nums</code>&nbsp;中子多重集合的和在闭区间&nbsp;<code>[l, r]</code>&nbsp;之间的 <strong>子多重集合的数目</strong> 。</p>

<p>由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9 </sup>+ 7</code>&nbsp;取余后返回。</p>

<p><strong>子多重集合</strong> 指的是从数组中选出一些元素构成的 <strong>无序</strong>&nbsp;集合，每个元素 <code>x</code>&nbsp;出现的次数可以是&nbsp;<code>0, 1, ..., occ[x]</code>&nbsp;次，其中&nbsp;<code>occ[x]</code>&nbsp;是元素&nbsp;<code>x</code>&nbsp;在数组中的出现次数。</p>

<p><b>注意：</b></p>

<ul>
	<li>如果两个子多重集合中的元素排序后一模一样，那么它们两个是相同的&nbsp;<strong>子多重集合</strong>&nbsp;。</li>
	<li><strong>空</strong>&nbsp;集合的和是 <code>0</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,2,3], l = 6, r = 6
<b>输出：</b>1
<b>解释：</b>唯一和为 6 的子集合是 {1, 2, 3} 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,4,2,7], l = 1, r = 5
<b>输出：</b>7
<b>解释：</b>和在闭区间 [1, 5] 之间的子多重集合为 {1} ，{2} ，{4} ，{2, 2} ，{1, 2} ，{1, 4} 和 {1, 2, 2} 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,1,3,5,2], l = 3, r = 5
<b>输出：</b>9
<b>解释：</b>和在闭区间 [3, 5] 之间的子多重集合为 {3} ，{5} ，{1, 2} ，{1, 3} ，{2, 2} ，{2, 3} ，{1, 1, 2} ，{1, 1, 3} 和 {1, 2, 2} 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>nums</code> 的和不超过&nbsp;<code>2 * 10<sup>4</sup></code> 。</li>
	<li><code>0 &lt;= l &lt;= r &lt;= 2 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需求区间 $[l,r]$ 内的子多重集个数，元素和不超过 $2 \times 10^4$。若按 0-1 背包逐个放入，时间与 $n \cdot r$ 同阶，偏紧；同一数值至多出现多次，宜按多重背包处理。
>
> 对每个非零值 $\textit{num}$ 及其频次 $\textit{freq}$，先用步长 $\textit{num}$ 做前缀 $\textit{stride}$，使 $\textit{stride}[i]$ 等于 $dp[i]+dp[i-\textit{num}]+\cdots$。再减去超出 $\textit{freq}$ 份的部分，即得到「至多选 $\textit{freq}$ 个 $\textit{num}$」的方案。 $0$ 不改变和，只需把结果乘以 $\textit{zeros}+1$（含不选）。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We count sub-multisets whose sums lie in $[l,r]$, with total sum at most $2 \times 10^4$. A plain 0-1 knapsack over every item costs about $n \cdot r$ and is tight; repeated values should be handled as a bounded knapsack.
>
> For each nonzero $\textit{num}$ with frequency $\textit{freq}$, a stride prefix $\textit{stride}[i]=dp[i]+dp[i-\textit{num}]+\cdots$ lets us subtract the terms that use more than $\textit{freq}$ copies. Zeros do not change the sum, so the answer is multiplied by $\textit{zeros}+1$ (including taking none).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与范围 l, r"]) --> A["统计各数值频次 cnt[n] 并处理 0, 1"]
    A --> B["枚举非零数值 n ≥ 2"]
    B --> C["按步长 n 计算同余前缀和 stride"]
    C --> D["减去超出 cnt[n] 次数的窗口贡献"]
    D --> E{"所有数值更新完?"}
    E -->|"否"| B
    E -->|"是"| Z(["累加区间 [l, r] 方案数取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2902 Count of Sub-Multisets With Bounded Sum.js](./2902%20Count%20of%20Sub-Multisets%20With%20Bounded%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
function countSubMultisets(nums, l, r) {
    const cnt = Array(20001).fill(0);
    const memo = Array(20001).fill(0);
    const mod = 1000000007;
    for (const n of nums){
        cnt[n]++;
    }
    memo.fill(1, 0, cnt[1] + 1);
    let total = cnt[1];
    for(let n = 2; n <= r; ++n){
        if (!cnt[n]) {
            continue;
        }
        const top = (cnt[n] + 1) * n;
        total += n * cnt[n];
        for(let i = n, ii = Math.min(total, r); i <= ii; ++i){
            memo[i] = (memo[i] + memo[i - n]) % mod;
        }
        for(let i = Math.min(total, r); i >= top; --i){
            memo[i] = (mod + memo[i] - memo[i - top]) % mod;
        }
    }
    let result = 0;
    for(let i = l; i <= r; i++){
        result = (result + memo[i]) % mod;
    }
    return result * (cnt[0] + 1) % mod;
}
```

### Go

> 源码：[2902 Count of Sub-Multisets With Bounded Sum.go](./2902%20Count%20of%20Sub-Multisets%20With%20Bounded%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/description/

func countSubMultisets(nums []int, l int, r int) int {
	multiset := make(map[int]int)
	for _, num := range nums {
		multiset[num]++
	}
	mem := make([]int, r+1)
	mem[0] = 1
	prefix := make([]int, len(mem))
	for num, occ := range multiset {
		copy(prefix, mem)
		for sum := num; sum <= r; sum++ {
			prefix[sum] = (prefix[sum] + prefix[sum-num]) % mod
		}
		for sum := r; sum >= 0; sum-- {
			if num > 0 {
				mem[sum] = prefix[sum]
				if sum >= num*(occ+1) {
					mem[sum] = (mem[sum] - prefix[sum-num*(occ+1)] + mod) % mod
				}
			} else {
				mem[sum] = (mem[sum] * (occ + 1)) % mod
			}
		}
	}
	var result int
	for sum := l; sum <= r; sum++ {
		result = (result + mem[sum]) % mod
	}
	return result
}
var mod int = 1e9 + 7
```

### Rust

> 源码：[2902 Count of Sub-Multisets With Bounded Sum.rs](./2902%20Count%20of%20Sub-Multisets%20With%20Bounded%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_sub_multisets(nums: Vec<i32>, l: i32, r: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut multiset: HashMap<usize, usize> = HashMap::new();
        for num in nums {
            *multiset.entry(num as usize).or_insert(0) += 1;
        }
        let (l, r) = (l as usize, r as usize);
        let mut mem = vec![0i64; r + 1];
        mem[0] = 1;
        let mut prefix = vec![0i64; r + 1];
        for (num, occ) in multiset {
            if num == 0 {
                let mult = occ as i64 + 1;
                for v in &mut mem {
                    *v = *v * mult % MOD;
                }
                continue;
            }
            prefix.copy_from_slice(&mem);
            for sum in num..=r {
                prefix[sum] = (prefix[sum] + prefix[sum - num]) % MOD;
            }
            let span = num.saturating_mul(occ + 1);
            for sum in (0..=r).rev() {
                mem[sum] = prefix[sum];
                if sum >= span {
                    mem[sum] = (mem[sum] - prefix[sum - span] + MOD) % MOD;
                }
            }
        }
        let mut result = 0i64;
        for &val in &mem[l..=r] {
            result = (result + val) % MOD;
        }
        result as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2902](https://leetcode.cn/problems/count-of-sub-multisets-with-bounded-sum/description/) · [LeetCode #2902](https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/description/)。
