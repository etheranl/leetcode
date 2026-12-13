# [3201. 找出有效子序列的最大长度 I (Find the Maximum Length of Valid Subsequence I)](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/description/) | 源码：[JavaScript](./3201%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20I.js) · [Go](./3201%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20I.go) · [Rust](./3201%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p><code>nums</code> 的子序列 <code>sub</code> 的长度为 <code>x</code> ，如果其满足以下条件，则称其为 <strong>有效子序列</strong>：</p>

<ul>
	<li><code>(sub[0] + sub[1]) % 2 == (sub[1] + sub[2]) % 2 == ... == (sub[x - 2] + sub[x - 1]) % 2</code></li>
</ul>

<p>返回 <code>nums</code> 的 <strong>最长的有效子序列</strong> 的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>最长的有效子序列是 <code>[1, 2, 3, 4]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,1,2,1,2]</span></p>

<p><strong>输出：</strong> 6</p>

<p><strong>解释：</strong></p>

<p>最长的有效子序列是 <code>[1, 2, 1, 2, 1, 2]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最长的有效子序列是 <code>[1, 3]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 子序列的合法条件只约束相邻两项之和对 $k$ 取模相等。本题 $k=2$，而 $n\le 2\times 10^5$，若枚举子序列或对每个位置再扫一遍前驱，则无法在时限内完成。
>
> 由 $(a+b)\equiv(b+c)\pmod 2$ 可得 $a\equiv c\pmod 2$，即奇数位残量相同、偶数位残量相同。合法序列的形态因此被最后两项的残量对 $(x,y)$ 完全刻画。为此维护 $f[x][y]$：以残量 $x$ 结尾、倒数第二项残量为 $y$ 的最长长度。扫到 $x$ 时枚举目标和 $j$，由 $y=(j-x)\bmod 2$ 从 $f[y][x]$ 转移，一次线性扫描即可。

我们令 $k = 2$。

根据题目描述，我们可以得知，对于子序列 $a_1, a_2, a_3, \cdots, a_x$，如果满足 $(a_1 + a_2) \bmod k = (a_2 + a_3) \bmod k$。那么 $a_1 \bmod k = a_3 \bmod k$。也即是说，所有奇数项元素对 $k$ 取模的结果相同，所有偶数项元素对 $k$ 取模的结果相同。

我们可以使用动态规划的方法解决这个问题。定义状态 $f[x][y]$ 表示最后一项对 $k$ 取模为 $x$，倒数第二项对 $k$ 取模为 $y$ 的最长有效子序列的长度。初始时 $f[x][y] = 0$。

遍历数组 $\textit{nums}$，对于每一个数 $x$，我们得到 $x = x \bmod k$。然后我们可以枚举序列连续两个数对 $j$ 取模结果相同，其中 $j \in [0, k)$。那么 $x$ 的前一个数对 $k$ 取模结果为 $y = (j - x + k) \bmod k$。此时 $f[x][y] = f[y][x] + 1$。

答案为所有 $f[x][y]$ 中的最大值。

时间复杂度 $O(nk)$，空间复杂度 $O(k^2)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $k=2$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Validity only constrains consecutive pair-sums modulo $k$. Here $k=2$ and $n\le 2\times 10^5$, so enumerating subsequences or rescanning every predecessor is too slow.
>
> $(a+b)\equiv(b+c)\pmod 2$ implies $a\equiv c\pmod 2$: odd positions share one residue and even positions share another. The shape of a valid sequence is therefore captured by the last two residues $(x,y)$. Maintain $f[x][y]$ as the longest length ending with residue $x$ after a previous residue $y$. On each $x$, enumerate the target pair-sum $j$, recover $y=(j-x)\bmod 2$, and transfer from $f[y][x]$. One linear pass suffices.

We set $k = 2$.

Based on the problem description, we know that for a subsequence $a_1, a_2, a_3, \cdots, a_x$, if it satisfies $(a_1 + a_2) \bmod k = (a_2 + a_3) \bmod k$. Then $a_1 \bmod k = a_3 \bmod k$. This means that the result of taking modulo $k$ for all odd-indexed elements is the same, and the result for all even-indexed elements is the same as well.

We can solve this problem using dynamic programming. Define the state $f[x][y]$ as the length of the longest valid subsequence where the last element modulo $k$ equals $x$, and the second to last element modulo $k$ equals $y$. Initially, $f[x][y] = 0$.

Iterate through the array $\textit{nums}$, and for each number $x$, we get $x = x \bmod k$. Then, we can enumerate the sequences where two consecutive numbers modulo $j$ yield the same result, where $j \in [0, k)$. Thus, the previous number modulo $k$ would be $y = (j - x + k) \bmod k$. At this point, $f[x][y] = f[y][x] + 1$.

The answer is the maximum value among all $f[x][y]$.

The time complexity is $O(nk)$, and the space complexity is $O(k^2)$, where $n$ is the length of the array $\textit{nums}$, and $k=2$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, 模数 k = 2"]) --> A["初始化 2x2 状态表 f 记录最后两项余数长度"]
    A --> B["遍历 x 并取模 x %= 2"]
    B --> C["枚举目标和余数 j ∈ {0, 1}"]
    C --> D["计算前驱余数 y = (j - x + 2) % 2"]
    D --> E["状态转移 f[x][y] = f[y][x] + 1 并更新 ans"]
    E --> B
    B --> Z(["返回最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3201 Find the Maximum Length of Valid Subsequence I.js](./3201%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumLength(nums) {
    const k = 2;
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

> 源码：[3201 Find the Maximum Length of Valid Subsequence I.go](./3201%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/description/

func maximumLength(nums []int) (ans int) {
	k := 2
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

> 源码：[3201 Find the Maximum Length of Valid Subsequence I.rs](./3201%20Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/description/

impl Solution {
    pub fn maximum_length(nums: Vec<i32>) -> i32 {
        let mut f = [[0; 2]; 2];
        let mut ans = 0;
        for x in nums {
            let x = (x % 2) as usize;
            for j in 0..2 {
                let y = ((j + 2 - x) % 2) as usize;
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
- 题目来源：[力扣中文 #3201](https://leetcode.cn/problems/find-the-maximum-length-of-valid-subsequence-i/description/) · [LeetCode #3201](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/description/)。
