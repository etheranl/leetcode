# [2547. 拆分数组的最小代价 (Minimum Cost to Split an Array)](https://leetcode.cn/problems/minimum-cost-to-split-an-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-split-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-split-an-array/description/) | 源码：[JavaScript](./2547%20Minimum%20Cost%20to%20Split%20an%20Array.js) · [Go](./2547%20Minimum%20Cost%20to%20Split%20an%20Array.go) · [Rust](./2547%20Minimum%20Cost%20to%20Split%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>将数组拆分成一些非空子数组。拆分的 <strong>代价</strong> 是每个子数组中的 <strong>重要性</strong> 之和。</p>

<p>令 <code>trimmed(subarray)</code> 作为子数组的一个特征，其中所有仅出现一次的数字将会被移除。</p>

<ul>
	<li>例如，<code>trimmed([3,1,2,4,3,4]) = [3,4,3,4]</code> 。</li>
</ul>

<p>子数组的 <strong>重要性</strong> 定义为 <code>k + trimmed(subarray).length</code> 。</p>

<ul>
	<li>例如，如果一个子数组是 <code>[1,2,3,3,3,4,4]</code> ，<code>trimmed([1,2,3,3,3,4,4]) = [3,3,3,4,4]</code> 。这个子数组的重要性就是 <code>k + 5</code> 。</li>
</ul>

<p>找出并返回拆分 <code>nums</code> 的所有可行方案中的最小代价。</p>

<p><strong>子数组</strong> 是数组的一个连续 <strong>非空</strong> 元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,2,1,3,3], k = 2
<strong>输出：</strong>8
<strong>解释：</strong>将 nums 拆分成两个子数组：[1,2], [1,2,1,3,3]
[1,2] 的重要性是 2 + (0) = 2 。
[1,2,1,3,3] 的重要性是 2 + (2 + 2) = 6 。
拆分的代价是 2 + 6 = 8 ，可以证明这是所有可行的拆分方案中的最小代价。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,2,1], k = 2
<strong>输出：</strong>6
<strong>解释：</strong>将 nums 拆分成两个子数组：[1,2], [1,2,1] 。
[1,2] 的重要性是 2 + (0) = 2 。
[1,2,1] 的重要性是 2 + (2) = 4 。
拆分的代价是 2 + 4 = 6 ，可以证明这是所有可行的拆分方案中的最小代价。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,2,1], k = 5
<strong>输出：</strong>10
<strong>解释：</strong>将 nums 拆分成一个子数组：[1,2,1,2,1].
[1,2,1,2,1] 的重要性是 5 + (3 + 2) = 10 。
拆分的代价是 10 ，可以证明这是所有可行的拆分方案中的最小代价。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt; nums.length</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 把数组切成若干段，每段代价为 $k$ 加上其中出现超过一次的元素个数（即长度减去只出现一次的个数）。 $n\le 10^3$，枚举全部切法过多，但切点只有 $n$ 个。
>
> 令 $\textit{dfs}(i)$ 为从 $i$ 切到末尾的最小代价。枚举本段右端 $j$，用计数器维护“出现恰好一次”的个数 $\textit{one}$，本段代价为 $k+(j-i+1)-\textit{one}$，再加上 $\textit{dfs}(j+1)$。记忆化后状态 $O(n)$、转移 $O(n)$。

我们设计一个函数 $\textit{dfs}(i)$，表示从下标 $i$ 开始拆分的最小代价。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

- 如果 $i \ge n$，说明已经拆分到了数组末尾，此时返回 $0$。
- 否则，我们枚举子数组的末尾 $j$，过程中用一个数组或哈希表 `cnt` 统计子数组中每个数字出现的次数，用一个变量 $\textit{one}$ 统计子数组中出现次数为 $1$ 的数字的个数。那么子数组的重要性就是 $k + j - i + 1 - \textit{one}$，拆分的代价就是 $k + j - i + 1 - \textit{one} + \textit{dfs}(j + 1)$。我们枚举所有的 $j$，取其中的最小值作为 $\textit{dfs}(i)$ 的返回值。

过程中，我们可以使用记忆化搜索，即使用一个数组 $f$ 记忆化函数 $\textit{dfs}(i)$ 的返回值，避免重复计算。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Each piece costs $k$ plus the number of values that occur more than once (length minus the singleton count). $n\le 10^3$ makes listing partitions heavy, but there are only $n$ cut positions.
>
> Let $\textit{dfs}(i)$ be the minimum cost from $i$ to the end. Enumerate the piece end $j$, track how many values occur once, and add $k+(j-i+1)-\textit{one}$ to $\textit{dfs}(j+1)$. Memoization is $O(n)$ states and $O(n)$ transitions.

We design a function $\textit{dfs}(i)$, which represents the minimum cost of splitting from index $i$. So the answer is $\textit{dfs}(0)$.

The calculation process of the function $\textit{dfs}(i)$ is as follows:

If $i \ge n$, it means that the splitting has reached the end of the array, and $0$ is returned at this time.
Otherwise, we enumerate the end $j$ of the subarray. During the process, we use an array or hash table cnt to count the number of times each number appears in the subarray, and use a variable one to count the number of numbers in the subarray that appear once. So the importance of the subarray is $k + j - i + 1 - \textit{one}$, and the cost of splitting is $k + j - i + 1 - \textit{one} + \textit{dfs}(j + 1)$. We enumerate all $j$ and take the minimum value as the return value of $\textit{dfs}(i)$.
During the process, we can use memoization search, that is, use an array $f$ to memoize the return value of the function $\textit{dfs}(i)$ to avoid repeated calculations.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与固定代价 k"]) --> A["定义记忆化搜索 dfs(i) 求后缀最小代价"]
    A --> B{"下标 i 已到达末尾 n?"}
    B -->|"是"| Z1(["返回边界代价 0"])
    B -->|"否"| C["初始化频次数组与只出现一次的个数 one=0"]
    C --> D["枚举当前段右端 j，动态更新 one 值"]
    D --> E["算段代价 k + (j-i+1) - one + dfs(j+1)"]
    E --> F["取所有切分方案最小值并记忆化缓存"]
    F --> Z2(["返回 dfs(0) 为最小拆分代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2547 Minimum Cost to Split an Array.js](./2547%20Minimum%20Cost%20to%20Split%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-split-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minCost(nums, k) {
    const n = nums.length;
    const f = new Array(n).fill(0);
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i]) {
            return f[i];
        }
        const cnt = new Array(n).fill(0);
        let one = 0;
        let ans = 1 << 30;
        for(let j = i; j < n; ++j){
            const x = ++cnt[nums[j]];
            if (x == 1) {
                ++one;
            } else if (x == 2) {
                --one;
            }
            ans = Math.min(ans, k + j - i + 1 - one + dfs(j + 1));
        }
        f[i] = ans;
        return f[i];
    };
    return dfs(0);
}
```

### Go

> 源码：[2547 Minimum Cost to Split an Array.go](./2547%20Minimum%20Cost%20to%20Split%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-split-an-array/description/

func minCost(nums []int, k int) int {
	n := len(nums)
	f := make([]int, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if f[i] > 0 {
			return f[i]
		}
		ans, one := 1<<30, 0
		cnt := make([]int, n)
		for j := i; j < n; j++ {
			cnt[nums[j]]++
			x := cnt[nums[j]]
			if x == 1 {
				one++
			} else if x == 2 {
				one--
			}
			ans = min(ans, k+j-i+1-one+dfs(j+1))
		}
		f[i] = ans
		return ans
	}
	return dfs(0)
}
```

### Rust

> 源码：[2547 Minimum Cost to Split an Array.rs](./2547%20Minimum%20Cost%20to%20Split%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-split-an-array/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2547](https://leetcode.cn/problems/minimum-cost-to-split-an-array/description/) · [LeetCode #2547](https://leetcode.com/problems/minimum-cost-to-split-an-array/description/)。
