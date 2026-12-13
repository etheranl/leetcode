# [1655. 分配重复整数 (Distribute Repeating Integers)](https://leetcode.cn/problems/distribute-repeating-integers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`动态规划`、`回溯`、`位掩码`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-repeating-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-repeating-integers/description/) | 源码：[JavaScript](./1655%20Distribute%20Repeating%20Integers.js) · [Go](./1655%20Distribute%20Repeating%20Integers.go) · [Rust](./1655%20Distribute%20Repeating%20Integers.rs)

## 题目描述

<p>给你一个长度为&nbsp;<code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;，这个数组中至多有&nbsp;<code>50</code>&nbsp;个不同的值。同时你有 <code>m</code>&nbsp;个顾客的订单 <code>quantity</code>&nbsp;，其中，整数&nbsp;<code>quantity[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;位顾客订单的数目。请你判断是否能将 <code>nums</code>&nbsp;中的整数分配给这些顾客，且满足：</p>

<ul>
	<li>第&nbsp;<code>i</code>&nbsp;位顾客 <strong>恰好&nbsp;</strong>有&nbsp;<code>quantity[i]</code>&nbsp;个整数。</li>
	<li>第&nbsp;<code>i</code>&nbsp;位顾客拿到的整数都是 <strong>相同的</strong>&nbsp;。</li>
	<li>每位顾客都满足上述两个要求。</li>
</ul>

<p>如果你可以分配 <code>nums</code>&nbsp;中的整数满足上面的要求，那么请返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4], quantity = [2]
<b>输出：</b>false
<strong>解释：</strong>第 0 位顾客没办法得到两个相同的整数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,3], quantity = [2]
<b>输出：</b>true
<b>解释：</b>第 0 位顾客得到 [3,3] 。整数 [1,2] 都没有被使用。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,2,2], quantity = [2,2]
<b>输出：</b>true
<b>解释：</b>第 0 位顾客得到 [1,1] ，第 1 位顾客得到 [2,2] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>m == quantity.length</code></li>
	<li><code>1 &lt;= m &lt;= 10</code></li>
	<li><code>1 &lt;= quantity[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code>&nbsp;中至多有&nbsp;<code>50</code>&nbsp;个不同的数字。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划 + 子集枚举

> **思考**
>
> 顾客至多 $10$ 人，每种数的存量要完整分给若干顾客。子集分配可用 $2^m$ 表示谁已被满足。
>
> 先把频次收成 $\textit{arr}$，并预处理顾客子集的需求之和 $s[j]$。 $f[i][j]$ 表示前 $i$ 种数字能否满足顾客集合 $j$。
>
> 枚举 $j$ 的子集 $k$ 分给第 $i$ 种数，当 $s[k]\le \textit{arr}[i]$ 且剩余集合已被前 $i-1$ 种满足时转移。答案是 $f[n-1][2^m-1]$。

我们先统计数组 $\textit{nums}$ 中每个数字出现的次数，记录在哈希表 $\textit{cnt}$ 中，然后将哈希表中的值存入数组 $\textit{arr}$ 中，我们记数组 $\textit{arr}$ 的长度为 $n$。

注意到数组 $\textit{quantity}$ 的长度不超过 $10$，因此，我们可以用一个二进制数表示 $\textit{quantity}$ 中的一个子集，即数字 $j$ 表示 $\textit{quantity}$ 中的一个子集，其中 $j$ 的二进制表示中的第 $i$ 位为 $1$ 表示 $\textit{quantity}$ 中的第 $i$ 个数字被选中，为 $0$ 表示第 $i$ 个数字未被选中。

我们可以预处理出数组 $s$，其中 $s[j]$ 表示 $\textit{quantity}$ 中子集 $j$ 中所有数字的和。

接下来，我们定义 $f[i][j]$ 表示数组 $\textit{arr}[0,..i-1]$ 中的数字能否成功分配给 $\textit{quantity}$ 中的子集 $j$，其中 $i$ 的取值范围为 $[0,..n-1]$，而 $j$ 的取值范围为 $[0,2^m-1]$，其中 $m$ 为 $\textit{quantity}$ 的长度。

考虑 $f[i][j]$，如果子集 $j$ 中存在一个子集 $k$，使得 $s[k] \leq \textit{arr}[i]$，并且 $f[i-1][j \oplus k]$ 为真，那么 $f[i][j]$ 为真，否则 $f[i][j]$ 为假。

答案为 $f[n-1][2^m-1]$。

时间复杂度 $O(n 3^m)$，空间复杂度 $O(n 2^m)$。其中 $n$ 是数组 $\textit{nums}$ 中不同整数的个数；而 $m$ 是数组 $\textit{quantity}$ 的长度。

## Solution Explanation (English)

### Solution 1: State Compression Dynamic Programming + Subset Enumeration

> **Thinking**
>
> There are at most $10$ customers, and each value's stock must be given entirely to some of them. A bit mask records who is already served.
>
> Collect frequencies into $\textit{arr}$ and precompute subset sums $s[j]$ of $\textit{quantity}$. $f[i][j]$ is whether the first $i$ values can serve customer set $j$.
>
> Give a subset $k$ of $j$ to value $i$ when $s[k]\le \textit{arr}[i]$ and the rest was already feasible. The answer is $f[n-1][2^m-1]$.

First, we count the occurrence of each number in the array `nums`, and record it in the hash table `cnt`. Then we store the values in the hash table into the array $\textit{arr}$. We denote the length of the array $\textit{arr}$ as `n`.

Note that the length of the array $\textit{quantity}$ does not exceed 10, so we can use a binary number to represent a subset of $\textit{quantity}$. That is, the number `j` represents a subset of $\textit{quantity}$, where the `i`-th bit of the binary representation of `j` is `1` means the `i`-th number in $\textit{quantity}$ is selected, and `0` means the `i`-th number is not selected.

We can preprocess an array `s`, where `s[j]` represents the sum of all numbers in the subset `j` of $\textit{quantity}$.

Next, we define `f[i][j]` to represent whether the numbers in `arr[0,..i-1]` can be successfully allocated to the subset `j` of $\textit{quantity}$, where `i` ranges from `[0,..n-1]`, and `j` ranges from `[0,2^m-1]`, where `m` is the length of $\textit{quantity}$.

Considering `f[i][j]`, if there exists a subset `k` in `j` such that `s[k] <= arr[i]`, and `f[i-1][j XOR k]` is true, then `f[i][j]` is true, otherwise `f[i][j]` is false.

The answer is `f[n-1][2^m-1]`.

The time complexity is $O(n 3^m)$, and the space complexity is $O(n 2^m)$, where $n$ is the number of different integers in the array $\textit{nums}$, and $m$ is the length of the array $\textit{quantity}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与需求 quantity"]) --> A["统计 nums 频次得 arr"]
    A --> B["预处理顾客子集需求之和 s[mask]"]
    B --> C["设 f[i][j] 为前 i 种数满足子集 j"]
    C --> D["枚举 j 的子集 k 尝试分配给第 i 种数"]
    D --> E{"s[k] ≤ arr[i] 且 f[i-1][j xor k] 为真?"}
    E -->|"是"| F["置 f[i][j] = true"]
    E -->|"否"| D
    F --> Z(["返回 f[n-1][(1 左移 m) - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1655 Distribute Repeating Integers.js](./1655%20Distribute%20Repeating%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-repeating-integers/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} quantity
 * @return {boolean}
 */
function canDistribute(nums, quantity) {
    const m = quantity.length;
    const s = new Array(1 << m).fill(0);
    for(let i = 1; i < 1 << m; ++i){
        for(let j = 0; j < m; ++j){
            if (i >> j & 1) {
                s[i] = s[i ^ 1 << j] + quantity[j];
                break;
            }
        }
    }
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    const n = cnt.size;
    const arr = [];
    for (const [_, v] of cnt){
        arr.push(v);
    }
    const f = new Array(n).fill(false).map(()=>new Array(1 << m).fill(false));
    for(let i = 0; i < n; ++i){
        f[i][0] = true;
    }
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < 1 << m; ++j){
            if (i > 0 && f[i - 1][j]) {
                f[i][j] = true;
                continue;
            }
            for(let k = j; k > 0; k = k - 1 & j){
                const ok1 = i == 0 && j == k || i > 0 && f[i - 1][j ^ k];
                const ok2 = s[k] <= arr[i];
                if (ok1 && ok2) {
                    f[i][j] = true;
                    break;
                }
            }
        }
    }
    return f[n - 1][(1 << m) - 1];
}
```

### Go

> 源码：[1655 Distribute Repeating Integers.go](./1655%20Distribute%20Repeating%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/distribute-repeating-integers/description/

func canDistribute(nums []int, quantity []int) bool {
	m := len(quantity)
	s := make([]int, 1<<m)
	for i := 1; i < 1<<m; i++ {
		for j := 0; j < m; j++ {
			if i>>j&1 == 1 {
				s[i] = s[i^(1<<j)] + quantity[j]
				break
			}
		}
	}
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	n := len(cnt)
	arr := make([]int, 0, n)
	for _, x := range cnt {
		arr = append(arr, x)
	}
	f := make([][]bool, n)
	for i := range f {
		f[i] = make([]bool, 1<<m)
		f[i][0] = true
	}
	for i := 0; i < n; i++ {
		for j := 0; j < 1<<m; j++ {
			if i > 0 && f[i-1][j] {
				f[i][j] = true
				continue
			}
			for k := j; k > 0; k = (k - 1) & j {
				ok1 := (i == 0 && j == k) || (i > 0 && f[i-1][j-k])
				ok2 := s[k] <= arr[i]
				if ok1 && ok2 {
					f[i][j] = true
					break
				}
			}
		}
	}
	return f[n-1][(1<<m)-1]
}
```

### Rust

> 源码：[1655 Distribute Repeating Integers.rs](./1655%20Distribute%20Repeating%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-repeating-integers/description/

use std::mem;

impl Solution {
    fn count_nums(nums: Vec<i32>) -> Box<[u32]> {
        let mut counts = [0; 1000];
        let mut unique_numbers = Vec::with_capacity(50);

        for num in nums {
            let index = num.cast_unsigned() as usize - 1;
            let count = &mut counts[index];

            if *count == 0 {
                unique_numbers.push(index as _);
            }

            *count += 1;
        }

        let mut unique_numbers = unique_numbers.into_boxed_slice();

        for slot in &mut *unique_numbers {
            *slot = counts[*slot as usize];
        }

        unique_numbers
    }

    fn get_quantity_sums(value: Vec<i32>) -> ([u32; 1024], usize) {
        let n = value.len();
        let mut result = [0_u32; 1024];

        assert!(n <= 10);

        for bits in 1..(1 << n) {
            result[bits] = result[bits & (bits - 1)] + value[bits.trailing_zeros() as usize].cast_unsigned();
        }

        (result, n)
    }

    pub fn can_distribute(nums: Vec<i32>, quantity: Vec<i32>) -> bool {
        let counts = Self::count_nums(nums);
        let (quantity_sums, n) = Self::get_quantity_sums(quantity);
        let cache_size = 1 << n;
        let mut buffer = [false; 2048];
        let (mut cache, mut temp) = buffer[..cache_size * 2].split_at_mut(cache_size);

        cache[0] = true;

        for &count in &*counts {
            for (target_bits, target) in (0_u16..).zip(&mut *temp) {
                let mut selected_bits = target_bits;

                // See <https://cp-algorithms.com/algebra/all-submasks.html>.

                *target = loop {
                    if quantity_sums[usize::from(selected_bits)] <= count
                        && cache[usize::from(target_bits ^ selected_bits)]
                    {
                        break true;
                    }

                    if selected_bits == 0 {
                        break false;
                    }

                    selected_bits = (selected_bits - 1) & target_bits;
                };
            }

            mem::swap(&mut cache, &mut temp);
        }

        *cache.last().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1655](https://leetcode.cn/problems/distribute-repeating-integers/description/) · [LeetCode #1655](https://leetcode.com/problems/distribute-repeating-integers/description/)。
