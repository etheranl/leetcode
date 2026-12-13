# [523. 连续的子数组和 (Continuous Subarray Sum)](https://leetcode.cn/problems/continuous-subarray-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`前缀和`、`抽屉原理`
>
> [力扣中文题面](https://leetcode.cn/problems/continuous-subarray-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/continuous-subarray-sum/description/) | 源码：[JavaScript](./523%20Continuous%20Subarray%20Sum.js) · [Go](./523%20Continuous%20Subarray%20Sum.go) · [Rust](./523%20Continuous%20Subarray%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数&nbsp;<code>k</code> ，如果&nbsp;<code>nums</code>&nbsp;有一个 <strong>好的子数组</strong>&nbsp;返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code>：</p>

<p>一个&nbsp;<strong>好的子数组</strong>&nbsp;是：</p>

<ul>
	<li>长度&nbsp;<strong>至少为 2</strong> ，且</li>
	<li>子数组元素总和为 <code>k</code> 的倍数。</li>
</ul>

<p><strong>注意</strong>：</p>

<ul>
	<li><strong>子数组</strong> 是数组中 <strong>连续</strong> 的部分。</li>
	<li>如果存在一个整数 <code>n</code> ，令整数 <code>x</code> 符合 <code>x = n * k</code> ，则称 <code>x</code> 是 <code>k</code> 的一个倍数。<code>0</code> <strong>始终</strong> 视为 <code>k</code> 的一个倍数。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [23<u>,2,4</u>,6,7], k = 6
<strong>输出：</strong>true
<strong>解释：</strong>[2,4] 是一个大小为 2 的子数组，并且和为 6 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [<u>23,2,6,4,7</u>], k = 6
<strong>输出：</strong>true
<strong>解释：</strong>[23, 2, 6, 4, 7] 是大小为 5 的子数组，并且和为 42 。 
42 是 6 的倍数，因为 42 = 7 * 6 且 7 是一个整数。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [23,2,6,4,7], k = 13
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= sum(nums[i]) &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>1 &lt;= k &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 需要长度至少为 $2$ 且和为 $k$ 的倍数的子数组。枚举两端再求和是 $O(n^2)$，在 $n \le 10^5$ 下过慢。
>
> 前缀和模 $k$ 相同的两个位置，其之间的子数组和能被 $k$ 整除。哈希表记下每个余数首次出现的下标；再次遇到同一余数且间隔大于 $1$ 即可返回。余数 $0$ 预置下标 $-1$，以覆盖从开头出发的合法段。

根据题目描述，如果存在两个前缀和模 $k$ 的余数相同的位置 $i$ 和 $j$（不妨设 $j < i$），那么 $\textit{nums}[j+1..i]$ 这个子数组的和是 $k$ 的倍数。

因此，我们可以使用哈希表存储每个前缀和模 $k$ 的余数第一次出现的位置。初始时，我们在哈希表中存入一对键值对 $(0, -1)$，表示前缀和为 $0$ 的余数 $0$ 出现在位置 $-1$。

遍历数组时，我们计算当前前缀和的模 $k$ 的余数，如果当前前缀和的模 $k$ 的余数没有在哈希表中出现过，我们就将当前前缀和的模 $k$ 的余数和对应的位置存入哈希表中。否则，如果当前前缀和的模 $k$ 的余数在哈希表中已经出现过，位置为 $j$，那么我们就找到了一个满足条件的子数组 $\textit{nums}[j+1..i]$，因此返回 $\textit{True}$。

遍历结束后，如果没有找到满足条件的子数组，我们返回 $\textit{False}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> We need a subarray of length at least $2$ whose sum is a multiple of $k$. Checking all pairs is $O(n^2)$ and too slow for $n \le 10^5$.
>
> Equal prefix sums modulo $k$ mean the interior sum is divisible by $k$. Store the first index of each remainder; a later repeat with gap greater than $1$ is a hit. Remainder $0$ is seeded at $-1$ so prefixes from the start are covered.

According to the problem description, if there exist two positions $i$ and $j$ ($j < i$) where the remainders of the prefix sums modulo $k$ are the same, then the sum of the subarray $\textit{nums}[j+1..i]$ is a multiple of $k$.

Therefore, we can use a hash table to store the first occurrence of each remainder of the prefix sum modulo $k$. Initially, we store a key-value pair $(0, -1)$ in the hash table, indicating that the remainder $0$ of the prefix sum $0$ appears at position $-1$.

As we iterate through the array, we calculate the current prefix sum's remainder modulo $k$. If the current prefix sum's remainder modulo $k$ has not appeared in the hash table, we store the current prefix sum's remainder modulo $k$ and its corresponding position in the hash table. Otherwise, if the current prefix sum's remainder modulo $k$ has already appeared in the hash table at position $j$, then we have found a subarray $\textit{nums}[j+1..i]$ that meets the conditions, and thus return $\textit{True}$.

After completing the iteration, if no subarray meeting the conditions is found, we return $\textit{False}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["初始化余数首次下标表 first = {0: -1}, sum = 0"]
    A --> B["遍历下标 i, 累加取余 sum = (sum + nums[i]) % k"]
    B --> C{"哈希表 first 中是否已存在 sum?"}
    C -->|"否"| D["记录 first[sum] = i 并继续遍历"]
    C -->|"是"| E{"i - first[sum] ≥ 2?"}
    E -->|"是"| Z(["找到合法子数组返回 true"])
    E -->|"否"| B
    D --> B
    B --> F(["遍历完未找到返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[523 Continuous Subarray Sum.js](./523%20Continuous%20Subarray%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/continuous-subarray-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var checkSubarraySum = function (nums, k) {
  const first = new Map([[0, -1]]);
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum = (sum + nums[i]) % k;
    if (!first.has(sum)) first.set(sum, i);
    else if (i - first.get(sum) >= 2) return true;
  }
  return false;
};
```

### Go

> 源码：[523 Continuous Subarray Sum.go](./523%20Continuous%20Subarray%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/continuous-subarray-sum/description/

func checkSubarraySum(nums []int, k int) bool {
	d := map[int]int{0: -1}
	s := 0
	for i, x := range nums {
		s = (s + x) % k
		if _, ok := d[s]; !ok {
			d[s] = i
		} else if i-d[s] > 1 {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[523 Continuous Subarray Sum.rs](./523%20Continuous%20Subarray%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/continuous-subarray-sum/description/

use std::collections::HashSet;

impl Solution {
    pub fn check_subarray_sum(nums: Vec<i32>, k: i32) -> bool {
        let (&first, rest) = nums.split_first().unwrap();
        let mut sum_set = HashSet::with_capacity(nums.len().min(k as _));
        let mut sum = first % k;

        sum_set.insert(0);

        for num in rest {
            let prev = sum;

            sum += num;
            sum %= k;

            if sum_set.contains(&sum) {
                return true;
            }

            sum_set.insert(prev);
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #523](https://leetcode.cn/problems/continuous-subarray-sum/description/) · [LeetCode #523](https://leetcode.com/problems/continuous-subarray-sum/description/)。
