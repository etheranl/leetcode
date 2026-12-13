# [4119. 有效整数中最少置位数目 (Minimum Set Bits in a Valid Integer)](https://leetcode.cn/problems/minimum-set-bits-in-a-valid-integer/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`位运算`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-set-bits-in-a-valid-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/description/) | 源码：[JavaScript](./4119%20Minimum%20Set%20Bits%20in%20a%20Valid%20Integer.js) · [Go](./4119%20Minimum%20Set%20Bits%20in%20a%20Valid%20Integer.go) · [Rust](./4119%20Minimum%20Set%20Bits%20in%20a%20Valid%20Integer.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>令 <code>x<sub>1</sub>, x<sub>2</sub>, ..., x<sub>n-k+1</sub></code> 按从左到右的顺序，依次表示 <code>nums</code> 中每个长度为 <code>k</code> 的 <strong>子数组</strong> 的 <strong>按位与</strong> 结果。</p>

<p>如果对于每个 <code>1 &lt;= i &lt;= n - k + 1</code>，都有 <code>(y &amp; x<sub>i</sub>) != 0</code>，则称正整数 <code>y</code> 是 <strong>有效的</strong>。</p>

<p>返回所有 <strong>有效</strong> 整数 <code>y</code> 中 <strong>置位</strong> 数量的 <strong>最小值</strong>。如果不存在有效的整数，返回 -1。</p>

<p><strong>置位</strong> 是指一个数的二进制表示中值为 1 的位。</p>

<p><strong>子数组</strong> 是数组中连续的 <b>非空</b> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,7,3], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>长度为 <code>k = 2</code> 的两个子数组为 <code>[6, 7]</code> 和 <code>[7, 3]</code>。</li>
	<li>它们的按位与结果为 <code>x<sub>1</sub> = 6 &amp; 7 = 6</code> 和 <code>x<sub>2</sub> = 7 &amp; 3 = 3</code>。</li>
	<li><code>y = 2</code> 是有效的，因为 <code>2 &amp; 6 = 2</code> 且 <code>2 &amp; 3 = 2</code>，均不为零。</li>
	<li><code>y = 2</code> 有 1 个置位（<code>"010"</code>），因此答案为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,5,12], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>k = 1</code>，每个子数组只有一个元素，因此 <code>x<sub>1</sub> = 3</code>，<code>x<sub>2</sub> = 5</code>，<code>x<sub>3</sub> = 12</code>。</li>
	<li><code>y = 9</code> 是有效的，因为 <code>9 &amp; 3 = 1</code>，<code>9 &amp; 5 = 1</code>，且 <code>9 &amp; 12 = 8</code>，均不为零。</li>
	<li><code>y = 9</code> 有 2 个置位（<code>"1001"</code>），因此答案为 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>长度为 <code>k = 2</code> 的唯一子数组为 <code>[2, 1]</code>，其按位与结果为 <code>x<sub>1</sub> = 2 &amp; 1 = 0</code>。</li>
	<li>由于 <code>x<sub>1</sub> = 0</code>，不存在有效的 <code>y</code>。因此，答案为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分块前后缀预处理 + SOS DP（高维前缀或）

> **思考**
>
> 首先需要快速求出所有长度为 $k$ 的子数组按位与 $x_1, \dots, x_{n-k+1}$。按位与不支持逆运算，不能用普通滑窗移除左端元素，但按块长 $k$ 切分后预处理每块的前缀与和后缀与，即可 $O(1)$ 拼出任意长 $k$ 窗口的按位与。
>
> 接下来要找置位数最少的正整数 $y$，使其与所有 $x_i$ 的按位与均非零。反过来看，$y$ 无效当且仅当存在某个 $x_i$ 与 $y$ 按位与为 $0$，即 $x_i$ 是 $y$ 按位取反（补集 $\textit{full} \oplus y$）的子集。
>
> 因为 $\textit{nums}[i] \le 10^5 < 2^{17}$，值域二进制位数 $l \le 17$，用 SOS DP（子集高维前缀或）预处理每个掩码是否包含至少一个 $x_i$ 作为子集，最后枚举 $y$ 取最小置位数即可。

#### 1. $O(n)$ 求出所有定长子数组按位与

将数组按每 $k$ 个元素分块：

- `prefix[i]` 记录所在块起点到下标 $i$ 的按位与；
- `suffix[i]` 记录下标 $i$ 到所在块终点的按位与。

任意长度为 $k$ 的子数组 $[i, i + k - 1]$ 要么恰好是一个整块，要么跨越相邻两块，其按位与均为 `suffix[i] & prefix[i + k - 1]`。若某个 $x_i = 0$，则不可能存在有效 $y$，直接返回 $-1$；同时记录所有 $x_i$ 的最大值 `maxX`。

#### 2. SOS DP 判断补集是否包含某个 $x_i$

设 $l = 32 - \text{clz32}(\textit{maxX})$ 为 `maxX` 的二进制位数，$\textit{size} = 2^l$，$\textit{full} = 2^l - 1$。高于第 $l$ 位的比特对所有 $x_i$ 均为 $0$，因此只需在 $[1, \textit{full}]$ 内寻找 $y$。

定义布尔数组 $\textit{dp}[\textit{mask}] \in \{0, 1\}$ 表示是否存在至少一个 $x_i$ 满足 $x_i \subseteq \textit{mask}$（即 $(x_i \ \& \ \textit{mask}) = x_i$）：

- 初始令所有出现过的 $x_i$ 对应 $\textit{dp}[x_i] = 1$；
- 按位执行高维前缀或（SOS DP）：枚举二进制位 `bit = 1, 2, ..., 2^{l-1}`，仅遍历包含该位的掩码（利用 `mask = (mask + 1) | bit` 跳过不含 `bit` 的状态），执行 `dp[mask] |= dp[mask ^ bit]`。

#### 3. 枚举 $y$ 求最小置位数

$y$ 有效等价于没有任何 $x_i$ 落在 $y$ 的补集 $\textit{full} \oplus y$ 内，即 `dp[full ^ y] === 0`。在遍历 $y = 1 \dots 2^l - 1$ 时顺便递推置位数 `cnt[y] = cnt[y >> 1] + (y & 1)`，在所有有效 $y$ 中取最小的 `cnt[y]` 即可（所有 $x_i > 0$ 时 $y = \textit{full}$ 一定有效，故答案初值设为 $l$）。

时间复杂度 $O(n + l \cdot 2^l)$，空间复杂度 $O(n + 2^l)$。其中 $n$ 是数组 `nums` 的长度，$l = \lfloor \log_2(\max x_i) \rfloor + 1 \le 17$（即 $2^l \le 2 \max(\textit{nums})$）。

## Solution Explanation (English)

### Solution 1: Block Prefix/Suffix Preprocessing + SOS DP (Sum over Subsets)

> **Thinking**
>
> First, we need to quickly compute the bitwise AND $x_1, \dots, x_{n-k+1}$ of all subarrays of length $k$. Bitwise AND has no inverse operation, so a standard sliding window cannot remove the left element. However, partitioning the array into blocks of size $k$ and precomputing the prefix AND and suffix AND within each block lets us compute the bitwise AND of any length-$k$ window in $O(1)$ time.
>
> Next, we want to find the positive integer $y$ with the fewest set bits whose bitwise AND with every $x_i$ is non-zero. Equivalently, $y$ is invalid if and only if there exists some $x_i$ whose bitwise AND with $y$ is $0$, meaning $x_i$ is a submask of the bitwise complement of $y$ ($\textit{full} \oplus y$).
>
> Since $\textit{nums}[i] \le 10^5 < 2^{17}$, the bit-width $l \le 17$. We can use SOS DP (Sum over Subsets with bitwise OR) to precompute whether each mask contains at least one $x_i$ as a submask, then iterate over $y$ to find the minimum popcount.

#### 1. Computing All Fixed-Length Subarray Bitwise ANDs in $O(n)$

Partition the array into blocks of $k$ elements:

- `prefix[i]` stores the bitwise AND from the start of `i`'s block to index $i$;
- `suffix[i]` stores the bitwise AND from index $i$ to the end of `i`'s block.

Any subarray $[i, i + k - 1]$ of length $k$ is either an entire block or spans two adjacent blocks; in both cases its bitwise AND is `suffix[i] & prefix[i + k - 1]`. If any $x_i = 0$, no valid $y$ can exist, so return $-1$ immediately; meanwhile, record the maximum `maxX` among all $x_i$.

#### 2. SOS DP to Check Whether the Complement Contains Some $x_i$

Let $l = 32 - \text{clz32}(\textit{maxX})$ be the bit-width of `maxX`, $\textit{size} = 2^l$, and $\textit{full} = 2^l - 1$. Bits higher than the $l$-th bit are $0$ in all $x_i$, so we only need to search for $y$ within $[1, \textit{full}]$.

Define a boolean array $\textit{dp}[\textit{mask}] \in \{0, 1\}$ indicating whether there exists at least one $x_i$ such that $x_i \subseteq \textit{mask}$ (i.e., $(x_i \ \& \ \textit{mask}) = x_i$):

- Initially set $\textit{dp}[x_i] = 1$ for every $x_i$ that appears;
- Run Sum over Subsets DP (SOS DP): iterate over each bit `bit = 1, 2, ..., 2^{l-1}`, visit only masks containing that bit (using `mask = (mask + 1) | bit` to skip masks without `bit`), and update `dp[mask] |= dp[mask ^ bit]`.

#### 3. Enumerating $y$ for Minimum Set Bits

$y$ is valid if and only if no $x_i$ lies inside the complement $\textit{full} \oplus y$, i.e., `dp[full ^ y] === 0`. While iterating $y = 1 \dots 2^l - 1$, compute the popcount recurrence `cnt[y] = cnt[y >> 1] + (y & 1)` on the fly and take the minimum `cnt[y]` over all valid $y$ (since all $x_i > 0$, $y = \textit{full}$ is always valid, so initialize the answer to $l$).

The time complexity is $O(n + l \cdot 2^l)$, and the space complexity is $O(n + 2^l)$, where $n$ is the length of the array `nums` and $l = \lfloor \log_2(\max x_i) \rfloor + 1 \le 17$ (so $2^l \le 2 \max(\textit{nums})$).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与窗口长度 k"]) --> A["按块长 k 切分并预处理每块前缀与和后缀与"]
    A --> B["O(1) 拼出所有长 k 窗口按位与 x_i 并标记补集掩码 ~x_i"]
    B --> C["运行高维前缀或 SOS DP 标记所有被补集覆盖的无效掩码"]
    C --> D["枚举所有非零正整数掩码找出未被标记且置位数最少的 y"]
    D --> Z(["返回最少置位数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4119 Minimum Set Bits in a Valid Integer.js](./4119%20Minimum%20Set%20Bits%20in%20a%20Valid%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minSetBits = function(nums, k) {
  const n = nums.length;
  const prefix = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    prefix[i] = (i === 0 || i % k === 0) ? nums[i] : (nums[i] & prefix[i - 1]);
  }
  const suffix = new Int32Array(n);
  for (let i = n - 1; i >= 0; i--) {
    suffix[i] = (i === n - 1 || (i + 1) % k === 0) ? nums[i] : (nums[i] & suffix[i + 1]);
  }

  const m = n - k + 1;
  const xs = new Int32Array(m);
  let maxX = 0;
  for (let i = 0; i < m; i++) {
    const x = suffix[i] & prefix[i + k - 1];
    if (x === 0) return -1;
    xs[i] = x;
    if (x > maxX) maxX = x;
  }

  const l = 32 - Math.clz32(maxX);
  const size = 1 << l;
  const dp = new Uint8Array(size);
  for (let i = 0; i < m; i++) dp[xs[i]] = 1;

  for (let bit = 1; bit < size; bit <<= 1) {
    for (let mask = bit; mask < size; mask = (mask + 1) | bit) {
      dp[mask] |= dp[mask ^ bit];
    }
  }

  const cnt = new Uint8Array(size);
  const full = size - 1;
  let result = l;
  for (let y = 1; y < size; y++) {
    const c = cnt[y >> 1] + (y & 1);
    cnt[y] = c;
    if (dp[full ^ y] === 0 && c < result) {
      result = c;
    }
  }
  return result;
};
```

### Go

> 源码：[4119 Minimum Set Bits in a Valid Integer.go](./4119%20Minimum%20Set%20Bits%20in%20a%20Valid%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/description/

import (
	"math/bits"
	"slices"
)
func minSetBits1(nums []int, k int) int {
	w := bits.Len(uint(slices.Max(nums)))
	cnt := make([]int, w)
	f := make([]bool, 1<<w)
	for r, v := range nums {
		// 1. 入
		for ; v > 0; v &= v - 1 {
			cnt[bits.TrailingZeros(uint(v))]++
		}

		l := r + 1 - k
		if l < 0 { // 尚未形成第一个窗口
			continue
		}

		// 2. 计算 x
		x := 0
		for i, c := range cnt {
			if c == k {
				x |= 1 << i
			}
		}
		f[x] = true

		// 3. 出
		for v = nums[l]; v > 0; v &= v - 1 {
			cnt[bits.TrailingZeros(uint(v))]--
		}
	}

	for i := range w {
		for s := 0; s < 1<<w; s++ {
			s |= 1 << i // 优化：快速跳到 i 位是 1 的 s
			f[s] = f[s] || f[s^1<<i]
		}
	}

	mx := -1
	// 先计算 y 的补集的二进制 1 的个数的最大值
	for z, hasSubset := range f[:1<<w] {
		if !hasSubset {
			mx = max(mx, bits.OnesCount(uint(z)))
		}
	}

	if mx < 0 {
		return -1
	}
	// 最后用 w 减去 mx，即为 y 的二进制 1 的个数的最小值
	return w - mx
}

func minSetBits(nums []int, k int) int {
	w := bits.Len(uint(slices.Max(nums)))
	f := make([]bool, 1<<w)
	bottom := 0
	rightAnd := -1
	for r, v := range nums {
		rightAnd &= v
		l := r + 1 - k
		if l < 0 {
			continue
		}
		if bottom < l {
			// 重新构建一个栈
			for i := r - 1; i >= l; i-- {
				nums[i] &= nums[i+1]
			}
			bottom = r
			rightAnd = -1
		}
		f[nums[l]&rightAnd] = true
	}

	for i := range w {
		for s := 0; s < 1<<w; s++ {
			s |= 1 << i // 优化：快速跳到 i 位是 1 的 s
			f[s] = f[s] || f[s^1<<i]
		}
	}

	mx := -1
	// 先计算 y 的补集的二进制 1 的个数的最大值
	for z, hasSubset := range f[:1<<w] {
		if !hasSubset {
			mx = max(mx, bits.OnesCount(uint(z)))
		}
	}

	if mx < 0 {
		return -1
	}
	// 最后用 w 减去 mx，即为 y 的二进制 1 的个数的最小值
	return w - mx
}
```

### Rust

> 源码：[4119 Minimum Set Bits in a Valid Integer.rs](./4119%20Minimum%20Set%20Bits%20in%20a%20Valid%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/description/

impl Solution {
    pub fn min_set_bits(mut nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let max_val = *nums.iter().max().unwrap_or(&0) as u32;
        let w = (32 - max_val.leading_zeros()) as usize;
        let size = 1usize << w;
        let mut f = vec![false; size];
        let mut bottom = 0usize;
        let mut right_and = -1i32;

        for r in 0..nums.len() {
            right_and &= nums[r];
            if r + 1 < k {
                continue;
            }
            let l = r + 1 - k;
            if bottom < l {
                for i in (l..r).rev() {
                    nums[i] &= nums[i + 1];
                }
                bottom = r;
                right_and = -1;
            }
            f[(nums[l] & right_and) as usize] = true;
        }

        for i in 0..w {
            let mut s = 0usize;
            while s < size {
                s |= 1 << i;
                f[s] = f[s] || f[s ^ (1 << i)];
                s += 1;
            }
        }

        let mut mx = -1i32;
        for (z, &has_subset) in f.iter().enumerate() {
            if !has_subset {
                mx = mx.max(z.count_ones() as i32);
            }
        }

        if mx < 0 {
            -1
        } else {
            w as i32 - mx
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4119](https://leetcode.cn/problems/minimum-set-bits-in-a-valid-integer/description/) · [LeetCode #4119](https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/description/)。
