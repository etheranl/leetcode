# [3171. 找到按位或最接近 K 的子数组 (Find Subarray With Bitwise OR Closest to K)](https://leetcode.cn/problems/find-subarray-with-bitwise-or-closest-to-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`线段树`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-subarray-with-bitwise-or-closest-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/description/) | 源码：[JavaScript](./3171%20Find%20Subarray%20With%20Bitwise%20OR%20Closest%20to%20K.js) · [Go](./3171%20Find%20Subarray%20With%20Bitwise%20OR%20Closest%20to%20K.go) · [Rust](./3171%20Find%20Subarray%20With%20Bitwise%20OR%20Closest%20to%20K.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。你需要找到&nbsp;<code>nums</code>&nbsp;的一个&nbsp;<span data-keyword="subarray-nonempty">子数组</span>&nbsp;，满足子数组中所有元素按位或运算 <code>OR</code> 的值与 <code>k</code>&nbsp;的 <strong>绝对差</strong>&nbsp;尽可能 <strong>小</strong>&nbsp;。换言之，你需要选择一个子数组&nbsp;<code>nums[l..r]</code>&nbsp;满足 <code>|k - (nums[l] OR nums[l + 1] ... OR nums[r])|</code>&nbsp;最小。</p>

<p>请你返回 <strong>最小</strong>&nbsp;的绝对差值。</p>

<p><strong>子数组 </strong>是数组中连续的&nbsp;<strong>非空</strong>&nbsp;元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,4,5], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>子数组&nbsp;<code>nums[0..1]</code> 的按位 <code>OR</code> 运算值为 3 ，得到最小差值&nbsp;<code>|3 - 3| = 0</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,3,1,3], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>子数组&nbsp;<code>nums[1..1]</code> 的按位 <code>OR</code> 运算值为 3 ，得到最小差值&nbsp;<code>|3 - 2| = 1</code> 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1], k = 10</span></p>

<p><span class="example-io"><b>输出：</b>9</span></p>

<p><strong>解释：</strong></p>

<p>只有一个子数组，按位 <code>OR</code> 运算值为 1 ，得到最小差值&nbsp;<code>|10 - 1| = 9</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 位运算

> **思考**
>
> 子数组按位或与 $k$ 的最小绝对差。枚举左右端再算或值是 $O(n^2)$。或值随区间变长单调不减，可用双指针把或值压到 $k$ 附近。
>
> 右端纳入时或值只增；过大则左端右移。移出时需按位计数，某位计数归零才能把该位从 $s$ 清掉。
>
> 维护 $\textit{cnt}[h]$ 与当前或值 $s$，每次更新 $|s-k|$。指针各前进至多 $n$ 次，再乘上位数。

根据题目描述，我们需要求出数组 $\textit{nums}$ 下标 $l$ 到 $r$ 的元素的按位或运算的结果，即 $\textit{nums}[l] \lor \textit{nums}[l + 1] \lor \cdots \lor \textit{nums}[r]$。其中 $\lor$ 表示按位或运算。

如果我们每次固定右端点 $r$，那么左端点 $l$ 的范围是 $[0, r]$。每次移动右端点 $r$，按位或的结果只会变大，我们用一个变量 $s$ 记录当前的按位或的结果，如果 $s$ 大于 $k$，我们就将左端点 $l$ 向右移动，直到 $s$ 小于等于 $k$。在移动左端点 $l$ 的过程中，我们需要维护一个数组 $\textit{cnt}$，记录当前区间内每个二进制位上 $0$ 的个数，当 $\textit{cnt}[h]$ 为 $0$ 时，说明当前区间内的元素在第 $h$ 位上都为 $0$，我们就可以将 $s$ 的第 $h$ 位设置为 $0$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 中元素的最大值。

相似题目：

- [3097. 或值至少为 K 的最短子数组 II](https://github.com/doocs/leetcode/blob/main/solution/3000-3099/3097.Shortest%20Subarray%20With%20OR%20at%20Least%20K%20II/README.md)

## Solution Explanation (English)

### Solution 1: Two Pointers + Bitwise Operations

> **Thinking**
>
> Minimize the absolute gap between a subarray OR and $k$. A double loop is $O(n^2)$. OR grows as the window expands, so two pointers can keep it near $k$.
>
> Extending the right end only adds bits; if $s>k$ the left end advances. A bit is cleared from $s$ only when its count in the window hits zero.
>
> Maintain per-bit counts and $s$, updating $|s-k|$ after every move. Each pointer travels $O(n)$ times times the bit width.

According to the problem description, we need to calculate the result of the bitwise OR operation of elements from index $l$ to $r$ in the array $\textit{nums}$, that is, $\textit{nums}[l] \lor \textit{nums}[l + 1] \lor \cdots \lor \textit{nums}[r]$, where $\lor$ represents the bitwise OR operation.

If we fix the right endpoint $r$, then the range of the left endpoint $l$ is $[0, r]$. Each time we move the right endpoint $r$, the result of the bitwise OR operation will only increase. We use a variable $s$ to record the current result of the bitwise OR operation. If $s$ is greater than $k$, we move the left endpoint $l$ to the right until $s$ is less than or equal to $k$. During the process of moving the left endpoint $l$, we need to maintain an array $\textit{cnt}$ to record the number of $0$s on each binary digit in the current interval. When $\textit{cnt}[h] = 0$, it means that all elements in the current interval have a $0$ on the $h^{th}$ bit, and we can set the $h^{th}$ bit of $s$ to $0$.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ and $M$ respectively represent the length of the array $\textit{nums}$ and the maximum value in the array $\textit{nums}$.

Similar Problems:

- [3097. Shortest Subarray With OR at Least K II](https://github.com/doocs/leetcode/blob/main/solution/3000-3099/3097.Shortest%20Subarray%20With%20OR%20at%20Least%20K%20II/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化左指针 i=0, 或值 s=0, 位计数 cnt"]
    A --> B["右指针 j 纳入 nums[j] 更新 s 与 min(|s - k|)"]
    B --> C{"s 大于 k 且 i ≤ j?"}
    C -->|"是"| D["移出 nums[i], 某位 cnt 归零则清掉 s 对应位"]
    D --> E["更新答案 min(|s - k|) 并令 i += 1"]
    E --> C
    C -->|"否"| B
    B --> Z(["遍历结束返回最小差值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3171 Find Subarray With Bitwise OR Closest to K.js](./3171%20Find%20Subarray%20With%20Bitwise%20OR%20Closest%20to%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minimumDifference(nums, k) {
    const m = Math.max(...nums).toString(2).length;
    const n = nums.length;
    const cnt = Array(m).fill(0);
    let ans = Infinity;
    for(let i = 0, j = 0, s = 0; j < n; ++j){
        s |= nums[j];
        ans = Math.min(ans, Math.abs(s - k));
        for(let h = 0; h < m; ++h){
            if (nums[j] >> h & 1) {
                ++cnt[h];
            }
        }
        while(i < j && s > k){
            for(let h = 0; h < m; ++h){
                if (nums[i] >> h & 1 && --cnt[h] === 0) {
                    s ^= 1 << h;
                }
            }
            ans = Math.min(ans, Math.abs(s - k));
            ++i;
        }
    }
    return ans;
}
```

### Go

> 源码：[3171 Find Subarray With Bitwise OR Closest to K.go](./3171%20Find%20Subarray%20With%20Bitwise%20OR%20Closest%20to%20K.go)

```go
// @desc see:https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/description/

func minimumDifference(nums []int, k int) int {
	m := bits.Len(uint(slices.Max(nums)))
	cnt := make([]int, m)
	ans := math.MaxInt32
	s, i := 0, 0
	for j, x := range nums {
		s |= x
		ans = min(ans, abs(s-k))
		for h := 0; h < m; h++ {
			if x>>h&1 == 1 {
				cnt[h]++
			}
		}
		for i < j && s > k {
			y := nums[i]
			for h := 0; h < m; h++ {
				if y>>h&1 == 1 {
					cnt[h]--
					if cnt[h] == 0 {
						s ^= 1 << h
					}
				}
			}
			ans = min(ans, abs(s-k))
			i++
		}
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3171 Find Subarray With Bitwise OR Closest to K.rs](./3171%20Find%20Subarray%20With%20Bitwise%20OR%20Closest%20to%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/description/

impl Solution {
    pub fn minimum_difference(nums: Vec<i32>, k: i32) -> i32 {
        let max_val = *nums.iter().max().unwrap_or(&0) as u32;
        let m = (32 - max_val.leading_zeros()) as usize;
        let mut cnt = vec![0i32; m];
        let mut ans = i32::MAX;
        let (mut s, mut i) = (0i32, 0usize);

        for (j, &x) in nums.iter().enumerate() {
            s |= x;
            ans = ans.min((s - k).abs());
            for h in 0..m {
                if (x >> h) & 1 == 1 {
                    cnt[h] += 1;
                }
            }
            while i < j && s > k {
                let y = nums[i];
                for h in 0..m {
                    if (y >> h) & 1 == 1 {
                        cnt[h] -= 1;
                        if cnt[h] == 0 {
                            s ^= 1 << h;
                        }
                    }
                }
                ans = ans.min((s - k).abs());
                i += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3171](https://leetcode.cn/problems/find-subarray-with-bitwise-or-closest-to-k/description/) · [LeetCode #3171](https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/description/)。
