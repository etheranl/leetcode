# [4098. 最小化 GCD 连通数组的最大值 (Minimize the Maximum Value of GCD-Connected Array)](https://leetcode.cn/problems/minimize-the-maximum-value-of-gcd-connected-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-the-maximum-value-of-gcd-connected-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/description/) | 源码：[JavaScript](./4098%20Minimize%20the%20Maximum%20Value%20of%20GCD-Connected%20Array.js) · [Go](./4098%20Minimize%20the%20Maximum%20Value%20of%20GCD-Connected%20Array.go) · [Rust](./4098%20Minimize%20the%20Maximum%20Value%20of%20GCD-Connected%20Array.rs)

## 题目描述

<p>给你三个整数 <code>n</code>、<code>index</code> 和 <code>value</code>。</p>

<p>如果长度为 <code>n</code> 的整数数组 <code>nums</code> 满足以下条件，则称其为 <strong>GCD 连通数组</strong>：</p>

<ul>
	<li>对于 <code>0 &lt;= i &lt;= n - 1</code>，有 <code>nums[i] &gt; 0</code>。</li>
	<li>对于 <code>0 &lt;= i &lt;= n - 2</code>，有 <code>nums[i] &lt; nums[i + 1]</code>。</li>
	<li><code>nums[index] = value</code>。</li>
	<li>对于 <code>0 &lt;= i &lt;= n - 2</code>，有 <code>gcd(nums[i], nums[i + 1]) &gt; 1</code>。</li>
</ul>

<p>在所有 GCD 连通数组 <code>nums</code> 中，返回最大元素 <code>nums[n - 1]</code> 可能的<strong>最小值</strong>。如果不存在这样的数组，返回 -1。</p>
其中，<code>gcd(a, b)</code> 表示 <code>a</code> 和 <code>b</code> 的<strong>最大公约数</strong>。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, index = 2, value = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>nums[2] = 8</code>，GCD 连通数组的形式为：<code>nums = [?, ?, 8, ?]</code>。</li>
	<li>由于 <code>nums[3] &gt; 8</code> 且 <code>gcd(8, 9) = 1</code>，所有合法的 GCD 连通数组都必须满足 <code>nums[3] &gt;= 10</code>。</li>
	<li>一个满足所有条件的最优数组是 <code>[2, 4, 8, 10]</code>。</li>
	<li>因此，<code>nums[3]</code> 可能的最小值为 10。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, index = 1, value = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>nums[1] = 3</code>，GCD 连通数组的形式为：<code>nums = [?, 3]</code>。</li>
	<li>由于需要满足 <code>0 &lt; nums[0] &lt; nums[1] = 3</code>，只有两个可能的数组：<code>[1, 3]</code> 和 <code>[2, 3]</code>。它们都不满足 <code>gcd(nums[0], nums[1]) &gt; 1</code>。</li>
	<li>因此，不存在合法的 GCD 连通数组，答案为 -1。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, index = 0, value = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于 <code>nums[0] = 3</code>，GCD 连通数组的形式为：<code>nums = [3, ?]</code>。</li>
	<li>由于 <code>nums[1] &gt; 3</code> 且 <code>gcd(3, 4) = gcd(3, 5) = 1</code>，所有合法的 GCD 连通数组都必须满足 <code>nums[1] &gt;= 6</code>。</li>
	<li>一个最优数组是 <code>[3, 6]</code>。</li>
	<li>因此，<code>nums[1]</code> 可能的最小值为 6。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= value &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= index &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 贪心

> **思考**
>
> $n$ 和 $\textit{value}$ 高达 $10^9$，不能逐一构造数组元素，需要直接推导出首尾元素的紧界。
>
> 相邻两项满足 $\textit{nums}[i] < \textit{nums}[i + 1]$ 且 $\gcd(\textit{nums}[i], \textit{nums}[i + 1]) > 1$。由于最大公约数整除两数之差，任意相邻两项的差至少为 $2$；而与 $\textit{nums}[\textit{index}] = \textit{value}$ 直接相邻的项，其与 $\textit{value}$ 的差还必须是 $\textit{value}$ 的某个大于 $1$ 的因子之倍数，因此最小差值为 $\textit{value}$ 的最小质因子 $p$。
>
> 注意到无论 $\textit{value}$ 是偶数（此时 $p = 2$）还是奇合数或奇质数（此时 $p$ 也为奇数）， $\textit{value} - p$ 和 $\textit{value} + p$ 都必然是偶数。既然进入偶数，其余每一步只需增减 $2$ 就能始终保持相邻两项都是偶数（从而最大公约数至少为 $2$），恰好取到差值的理论下界。据此可以直接检查左侧是否有足够的正整数空间，并算出右侧末尾 $\textit{nums}[n - 1]$ 的最小值。

如果 $\textit{value} = 1$，由于 $1$ 与任何正整数的最大公约数都是 $1$，无法满足条件，直接返回 $-1$。

当 $\textit{value} > 1$ 时，我们先通过试除法求出 $\textit{value}$ 的最小质因子 $p$。由于任意相邻两项的最大公约数大于 $1$，相邻两项之差至少为 $2$；而与 $\textit{nums}[\textit{index}] = \textit{value}$ 相邻的元素，和 $\textit{value}$ 的差至少为 $p$。又因为 $\textit{value}$ 与其最小质因子 $p$ 同奇偶，所以 $\textit{value} - p$ 和 $\textit{value} + p$ 均为偶数，后续相邻元素只需每次相差 $2$ 即可保证均为偶数且最大公约数大于 $1$：

- 对于下标 $\textit{index}$ 左侧的部分，为了使 $\textit{nums}[0]$ 尽可能大，应当令 $\textit{nums}[\textit{index} - 1] = \textit{value} - p$，再向左每次递减 $2$，此时 $\textit{nums}[0] = \textit{value} - p - (\textit{index} - 1) \times 2$。若该值小于等于 $0$（当 $\textit{index} = 0$ 时， $\textit{value} - p + 2 \ge 2 > 0$ 恒成立），说明左侧无法填入合法的正整数，返回 $-1$。
- 对于下标 $\textit{index}$ 右侧的部分，若 $\textit{index} = n - 1$，则最大元素即为 $\textit{value}$；否则令 $\textit{nums}[\textit{index} + 1] = \textit{value} + p$，再向右每次递增 $2$，得到 $\textit{nums}[n - 1]$ 的最小可能值为 $\textit{value} + p + (n - 2 - \textit{index}) \times 2$。

时间复杂度 $O(\sqrt{\textit{value}})$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Math + Greedy

> **Thinking**
>
> Both $n$ and $\textit{value}$ can be up to $10^9$, so we cannot construct the array element by element and instead need closed-form bounds for the endpoints.
>
> Consecutive elements satisfy $\textit{nums}[i] < \textit{nums}[i + 1]$ and $\gcd(\textit{nums}[i], \textit{nums}[i + 1]) > 1$. Since the greatest common divisor divides their difference, any two adjacent elements must differ by at least $2$. Moreover, any element directly adjacent to $\textit{nums}[\textit{index}] = \textit{value}$ must share a factor greater than $1$ with $\textit{value}$, so their difference is at least the smallest prime factor $p$ of $\textit{value}$.
>
> Observe that whether $\textit{value}$ is even ($p = 2$) or odd ($p$ is also odd), both $\textit{value} - p$ and $\textit{value} + p$ are always even. Once we land on an even number, every remaining step only needs to change by $2$ so that all subsequent numbers stay even (giving adjacent pairs a $\gcd$ of at least $2$), achieving the theoretical minimum step size. This lets us directly verify whether positive integers fit on the left and compute the minimum possible value of $\textit{nums}[n - 1]$ on the right.

If $\textit{value} = 1$, since $\gcd(1, x) = 1$ for any positive integer $x$, no valid array exists and we return $-1$.

When $\textit{value} > 1$, we find the smallest prime factor $p$ of $\textit{value}$ by trial division. Because the greatest common divisor of any two adjacent elements is greater than $1$, the difference between any two adjacent elements is at least $2$, and the difference between $\textit{nums}[\textit{index}] = \textit{value}$ and its immediate neighbors is at least $p$. Since $\textit{value}$ and its smallest prime factor $p$ always have the same parity, both $\textit{value} - p$ and $\textit{value} + p$ are even. Thus, all other adjacent elements can simply differ by $2$ while remaining even (which guarantees their $\gcd$ is at least $2 > 1$):

- To the left of $\textit{index}$, to make $\textit{nums}[0]$ as large as possible, we set $\textit{nums}[\textit{index} - 1] = \textit{value} - p$ and decrease by $2$ at each step to the left, giving $\textit{nums}[0] = \textit{value} - p - (\textit{index} - 1) \times 2$. If this value is at most $0$ (note that when $\textit{index} = 0$, $\textit{value} - p + 2 \ge 2 > 0$ always holds), we cannot place valid positive integers on the left, so we return $-1$.
- To the right of $\textit{index}$, if $\textit{index} = n - 1$, the maximum element is simply $\textit{value}$. Otherwise, we set $\textit{nums}[\textit{index} + 1] = \textit{value} + p$ and increase by $2$ at each subsequent step, yielding the minimum possible value $\textit{value} + p + (n - 2 - \textit{index}) \times 2$ for $\textit{nums}[n - 1]$.

The time complexity is $O(\sqrt{\textit{value}})$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n、index 与 value"]) --> A{"value == 1?"}
    A -->|"是"| B(["返回 -1"])
    A -->|"否"| C["求 value 的最小质因数 p"]
    C --> D{"向左右两端递减后是否仍均大于 0?"}
    D -->|"否"| B
    D -->|"是"| E["利用相邻差至少 2 且邻接 value 差至少 p 推算两端紧上界"]
    E --> Z(["返回最大可能值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4098 Minimize the Maximum Value of GCD-Connected Array.js](./4098%20Minimize%20the%20Maximum%20Value%20of%20GCD-Connected%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/description/
 */

/**
 * @param {number} n
 * @param {number} index
 * @param {number} value
 * @return {number}
 */
function minimumMaxValue(n, index, value) {
    if (value === 1) {
        return -1;
    }
    let p = value;
    for(let x = 2; x * x <= value; x++){
        if (value % x === 0) {
            p = x;
            break;
        }
    }
    if (value - p - (index - 1) * 2 <= 0) {
        return -1;
    }
    if (index === n - 1) {
        return value;
    }
    return value + p + (n - 2 - index) * 2;
}
```

### Go

> 源码：[4098 Minimize the Maximum Value of GCD-Connected Array.go](./4098%20Minimize%20the%20Maximum%20Value%20of%20GCD-Connected%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/description/

func minimumMaxValue(n int, index int, value int) int64 {
	if value == 1 {
		return -1
	}

	p := int64(value)
	for x := int64(2); x*x <= int64(value); x++ {
		if int64(value)%x == 0 {
			p = x
			break
		}
	}

	if int64(value)-p-(int64(index)-1)*2 <= 0 {
		return -1
	}
	if index == n-1 {
		return int64(value)
	}
	return int64(value) + p + (int64(n)-2-int64(index))*2
}
```

### Rust

> 源码：[4098 Minimize the Maximum Value of GCD-Connected Array.rs](./4098%20Minimize%20the%20Maximum%20Value%20of%20GCD-Connected%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/description/

impl Solution {
    pub fn minimum_max_value(n: i32, index: i32, value: i32) -> i64 {
        if value == 1 {
            return -1;
        }

        let v = value as i64;
        let mut p = v;
        let mut x = 2i64;
        while x * x <= v {
            if v % x == 0 {
                p = x;
                break;
            }
            x += 1;
        }

        if v - p - (index as i64 - 1) * 2 <= 0 {
            return -1;
        }
        if index == n - 1 {
            return v;
        }
        v + p + (n as i64 - 2 - index as i64) * 2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4098](https://leetcode.cn/problems/minimize-the-maximum-value-of-gcd-connected-array/description/) · [LeetCode #4098](https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/description/)。
