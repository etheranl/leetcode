# [3872. 替换最多一个元素后的最长等差子数组 (Longest Arithmetic Sequence After Changing At Most One Element)](https://leetcode.cn/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/) | 源码：[JavaScript](./3872%20Longest%20Arithmetic%20Sequence%20After%20Changing%20At%20Most%20One%20Element.js) · [Go](./3872%20Longest%20Arithmetic%20Sequence%20After%20Changing%20At%20Most%20One%20Element.go) · [Rust](./3872%20Longest%20Arithmetic%20Sequence%20After%20Changing%20At%20Most%20One%20Element.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果子数组中相邻元素的差值是一个常数，那么这个子数组被称为&nbsp;<strong>等差子数组</strong>。</p>

<p>你可以将 <code>nums</code> 中的<strong>&nbsp;最多 一个</strong>元素替换为任意一个<strong>&nbsp;整数</strong>。然后，从 <code>nums</code> 中选择一个等差子数组。</p>

<p>返回一个整数，该整数表示你可以选择的&nbsp;<strong>最长&nbsp;</strong>等差子数组的长度。</p>

<p><strong>子数组</strong>&nbsp;是数组中一段连续的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,7,5,10,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[3] = 10</code> 替换为 3，数组变为 <code>[9, 7, 5, 3, 1]</code>。</li>
	<li>选择子数组 <code>[<u><strong>9, 7, 5, 3, 1</strong></u>]</code>，它是等差数组，相邻元素的公差为 -2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,6,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[0] = 1</code> 替换为 -2，数组变为 <code>[-2, 2, 6, 7]</code>。</li>
	<li>选择子数组 <code>[<u><strong>-2, 2, 6</strong></u>, 7]</code>，它是等差数组，相邻元素的公差为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前后缀分解 + 枚举

> **思考**
>
> 至多改一个元素后，求最长连续等差子数组。 $n \le 10^5$，枚举修改位置再扩展过慢。
>
> 不修改时的最长等差由相邻差相等的游程给出。修改 $i$ 可延长左侧游程、右侧游程，或把两侧接到同一公差。
>
> 预处理以 $i$ 结尾、以 $i$ 开头的等差长度 $f,g$，再枚举修改点按三种方式更新。
>
> 连接两侧时要求 $\textit{nums}[i+1]-\textit{nums}[i-1]$ 为偶数，且公差与左右游程一致才把额外长度加上。

我们先计算出数组中相邻元素的差值，记为数组 $d$，其中 $d[i] = \textit{nums}[i] - \textit{nums}[i - 1]$。

接下来，我们定义两个数组 $f$ 和 $g$，其中 $f[i]$ 表示以第 $i$ 个元素结尾的最长等差子数组的长度，而 $g[i]$ 表示以第 $i$ 个元素开头的最长等差子数组的长度。初始时 $f[0] = 1$， $g[n - 1] = 1$，其他元素初始化为 $2$。

我们可以通过一次遍历来计算出 $f$ 和 $g$ 的值：

- 对于 $f$，如果 $d[i] = d[i - 1]$，则 $f[i] = f[i - 1] + 1$。
- 对于 $g$，如果 $d[i + 1] = d[i + 2]$，则 $g[i] = g[i + 1] + 1$。

然后，我们初始化答案为 $3$，因为可以通过替换一个元素来形成一个长度为 $3$ 的等差子数组。接下来，我们枚举每个元素，尝试将其替换为一个合适的值来形成更长的等差子数组：

- 对于每个元素 $i$，我们可以直接使用 $f[i]$ 或 $g[i]$ 来更新答案。
- 如果 $i > 0$，我们可以将 $\textit{nums}[i]$ 替换为 $\textit{nums}[i - 1] + d[i - 1]$ 来延长以 $i - 1$ 结尾的等差子数组，更新答案为 $f[i - 1] + 1$。
- 如果 $i + 1 < n$，我们可以将 $\textit{nums}[i]$ 替换为 $\textit{nums}[i + 1] - d[i + 1]$ 来延长以 $i + 1$ 开头的等差子数组，更新答案为 $g[i + 1] + 1$。
- 如果 $0 < i < n - 1$，我们可以将 $\textit{nums}[i]$ 替换为 $\textit{nums}[i - 1] + \frac{\textit{nums}[i + 1] - \textit{nums}[i - 1]}{2}$ 来尝试连接 $f[i - 1]$ 和 $g[i + 1]$，如果这个值是整数且与 $d[i - 1]$ 和 $d[i + 1]$ 匹配，则更新答案为 $3 + (f[i - 1] - 1) + (g[i + 1] - 1)$。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix and Suffix Decomposition + Enumeration

> **Thinking**
>
> After changing at most one entry, find the longest contiguous arithmetic subarray. $n \le 10^5$ forbids expanding from every change.
>
> Without a change the longest run is a streak of equal adjacent differences. Changing $i$ may extend the left run, the right run, or join both on one common difference.
>
> Precompute arithmetic lengths $f,g$ ending or starting at $i$, then try each change in those three ways.
>
> Joining both sides requires $\textit{nums}[i+1]-\textit{nums}[i-1]$ even, and extra length is added only when that difference matches the neighboring runs.

We first compute the differences between adjacent elements of the array, stored as array $d$, where $d[i] = \textit{nums}[i] - \textit{nums}[i - 1]$.

Next, we define two arrays $f$ and $g$, where $f[i]$ represents the length of the longest arithmetic subarray ending at the $i$-th element, and $g[i]$ represents the length of the longest arithmetic subarray starting at the $i$-th element. Initially, $f[0] = 1$, $g[n - 1] = 1$, and all other elements are initialized to $2$.

We can compute the values of $f$ and $g$ in a single pass:

- For $f$: if $d[i] = d[i - 1]$, then $f[i] = f[i - 1] + 1$.
- For $g$: if $d[i + 1] = d[i + 2]$, then $g[i] = g[i + 1] + 1$.

Then we initialize the answer to $3$, since we can always form an arithmetic subarray of length $3$ by replacing one element. We then enumerate each element and try to replace it with a suitable value to form a longer arithmetic subarray:

- For each element $i$, we can directly use $f[i]$ or $g[i]$ to update the answer.
- If $i > 0$, we can replace $\textit{nums}[i]$ with $\textit{nums}[i - 1] + d[i - 1]$ to extend the arithmetic subarray ending at $i - 1$, updating the answer to $f[i - 1] + 1$.
- If $i + 1 < n$, we can replace $\textit{nums}[i]$ with $\textit{nums}[i + 1] - d[i + 1]$ to extend the arithmetic subarray starting at $i + 1$, updating the answer to $g[i + 1] + 1$.
- If $0 < i < n - 1$, we can replace $\textit{nums}[i]$ with $\textit{nums}[i - 1] + \frac{\textit{nums}[i + 1] - \textit{nums}[i - 1]}{2}$ to try to bridge $f[i - 1]$ and $g[i + 1]$. If this value is an integer and matches both $d[i - 1]$ and $d[i + 1]$, we update the answer to $3 + (f[i - 1] - 1) + (g[i + 1] - 1)$.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["计算相邻差并预处理最长等差结束 f[i] 与开始 g[i]"]
    A --> B["统计不跨点时改一个端点延长 f[i-1]+1 或 g[i+1]+1"]
    B --> C["枚举修改点 i，检查 nums[i+1] - nums[i-1] 是否为偶数"]
    C --> D{"左右两段公差恰等于中间半差 diff?"}
    D -->|"是"| E["合并两侧游程: 更新 f[i-1] + 1 + g[i+1]"]
    D -->|"否"| F["尝试单侧衔接，取所有候选最大值"]
    E --> Z(["返回最长等差子数组长度"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3872 Longest Arithmetic Sequence After Changing At Most One Element.js](./3872%20Longest%20Arithmetic%20Sequence%20After%20Changing%20At%20Most%20One%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestArithmetic(nums) {
    const n = nums.length;
    const d = new Array(n).fill(0);
    for(let i = 1; i < n; i++){
        d[i] = nums[i] - nums[i - 1];
    }
    const f = new Array(n).fill(2);
    const g = new Array(n).fill(2);
    f[0] = 1;
    g[n - 1] = 1;
    for(let i = 2; i < n; i++){
        if (d[i] === d[i - 1]) {
            f[i] = f[i - 1] + 1;
        }
    }
    for(let i = n - 3; i >= 0; i--){
        if (d[i + 1] === d[i + 2]) {
            g[i] = g[i + 1] + 1;
        }
    }
    let ans = 3;
    for(let i = 0; i < n; i++){
        ans = Math.max(ans, f[i], g[i]);
        if (i > 0) {
            ans = Math.max(ans, f[i - 1] + 1);
        }
        if (i + 1 < n) {
            ans = Math.max(ans, g[i + 1] + 1);
        }
        if (i > 0 && i < n - 1) {
            let diff = nums[i + 1] - nums[i - 1];
            if (diff % 2 === 0) {
                diff = Math.floor(diff / 2);
                let k = 3;
                if (i > 1 && diff === d[i - 1]) {
                    k += f[i - 1] - 1;
                }
                if (i < n - 2 && diff === d[i + 2]) {
                    k += g[i + 1] - 1;
                }
                ans = Math.max(ans, k);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3872 Longest Arithmetic Sequence After Changing At Most One Element.go](./3872%20Longest%20Arithmetic%20Sequence%20After%20Changing%20At%20Most%20One%20Element.go)

```go
// @desc see:https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/

func longestArithmetic(nums []int) int {
	n := len(nums)
	d := make([]int, n)
	for i := 1; i < n; i++ {
		d[i] = nums[i] - nums[i-1]
	}

	f := make([]int, n)
	g := make([]int, n)
	for i := range f {
		f[i], g[i] = 2, 2
	}
	f[0], g[n-1] = 1, 1

	for i := 2; i < n; i++ {
		if d[i] == d[i-1] {
			f[i] = f[i-1] + 1
		}
	}

	for i := n - 3; i >= 0; i-- {
		if d[i+1] == d[i+2] {
			g[i] = g[i+1] + 1
		}
	}

	ans := 3
	for i := 0; i < n; i++ {
		ans = max(ans, f[i], g[i])

		if i > 0 {
			ans = max(ans, f[i-1]+1)
		}
		if i+1 < n {
			ans = max(ans, g[i+1]+1)
		}

		if i > 0 && i < n-1 {
			diff := nums[i+1] - nums[i-1]
			if diff%2 == 0 {
				diff /= 2
				k := 3
				if i > 1 && diff == d[i-1] {
					k += f[i-1] - 1
				}
				if i < n-2 && diff == d[i+2] {
					k += g[i+1] - 1
				}
				ans = max(ans, k)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3872 Longest Arithmetic Sequence After Changing At Most One Element.rs](./3872%20Longest%20Arithmetic%20Sequence%20After%20Changing%20At%20Most%20One%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/

impl Solution {
    pub fn longest_arithmetic(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        if n <= 2 {
            return n as i32;
        }
        let mut d = vec![0i64; n];
        for i in 1..n {
            d[i] = nums[i] as i64 - nums[i - 1] as i64;
        }

        let mut f = vec![2usize; n];
        let mut g = vec![2usize; n];
        f[0] = 1;
        g[n - 1] = 1;

        for i in 2..n {
            if d[i] == d[i - 1] {
                f[i] = f[i - 1] + 1;
            }
        }
        for i in (0..n - 2).rev() {
            if d[i + 1] == d[i + 2] {
                g[i] = g[i + 1] + 1;
            }
        }

        let mut ans = 3usize;
        for i in 0..n {
            ans = ans.max(f[i]).max(g[i]);
            if i > 0 {
                ans = ans.max(f[i - 1] + 1);
            }
            if i + 1 < n {
                ans = ans.max(g[i + 1] + 1);
            }
            if i > 0 && i + 1 < n {
                let diff = nums[i + 1] as i64 - nums[i - 1] as i64;
                if diff % 2 == 0 {
                    let half = diff / 2;
                    let mut k = 3;
                    if i > 1 && half == d[i - 1] {
                        k += f[i - 1] - 1;
                    }
                    if i + 2 < n && half == d[i + 2] {
                        k += g[i + 1] - 1;
                    }
                    ans = ans.max(k);
                }
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3872](https://leetcode.cn/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/) · [LeetCode #3872](https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/)。
