# [3366. 最小数组和 (Minimum Array Sum)](https://leetcode.cn/problems/minimum-array-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-array-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-array-sum/description/) | 源码：[JavaScript](./3366%20Minimum%20Array%20Sum.js) · [Go](./3366%20Minimum%20Array%20Sum.go) · [Rust](./3366%20Minimum%20Array%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和三个整数 <code>k</code>、<code>op1</code> 和 <code>op2</code>。</p>

<p>你可以对 <code>nums</code> 执行以下操作：</p>

<ul>
	<li><strong>操作 1</strong>：选择一个下标&nbsp;<code>i</code>，将 <code>nums[i]</code> 除以 2，并&nbsp;<strong>向上取整&nbsp;</strong>到最接近的整数。你最多可以执行此操作 <code>op1</code> 次，并且每个下标最多只能执行<strong>一次</strong>。</li>
	<li><strong>操作 2</strong>：选择一个下标&nbsp;<code>i</code>，仅当 <code>nums[i]</code> 大于或等于 <code>k</code> 时，从 <code>nums[i]</code> 中减去 <code>k</code>。你最多可以执行此操作 <code>op2</code> 次，并且每个下标最多只能执行<strong>一次</strong>。</li>
</ul>

<p><strong>注意：</strong> 两种操作可以应用于同一下标，但每种操作最多只能应用一次。</p>

<p>返回在执行任意次数的操作后，<code>nums</code> 中所有元素的&nbsp;<strong>最小&nbsp;</strong>可能&nbsp;<strong>和&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,8,3,19,3], k = 3, op1 = 1, op2 = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">23</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对 <code>nums[1] = 8</code> 应用操作 2，使 <code>nums[1] = 5</code>。</li>
	<li>对 <code>nums[3] = 19</code> 应用操作 1，使 <code>nums[3] = 10</code>。</li>
	<li>结果数组变为 <code>[2, 5, 3, 10, 3]</code>，在应用操作后具有最小可能和 23。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4,3], k = 3, op1 = 2, op2 = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对 <code>nums[0] = 2</code> 应用操作 1，使 <code>nums[0] = 1</code>。</li>
	<li>对 <code>nums[1] = 4</code> 应用操作 1，使 <code>nums[1] = 2</code>。</li>
	<li>对 <code>nums[2] = 3</code> 应用操作 2，使 <code>nums[2] = 0</code>。</li>
	<li>结果数组变为 <code>[1, 2, 0]</code>，在应用操作后具有最小可能和 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= op1, op2 &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 对每个数可使用「除二向上取整」与「减 $d$」两种操作，次数分别不超过 $\textit{op1},\textit{op2}$，求最小数组和。 $n \le 100$，三维 DP 可行。
>
> $f[i][j][k]$ 为处理前 $i$ 个数、用了 $j$ 次操作一与 $k$ 次操作二的最小和。单个数还可两种操作连用，顺序不同结果不同，需都枚举。
>
> 答案为最后一层所有 $(j,k)$ 的最小值。

为了方便描述，我们将题目给定的 $k$ 记为 $d$。

接下来，定义 $f[i][j][k]$ 表示前 $i$ 个数中，使用了 $j$ 次操作 1 和 $k$ 次操作 2 的最小和。初始时 $f[0][0][0] = 0$，其余 $f[i][j][k] = +\infty$。

考虑 $f[i][j][k]$ 如何进行状态转移，我们可以枚举第 $i$ 个数 $x$，然后考虑 $x$ 的取值对 $f[i][j][k]$ 的影响：

- 如果 $x$ 不使用操作 1 和操作 2，那么 $f[i][j][k] = f[i-1][j][k] + x$；
- 如果 $j \gt 0$，那么可以使用操作 1，此时 $f[i][j][k] = \min(f[i][j][k], f[i-1][j-1][k] + \lceil \frac{x+1}{2} \rceil)$；
- 如果 $k \gt 0$ 并且 $x \geq d$，那么可以使用操作 2，此时 $f[i][j][k] = \min(f[i][j][k], f[i-1][j][k-1] + (x - d))$；
- 如果 $j \gt 0$ 并且 $k \gt 0$，那么可以同时使用操作 1 和操作 2。如果先使用操作 1，那么 $x$ 变为 $\lceil \frac{x+1}{2} \rceil$，如果 $x \geq d$，那么可以使用操作 2，此时 $f[i][j][k] = \min(f[i][j][k], f[i-1][j-1][k-1] + \lceil \frac{x+1}{2} \rceil - d)$；如果先使用操作 2，那么 $x$ 变为 $x - d$，如果 $x \geq d$，那么可以使用操作 1，此时 $f[i][j][k] = \min(f[i][j][k], f[i-1][j-1][k-1] + \lceil \frac{x-d+1}{2} \rceil)$。

最终答案为 $\min_{j=0}^{\textit{op1}} \min_{k=0}^{\textit{op2}} f[n][j][k]$，如果为 $+\infty$，则输出 $-1$。

时间复杂度 $O(n \textit{op1} \textit{op2})$，空间复杂度 $O(n \textit{op1} \textit{op2})$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each value may be halved (rounding up) or decreased by $d$, with budgets $\textit{op1}$ and $\textit{op2}$. With $n \le 100$ a 3D DP fits.
>
> $f[i][j][k]$ is the minimum sum after $i$ numbers using $j$ halvings and $k$ subtractions. Both orders of applying the two operations to one number must be tried.
>
> The answer is the minimum over the last layer.

For convenience, we denote the given $k$ as $d$.

Next, we define $f[i][j][k]$ to represent the minimum sum of the first $i$ numbers using $j$ operations of type 1 and $k$ operations of type 2. Initially, $f[0][0][0] = 0$, and the rest $f[i][j][k] = +\infty$.

Consider how to transition the state for $f[i][j][k]$. We can enumerate the $i$-th number $x$ and then consider the impact of $x$ on $f[i][j][k]$:

- If $x$ does not use operation 1 or operation 2, then $f[i][j][k] = f[i-1][j][k] + x$;
- If $j \gt 0$, then we can use operation 1. In this case, $f[i][j][k] = \min(f[i][j][k], f[i-1][j-1][k] + \lceil \frac{x+1}{2} \rceil)$;
- If $k \gt 0$ and $x \geq d$, then we can use operation 2. In this case, $f[i][j][k] = \min(f[i][j][k], f[i-1][j][k-1] + (x - d))$;
- If $j \gt 0$ and $k \gt 0$, then we can use both operation 1 and operation 2. If we use operation 1 first, then $x$ becomes $\lceil \frac{x+1}{2} \rceil$. If $x \geq d$, then we can use operation 2. In this case, $f[i][j][k] = \min(f[i][j][k], f[i-1][j-1][k-1] + \lceil \frac{x+1}{2} \rceil - d)$. If we use operation 2 first, then $x$ becomes $x - d$. If $x \geq d$, then we can use operation 1. In this case, $f[i][j][k] = \min(f[i][j][k], f[i-1][j-1][k-1] + \lceil \frac{x-d+1}{2} \rceil)$.

The final answer is $\min_{j=0}^{\textit{op1}} \min_{k=0}^{\textit{op2}} f[n][j][k]$. If it is $+\infty$, then output $-1$.

The time complexity is $O(n \textit{op1} \textit{op2})$, and the space complexity is $O(n \textit{op1} \textit{op2})$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, d, op1, op2"]) --> A["初始化三维 DP f[i][j][k] 为无穷大"]
    A --> B["遍历元素 x 与已用次数 (j, k)"]
    B --> C["尝试不操作与单次除二上取整或减 d"]
    C --> D["若 x ≥ d 尝试先除二再减 d 或逆序双操作"]
    D --> E["取上述转移最小值更新 f[i+1]"]
    E --> Z(["返回最后一层 f[n] 的全局最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3366 Minimum Array Sum.js](./3366%20Minimum%20Array%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-array-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} op1
 * @param {number} op2
 * @return {number}
 */
function minArraySum(nums, d, op1, op2) {
    const n = nums.length;
    const inf = Number.MAX_SAFE_INTEGER;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: op1 + 1
        }, ()=>Array(op2 + 1).fill(inf)));
    f[0][0][0] = 0;
    for(let i = 1; i <= n; i++){
        const x = nums[i - 1];
        for(let j = 0; j <= op1; j++){
            for(let k = 0; k <= op2; k++){
                f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j][k] + x);
                if (j > 0) {
                    f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j - 1][k] + Math.floor((x + 1) / 2));
                }
                if (k > 0 && x >= d) {
                    f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j][k - 1] + (x - d));
                }
                if (j > 0 && k > 0) {
                    const y = Math.floor((x + 1) / 2);
                    if (y >= d) {
                        f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j - 1][k - 1] + (y - d));
                    }
                    if (x >= d) {
                        f[i][j][k] = Math.min(f[i][j][k], f[i - 1][j - 1][k - 1] + Math.floor((x - d + 1) / 2));
                    }
                }
            }
        }
    }
    let ans = inf;
    for(let j = 0; j <= op1; j++){
        for(let l = 0; l <= op2; l++){
            ans = Math.min(ans, f[n][j][l]);
        }
    }
    return ans;
}
```

### Go

> 源码：[3366 Minimum Array Sum.go](./3366%20Minimum%20Array%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-array-sum/description/

func minArraySum(nums []int, d int, op1 int, op2 int) int {
	n := len(nums)
	const inf = int(1e9)
	f := make([][][]int, n+1)
	for i := range f {
		f[i] = make([][]int, op1+1)
		for j := range f[i] {
			f[i][j] = make([]int, op2+1)
			for k := range f[i][j] {
				f[i][j][k] = inf
			}
		}
	}
	f[0][0][0] = 0
	for i := 1; i <= n; i++ {
		x := nums[i-1]
		for j := 0; j <= op1; j++ {
			for k := 0; k <= op2; k++ {
				f[i][j][k] = f[i-1][j][k] + x
				if j > 0 {
					f[i][j][k] = min(f[i][j][k], f[i-1][j-1][k]+(x+1)/2)
				}
				if k > 0 && x >= d {
					f[i][j][k] = min(f[i][j][k], f[i-1][j][k-1]+(x-d))
				}
				if j > 0 && k > 0 {
					y := (x + 1) / 2
					if y >= d {
						f[i][j][k] = min(f[i][j][k], f[i-1][j-1][k-1]+(y-d))
					}
					if x >= d {
						f[i][j][k] = min(f[i][j][k], f[i-1][j-1][k-1]+(x-d+1)/2)
					}
				}
			}
		}
	}
	ans := inf
	for j := 0; j <= op1; j++ {
		for k := 0; k <= op2; k++ {
			ans = min(ans, f[n][j][k])
		}
	}
	return ans
}
```

### Rust

> 源码：[3366 Minimum Array Sum.rs](./3366%20Minimum%20Array%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-array-sum/description/

impl Solution {
    pub fn min_array_sum(nums: Vec<i32>, k: i32, op1: i32, op2: i32) -> i32 {
        const INF: i32 = 1_000_000_000;
        let op1 = op1 as usize;
        let op2 = op2 as usize;
        let mut f = vec![vec![INF; op2 + 1]; op1 + 1];
        f[0][0] = 0;

        for x in nums {
            let mut nf = vec![vec![INF; op2 + 1]; op1 + 1];
            for j in 0..=op1 {
                for c in 0..=op2 {
                    let mut best = f[j][c] + x;
                    if j > 0 {
                        best = best.min(f[j - 1][c] + (x + 1) / 2);
                    }
                    if c > 0 && x >= k {
                        best = best.min(f[j][c - 1] + (x - k));
                    }
                    if j > 0 && c > 0 {
                        let y = (x + 1) / 2;
                        if y >= k {
                            best = best.min(f[j - 1][c - 1] + (y - k));
                        }
                        if x >= k {
                            best = best.min(f[j - 1][c - 1] + (x - k + 1) / 2);
                        }
                    }
                    nf[j][c] = best;
                }
            }
            f = nf;
        }

        let mut ans = INF;
        for row in f {
            for val in row {
                ans = ans.min(val);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3366](https://leetcode.cn/problems/minimum-array-sum/description/) · [LeetCode #3366](https://leetcode.com/problems/minimum-array-sum/description/)。
