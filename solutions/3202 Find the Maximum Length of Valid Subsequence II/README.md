# [3202. 找出有效子序列的最大长度 II (Find the Maximum Length of Valid Subsequence II)](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/description/) | 源码：[JavaScript](./3202%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20II.js) · [Go](./3202%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20II.go) · [Rust](./3202%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20II.rs)

## 题目描述

给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。
<p><code>nums</code>&nbsp;的一个&nbsp;<span data-keyword="subsequence-array">子序列</span> <code>sub</code>&nbsp;的长度为 <code>x</code>&nbsp;，如果其满足以下条件，则称其为 <strong>有效子序列</strong>&nbsp;：</p>

<ul>
	<li><code>(sub[0] + sub[1]) % k == (sub[1] + sub[2]) % k == ... == (sub[x - 2] + sub[x - 1]) % k</code></li>
</ul>
返回 <code>nums</code>&nbsp;的 <strong>最长</strong><strong>有效子序列</strong>&nbsp;的长度。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,5], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><b>解释：</b></p>

<p>最长有效子序列是&nbsp;<code>[1, 2, 3, 4, 5]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,4,2,3,1,4], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>最长有效子序列是&nbsp;<code>[1, 4, 1, 4]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 本题将模数从 $2$ 推广到任意 $k\le 10^3$，且 $n\le 10^3$。枚举子序列仍不可行，但相邻和同余同样推出奇数位残量相同、偶数位残量相同，状态仍只需最后两项的残量。
>
> $n\times k\le 10^6$，足以对每个数枚举目标和 $j\in[0,k)$，由 $y=(j-x+k)\bmod k$ 更新 $f[x][y]=f[y][x]+1$。与 $k=2$ 时同一套转移，只是表的边长改为 $k$。

根据题目描述，我们可以得知，对于子序列 $a_1, a_2, a_3, \cdots, a_x$，如果满足 $(a_1 + a_2) \bmod k = (a_2 + a_3) \bmod k$。那么 $a_1 \bmod k = a_3 \bmod k$。也即是说，所有奇数项元素对 $k$ 取模的结果相同，所有偶数项元素对 $k$ 取模的结果相同。

我们可以使用动态规划的方法解决这个问题。定义状态 $f[x][y]$ 表示最后一项对 $k$ 取模为 $x$，倒数第二项对 $k$ 取模为 $y$ 的最长有效子序列的长度。初始时 $f[x][y] = 0$。

遍历数组 $\textit{nums}$，对于每一个数 $x$，我们得到 $x = x \bmod k$。然后我们可以枚举序列连续两个数对 $j$ 取模结果相同，其中 $j \in [0, k)$。那么 $x$ 的前一个数对 $k$ 取模结果为 $y = (j - x + k) \bmod k$。此时 $f[x][y] = f[y][x] + 1$。

答案为所有 $f[x][y]$ 中的最大值。

时间复杂度 $O(nk)$，空间复杂度 $O(k^2)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $k$ 为给定的正整数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The modulus is now an arbitrary $k\le 10^3$ with $n\le 10^3$. Subsequence enumeration is still infeasible, but equal adjacent sums still force odd positions to share one residue and even positions another, so the state remains the last two residues.
>
> $n\times k\le 10^6$ lets us, for each value, enumerate the target pair-sum $j\in[0,k)$, recover $y=(j-x+k)\bmod k$, and set $f[x][y]=f[y][x]+1$. The recurrence is the same as in the $k=2$ case; only the table side length changes.

Based on the problem description, we know that for a subsequence $a_1, a_2, a_3, \cdots, a_x$, if it satisfies $(a_1 + a_2) \bmod k = (a_2 + a_3) \bmod k$, then $a_1 \bmod k = a_3 \bmod k$. This means that the result of taking modulo $k$ for all odd-indexed elements is the same, and the result for all even-indexed elements is the same as well.

We can solve this problem using dynamic programming. Define the state $f[x][y]$ as the length of the longest valid subsequence where the last element modulo $k$ equals $x$, and the second to last element modulo $k$ equals $y$. Initially, $f[x][y] = 0$.

Iterate through the array $\textit{nums}$, and for each number $x$, we get $x = x \bmod k$. Then, we can enumerate the sequences where two consecutive numbers modulo $j$ yield the same result, where $j \in [0, k)$. Thus, the previous number modulo $k$ would be $y = (j - x + k) \bmod k$. At this point, $f[x][y] = f[y][x] + 1$.

The answer is the maximum value among all $f[x][y]$.

The time complexity is $O(nk)$, and the space complexity is $O(k^2)$, where $n$ is the length of the array $\textit{nums}$, and $k$ is the given positive integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与模数 k"]) --> A["初始化 kxk 状态表 f[x][y]"]
    A --> B["遍历 x 并取模 x %= k"]
    B --> C["枚举目标和余数 j = 0..k-1"]
    C --> D["计算倒数第二项余数 y = (j - x + k) % k"]
    D --> E["转移 f[x][y] = f[y][x] + 1 更新 ans"]
    E --> B
    B --> Z(["返回最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3202 Find the Maximum Length of Valid Subsequence II.js](./3202%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumLength(nums, k) {
    const f = Array.from({
        length: k
    }, ()=>Array(k).fill(0));
    let ans = 0;
    for (let x of nums){
        x %= k;
        for(let j = 0; j < k; ++j){
            const y = (j - x + k) % k;
            f[x][y] = f[y][x] + 1;
            ans = Math.max(ans, f[x][y]);
        }
    }
    return ans;
}
```

### Go

> 源码：[3202 Find the Maximum Length of Valid Subsequence II.go](./3202%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/description/

func maximumLength(nums []int, k int) (ans int) {
	f := make([][]int, k)
	for i := range f {
		f[i] = make([]int, k)
	}
	for _, x := range nums {
		x %= k
		for j := 0; j < k; j++ {
			y := (j - x + k) % k
			f[x][y] = f[y][x] + 1
			ans = max(ans, f[x][y])
		}
	}
	return
}
```

### Rust

> 源码：[3202 Find the Maximum Length of Valid Subsequence II.rs](./3202%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/description/

impl Solution {
    pub fn maximum_length(nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let mut f = vec![vec![0; k]; k];
        let mut ans = 0;
        for x in nums {
            let x = (x % k as i32) as usize;
            for j in 0..k {
                let y = (j + k - x) % k;
                f[x][y] = f[y][x] + 1;
                ans = ans.max(f[x][y]);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3202](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-ii/description/) · [LeetCode #3202](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/description/)。
