# [4040. 构造子集和的最少操作次数 I (Minimum Operations to Form Subset Sum I)](https://leetcode.cn/problems/minimum-operations-to-form-subset-sum-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-form-subset-sum-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/description/) | 源码：[JavaScript](./4040%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20I.js) · [Go](./4040%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20I.go) · [Rust](./4040%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>sum</code>。</p>

<p>一次<strong>&nbsp;操作&nbsp;</strong>中，选择一个当前值为 <code>x</code> 的元素，并将其替换为 <code>2 * x</code> 或 <code>floor(x / 2)</code>。</p>

<p>对于每个元素，对其执行的所有&nbsp;<strong>乘法&nbsp;</strong>操作都必须发生在任何&nbsp;<strong>除法&nbsp;</strong>操作之前。</p>

<p>返回所需的<strong>&nbsp;最少</strong>&nbsp;操作次数，使得操作后的数组中存在一个<strong>&nbsp;子集</strong>，其元素之和<strong>&nbsp;恰好&nbsp;</strong>等于 <code>sum</code>。如果无法做到，则返回 <code>-1</code>。</p>

<p>数组的<strong>&nbsp;子集&nbsp;</strong>是从数组中选择若干个元素得到的集合，也可以不选择任何元素。</p>

<p><code>floor()</code> 函数返回除法结果的整数部分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,6,10], sum = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[0] = 5</code> 连续除以 2 两次：<code>5 → 2 → 1</code>，需要 2 次操作。</li>
	<li>将 <code>nums[1] = 6</code> 除以 2 一次：<code>6 → 3</code>，需要 1 次操作。</li>
	<li>执行这些操作后，<code>nums = [1, 3, 10]</code>。子集 <code>{1, 3}</code> 的元素和为 4，总共使用了 3 次操作。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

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

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,3], sum = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>不存在任何操作序列，能够使 <code>nums</code> 的某个子集的元素和等于 8，因此答案为 <code>-1</code>。</li>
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
> 对同一元素又乘又除，净值只需 $|a-b|$ 次单向操作就能得到，混用只会浪费步数。因此每个元素要么连乘 $2$，要么连除 $2$，要么不选。
>
> 取值与代价构成 $0$-$1$ 背包物品，容量为给定的 $\textit{sum}$。 $n\le 100$、 $S\le 5000$，再枚举 $O(\log S)$ 次放缩，可以承受。
>
> 倒序更新容量，保证每个元素至多使用一次；若 $f[\textit{sum}]$ 仍为无穷，则无解。

对某个元素先做 $a$ 次乘法再做 $b$ 次除法，得到的值是 $\lfloor x \times 2^a / 2^b \rfloor$，也就是 $x \times 2^{a-b}$ 或者 $\lfloor x / 2^{b-a} \rfloor$。同样的值只用 $|a - b|$ 次操作就能得到，而混着做要花 $a + b$ 次，因此两种操作不会同时使用。于是每个元素只有两类取值：花 $i$ 次操作变成 $x \times 2^i$，或者花 $i$ 次操作变成 $\lfloor x / 2^i \rfloor$；而不选入子集的元素不需要任何操作。

这样问题就变成了一个 0-1 背包：每个元素最多贡献一个「取值 - 代价」二元组，求恰好装满容量 $\textit{sum}$ 的最小代价。

我们定义 $f[w]$ 表示子集和恰好为 $w$ 时所需的最少操作次数，初始时 $f[0] = 0$，其余为 $+\infty$。依次枚举每个元素 $x$，容量 $w$ 从大到小遍历，再枚举 $x$ 能变成的值 $y$ 及其代价 $i$，若 $y \leq w$，则用 $f[w - y] + i$ 更新 $f[w]$。最后若 $f[\textit{sum}]$ 仍为 $+\infty$，说明无解，返回 $-1$，否则返回 $f[\textit{sum}]$。

时间复杂度 $O(n \times S \log S)$，空间复杂度 $O(S)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $S$ 是给定的 $\textit{sum}$。

## Solution Explanation (English)

### Solution 1: 0-1 Knapsack

> **Thinking**
>
> Multiplying and dividing the same element $a$ and $b$ times can be replaced by $|a-b|$ one-way operations; mixing the two only wastes steps. Each element is therefore scaled only by multiplying by $2$, only by dividing by $2$, or not taken.
>
> The resulting (value, cost) pairs are $0$-$1$ knapsack items with capacity $\textit{sum}$. For $n\le 100$ and $S\le 5000$, enumerating $O(\log S)$ scalings is acceptable.
>
> Updating capacities backward ensures each element is used at most once. If $f[\textit{sum}]$ stays infinite, there is no solution.

Applying $a$ multiplications followed by $b$ divisions to an element gives $\lfloor x \times 2^a / 2^b \rfloor$, which is exactly $x \times 2^{a-b}$ or $\lfloor x / 2^{b-a} \rfloor$. The same value is reachable with only $|a - b|$ operations instead of $a + b$, so mixing the two directions is never worthwhile. Therefore each element has only two families of reachable values: $x \times 2^i$ or $\lfloor x / 2^i \rfloor$, each costing $i$ operations, while an element left out of the subset costs nothing.

This turns the problem into a 0-1 knapsack: every element contributes at most one (value, cost) pair, and we want the minimum cost to fill a capacity of exactly $\textit{sum}$.

We define $f[w]$ as the minimum number of operations needed for a subset to sum to exactly $w$, with $f[0] = 0$ and all other entries set to $+\infty$. For each element $x$, we iterate the capacity $w$ from large to small, enumerate every value $y$ that $x$ can become together with its cost $i$, and update $f[w]$ with $f[w - y] + i$ whenever $y \leq w$. If $f[\textit{sum}]$ is still $+\infty$ at the end, no valid sequence of operations exists and we return $-1$; otherwise we return $f[\textit{sum}]$.

The time complexity is $O(n \times S \log S)$, and the space complexity is $O(S)$, where $n$ is the length of the array $\textit{nums}$, and $S$ is the given $\textit{sum}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标和 sum"]) --> A["初始化 0-1 背包 f[0]=0, 其余为 INF"]
    A --> B["遍历物品 x, 容量 w 从 sum 倒序枚举至 0"]
    B --> C["分别枚举对 x 连乘 2 与连除 2 的值 y 及次数 i"]
    C --> D["若 y ≤ w 则更新 f[w] = min(f[w], f[w-y] + i)"]
    D --> E{"是否遍历完所有元素?"}
    E -->|"否"| B
    E -->|"是"| Z(["若 f[sum] 可达返回其值, 否则 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4040 Minimum Operations to Form Subset Sum I.js](./4040%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/description/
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
            let i = 0;
            let y = x;
            while(y <= w){
                f[w] = Math.min(f[w], f[w - y] + i);
                ++i;
                y *= 2;
            }
            i = 1;
            y = Math.floor(x / 2);
            while(y > 0){
                if (y <= w) {
                    f[w] = Math.min(f[w], f[w - y] + i);
                }
                ++i;
                y = Math.floor(y / 2);
            }
        }
    }
    return f[sum] === inf ? -1 : f[sum];
}
```

### Go

> 源码：[4040 Minimum Operations to Form Subset Sum I.go](./4040%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/description/

func minOperations(nums []int, sum int) int {
	const inf = int(1e9)

	f := make([]int, sum+1)
	for i := range f {
		f[i] = inf
	}
	f[0] = 0

	for _, x := range nums {
		for w := sum; w >= 0; w-- {
			i, y := 0, x
			for y <= w {
				f[w] = min(f[w], f[w-y]+i)
				i++
				y <<= 1
			}

			i, y = 1, x>>1
			for y > 0 {
				if y <= w {
					f[w] = min(f[w], f[w-y]+i)
				}
				i++
				y >>= 1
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

> 源码：[4040 Minimum Operations to Form Subset Sum I.rs](./4040%20Minimum%20Operations%20to%20Form%20Subset%20Sum%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/description/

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
                    y <<= 1;
                }

                let mut i = 1;
                let mut y = x >> 1;
                while y > 0 {
                    if y <= wi {
                        f[w] = f[w].min(f[w - y as usize] + i);
                    }
                    i += 1;
                    y >>= 1;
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
- 题目来源：[力扣中文 #4040](https://leetcode.cn/problems/minimum-operations-to-form-subset-sum-i/description/) · [LeetCode #4040](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/description/)。
