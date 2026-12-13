# [3891. 最大化特殊下标数目的最少增加次数 (Minimum Increase to Maximize Special Indices)](https://leetcode.cn/problems/minimum-increase-to-maximize-special-indices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-increase-to-maximize-special-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/description/) | 源码：[JavaScript](./3891%20Minimum%20Increase%20to%20Maximize%20Special%20Indices.js) · [Go](./3891%20Minimum%20Increase%20to%20Maximize%20Special%20Indices.go) · [Rust](./3891%20Minimum%20Increase%20to%20Maximize%20Special%20Indices.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>如果 <code>nums[i] &gt; nums[i - 1]</code> 且 <code>nums[i] &gt; nums[i + 1]</code>，则下标 <code>i</code> (<code>0 &lt; i &lt; n - 1</code>) 是&nbsp;<strong>特殊的&nbsp;</strong>。</p>

<p>你可以执行操作，选择&nbsp;<strong>任意&nbsp;</strong>下标 <code>i</code> 并将 <code>nums[i]</code> <strong>增加</strong> 1。</p>

<p>你的目标是：</p>

<ul>
	<li><strong>最大化&nbsp;</strong><strong>特殊&nbsp;</strong>下标的数量。</li>
	<li><strong>最小化&nbsp;</strong>达到该&nbsp;<strong>最大值&nbsp;</strong>所需的总&nbsp;<strong>操作&nbsp;</strong>数。</li>
</ul>

<p>返回所需的&nbsp;<strong>最小&nbsp;</strong>总操作数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 <code>nums = [1, 2, 2]</code> 开始。</li>
	<li>将 <code>nums[1]</code> 增加 1，数组变为 <code>[1, 3, 2]</code>。</li>
	<li>最终数组是 <code>[1, 3, 2]</code>，有 1 个特殊的下标，这是可达到的最大值。</li>
	<li>不可能用更少的操作达到这个数量的特殊的下标。因此，答案是 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 <code>nums = [2, 1, 1, 3]</code> 开始。</li>
	<li>在下标 1 处执行 2 次操作，数组变为 <code>[2, 3, 1, 3]</code>。</li>
	<li>最终数组是 <code>[2, 3, 1, 3]</code>，有 1 个特殊的下标，这是可达到的最大值。因此，答案是 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,2,1,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong>​​​​​​​​​​​​​​</p>

<ul>
	<li>从 <code>nums = [5, 2, 1, 4, 3]</code> 开始。</li>
	<li>在下标 1 处执行 4 次操作，数组变为 <code>[5, 6, 1, 4, 3]</code>。</li>
	<li>最终数组是 <code>[5, 6, 1, 4, 3]</code>，有 2 个特殊的下标，这是可达到的最大值。因此，答案是 4。​​​​​​​</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 特殊下标为严格峰。只能 $+1$，先最大化峰数再最小化总增量。 $n \le 10^5$。
>
> 峰不能相邻。奇数长数组可占满所有奇数下标；偶数长则必须在 $[1,n-2]$ 中跳过一处。
>
> 把下标 $i$ 抬到大于左右邻的代价为 $\max(0,\max(\textit{nums}[i-1],\textit{nums}[i+1])+1-\textit{nums}[i])$。记忆化搜索 $\textit{dfs}(i,j)$：从 $i$ 起还可跳过 $j$ 次。
>
> 选择抬高则跳到 $i+2$；若仍有跳过额度则可改走 $i+1$ 并耗尽额度。起点为 $1$，初值 $j=n\bmod 2$ 的反。

我们注意到，如果数组长度为奇数，那么将所有奇数下标的元素增加到比相邻元素都大 1 就可以得到最大数量的特殊下标；如果数组长度为偶数，那么将下标范围为 $[1, n - 2]$ 中的下标，跳过其中一个，剩余的元素，按隔一个元素选择一个的方式增加到比相邻元素都大 1 就可以得到最大数量的特殊下标。

因此，我们设计一个函数 $\textit{dfs}(i, j)$，表示从下标 $i$ 开始，跳过 $j$ 个元素，得到的最大数量的特殊下标所需的最少操作数。对于每个下标 $i$，我们可以选择将其增加到比相邻元素都大 1，或者跳过它。我们使用记忆化搜索来避免重复计算。

函数 $\textit{dfs}(i, j)$ 的实现如下：

- 如果 $i \geq n - 1$，返回 0。
- 计算将 $\textit{nums}[i]$ 增加到比相邻元素都大 1 所需的操作数，记为 $\textit{cost}$。
- 计算选择将 $\textit{nums}[i]$ 增加到比相邻元素都大 1 的总操作数 $\textit{cost} + \textit{dfs}(i + 2, j)$。
- 如果 $j > 0$，计算选择跳过 $\textit{nums}[i]$ 的总操作数 $\textit{dfs}(i + 1, 0)$，并更新 $\textit{ans}$ 为两者的较小值。

最后，返回 $\textit{dfs}(1, (n \bmod 2) \oplus 1)$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> A special index is a strict peak. We may only add $1$, first maximizing the number of peaks then minimizing the total added. $n \le 10^5$.
>
> Peaks cannot be adjacent. An odd-length array can take every odd index; an even-length array must skip one index in $[1,n-2]$.
>
> Raising $i$ above both neighbors costs $\max(0,\max(\textit{nums}[i-1],\textit{nums}[i+1])+1-\textit{nums}[i])$. Memoized $\textit{dfs}(i,j)$ starts at $i$ with $j$ skips left.
>
> Raising jumps to $i+2$; a remaining skip may instead go to $i+1$ and spend it. The search starts at $1$ with $j$ opposite $n \bmod 2$.

We observe that if the array length is odd, then increasing all elements at odd indices so that each is $1$ greater than both adjacent elements yields the maximum possible number of special indices. If the array length is even, then among indices in the range $[1, n - 2]$, we skip exactly one index, and for the remaining indices, increase every other element so that each is $1$ greater than both adjacent elements; this also yields the maximum possible number of special indices.

Therefore, we design a function $\textit{dfs}(i, j)$, which represents the minimum number of operations needed to obtain the maximum number of special indices starting from index $i$, with $j$ remaining skips. For each index $i$, we can either increase it so that it is $1$ greater than both neighbors, or skip it. We use memoized search to avoid repeated computation.

The implementation of $\textit{dfs}(i, j)$ is as follows:

- If $i \geq n - 1$, return $0$.
- Compute the number of operations required to increase $\textit{nums}[i]$ so that it is $1$ greater than both adjacent elements, denoted as $\textit{cost}$.
- Compute the total cost for choosing to increase $\textit{nums}[i]$: $\textit{cost} + \textit{dfs}(i + 2, j)$.
- If $j > 0$, compute the total cost for choosing to skip $\textit{nums}[i]$: $\textit{dfs}(i + 1, 0)$, and update $\textit{ans}$ to the smaller of the two.

Finally, return $\textit{dfs}(1, (n \bmod 2) \oplus 1)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["允许跳过次数 j = (n + 1) mod 2 (奇数长 0 次，偶数长 1 次)"]
    A --> B["记忆化搜索 dfs(i, j): 计算把下标 i 抬为峰的代价 cost"]
    B --> C["选择将 i 变为峰: 转移到 dfs(i + 2, j) + cost"]
    C --> D{"仍可跳过一次 (j 大于 0)?"}
    D -->|"是"| E["与跳过当前位置 dfs(i + 1, j - 1) 取最小值"]
    D -->|"否"| F["仅取变峰方案"]
    E --> Z(["返回 dfs(1, j)"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3891 Minimum Increase to Maximize Special Indices.js](./3891%20Minimum%20Increase%20to%20Maximize%20Special%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minIncrease(nums) {
    const n = nums.length;
    const f = Array.from({
        length: n
    }, ()=>Array(2).fill(-1));
    const dfs = (i, j)=>{
        if (i >= n - 1) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        const cost = Math.max(0, Math.max(nums[i - 1], nums[i + 1]) + 1 - nums[i]);
        let ans = cost + dfs(i + 2, j);
        if (j > 0) {
            ans = Math.min(ans, dfs(i + 1, 0));
        }
        f[i][j] = ans;
        return ans;
    };
    return dfs(1, n & 1 ^ 1);
}
```

### Go

> 源码：[3891 Minimum Increase to Maximize Special Indices.go](./3891%20Minimum%20Increase%20to%20Maximize%20Special%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/description/

func minIncrease(nums []int) int64 {
	n := len(nums)

	f := make([][]int64, n)
	for i := range f {
		f[i] = []int64{-1, -1}
	}

	var dfs func(i, j int) int64
	dfs = func(i, j int) int64 {
		if i >= n-1 {
			return 0
		}
		if f[i][j] != -1 {
			return f[i][j]
		}

		cost := max(0, max(nums[i-1], nums[i+1])+1-nums[i])
		ans := int64(cost) + dfs(i+2, j)

		if j > 0 {
			if t := dfs(i+1, 0); t < ans {
				ans = t
			}
		}

		f[i][j] = ans
		return ans
	}

	return dfs(1, (n&1)^1)
}
```

### Rust

> 源码：[3891 Minimum Increase to Maximize Special Indices.rs](./3891%20Minimum%20Increase%20to%20Maximize%20Special%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/description/

impl Solution {
    pub fn min_increase(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        if n < 3 {
            return 0;
        }
        let mut dp = vec![[0_i64; 2]; n + 1];
        for i in (1..n - 1).rev() {
            let cost = 0_i64.max((nums[i - 1].max(nums[i + 1]) as i64) + 1 - nums[i] as i64);
            dp[i][0] = cost + dp[i + 2][0];
            dp[i][1] = (cost + dp[i + 2][1]).min(dp[i + 1][0]);
        }
        dp[1][(n & 1) ^ 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3891](https://leetcode.cn/problems/minimum-increase-to-maximize-special-indices/description/) · [LeetCode #3891](https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/description/)。
