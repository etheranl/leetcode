# [4041. 构造子集和的最少操作次数 II (Minimum Operations to Form Subset Sum II)](https://leetcode.cn/problems/minimum-operations-to-form-subset-sum-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-form-subset-sum-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/description/) | 源码：[JavaScript](./4041%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20II.js) · [Go](./4041%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20II.go) · [Rust](./4041%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>sum</code>。</p>

<p>一次&nbsp;<strong>操作</strong>&nbsp;中，选择一个当前值为 <code>x</code> 的元素，并将其替换为 <code>2 * x</code> 或 <code>floor(x / 2)</code>。</p>

<p>对于每个元素，<strong>乘法</strong>&nbsp;操作和<strong>&nbsp;除法</strong>&nbsp;操作可以按照任意顺序执行。</p>

<p>返回所需的&nbsp;<strong>最少</strong>&nbsp;操作次数，使得操作后的数组中存在一个&nbsp;<strong>子集</strong>，其元素之和<strong>&nbsp;恰好</strong>&nbsp;等于 <code>sum</code>。如果无法做到，则返回 <code>-1</code>。</p>

<p>数组的<strong>子集</strong>是从数组中选择若干个元素得到的集合，也可以不选择任何元素。</p>

<p><code>floor()</code> 函数返回除法结果的整数部分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,2], sum = 13</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[0] = 10</code> 除以 2 一次：<code>10 → 5</code>，需要 1 次操作。</li>
	<li>将 <code>nums[1] = 2</code> 连续乘以 2 两次：<code>2 → 4 → 8</code>，需要 2 次操作。</li>
	<li>执行这些操作后，<code>nums = [5, 8]</code>。子集 <code>{5, 8}</code> 的元素和为 13，总共使用了 3 次操作。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,3], sum = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>通过 2 次操作将 <code>nums[1] = 3</code> 变为 2：
	<ul>
		<li>先将 <code>nums[1]</code> 除以 2，得到 1。</li>
		<li>再将 <code>nums[1] = 1</code> 乘以 2，得到 2。</li>
	</ul>
	</li>
	<li>执行这些操作后，<code>nums = [6, 2]</code>。子集 <code>{6, 2}</code> 的元素和为 8，总共使用了 2 次操作。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2], sum = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>不存在任何操作序列，能够使 <code>nums</code> 的某个子集的元素和等于 7，因此答案为 <code>-1</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 500</code></li>
	<li><code>1 &lt;= sum &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：0-1 背包

> **思考**
>
> 与上一题不同，乘除可以按任意顺序执行。出现在除法之前的乘法可以与之抵消，任何序列都能化成先除 $i$ 次再乘 $j$ 次，元素变为 $\lfloor x/2^i\rfloor\times 2^j$，代价为 $i+j$。
>
> 问题仍是恰好装满 $\textit{sum}$ 的 $0$-$1$ 背包，只是每个元素的取值枚举多了一维。容量倒序更新，保证每个元素至多选一种 $(i,j)$。
>
> 若 $f[\textit{sum}]$ 仍为无穷则返回 $-1$。

与上一题不同，本题的乘法和除法可以按任意顺序执行。注意到「先乘 2 再除以 2」是恒等操作，即 $\lfloor 2x / 2 \rfloor = x$，所以任何一次出现在除法之前的乘法都可以和它抵消，白白浪费两次操作。反复消去后，任意操作序列都能化归为「先除 $i$ 次，再乘 $j$ 次」，即元素 $x$ 能变成 $\lfloor x / 2^i \rfloor \times 2^j$，代价为 $i + j$。

于是问题变成一个 0-1 背包：每个元素最多贡献一个「取值 - 代价」二元组，求恰好装满容量 $\textit{sum}$ 的最小代价。

我们定义 $f[w]$ 表示子集和恰好为 $w$ 时所需的最少操作次数，初始时 $f[0] = 0$，其余为 $+\infty$。依次枚举每个元素 $x$，容量 $w$ 从大到小遍历，再枚举除法次数 $i$ 与乘法次数 $j$，得到取值 $y = \lfloor x / 2^i \rfloor \times 2^j$，若 $y \leq w$，则用 $f[w - y] + i + j$ 更新 $f[w]$。最后若 $f[\textit{sum}]$ 仍为 $+\infty$，说明无解，返回 $-1$，否则返回 $f[\textit{sum}]$。

时间复杂度 $O(n \times S \log M \log S)$，空间复杂度 $O(S)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和最大值，而 $S$ 是给定的 $\textit{sum}$。

## Solution Explanation (English)

### Solution 1: 0-1 Knapsack

> **Thinking**
>
> Unlike the previous problem, multiplies and divides may be interleaved. A multiply that happens before a divide cancels, so every sequence reduces to $i$ divides followed by $j$ multiplies: the value is $\lfloor x/2^i\rfloor\times 2^j$ at cost $i+j$.
>
> We still fill capacity $\textit{sum}$ with a $0$-$1$ knapsack, now enumerating an extra dimension per element. Backward updates keep at most one pair $(i,j)$ per element.
>
> If $f[\textit{sum}]$ stays infinite the answer is $-1$.

Unlike the previous problem, multiplications and divisions may be interleaved in any order. Notice that a multiplication immediately followed by a division is a no-op, since $\lfloor 2x / 2 \rfloor = x$, so any multiplication that happens before a division can be cancelled against it, wasting two operations. After repeatedly cancelling such pairs, every sequence reduces to "divide $i$ times, then multiply $j$ times", which turns $x$ into $\lfloor x / 2^i \rfloor \times 2^j$ at a cost of $i + j$ operations.

This turns the problem into a 0-1 knapsack: every element contributes at most one (value, cost) pair, and we want the minimum cost to fill a capacity of exactly $\textit{sum}$.

We define $f[w]$ as the minimum number of operations needed for a subset to sum to exactly $w$, with $f[0] = 0$ and all other entries set to $+\infty$. For each element $x$, we iterate the capacity $w$ from large to small, enumerate the number of divisions $i$ and multiplications $j$ to get the value $y = \lfloor x / 2^i \rfloor \times 2^j$, and update $f[w]$ with $f[w - y] + i + j$ whenever $y \leq w$. If $f[\textit{sum}]$ is still $+\infty$ at the end, no valid sequence of operations exists and we return $-1$; otherwise we return $f[\textit{sum}]$.

The time complexity is $O(n \times S \log M \log S)$, and the space complexity is $O(S)$, where $n$ and $M$ are the length and the maximum value of the array $\textit{nums}$, and $S$ is the given $\textit{sum}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标和 sum"]) --> A["初始化 0-1 背包 f[0]=0, 其余为 INF"]
    A --> B["遍历元素 x, 容量 w 从 sum 倒序枚举"]
    B --> C["枚举先除 i 次再乘 j 次得新值 y 与代价 i+j"]
    C --> D["转移更新 f[w] = min(f[w], f[w-y] + i + j)"]
    D --> E{"是否处理完所有元素?"}
    E -->|"否"| B
    E -->|"是"| Z(["检查 f[sum] 是否有限并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4041 Minimum Operations to Form Subset Sum II.js](./4041%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} sum
 * @return {number}
 */
function minOperations(nums, sum) {
    const inf = 1e9;
    const f = Array(sum + 1).fill(inf);
    f[0] = 0;
    for (const x of nums){
        for(let w = sum; w >= 0; --w){
            for(let i = 0, y = x; y <= w; ++i, y *= 2){
                f[w] = Math.min(f[w], f[w - y] + i);
            }
            for(let i = 1, y = Math.floor(x / 2); y > 0; ++i, y = Math.floor(y / 2)){
                for(let j = 0, z = y; z <= w; ++j, z *= 2){
                    f[w] = Math.min(f[w], f[w - z] + i + j);
                }
            }
        }
    }
    return f[sum] === inf ? -1 : f[sum];
}
```

### Go

> 源码：[4041 Minimum Operations to Form Subset Sum II.go](./4041%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/description/

func minOperations(nums []int, sum int) int {
	const inf = int(1e9)

	f := make([]int, sum+1)
	for i := range f {
		f[i] = inf
	}
	f[0] = 0

	for _, x := range nums {
		for w := sum; w >= 0; w-- {
			for i, y := 0, x; y <= w; i, y = i+1, y*2 {
				f[w] = min(f[w], f[w-y]+i)
			}

			for i, y := 1, x/2; y > 0; i, y = i+1, y/2 {
				for j, z := 0, y; z <= w; j, z = j+1, z*2 {
					f[w] = min(f[w], f[w-z]+i+j)
				}
			}
		}
	}

	if f[sum] == inf {
		return -1
	}
	return f[sum]
}
```

### Rust

> 源码：[4041 Minimum Operations to Form Subset Sum II.rs](./4041%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, sum: i32) -> i32 {
        const INF: i32 = 1_000_000_000;
        let sum = sum as usize;
        let mut f = vec![INF; sum + 1];
        f[0] = 0;

        for x in nums {
            let x = x as i64;
            for w in (0..=sum).rev() {
                let wi = w as i64;
                let mut i = 0;
                let mut y = x;
                while y <= wi {
                    f[w] = f[w].min(f[w - y as usize] + i);
                    i += 1;
                    y *= 2;
                }

                let mut i = 1;
                let mut y = x / 2;
                while y > 0 {
                    let mut j = 0;
                    let mut z = y;
                    while z <= wi {
                        f[w] = f[w].min(f[w - z as usize] + i + j);
                        j += 1;
                        z *= 2;
                    }
                    i += 1;
                    y /= 2;
                }
            }
        }

        if f[sum] >= INF {
            -1
        } else {
            f[sum]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4041](https://leetcode.cn/problems/minimum-operations-to-form-subset-sum-ii/description/) · [LeetCode #4041](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/description/)。
