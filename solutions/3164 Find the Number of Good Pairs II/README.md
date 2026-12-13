# [3164. 优质数对的总数 II (Find the Number of Good Pairs II)](https://leetcode.cn/problems/find-the-number-of-good-pairs-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-good-pairs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-good-pairs-ii/description/) | 源码：[JavaScript](./3164%20Find%20the%20Number%20of%20Good%20Pairs%20II.js) · [Go](./3164%20Find%20the%20Number%20of%20Good%20Pairs%20II.go) · [Rust](./3164%20Find%20the%20Number%20of%20Good%20Pairs%20II.rs)

## 题目描述

<p>给你两个整数数组 <code>nums1</code> 和 <code>nums2</code>，长度分别为 <code>n</code> 和 <code>m</code>。同时给你一个<strong>正整数</strong> <code>k</code>。</p>

<p>如果 <code>nums1[i]</code> 可以被 <code>nums2[j] * k</code> 整除，则称数对 <code>(i, j)</code> 为 <strong>优质数对</strong>（<code>0 &lt;= i &lt;= n - 1</code>, <code>0 &lt;= j &lt;= m - 1</code>）。</p>

<p>返回<strong> 优质数对 </strong>的总数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [1,3,4], nums2 = [1,3,4], k = 1</span></p>

<p><strong>输出：</strong><span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>5个优质数对分别是 <code>(0, 0)</code>, <code>(1, 0)</code>, <code>(1, 1)</code>, <code>(2, 0)</code>, 和 <code>(2, 2)</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [1,2,4,12], nums2 = [2,4], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>2个优质数对分别是 <code>(3, 0)</code> 和 <code>(3, 1)</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[j] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举倍数

> **思考**
>
> 条件与 I 相同但长度达到 $10^5$，双重循环不可用。
>
> $x$ 能配 $y$ 当且仅当 $(x/k)$ 是 $y$ 的倍数（且 $k$ 整除 $x$）。按商计数后，枚举 $y$ 的倍数即可。
>
> 先把 $\textit{nums1}$ 中 $k$ 的倍数收成 $\textit{cnt1}$，再对 $\textit{cnt2}$ 的每个 $x$ 以步长 $x$ 扫到 $mx$，累加 $\textit{cnt1}[y]\cdot v$。空 $\textit{cnt1}$ 直接返回 $0$。

我们用一个哈希表 $\textit{cnt1}$ 记录数组 $\textit{nums1}$ 中每个数除以 $k$ 的商的出现次数，用一个哈希表 $\textit{cnt2}$ 记录数组 $\textit{nums2}$ 中每个数的出现次数。

接下来，我们枚举数组 $\textit{nums2}$ 中的每个数 $x$，对于每个数 $x$，我们枚举 $x$ 的倍数 $y$，其中 $y$ 的范围是 $[x, mx]$，其中 $mx$ 是 $\textit{cnt1}$ 中的最大键值，然后我们统计 $\textit{cnt1}[y]$ 的和，记为 $s$，最后我们将 $s \times v$ 累加到答案中，其中 $v$ 是 $\textit{cnt2}[x]$。

时间复杂度 $O(n + m + (M / k) \log m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度，而 $M$ 是数组 $\textit{nums1}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumerate Multiples

> **Thinking**
>
> The predicate matches part I but lengths reach $10^5$, so a double loop fails.
>
> $x$ pairs with $y$ iff $k$ divides $x$ and $x/k$ is a multiple of $y$. After counting quotients, walk multiples of each $y$.
>
> Build $\textit{cnt1}$ from $\textit{nums1}$ values divisible by $k$. For each $x$ in $\textit{cnt2}$ step from $x$ to $mx$ and add $\textit{cnt1}[y]\cdot v$. An empty $\textit{cnt1}$ yields $0$.

We use a hash table $\textit{cnt1}$ to record the occurrence times of each number divided by $k$ in array $\textit{nums1}$, and a hash table $\textit{cnt2}$ to record the occurrence times of each number in array `nums2`.

Next, we enumerate each number $x$ in array `nums2`. For each number $x$, we enumerate its multiples $y$, where the range of $y$ is $[x, mx]$, where `mx` is the maximum key value in $\textit{cnt1}$. Then we count the sum of `cnt1[y]`, denoted as $s$. Finally, we add $s \times v$ to the answer, where $v$ is `cnt2[x]`.

The time complexity is $O(n + m + (M / k) \log m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of arrays $\textit{nums1}$ and $\textit{nums2}$ respectively, and $M$ is the maximum value in array $\textit{nums1}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1, nums2, k"]) --> A["统计 nums1 中 k 的倍数的商到 cnt1"]
    A --> B{"cnt1 为空?"}
    B -->|"是"| C(["直接返回 0"])
    B -->|"否"| D["统计 nums2 频次 cnt2 并求最大值 mx"]
    D --> E["枚举 cnt2 中键值 x 及其倍数 y ≤ mx"]
    E --> F["累加 cnt1[y] * cnt2[x] 到 ans"]
    F --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3164 Find the Number of Good Pairs II.js](./3164%20Find%20the%20Number%20of%20Good%20Pairs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-good-pairs-ii/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
function numberOfPairs(nums1, nums2, k) {
    const cnt1 = new Map();
    for (const x of nums1){
        if (x % k === 0) {
            cnt1.set(x / k | 0, (cnt1.get(x / k | 0) || 0) + 1);
        }
    }
    if (cnt1.size === 0) {
        return 0;
    }
    const cnt2 = new Map();
    for (const x of nums2){
        cnt2.set(x, (cnt2.get(x) || 0) + 1);
    }
    const mx = Math.max(...cnt1.keys());
    let ans = 0;
    for (const [x, v] of cnt2){
        let s = 0;
        for(let y = x; y <= mx; y += x){
            s += cnt1.get(y) || 0;
        }
        ans += s * v;
    }
    return ans;
}
```

### Go

> 源码：[3164 Find the Number of Good Pairs II.go](./3164%20Find%20the%20Number%20of%20Good%20Pairs%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-good-pairs-ii/description/

func numberOfPairs(nums1 []int, nums2 []int, k int) (ans int64) {
	cnt1 := map[int]int{}
	for _, x := range nums1 {
		if x%k == 0 {
			cnt1[x/k]++
		}
	}
	if len(cnt1) == 0 {
		return 0
	}
	cnt2 := map[int]int{}
	for _, x := range nums2 {
		cnt2[x]++
	}
	mx := 0
	for x := range cnt1 {
		mx = max(mx, x)
	}
	for x, v := range cnt2 {
		s := 0
		for y := x; y <= mx; y += x {
			s += cnt1[y]
		}
		ans += int64(s) * int64(v)
	}
	return
}
```

### Rust

> 源码：[3164 Find the Number of Good Pairs II.rs](./3164%20Find%20the%20Number%20of%20Good%20Pairs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-good-pairs-ii/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn number_of_pairs(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> i64 {
        let nums1 = nums1.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let nums2 = nums2.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned();
        let max = nums1.iter().copied().max().unwrap_or(0);
        let mut counts_1 = vec![0_u32; max as usize + 1].into_boxed_slice();

        for num in nums1 {
            counts_1[num as usize] += 1;
        }

        let mut counts_2 = HashMap::new();

        for num in nums2 {
            match counts_2.entry(num * k) {
                Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
                Entry::Vacant(vacant_entry) => {
                    vacant_entry.insert(1_u32);
                }
            }
        }

        counts_2
            .into_iter()
            .filter_map(|(factor, count)| {
                let factor = factor as usize;

                counts_1
                    .get(factor..)
                    .map(|range| range.iter().step_by(factor).copied().map(u64::from).sum::<u64>() * u64::from(count))
            })
            .sum::<u64>()
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3164](https://leetcode.cn/problems/find-the-number-of-good-pairs-ii/description/) · [LeetCode #3164](https://leetcode.com/problems/find-the-number-of-good-pairs-ii/description/)。
