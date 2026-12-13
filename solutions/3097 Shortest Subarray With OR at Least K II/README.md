# [3097. 或值至少为 K 的最短子数组 II (Shortest Subarray With OR at Least K II)](https://leetcode.cn/problems/shortest-subarray-with-or-at-least-k-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-subarray-with-or-at-least-k-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/description/) | 源码：[JavaScript](./3097%20Shortest%20Subarray%20With%20OR%20at%20Least%20K%20II.js) · [Go](./3097%20Shortest%20Subarray%20With%20OR%20at%20Least%20K%20II.go) · [Rust](./3097%20Shortest%20Subarray%20With%20OR%20at%20Least%20K%20II.rs)

## 题目描述

<p>给你一个 <strong>非负</strong>&nbsp;整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>如果一个数组中所有元素的按位或运算 <code>OR</code>&nbsp;的值 <strong>至少</strong>&nbsp;为 <code>k</code>&nbsp;，那么我们称这个数组是 <strong>特别的</strong>&nbsp;。</p>

<p>请你返回&nbsp;<code>nums</code>&nbsp;中&nbsp;<strong>最短特别非空</strong>&nbsp;<span data-keyword="subarray-nonempty">子数组</span>的长度，如果特别子数组不存在，那么返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>子数组&nbsp;<code>[3]</code>&nbsp;的按位&nbsp;<code>OR</code> 值为&nbsp;<code>3</code>&nbsp;，所以我们返回 <code>1</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,1,8], k = 10</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>子数组&nbsp;<code>[2,1,8]</code> 的按位&nbsp;<code>OR</code>&nbsp;值为 <code>11</code>&nbsp;，所以我们返回 <code>3</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2], k = 0</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>子数组&nbsp;<code>[1]</code>&nbsp;的按位&nbsp;<code>OR</code>&nbsp;值为&nbsp;<code>1</code>&nbsp;，所以我们返回&nbsp;<code>1</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup><font size="1">9</font></sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 计数

> **思考**
>
> 题意与 I 相同，但 $n \le 2 \times 10^5$，枚举子数组不再可行。
>
> I 中「或值随右端单调、用位计数支持左端删除」的做法已是 $O(n \log M)$，直接套用即可。
>
> 同一套双指针加 $32$ 位计数维护当前或值。

我们可以发现，如果我们固定子数组的左端点，随着右端点向右移动，子数组的按位或值只会增大，不会减小。因此我们可以使用双指针的方法，维护一个满足条件的子数组。

具体地，我们使用两个指针 $i$ 和 $j$ 分别表示子数组的左右端点，初始时两个指针都位于数组的第一个元素。用一个变量 $s$ 表示子数组的按位或值，初始时 $s$ 的值为 $0$。我们还需要维护一个长度为 $32$ 的数组 $\textit{cnt}$，表示子数组中每个元素的二进制表示中每一位的出现次数。

在每一步操作中，我们将 $j$ 向右移动一位，更新 $s$ 和 $\textit{cnt}$。如果 $s$ 的值大于等于 $k$，我们不断更新子数组的最小长度，并将 $i$ 向右移动一位，直到 $s$ 的值小于 $k$。在这个过程中，我们也需要更新 $s$ 和 $\textit{cnt}$。

最后，我们返回最小长度，如果不存在满足条件的子数组，则返回 $-1$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 和 $M$ 分别是数组的长度和数组中元素的最大值。

相似题目：

- [3171. 找到按位与最接近 K 的子数组](https://github.com/doocs/leetcode/blob/main/solution/3100-3199/3171.Find%20Subarray%20With%20Bitwise%20AND%20Closest%20to%20K/README.md)

## Solution Explanation (English)

### Solution 1: Two Pointers + Counting

> **Thinking**
>
> The statement matches part I, but $n \le 2 \times 10^5$, so enumerating subarrays is gone.
>
> Part I’s monotone OR plus per-bit counts for deletions is already $O(n \log M)$ and carries over unchanged.
>
> The same two pointers and $32$ counters maintain the current OR.

We can observe that if we fix the left endpoint of the subarray, as the right endpoint moves to the right, the bitwise OR value of the subarray will only increase, not decrease. Therefore, we can use the double pointers method to maintain a subarray that meets the conditions.

Specifically, we use two pointers $i$ and $j$ to represent the left and right endpoints of the subarray, respectively. Initially, both pointers are at the first element of the array. We use a variable $s$ to represent the bitwise OR value of the subarray, and initially, the value of $s$ is $0$. We also need to maintain an array $\textit{cnt}$ of length $32$, which represents the occurrence times of each bit in the binary representation of each element in the subarray.

In each step, we move $j$ to the right by one position, and update $s$ and $\textit{cnt}$. If the value of $s$ is greater than or equal to $k$, we continuously update the minimum length of the subarray and move $i$ to the right by one position until the value of $s$ is less than $k$. In this process, we also need to update $s$ and $\textit{cnt}$.

Finally, we return the minimum length. If there is no subarray that meets the conditions, we return $-1$.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ and $M$ are the length of the array and the maximum value of the elements in the array, respectively.

Similar Problems:

- [3171. Find Subarray With Bitwise AND Closest to K](https://github.com/doocs/leetcode/blob/main/solution/3100-3199/3171.Find%20Subarray%20With%20Bitwise%20AND%20Closest%20to%20K/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模数组 nums 与 k"]) --> A["初始化双指针 i=0, j=0 与 32 位频次 cnt"]
    A --> B["右扩 j 更新 s |= nums[j] 并累加位计数"]
    B --> C{"按位或 s ≥ k 且 i ≤ j?"}
    C -->|"是"| D["更新 ans = min(ans, j-i+1) 并左缩 i"]
    D --> E["位计数归零时同步异或清除 s 对应位"]
    E --> C
    C -->|"否"| F{"j 遍历完?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最短子数组长度或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3097 Shortest Subarray With OR at Least K II.js](./3097%20Shortest%20Subarray%20With%20OR%20at%20Least%20K%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minimumSubarrayLength(nums, k) {
    const n = nums.length;
    let ans = n + 1;
    const cnt = new Array(32).fill(0);
    for(let i = 0, j = 0, s = 0; j < n; ++j){
        s |= nums[j];
        for(let h = 0; h < 32; ++h){
            if ((nums[j] >> h & 1) === 1) {
                ++cnt[h];
            }
        }
        for(; s >= k && i <= j; ++i){
            ans = Math.min(ans, j - i + 1);
            for(let h = 0; h < 32; ++h){
                if ((nums[i] >> h & 1) === 1 && --cnt[h] === 0) {
                    s ^= 1 << h;
                }
            }
        }
    }
    return ans === n + 1 ? -1 : ans;
}
```

### Go

> 源码：[3097 Shortest Subarray With OR at Least K II.go](./3097%20Shortest%20Subarray%20With%20OR%20at%20Least%20K%20II.go)

```go
// @desc see:https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/description/

func minimumSubarrayLength(nums []int, k int) int {
	n := len(nums)
	cnt := [32]int{}
	ans := n + 1
	s, i := 0, 0
	for j, x := range nums {
		s |= x
		for h := 0; h < 32; h++ {
			if x>>h&1 == 1 {
				cnt[h]++
			}
		}
		for ; s >= k && i <= j; i++ {
			ans = min(ans, j-i+1)
			for h := 0; h < 32; h++ {
				if nums[i]>>h&1 == 1 {
					cnt[h]--
					if cnt[h] == 0 {
						s ^= 1 << h
					}
				}
			}
		}
	}
	if ans == n+1 {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[3097 Shortest Subarray With OR at Least K II.rs](./3097%20Shortest%20Subarray%20With%20OR%20at%20Least%20K%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/description/

impl Solution {
    pub fn minimum_subarray_length(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let mut cnt = vec![0; 32];
        let mut ans = n as i32 + 1;
        let mut s = 0;
        let mut i = 0;

        for (j, &x) in nums.iter().enumerate() {
            s |= x;
            for h in 0..32 {
                if (x >> h) & 1 == 1 {
                    cnt[h] += 1;
                }
            }

            while s >= k && i <= j {
                ans = ans.min((j - i + 1) as i32);
                let y = nums[i];
                for h in 0..32 {
                    if (y >> h) & 1 == 1 {
                        cnt[h] -= 1;
                        if cnt[h] == 0 {
                            s ^= 1 << h;
                        }
                    }
                }
                i += 1;
            }
        }
        if ans > n as i32 {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3097](https://leetcode.cn/problems/shortest-subarray-with-or-at-least-k-ii/description/) · [LeetCode #3097](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/description/)。
