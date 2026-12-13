# [3524. 求出数组的 X 值 I (Find X Value of Array I)](https://leetcode.cn/problems/find-x-value-of-array-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-x-value-of-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-x-value-of-array-i/description/) | 源码：[JavaScript](./3524%20Find%20X%20Value%20of%20Array%20I.js) · [Go](./3524%20Find%20X%20Value%20of%20Array%20I.go) · [Rust](./3524%20Find%20X%20Value%20of%20Array%20I.rs)

## 题目描述

<p>给你一个由&nbsp;<strong>正&nbsp;</strong>整数组成的数组 <code>nums</code>，以及一个&nbsp;<strong>正&nbsp;</strong>整数 <code>k</code>。</p>

<p>你可以对 <code>nums</code> 执行&nbsp;<strong>一次&nbsp;</strong>操作，该操作中可以移除任意&nbsp;<strong>不重叠&nbsp;</strong>的前缀和后缀，使得 <code>nums</code> 仍然&nbsp;<strong>非空&nbsp;</strong>。</p>

<p>你需要找出 <code>nums</code> 的&nbsp;<strong>x 值</strong>，即在执行操作后，剩余元素的&nbsp;<strong>乘积&nbsp;</strong>除以 <code>k</code> 后的&nbsp;<strong>余数</strong><em>&nbsp;</em>为 <code>x</code> 的操作数量。</p>

<p>返回一个大小为 <code>k</code> 的数组 <code>result</code>，其中 <code>result[x]</code> 表示对于 <code>0 &lt;= x &lt;= k - 1</code>，<code>nums</code> 的&nbsp;<strong>x 值</strong>。</p>

<p>数组的&nbsp;<strong>前缀&nbsp;</strong>指从数组起始位置开始到数组中任意位置的一段连续子数组。</p>

<p>数组的&nbsp;<strong>后缀&nbsp;</strong>是指从数组中任意位置开始到数组末尾的一段连续子数组。</p>

<p><strong>子数组&nbsp;</strong>是数组中一段连续的元素序列。</p>

<p><strong>注意</strong>，在操作中选择的前缀和后缀可以是&nbsp;<strong>空的&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[9,2,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>x = 0</code>，可行的操作包括所有不会移除 <code>nums[2] == 3</code> 的前后缀移除方式。</li>
	<li>对于 <code>x = 1</code>，可行操作包括：
	<ul>
		<li>移除空前缀和后缀 <code>[2, 3, 4, 5]</code>，<code>nums</code> 变为 <code>[1]</code>。</li>
		<li>移除前缀 <code>[1, 2, 3]</code> 和后缀 <code>[5]</code>，<code>nums</code> 变为 <code>[4]</code>。</li>
	</ul>
	</li>
	<li>对于 <code>x = 2</code>，可行操作包括：
	<ul>
		<li>移除空前缀和后缀 <code>[3, 4, 5]</code>，<code>nums</code> 变为 <code>[1, 2]</code>。</li>
		<li>移除前缀 <code>[1]</code> 和后缀 <code>[3, 4, 5]</code>，<code>nums</code> 变为 <code>[2]</code>。</li>
		<li>移除前缀 <code>[1, 2, 3]</code> 和空后缀，<code>nums</code> 变为 <code>[4, 5]</code>。</li>
		<li>移除前缀 <code>[1, 2, 3, 4]</code> 和空后缀，<code>nums</code> 变为 <code>[5]</code>。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,4,8,16,32], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">[18,1,2,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>x = 0</code>，唯一&nbsp;<strong>不&nbsp;</strong>得到 <code>x = 0</code> 的操作有：
	<ul>
		<li>移除空前缀和后缀 <code>[4, 8, 16, 32]</code>，<code>nums</code> 变为 <code>[1, 2]</code>。</li>
		<li>移除空前缀和后缀 <code>[2, 4, 8, 16, 32]</code>，<code>nums</code> 变为 <code>[1]</code>。</li>
		<li>移除前缀 <code>[1]</code> 和后缀 <code>[4, 8, 16, 32]</code>，<code>nums</code> 变为 <code>[2]</code>。</li>
	</ul>
	</li>
	<li>对于 <code>x = 1</code>，唯一的操作是：
	<ul>
		<li>移除空前缀和后缀 <code>[2, 4, 8, 16, 32]</code>，<code>nums</code> 变为 <code>[1]</code>。</li>
	</ul>
	</li>
	<li>对于 <code>x = 2</code>，可行操作包括：
	<ul>
		<li>移除空前缀和后缀 <code>[4, 8, 16, 32]</code>，<code>nums</code> 变为 <code>[1, 2]</code>。</li>
		<li>移除前缀 <code>[1]</code> 和后缀 <code>[4, 8, 16, 32]</code>，<code>nums</code> 变为 <code>[2]</code>。</li>
	</ul>
	</li>
	<li>对于 <code>x = 3</code>，没有可行的操作。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,2,1,1], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[9,6]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 5</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 去掉前缀与后缀后剩下一段子数组，问乘积模 $k$ 等于各余数的子数组个数。 $n \le 10^5$ 而 $k \le 5$，应对余数做 DP 而非枚举子数组。
>
> 令 $f[i][r]$ 为以 $i$ 结尾、乘积模 $k$ 为 $r$ 的个数，由 $f[i-1]$ 乘上 $\textit{nums}[i]$ 转移，并加上只含 $\textit{nums}[i]$ 的新段。按余数累加即得 $\textit{result}$。

去掉任意不重叠前缀与后缀后，剩余部分是一段非空子数组。问题转化为：统计乘积模 $k$ 等于 $0, 1, \ldots, k-1$ 的子数组个数。

设 $f[r]$ 表示当前枚举位置上，以该位置结尾、乘积模 $k$ 为 $r$ 的子数组个数。从左到右扫描 $x = \textit{nums}[i]$，用数组 $g$ 承接以 $i$ 结尾的新状态：将每个 $f[r]$ 转移到 $g[(r \times x) \bmod k]$，再把只含 $x$ 的子数组计入 $g[x \bmod k]$。把 $g$ 累加进答案后令 $f \leftarrow g$。

时间复杂度 $O(nk)$，空间复杂度 $O(k)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Removing a prefix and a suffix leaves one subarray; we need how many have product $\equiv x \pmod k$. $n \le 10^5$ and $k \le 5$, so DP on remainders replaces enumeration.
>
> Let $f[i][r]$ be the number of subarrays ending at $i$ whose product is $r$ modulo $k$. Transfer from $f[i-1]$ by multiplying $\textit{nums}[i]$, and start a new subarray at $i$. Summing by remainder fills $\textit{result}$.

After removing any non-overlapping prefix and suffix, the remainder is a non-empty subarray. The task is to count subarrays whose product modulo $k$ equals $0, 1, \ldots, k-1$.

Let $f[r]$ be the number of subarrays ending at the current index whose product is $r$ modulo $k$. Scan $x = \textit{nums}[i]$ from left to right and use $g$ for the new ending-at-$i$ state: move each $f[r]$ to $g[(r \times x) \bmod k]$, then add the singleton subarray $[x]$ into $g[x \bmod k]$. Add $g$ into the answer and set $f \leftarrow g$.

The time complexity is $O(nk)$, and the space complexity is $O(k)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与模数 k"]) --> A["初始化余数频次数组 f 与答案 ans"]
    A --> B["遍历元素 x 并新建数组 g"]
    B --> C["转移 f[r] 至 g[(r × x) mod k]"]
    C --> D["计入单元素子数组 g[x mod k] 加 1"]
    D --> E["将 g 累加至 ans 并令 f = g"]
    E --> Z(["返回各余数子数组计数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3524 Find X Value of Array I.js](./3524%20Find%20X%20Value%20of%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-x-value-of-array-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function resultArray(nums, k) {
    const ans = Array(k).fill(0);
    let f = Array(k).fill(0);
    for (const x of nums){
        const g = Array(k).fill(0);
        for(let r = 0; r < k; ++r){
            g[r * x % k] += f[r];
        }
        g[x % k] += 1;
        for(let r = 0; r < k; ++r){
            ans[r] += g[r];
        }
        f = g;
    }
    return ans;
}
```

### Go

> 源码：[3524 Find X Value of Array I.go](./3524%20Find%20X%20Value%20of%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-x-value-of-array-i/description/

func resultArray(nums []int, k int) []int64 {
	ans := make([]int64, k)
	f := make([]int64, k)
	for _, x := range nums {
		g := make([]int64, k)
		for r, cnt := range f {
			g[r*x%k] += cnt
		}
		g[x%k]++
		for r, cnt := range g {
			ans[r] += cnt
		}
		f = g
	}
	return ans
}
```

### Rust

> 源码：[3524 Find X Value of Array I.rs](./3524%20Find%20X%20Value%20of%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-x-value-of-array-i/description/

impl Solution {
    pub fn result_array(nums: Vec<i32>, k: i32) -> Vec<i64> {
        let ku = k as usize;
        let mut ans = vec![0i64; ku];
        let mut f = vec![0i64; ku];
        for x in nums {
            let xm = x.rem_euclid(k) as usize;
            let mut g = vec![0i64; ku];
            for r in 0..ku {
                g[r * xm % ku] += f[r];
            }
            g[xm] += 1;
            for r in 0..ku {
                ans[r] += g[r];
            }
            f = g;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3524](https://leetcode.cn/problems/find-x-value-of-array-i/description/) · [LeetCode #3524](https://leetcode.com/problems/find-x-value-of-array-i/description/)。
