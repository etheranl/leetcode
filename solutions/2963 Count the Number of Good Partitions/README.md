# [2963. 统计好分割方案的数目 (Count the Number of Good Partitions)](https://leetcode.cn/problems/count-the-number-of-good-partitions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-good-partitions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-good-partitions/description/) | 源码：[JavaScript](./2963%20Count%20the%20Number%20of%20Good%20Partitions.js) · [Go](./2963%20Count%20the%20Number%20of%20Good%20Partitions.go) · [Rust](./2963%20Count%20the%20Number%20of%20Good%20Partitions.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、由 <strong>正整数</strong> 组成的数组 <code>nums</code>。</p>

<p>将数组分割成一个或多个<strong> 连续</strong> 子数组，如果不存在包含了相同数字的两个子数组，则认为是一种 <strong>好分割方案</strong> 。</p>

<p>返回 <code>nums</code> 的 <strong>好分割方案</strong> 的 <strong>数目</strong>。</p>

<p>由于答案可能很大，请返回答案对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>8
<strong>解释：</strong>有 8 种 <strong>好分割方案 </strong>：([1], [2], [3], [4]), ([1], [2], [3,4]), ([1], [2,3], [4]), ([1], [2,3,4]), ([1,2], [3], [4]), ([1,2], [3,4]), ([1,2,3], [4]) 和 ([1,2,3,4]) 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,1]
<strong>输出：</strong>1
<strong>解释：</strong>唯一的 <strong>好分割方案</strong> 是：([1,1,1,1]) 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,3]
<strong>输出：</strong>2
<strong>解释：</strong>有 2 种<strong> 好分割方案 </strong>：([1,2,1], [3]) 和 ([1,2,1,3]) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 分组 + 快速幂

> **思考**
>
> 好划分要求相同值落在同一段，故每个值的首次到末次必须覆盖在一段内。用最后出现下标 $\textit{last}$ 把数组切成若干不可再拆的块；块与块之间的切缝可以任选切或不切。
>
> 扫描时用 $j$ 维护当前块右端，每当 $i=j$ 则块数 $k$ 加一。 $k$ 块有 $k-1$ 条可选缝，方案 $2^{k-1}$ 取模。

根据题目描述，我们可以知道，相同的数字必须在同一个子数组中。因此，我们用一个哈希表 $\textit{last}$ 记录每个数字最后一次出现的下标。

接下来，我们用一个下标 $j$ 标识已经出现过的元素中最后一个元素的下标，用一个变量 $k$ 记录当前可以划分的子数组的个数。

然后，我们从左到右遍历数组 $\textit{nums}$，对于当前遍历到的数字 $\textit{nums}[i]$，我们获取其最后一次出现的下标，更新 $j = \max(j, \textit{last}[\textit{nums}[i]])$。如果 $i = j$，那么说明当前位置可以是一个子数组的结尾，我们将 $k$ 增加 $1$。继续遍历，直到遍历完整个数组。

最后，我们考虑 $k$ 个子数组的划分方案数。子数组数量为 $k$，有 $k-1$ 个位置可以划分（拼接），因此方案数为 $2^{k-1}$。由于答案可能很大，我们需要对 $10^9 + 7$ 取模。这里我们可以使用快速幂来加速运算。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Grouping + Fast Power

> **Thinking**
>
> A good partition keeps equal values in one part, so each value’s first-to-last span must lie inside a single piece. Last-occurrence map $\textit{last}$ cuts the array into unsplittable blocks; each boundary between blocks may be cut or not.
>
> While scanning, $j$ tracks the current block’s right end; $i=j$ increments the block count $k$. $k$ blocks give $k-1$ optional cuts, i.e. $2^{k-1}$ modulo the prime.

According to the problem description, we know that the same number must be in the same subarray. Therefore, we use a hash table $\textit{last}$ to record the index of the last occurrence of each number.

Next, we use an index $j$ to mark the index of the last element that has appeared among the elements, and use a variable $k$ to record the number of subarrays that can currently be divided.

Then, we traverse the array $\textit{nums}$ from left to right. For the current number $\textit{nums}[i]$ we are traversing, we get its last occurrence index and update $j = \max(j, \textit{last}[\textit{nums}[i]])$. If $i = j$, it means that the current position can be the end of a subarray, and we increase $k$ by $1$. Continue to traverse until the entire array is traversed.

Finally, we consider the number of division schemes for $k$ subarrays. The number of subarrays is $k$, and there are $k-1$ positions that can be divided (concatenated), so the number of schemes is $2^{k-1}$. Since the answer may be very large, we need to take the modulo of $10^9 + 7$. Here we can use fast power to speed up the calculation.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历记录每个值最后出现下标 last[x]"]
    A --> B["扫描下标 i，维护当前不可拆块右端 j=max(j, last[nums[i]])"]
    B --> C{"i = j?"}
    C -->|"是"| D["独立块数 k 加 1"]
    C -->|"否"| E{"遍历完 nums?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["快速幂返回 2^(k-1) mod 10^9+7"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2963 Count the Number of Good Partitions.js](./2963%20Count%20the%20Number%20of%20Good%20Partitions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-good-partitions/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function numberOfGoodPartitions(nums) {
    const qpow = (a, n, mod)=>{
        let ans = 1;
        for(; n; n >>= 1){
            if (n & 1) {
                ans = Number(BigInt(ans) * BigInt(a) % BigInt(mod));
            }
            a = Number(BigInt(a) * BigInt(a) % BigInt(mod));
        }
        return ans;
    };
    const last = new Map();
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        last.set(nums[i], i);
    }
    const mod = 1e9 + 7;
    let [j, k] = [
        -1,
        0
    ];
    for(let i = 0; i < n; ++i){
        j = Math.max(j, last.get(nums[i]));
        if (i === j) {
            ++k;
        }
    }
    return qpow(2, k - 1, mod);
}
```

### Go

> 源码：[2963 Count the Number of Good Partitions.go](./2963%20Count%20the%20Number%20of%20Good%20Partitions.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-good-partitions/description/

func numberOfGoodPartitions(nums []int) int {
	qpow := func(a, n, mod int) int {
		ans := 1
		for ; n > 0; n >>= 1 {
			if n&1 == 1 {
				ans = ans * a % mod
			}
			a = a * a % mod
		}
		return ans
	}
	last := map[int]int{}
	for i, x := range nums {
		last[x] = i
	}
	const mod int = 1e9 + 7
	j, k := -1, 0
	for i, x := range nums {
		j = max(j, last[x])
		if i == j {
			k++
		}
	}
	return qpow(2, k-1, mod)
}
```

### Rust

> 源码：[2963 Count the Number of Good Partitions.rs](./2963%20Count%20the%20Number%20of%20Good%20Partitions.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-good-partitions/description/

use std::collections::HashMap;

impl Solution {
    pub fn number_of_good_partitions(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let qpow = |mut a: i64, mut n: i64| -> i64 {
            let mut ans = 1i64;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        };

        let mut last = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            last.insert(x, i);
        }
        let mut j = 0usize;
        let mut k = 0i64;
        for (i, &x) in nums.iter().enumerate() {
            j = j.max(last[&x]);
            if i == j {
                k += 1;
            }
        }
        qpow(2, k - 1) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2963](https://leetcode.cn/problems/count-the-number-of-good-partitions/description/) · [LeetCode #2963](https://leetcode.com/problems/count-the-number-of-good-partitions/description/)。
