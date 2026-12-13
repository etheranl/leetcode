# [2261. 含最多 K 个可整除元素的子数组 (K Divisible Elements Subarrays)](https://leetcode.cn/problems/k-divisible-elements-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`枚举`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/k-divisible-elements-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-divisible-elements-subarrays/description/) | 源码：[JavaScript](./2261%20K%20Divisible%20Elements%20Subarrays.js) · [Go](./2261%20K%20Divisible%20Elements%20Subarrays.go) · [Rust](./2261%20K%20Divisible%20Elements%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>k</code> 和 <code>p</code> ，找出并返回满足要求的不同的子数组数，要求子数组中最多 <code>k</code> 个可被 <code>p</code> 整除的元素。</p>

<p>如果满足下述条件之一，则认为数组 <code>nums1</code> 和 <code>nums2</code> 是 <strong>不同</strong> 数组：</p>

<ul>
	<li>两数组长度 <strong>不同</strong> ，或者</li>
	<li>存在 <strong>至少 </strong>一个下标 <code>i</code> 满足 <code>nums1[i] != nums2[i]</code> 。</li>
</ul>

<p><strong>子数组</strong> 定义为：数组中的连续元素组成的一个 <strong>非空</strong> 序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [<em><strong>2</strong></em>,3,3,<em><strong>2</strong></em>,<em><strong>2</strong></em>], k = 2, p = 2
<strong>输出：</strong>11
<strong>解释：</strong>
位于下标 0、3 和 4 的元素都可以被 p = 2 整除。
共计 11 个不同子数组都满足最多含 k = 2 个可以被 2 整除的元素：
[2]、[2,3]、[2,3,3]、[2,3,3,2]、[3]、[3,3]、[3,3,2]、[3,3,2,2]、[3,2]、[3,2,2] 和 [2,2] 。
注意，尽管子数组 [2] 和 [3] 在 nums 中出现不止一次，但统计时只计数一次。
子数组 [2,3,3,2,2] 不满足条件，因为其中有 3 个元素可以被 2 整除。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4], k = 4, p = 1
<strong>输出：</strong>10
<strong>解释：</strong>
nums 中的所有元素都可以被 p = 1 整除。
此外，nums 中的每个子数组都满足最多 4 个元素可以被 1 整除。
因为所有子数组互不相同，因此满足所有限制条件的子数组总数为 10 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 200</code></li>
	<li><code>1 &lt;= nums[i], p &lt;= 200</code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<p>你可以设计并实现时间复杂度为 <code>O(n<sup>2</sup>)</code> 的算法解决此问题吗？</p>

## 解题思路（中文）

### 方法一：枚举 + 字符串哈希

> **思考**
>
> 统计满足「能被 $p$ 整除的元素个数 $\le k$」的不同子数组个数。 $n \le 200$，枚举所有子数组可行，难点在去重。把子数组拷进集合需要比较整段，哈希可以把一段压成常数。
>
> 枚举左端 $i$，向右扩展 $j$ 并累计整除个数，超过 $k$ 则停止。同时用双模滚动哈希更新，把 $(h_1,h_2)$ 放入集合。集合大小即为答案。

我们可以枚举子数组的左端点 $i$，再在 $[i, n)$ 的范围内枚举子数组的右端点 $j$，在枚举右端点的过程中，我们通过双哈希的方式，将子数组的哈希值存入集合中，最后返回集合的大小即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + String Hashing

> **Thinking**
>
> Count distinct subarrays with at most $k$ elements divisible by $p$. $n \le 200$ lets us enumerate all subarrays; the issue is deduplication. Storing whole arrays is heavy; a rolling hash collapses a segment to a constant.
>
> Fix left $i$, extend $j$ while the divisible count stays at most $k$, and insert a double-modulus hash into a set. The set size is the answer.

We can enumerate the left endpoint $i$ of the subarray, and then enumerate the right endpoint $j$ in the range $[i, n)$. During the enumeration of the right endpoint, we use double hashing to store the hash value of the subarray into a set. Finally, we return the size of the set.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k, p"]) --> A["枚举子数组左端 i = 0..n-1"]
    A --> B["初始化整除计数 cnt = 0 与双模哈希"]
    B --> C["向右扩展右端 j"]
    C --> D{"若 p 整除 nums[j] 则 cnt 加一，是否大于 k?"}
    D -->|"否"| E["更新双模滚动哈希并存入 Set 去重"]
    E --> C
    D -->|"是"| A
    A -->|"枚举结束"| Z(["返回 Set 中不同子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2261 K Divisible Elements Subarrays.js](./2261%20K%20Divisible%20Elements%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-divisible-elements-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} p
 * @return {number}
 */
function countDistinct(nums, k, p) {
    const s = new Set();
    const [base1, base2] = [
        131,
        13331
    ];
    const [mod1, mod2] = [
        1000000007,
        1000000009
    ];
    for(let i = 0; i < nums.length; i++){
        let [h1, h2, cnt] = [
            0,
            0,
            0
        ];
        for(let j = i; j < nums.length; j++){
            if (nums[j] % p === 0) {
                cnt++;
                if (cnt > k) {
                    break;
                }
            }
            h1 = (h1 * base1 + nums[j]) % mod1;
            h2 = (h2 * base2 + nums[j]) % mod2;
            s.add(BigInt(h1) << 32n | BigInt(h2));
        }
    }
    return s.size;
}
```

### Go

> 源码：[2261 K Divisible Elements Subarrays.go](./2261%20K%20Divisible%20Elements%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/k-divisible-elements-subarrays/description/

func countDistinct(nums []int, k int, p int) int {
	s := map[int]bool{}
	base1, base2 := 131, 13331
	mod1, mod2 := 1000000007, 1000000009
	for i := range nums {
		h1, h2, cnt := 0, 0, 0
		for j := i; j < len(nums); j++ {
			if nums[j]%p == 0 {
				cnt++
				if cnt > k {
					break
				}
			}
			h1 = (h1*base1 + nums[j]) % mod1
			h2 = (h2*base2 + nums[j]) % mod2
			s[h1<<32|h2] = true
		}
	}
	return len(s)
}
```

### Rust

> 源码：[2261 K Divisible Elements Subarrays.rs](./2261%20K%20Divisible%20Elements%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/k-divisible-elements-subarrays/description/

use std::collections::HashSet;
use std::num::NonZeroU8;

impl Solution {
    pub fn count_distinct(nums: Vec<i32>, k: i32, p: i32) -> i32 {
        let k = k as u8;
        let p = NonZeroU8::new(p as _).unwrap();
        let nums = nums.into_iter().map(|num| num as u8).collect::<Vec<_>>();
        let mut start = 0;
        let mut count = 0;
        let mut sub_arrays = HashSet::new();

        for (i, &num) in (1..).zip(&nums) {
            count += u8::from(num % p == 0);

            while count > k {
                count -= u8::from(nums[start] % p == 0);
                start += 1;
            }

            for start in start..i {
                sub_arrays.insert(&nums[start..i]);
            }
        }

        sub_arrays.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2261](https://leetcode.cn/problems/k-divisible-elements-subarrays/description/) · [LeetCode #2261](https://leetcode.com/problems/k-divisible-elements-subarrays/description/)。
