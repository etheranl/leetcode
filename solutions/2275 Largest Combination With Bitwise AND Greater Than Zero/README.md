# [2275. 按位与结果大于零的最长组合 (Largest Combination With Bitwise AND Greater Than Zero)](https://leetcode.cn/problems/largest-combination-with-bitwise-and-greater-than-zero/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-combination-with-bitwise-and-greater-than-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/description/) | 源码：[JavaScript](./2275%20Largest%20Combination%20With%20Bitwise%20AND%20Greater%20Than%20Zero.js) · [Go](./2275%20Largest%20Combination%20With%20Bitwise%20AND%20Greater%20Than%20Zero.go) · [Rust](./2275%20Largest%20Combination%20With%20Bitwise%20AND%20Greater%20Than%20Zero.rs)

## 题目描述

<p>对数组&nbsp;<code>nums</code> 执行 <strong>按位与</strong> 相当于对数组&nbsp;<code>nums</code> 中的所有整数执行 <strong>按位与</strong> 。</p>

<ul>
	<li>例如，对 <code>nums = [1, 5, 3]</code> 来说，按位与等于 <code>1 &amp; 5 &amp; 3 = 1</code> 。</li>
	<li>同样，对 <code>nums = [7]</code> 而言，按位与等于 <code>7</code> 。</li>
</ul>

<p>给你一个正整数数组 <code>candidates</code> 。计算 <code>candidates</code> 中的数字每种组合下 <strong>按位与</strong> 的结果。</p>

<p>返回按位与结果大于 <code>0</code> 的 <strong>最长</strong> 组合的长度<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>candidates = [16,17,71,62,12,24,14]
<strong>输出：</strong>4
<strong>解释：</strong>组合 [16,17,62,24] 的按位与结果是 16 &amp; 17 &amp; 62 &amp; 24 = 16 &gt; 0 。
组合长度是 4 。
可以证明不存在按位与结果大于 0 且长度大于 4 的组合。
注意，符合长度最大的组合可能不止一种。
例如，组合 [62,12,24,14] 的按位与结果是 62 &amp; 12 &amp; 24 &amp; 14 = 8 &gt; 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>candidates = [8,8]
<strong>输出：</strong>2
<strong>解释：</strong>最长组合是 [8,8] ，按位与结果 8 &amp; 8 = 8 &gt; 0 。
组合长度是 2 ，所以返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= candidates.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= candidates[i] &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 子集的按位与大于 $0$，当且仅当存在某一比特在子集中全为 $1$。要子集尽量大，等价于某一比特上 $1$ 的个数的最大值。 $n \le 10^5$，枚举子集不可行。
>
> 对每一位 $i$，统计 $x>>i\&1$ 的个数，取最大。位数由最大值决定，不超过 $24$。

题目需要找到按位与结果大于 $0$ 的数字组合的最大长度，那么说明一定存在某个二进制位，所有数字在这个二进制位上都是 $1$。因此，我们可以枚举每个二进制位，统计所有数字在这个二进制位上的 $1$ 的个数，最后取最大值即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{candidates}$ 的长度和数组中的最大值。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> A subset has a positive AND iff some bit is $1$ in every chosen number. The largest such subset is therefore the maximum pop-count of any single bit. $n \le 10^5$ forbids enumerating subsets.
>
> For each bit $i$, count how many $x$ have that bit set and take the maximum. The bit width follows the largest value.

The problem requires finding the maximum length of a combination of numbers where the bitwise AND result is greater than $0$. This implies that there must be a certain binary bit where all numbers have a $1$ at that position. Therefore, we can enumerate each binary bit and count the number of $1$s at that bit position for all numbers. Finally, we take the maximum count.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array $\textit{candidates}$ and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 candidates"]) --> A["枚举二进制第 i 位 (0..23)"]
    A --> B["遍历数组统计该位为 1 的元素个数 cnt"]
    B --> C["用 cnt 更新最长组合最大长度"]
    C --> A
    A -->|"枚举完所有位"| Z(["返回最大按位与非零组合长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2275 Largest Combination With Bitwise AND Greater Than Zero.js](./2275%20Largest%20Combination%20With%20Bitwise%20AND%20Greater%20Than%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/description/
 */

/**
 * @param {number[]} candidates
 * @return {number}
 */
function largestCombination(candidates) {
    const mx = Math.max(...candidates);
    const m = mx.toString(2).length;
    let ans = 0;
    for(let i = 0; i < m; ++i){
        let cnt = 0;
        for (const x of candidates){
            cnt += x >> i & 1;
        }
        ans = Math.max(ans, cnt);
    }
    return ans;
}
```

### Go

> 源码：[2275 Largest Combination With Bitwise AND Greater Than Zero.go](./2275%20Largest%20Combination%20With%20Bitwise%20AND%20Greater%20Than%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/description/

func largestCombination(candidates []int) (ans int) {
	mx := slices.Max(candidates)
	m := bits.Len(uint(mx))
	for i := 0; i < m; i++ {
		cnt := 0
		for _, x := range candidates {
			cnt += (x >> i) & 1
		}
		ans = max(ans, cnt)
	}
	return
}
```

### Rust

> 源码：[2275 Largest Combination With Bitwise AND Greater Than Zero.rs](./2275%20Largest%20Combination%20With%20Bitwise%20AND%20Greater%20Than%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/description/

use std::num::NonZeroI32;

impl Solution {
    pub fn largest_combination(candidates: Vec<i32>) -> i32 {
        let mut result = 0_u32;
        let mut bits = candidates.iter().fold(0, |bits, x| bits | x);

        while let Some(non_zero_bits) = NonZeroI32::new(bits) {
            let trailing_zeros = non_zero_bits.trailing_zeros();
            let probe = 1 << trailing_zeros;

            bits ^= probe;

            result = result.max(candidates.iter().fold(0, |count, &x| count + u32::from(x & probe != 0)));
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2275](https://leetcode.cn/problems/largest-combination-with-bitwise-and-greater-than-zero/description/) · [LeetCode #2275](https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/description/)。
