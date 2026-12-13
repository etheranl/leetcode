# [974. 和可被 K 整除的子数组 (Subarray Sums Divisible by K)](https://leetcode.cn/problems/subarray-sums-divisible-by-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/subarray-sums-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subarray-sums-divisible-by-k/description/) | 源码：[JavaScript](./974%20Subarray%20Sums%20Divisible%20by%20K.js) · [Go](./974%20Subarray%20Sums%20Divisible%20by%20K.go) · [Rust](./974%20Subarray%20Sums%20Divisible%20by%20K.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>&nbsp;和一个整数 <code>k</code> ，返回其中元素之和可被 <code>k</code>&nbsp;整除的非空&nbsp;<strong>子数组</strong> 的数目。</p>

<p><strong>子数组</strong> 是数组中&nbsp;<strong>连续</strong>&nbsp;的部分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,5,0,-2,-3,1], k = 5
<strong>输出：</strong>7
<strong>解释：
</strong>有 7 个子数组满足其元素之和可被 k = 5 整除：
[4, 5, 0, -2, -3, 1], [5], [5, 0], [5, 0, -2, -3], [0], [0, -2, -3], [-2, -3]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [5], k = 9
<strong>输出:</strong> 0
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>2 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 子数组和能被 $k$ 整除，当且仅当两端前缀和模 $k$ 相同。枚举区间为平方级。扫描时用计数表记录每个余数出现次数，当前余数 $s$ 的历史次数即为以该位置结尾的合法子数组数。初始 $\textit{cnt}[0]=1$ 对应空前缀。

假设存在 $i \leq j$，使得 $\textit{nums}[i,..j]$ 的和能被 $k$ 整除，如果我们令 $s_i$ 表示 $\textit{nums}[0,..i]$ 的和，令 $s_j$ 表示 $\textit{nums}[0,..j]$ 的和，那么 $s_j - s_i$ 能被 $k$ 整除，即 $(s_j - s_i) \bmod k = 0$，也即 $s_j \bmod k = s_i \bmod k$。因此，我们可以用哈希表统计前缀和模 $k$ 的值的个数，从而快速判断是否存在满足条件的子数组。

我们用一个哈希表 $\textit{cnt}$ 统计前缀和模 $k$ 的值的个数，即 $\textit{cnt}[i]$ 表示前缀和模 $k$ 的值为 $i$ 的个数。初始时 $\textit{cnt}[0]=1$。用变量 $s$ 表示前缀和，初始时 $s = 0$。

接下来，从左到右遍历数组 $\textit{nums}$，对于遍历到的每个元素 $x$，我们计算 $s = (s + x) \bmod k$，然后更新答案 $\textit{ans} = \textit{ans} + \textit{cnt}[s]$，其中 $\textit{cnt}[s]$ 表示前缀和模 $k$ 的值为 $s$ 的个数。最后我们将 $\textit{cnt}[s]$ 的值加 $1$，继续遍历下一个元素。

最终，我们返回答案 $\textit{ans}$。

> 注意，由于 $s$ 的值可能为负数，因此我们可以将 $s$ 模 $k$ 的结果加上 $k$，再对 $k$ 取模，以确保 $s$ 的值为非负数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum

> **Thinking**
>
> A subarray sum is divisible by $k$ iff the two prefix sums are congruent modulo $k$. Enumerating intervals is quadratic. While scanning, a counter of residues tells how many earlier prefixes share the current $s$, which is the number of good subarrays ending here. Start with $\textit{cnt}[0]=1$ for the empty prefix.

Suppose there exists $i \leq j$ such that the sum of $\textit{nums}[i,..j]$ is divisible by $k$. If we let $s_i$ represent the sum of $\textit{nums}[0,..i]$ and $s_j$ represent the sum of $\textit{nums}[0,..j]$, then $s_j - s_i$ is divisible by $k$, i.e., $(s_j - s_i) \bmod k = 0$, which means $s_j \bmod k = s_i \bmod k$. Therefore, we can use a hash table to count the number of prefix sums modulo $k$, allowing us to quickly determine if there exists a subarray that meets the condition.

We use a hash table $\textit{cnt}$ to count the number of prefix sums modulo $k$, where $\textit{cnt}[i]$ represents the number of prefix sums with a modulo $k$ value of $i$. Initially, $\textit{cnt}[0] = 1$. We use a variable $s$ to represent the prefix sum, initially $s = 0$.

Next, we traverse the array $\textit{nums}$ from left to right. For each element $x$, we calculate $s = (s + x) \bmod k$, then update the answer $\textit{ans} = \textit{ans} + \textit{cnt}[s]$, where $\textit{cnt}[s]$ represents the number of prefix sums with a modulo $k$ value of $s$. Finally, we increment the value of $\textit{cnt}[s]$ by $1$ and continue to the next element.

In the end, we return the answer $\textit{ans}$.

> Note: Since the value of $s$ can be negative, we can add $k$ to the result of $s \bmod k$ and then take modulo $k$ again to ensure that the value of $s$ is non-negative.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["初始化余数计数表 cnt[0]=1, 前缀和 s=0"]
    A --> B["遍历元素 x 计算正余数 s = ((s+x)%k+k)%k"]
    B --> C["ans 累加相同历史余数次数 cnt[s]"]
    C --> D["更新计数表 cnt[s]++"]
    D --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[974 Subarray Sums Divisible by K.js](./974%20Subarray%20Sums%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subarray-sums-divisible-by-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function subarraysDivByK(nums, k) {
    const cnt = {
        0: 1
    };
    let s = 0;
    let ans = 0;
    for (const x of nums){
        s = ((s + x) % k + k) % k;
        ans += cnt[s] || 0;
        cnt[s] = (cnt[s] || 0) + 1;
    }
    return ans;
}
```

### Go

> 源码：[974 Subarray Sums Divisible by K.go](./974%20Subarray%20Sums%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/subarray-sums-divisible-by-k/description/

func subarraysDivByK(nums []int, k int) (ans int) {
	cnt := map[int]int{0: 1}
	s := 0
	for _, x := range nums {
		s = ((s+x)%k + k) % k
		ans += cnt[s]
		cnt[s]++
	}
	return
}
```

### Rust

> 源码：[974 Subarray Sums Divisible by K.rs](./974%20Subarray%20Sums%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/subarray-sums-divisible-by-k/description/

use std::collections::HashMap;

impl Solution {
    pub fn subarrays_div_by_k(nums: Vec<i32>, k: i32) -> i32 {
        let mut counts = HashMap::from([(0_u32, 1_i32)]);
        let mut result = 0;
        let mut sum = 0;

        assert_ne!(k, 0);

        for num in nums {
            sum += num.rem_euclid(k) as u32;
            sum = sum.checked_sub(k.cast_unsigned()).unwrap_or(sum);

            if let Some(&count) = counts.get(&sum) {
                result += count;
            }

            counts.entry(sum).and_modify(|count| *count += 1).or_insert(1);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #974](https://leetcode.cn/problems/subarray-sums-divisible-by-k/description/) · [LeetCode #974](https://leetcode.com/problems/subarray-sums-divisible-by-k/description/)。
