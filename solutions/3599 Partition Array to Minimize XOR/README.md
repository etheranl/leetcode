# [3599. 划分数组得到最小 XOR (Partition Array to Minimize XOR)](https://leetcode.cn/problems/partition-array-to-minimize-xor/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-to-minimize-xor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-to-minimize-xor/description/) | 源码：[JavaScript](./3599%20Partition%20Array%20to%20Minimize%20XOR.js) · [Go](./3599%20Partition%20Array%20to%20Minimize%20XOR.go) · [Rust](./3599%20Partition%20Array%20to%20Minimize%20XOR.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你的任务是将 <code>nums</code> 分成 <code>k</code> 个非空的&nbsp;<strong>子数组&nbsp;</strong>。对每个子数组，计算其所有元素的按位 <strong>XOR</strong> 值。</p>

<p>返回这 <code>k</code> 个子数组中 <strong>最大 XOR</strong> 的&nbsp;<strong>最小值&nbsp;</strong>。</p>
<strong>子数组</strong> 是数组中连续的&nbsp;<b>非空&nbsp;</b>元素序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>最优划分是 <code>[1]</code> 和 <code>[2, 3]</code>。</p>

<ul>
	<li>第一个子数组的 XOR 是 <code>1</code>。</li>
	<li>第二个子数组的 XOR 是 <code>2 XOR 3 = 1</code>。</li>
</ul>

<p>子数组中最大的 XOR 是 1，是最小可能值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,3,2], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最优划分是 <code>[2]</code>、<code>[3, 3]</code> 和 <code>[2]</code>。</p>

<ul>
	<li>第一个子数组的 XOR 是 <code>2</code>。</li>
	<li>第二个子数组的 XOR 是 <code>3 XOR 3 = 0</code>。</li>
	<li>第三个子数组的 XOR 是 <code>2</code>。</li>
</ul>

<p>子数组中最大的 XOR 是 2，是最小可能值。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,2,3,1], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>最优划分是 <code>[1, 1]</code> 和 <code>[2, 3, 1]</code>。</p>

<ul>
	<li>第一个子数组的 XOR 是 <code>1 XOR 1 = 0</code>。</li>
	<li>第二个子数组的 XOR 是 <code>2 XOR 3 XOR 1 = 0</code>。</li>
</ul>

<p>子数组中最大的 XOR 是 0，是最小可能值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 250</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 将数组分成恰好 $k$ 段，最小化各段 XOR 的最大值。 $n$ 与 $k$ 不大，可用 DP： $f[i][j]$ 表示前 $i$ 个数分成 $j$ 段时该最大值的最小可能。
>
> 前缀 XOR $g[i]$ 使子段 $[h+1,i]$ 的 XOR 为 $g[i]\oplus g[h]$。枚举上一段终点 $h$，取 $\max(f[h][j-1], g[i]\oplus g[h])$ 的最小。答案为 $f[n][k]$。

我们定义 $f[i][j]$ 表示将前 $i$ 个元素划分成 $j$ 个子数组的最大 XOR 的最小值。初始时 $f[0][0] = 0$，其余 $f[i][j] = +\infty$。

为了快速计算子数组的 XOR，我们可以使用前缀 XOR 数组 $g$，其中 $g[i]$ 表示前 $i$ 个元素的 XOR 值，那么对于子数组 $[h + 1...i]$（下标从 $1$ 开始），其 XOR 值为 $g[i] \oplus g[h]$。

接下来，我们在 $[1, n]$ 的范围内遍历 $i$，在 $[1, \min(i, k)]$ 的范围内遍历 $j$，并在 $[j - 1, i - 1]$ 的范围内遍历 $h$，其中 $h$ 表示上一个子数组的结束位置（下标从 $1$ 开始）。我们可以通过以下状态转移方程来更新 $f[i][j]$：

$$
f[i][j] = \min_{h \in [j - 1, i - 1]} \max(f[h][j - 1], g[i] \oplus g[h])
$$

最后，我们返回 $f[n][k]$，即将整个数组划分成 $k$ 个子数组的最大 XOR 的最小值。

时间复杂度 $O(n^2k)$，空间复杂度 $O(nk)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Split the array into exactly $k$ subarrays and minimize the maximum subarray XOR. $n$ and $k$ are modest, so $f[i][j]$ — the best max-XOR using the first $i$ values and $j$ parts — is feasible.
>
> Prefix XORs $g[i]$ evaluate a piece $[h+1,i]$ as $g[i]\oplus g[h]$. Enumerate the previous cut $h$ and take $\min_h \max(f[h][j-1], g[i]\oplus g[h])$. The answer is $f[n][k]$.

We define $f[i][j]$ as the minimum possible value of the maximum XOR among all ways to partition the first $i$ elements into $j$ subarrays. Initially, set $f[0][0] = 0$, and all other $f[i][j] = +\infty$.

To quickly compute the XOR of a subarray, we can use a prefix XOR array $g$, where $g[i]$ represents the XOR of the first $i$ elements. For the subarray $[h + 1...i]$ (with indices starting from $1$), its XOR value is $g[i] \oplus g[h]$.

Next, we iterate $i$ from $1$ to $n$, $j$ from $1$ to $\min(i, k)$, and $h$ from $j - 1$ to $i - 1$, where $h$ represents the end position of the previous subarray (indices starting from $1$). We update $f[i][j]$ using the following state transition equation:

$$
f[i][j] = \min_{h \in [j - 1, i - 1]} \max(f[h][j - 1], g[i] \oplus g[h])
$$

Finally, we return $f[n][k]$, which is the minimum possible value of the maximum XOR when partitioning the entire array into $k$ subarrays.

The time complexity is $O(n^2k)$, and the space complexity is $O(nk)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与段数 k"]) --> A["计算前缀异或数组 g[i]"]
    A --> B["定义 f[i][j] 为前 i 个数分 j 段的最小最大异或"]
    B --> C["遍历段数 j = 1..k 与右端点 i"]
    C --> D["枚举上一段终点 h 计算 max(f[h][j-1], g[i] ^ g[h])"]
    D --> E["取最小结果更新 f[i][j]"]
    E --> F{"全部状态转移完成?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3599 Partition Array to Minimize XOR.js](./3599%20Partition%20Array%20to%20Minimize%20XOR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-to-minimize-xor/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minXor(nums, k) {
    const n = nums.length;
    const g = Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        g[i] = g[i - 1] ^ nums[i - 1];
    }
    const inf = Number.MAX_SAFE_INTEGER;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(k + 1).fill(inf));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= Math.min(i, k); ++j){
            for(let h = j - 1; h < i; ++h){
                f[i][j] = Math.min(f[i][j], Math.max(f[h][j - 1], g[i] ^ g[h]));
            }
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[3599 Partition Array to Minimize XOR.go](./3599%20Partition%20Array%20to%20Minimize%20XOR.go)

```go
// @desc see:https://leetcode.com/problems/partition-array-to-minimize-xor/description/

func minXor(nums []int, k int) int {
	n := len(nums)
	g := make([]int, n+1)
	for i := 1; i <= n; i++ {
		g[i] = g[i-1] ^ nums[i-1]
	}

	const inf = math.MaxInt32
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	f[0][0] = 0

	for i := 1; i <= n; i++ {
		for j := 1; j <= min(i, k); j++ {
			for h := j - 1; h < i; h++ {
				f[i][j] = min(f[i][j], max(f[h][j-1], g[i]^g[h]))
			}
		}
	}

	return f[n][k]
}
```

### Rust

> 源码：[3599 Partition Array to Minimize XOR.rs](./3599%20Partition%20Array%20to%20Minimize%20XOR.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-array-to-minimize-xor/description/

impl Solution {
    pub fn min_xor(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let k = k as usize;
        let mut g = vec![0i32; n + 1];
        for i in 1..=n {
            g[i] = g[i - 1] ^ nums[i - 1];
        }

        let mut f = vec![vec![i32::MAX; k + 1]; n + 1];
        f[0][0] = 0;

        for i in 1..=n {
            for j in 1..=i.min(k) {
                for h in (j - 1)..i {
                    f[i][j] = f[i][j].min(f[h][j - 1].max(g[i] ^ g[h]));
                }
            }
        }

        f[n][k]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3599](https://leetcode.cn/problems/partition-array-to-minimize-xor/description/) · [LeetCode #3599](https://leetcode.com/problems/partition-array-to-minimize-xor/description/)。
