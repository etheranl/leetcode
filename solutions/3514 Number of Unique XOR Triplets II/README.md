# [3514. 不同 XOR 三元组的数目 II (Number of Unique XOR Triplets II)](https://leetcode.cn/problems/number-of-unique-xor-triplets-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-unique-xor-triplets-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-unique-xor-triplets-ii/description/) | 源码：[JavaScript](./3514%20Number%20of%20Unique%20XOR%20Triplets%20II.js) · [Go](./3514%20Number%20of%20Unique%20XOR%20Triplets%20II.go) · [Rust](./3514%20Number%20of%20Unique%20XOR%20Triplets%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>&nbsp;。</p>

<p><strong>XOR 三元组</strong> 定义为三个元素的异或值 <code>nums[i] XOR nums[j] XOR nums[k]</code>，其中 <code>i &lt;= j &lt;= k</code>。</p>

<p>返回所有可能三元组 <code>(i, j, k)</code> 中&nbsp;<strong>不同&nbsp;</strong>的 XOR 值的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>所有可能的 XOR 三元组值为：</p>

<ul>
	<li><code>(0, 0, 0) → 1 XOR 1 XOR 1 = 1</code></li>
	<li><code>(0, 0, 1) → 1 XOR 1 XOR 3&nbsp;= 3</code></li>
	<li><code>(0, 1, 1) → 1 XOR 3&nbsp;XOR 3&nbsp;= 1</code></li>
	<li><code>(1, 1, 1) → 3&nbsp;XOR 3&nbsp;XOR 3&nbsp;= 3</code></li>
</ul>

<p>不同的 XOR 值为 <code>{1, 3}</code>&nbsp;。因此输出为 2 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,7,8,9]</span></p>

<p><strong>输出：</strong>&nbsp;4</p>

<p><strong>解释：</strong></p>

<p>不同的 XOR 值为&nbsp;<code>{6, 7, 8, 9}</code>&nbsp;。因此输出为 4 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;nums.length &lt;= 1500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1500</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 数组不再是排列，异或值没有闭式。设 $M = \max(\textit{nums})$，任意两数异或小于 $2M$，可用布尔数组标记。
>
> 先枚举数对标记 $a \oplus b$，再与第三个数异或写入 $s$，最后统计 $s$ 中非零个数。下标顺序因异或可交换而不影响结果。

下标满足 $i \le j \le k$，同一下标可重复选取，且异或满足交换律，因此答案等于从数组中（可重复）任取三个元素所能得到的不同异或值个数。

设 $M = \max(\textit{nums})$。任意两个不超过 $M$ 的非负整数异或结果小于 $2M$，可用长度为 $2M$ 的布尔数组标记。

先枚举所有数对 $(a, b)$，将 $a \oplus b$ 标记到数组 $st$ 中；再枚举所有已出现的两数异或值 $ab$ 与第三个元素 $c$，将 $ab \oplus c$ 标记到数组 $s$ 中。最后统计 $s$ 中非零元素的个数即可。

时间复杂度 $O(n^2 + M \times n)$，空间复杂度 $O(M)$。其中 $n$ 是数组长度， $M$ 是数组中的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The array is no longer a permutation, so there is no closed form. Any XOR of two values is less than $2M$ where $M = \max(\textit{nums})$, so a Boolean array suffices.
>
> Mark every $a \oplus b$, then XOR each marked value with a third element into $s$, and count nonzero entries. Commutativity of XOR makes the index order irrelevant.

With indices satisfying $i \le j \le k$, the same index may be chosen more than once, and XOR is commutative. Therefore, the answer equals the number of distinct XOR values obtainable by picking any three elements from the array (with replacement).

Let $M = \max(\textit{nums})$. The XOR of any two non-negative integers at most $M$ is less than $2M$, so a boolean array of length $2M$ can be used for marking.

First enumerate all pairs $(a, b)$ and mark $a \oplus b$ in array $st$. Then enumerate every appeared pairwise XOR value $ab$ and each third element $c$, and mark $ab \oplus c$ in array $s$. Finally count the number of non-zero entries in $s$.

The time complexity is $O(n^2 + M \times n)$, and the space complexity is $O(M)$, where $n$ is the length of the array and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["计算异或上界 mx = 2 倍最大值"]
    A --> B["双重枚举标记所有 st[a XOR b]"]
    B --> C["枚举合法 ab 与第三数 c 标记 s[ab XOR c]"]
    C --> D["统计布尔数组 s 中为真的个数"]
    D --> Z(["返回不同异或值总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3514 Number of Unique XOR Triplets II.js](./3514%20Number%20of%20Unique%20XOR%20Triplets%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function uniqueXorTriplets(nums) {
    const mx = Math.max(...nums) << 1;
    const st = new Array(mx).fill(false);
    for (const a of nums){
        for (const b of nums){
            st[a ^ b] = true;
        }
    }
    const s = new Array(mx).fill(0);
    for(let ab = 0; ab < mx; ab++){
        if (st[ab]) {
            for (const c of nums){
                s[ab ^ c] = 1;
            }
        }
    }
    let ans = 0;
    for (const v of s){
        ans += v;
    }
    return ans;
}
```

### Go

> 源码：[3514 Number of Unique XOR Triplets II.go](./3514%20Number%20of%20Unique%20XOR%20Triplets%20II.go)

```go
// @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-ii/description/

func uniqueXorTriplets(nums []int) int {
	mx := slices.Max(nums) << 1

	st := make([]bool, mx)
	for _, a := range nums {
		for _, b := range nums {
			st[a^b] = true
		}
	}

	s := make([]int, mx)
	for ab := 0; ab < mx; ab++ {
		if st[ab] {
			for _, c := range nums {
				s[ab^c] = 1
			}
		}
	}

	ans := 0
	for _, v := range s {
		ans += v
	}
	return ans
}
```

### Rust

> 源码：[3514 Number of Unique XOR Triplets II.rs](./3514%20Number%20of%20Unique%20XOR%20Triplets%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-ii/description/

impl Solution {
    pub fn unique_xor_triplets(nums: Vec<i32>) -> i32 {
        let max_v = *nums.iter().max().unwrap_or(&0) as usize;
        let mx = (max_v + 1).next_power_of_two();

        let mut st = vec![false; mx];
        for &a in &nums {
            for &b in &nums {
                st[(a ^ b) as usize] = true;
            }
        }

        let mut s = vec![0i32; mx];
        for ab in 0..mx {
            if st[ab] {
                for &c in &nums {
                    s[ab ^ (c as usize)] = 1;
                }
            }
        }

        s.into_iter().sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3514](https://leetcode.cn/problems/number-of-unique-xor-triplets-ii/description/) · [LeetCode #3514](https://leetcode.com/problems/number-of-unique-xor-triplets-ii/description/)。
