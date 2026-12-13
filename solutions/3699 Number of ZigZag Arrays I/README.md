# [3699. 锯齿形数组的总数 I (Number of ZigZag Arrays I)](https://leetcode.cn/problems/number-of-zigzag-arrays-i/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-zigzag-arrays-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-zigzag-arrays-i/description/) | 源码：[JavaScript](./3699%20Number%20of%20ZigZag%20Arrays%20I.js) · [Go](./3699%20Number%20of%20ZigZag%20Arrays%20I.go) · [Rust](./3699%20Number%20of%20ZigZag%20Arrays%20I.rs)

## 题目描述

<p>给你 三个整数 <code>n</code>、<code>l</code> 和 <code>r</code>。</p>

<p>长度为 <code>n</code> 的锯齿形数组定义如下：</p>

<ul>
	<li>每个元素的取值范围为 <code>[l, r]</code>。</li>
	<li>任意&nbsp;<strong>两个&nbsp;</strong>相邻的元素都不相等。</li>
	<li>任意&nbsp;<strong>三个&nbsp;</strong>连续的元素不能构成一个&nbsp;<strong>严格递增&nbsp;</strong>或&nbsp;<strong>严格递减&nbsp;</strong>的序列。</li>
</ul>

<p>返回满足条件的锯齿形数组的总数。</p>

<p>由于答案可能很大，请将结果对 <code>10<sup>9</sup> + 7</code> 取余数。</p>

<p><strong>序列&nbsp;</strong>被称为&nbsp;<strong>严格递增</strong>&nbsp;需要满足：当且仅当每个元素都严格大于它的前一个元素（如果存在）。</p>

<p><strong>序列&nbsp;</strong>被称为&nbsp;<strong>严格递减</strong>&nbsp;需要满足，当且仅当每个元素都严格小于它的前一个元素（如果存在）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, l = 4, r = 5</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>在取值范围 <code>[4, 5]</code> 内，长度为 <code>n = 3</code> 的锯齿形数组只有 2 种：</p>

<ul>
	<li><code>[4, 5, 4]</code></li>
	<li><code>[5, 4, 5]</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, l = 1, r = 3</span></p>

<p><strong>输出：</strong><span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>在取值范围 <code>[1, 3]</code> 内，长度为 <code>n = 3</code> 的锯齿形数组共有 10 种：</p>

<ul>
	<li><code>[1, 2, 1]</code>, <code>[1, 3, 1]</code>, <code>[1, 3, 2]</code></li>
	<li><code>[2, 1, 2]</code>, <code>[2, 1, 3]</code>, <code>[2, 3, 1]</code>, <code>[2, 3, 2]</code></li>
	<li><code>[3, 1, 2]</code>, <code>[3, 1, 3]</code>, <code>[3, 2, 3]</code></li>
</ul>

<p>所有数组均符合锯齿形条件。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 2000</code></li>
	<li><code>1 &lt;= l &lt; r &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 锯齿数组相邻差的符号交替。取值在 $[l,r]$ 上，长度 $n\le 2000$，枚举数组不可行。将区间平移到 $[0,m-1]$。
>
> $up[i]$、 $\textit{down}[i]$ 分别表示以 $i$ 结尾且最后一步上升/下降的个数。下降转移是所有更大的 $up$ 之和，上升则是所有更小的 $\textit{down}$ 之和。
>
> 前缀和与后缀和把每次转移降为 $O(m)$，共 $n-1$ 轮。长度为 $1$ 时两方向均置 $1$。答案对 $10^9+7$ 取模。

设 $m = r - l + 1$，将取值范围 $[l, r]$ 映射到 $[0, m - 1]$。

定义 $up[i]$ 表示当前长度、以 $i$ 结尾且最后一步上升的数组个数， $\textit{down}[i]$ 表示最后一步下降的个数。长度为 $1$ 时没有方向，令 $up[i] = \textit{down}[i] = 1$ 作为初始状态。

转移时：

- 若以 $i$ 结尾且最后一步下降，则前一个数必须大于 $i$，且前一步为上升： $\textit{down}'[i] = \sum_{j > i} up[j]$；
- 若最后一步上升： $up'[i] = \sum_{j < i} \textit{down}[j]$。

用前缀和与后缀和将每次转移优化到 $O(m)$，共转移 $n - 1$ 次。答案为所有 $up[i] + \textit{down}[i]$ 之和。

时间复杂度 $O(nm)$，空间复杂度 $O(m)$。其中 $n$ 是数组长度， $m$ 是取值范围大小。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A zigzag array alternates the sign of consecutive differences. Values lie in $[l,r]$ and $n\le 2000$, so we shift the range to $[0,m-1]$ and DP.
>
> $up[i]$ and $\textit{down}[i]$ count arrays ending at $i$ whose last step rises or falls. A descent sums all larger $up$; an ascent sums all smaller $\textit{down}$.
>
> Prefix and suffix sums make each of the $n-1$ rounds $O(m)$. Length $1$ seeds both directions with $1$. Reduce the total modulo $10^9+7$.

Let $m = r - l + 1$ and map the range $[l, r]$ to $[0, m - 1]$.

Let $up[i]$ be the number of arrays of the current length that end with $i$ whose last step is an increase, and $\textit{down}[i]$ the number whose last step is a decrease. For length $1$ there is no direction, so initialize $up[i] = \textit{down}[i] = 1$.

Transitions:

- If the array ends at $i$ with a decrease, the previous value must be greater than $i$ and the previous step must be an increase: $\textit{down}'[i] = \sum_{j > i} up[j]$;
- If the last step is an increase: $up'[i] = \sum_{j < i} \textit{down}[j]$.

Prefix and suffix sums make each transition $O(m)$. Repeat $n - 1$ times. The answer is the sum of all $up[i] + \textit{down}[i]$.

The time complexity is $O(nm)$, and the space complexity is $O(m)$, where $n$ is the array length and $m$ is the size of the value range.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与范围 [l, r]"]) --> A["区间平移得长度 m = r - l + 1, 初始状态均置 1"]
    A --> B["按步数 step = 1 到 n - 1 迭代转移"]
    B --> C["用前缀和与后缀和 O(m) 计算上升/下降新状态"]
    C --> D["更新状态数组并模 10^9 + 7"]
    D --> E{"完成 n - 1 轮?"}
    E -->|"否"| B
    E -->|"是"| Z(["汇总所有终点方案数返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3699 Number of ZigZag Arrays I.js](./3699%20Number%20of%20ZigZag%20Arrays%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-i/description/
 */

/**
 * @param {number} n
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var zigZagArrays = function(n, l, r) {
    const MOD = 1000000007;
    const m = r - l + 1;
    let dp = new Int32Array(m).fill(1);
    let next = new Int32Array(m);

    for (let step = 1; step < n; step++) {
        let suf = 0;
        next[0] = 0;
        for (let i = 1; i < m; i++) {
            suf += dp[m - i];
            if (suf >= MOD) suf -= MOD;
            next[i] = suf;
        }
        const tmp = dp;
        dp = next;
        next = tmp;
    }

    let sum = 0;
    for (let i = 0; i < m; i++) {
        sum += dp[i];
        if (sum >= MOD) sum -= MOD;
    }
    return (sum * 2) % MOD;
};
```

### Go

> 源码：[3699 Number of ZigZag Arrays I.go](./3699%20Number%20of%20ZigZag%20Arrays%20I.go)

```go
// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-i/description/

func zigZagArrays(n int, l int, r int) int {
	const mod = int64(1e9 + 7)
	m := r - l + 1
	up := make([]int64, m)
	down := make([]int64, m)
	for i := range up {
		up[i], down[i] = 1, 1
	}
	for k := 1; k < n; k++ {
		pre := make([]int64, m+1)
		suf := make([]int64, m+1)
		for i := 0; i < m; i++ {
			pre[i+1] = (pre[i] + down[i]) % mod
		}
		for i := m - 1; i >= 0; i-- {
			suf[i] = (suf[i+1] + up[i]) % mod
		}
		for i := 0; i < m; i++ {
			up[i] = pre[i]
			down[i] = suf[i+1]
		}
	}
	var ans int64
	for i := 0; i < m; i++ {
		ans = (ans + up[i] + down[i]) % mod
	}
	return int(ans)
}
```

### Rust

> 源码：[3699 Number of ZigZag Arrays I.rs](./3699%20Number%20of%20ZigZag%20Arrays%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-i/description/

impl Solution {
    pub fn zig_zag_arrays(n: i32, l: i32, r: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = (r - l + 1) as usize;
        let mut up = vec![1i64; m];
        let mut down = vec![1i64; m];

        for _ in 1..n {
            let mut pre = vec![0i64; m + 1];
            let mut suf = vec![0i64; m + 1];
            for i in 0..m {
                pre[i + 1] = (pre[i] + down[i]) % MOD;
            }
            for i in (0..m).rev() {
                suf[i] = (suf[i + 1] + up[i]) % MOD;
            }
            for i in 0..m {
                up[i] = pre[i];
                down[i] = suf[i + 1];
            }
        }

        let mut ans = 0i64;
        for i in 0..m {
            ans = (ans + up[i] + down[i]) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3699](https://leetcode.cn/problems/number-of-zigzag-arrays-i/description/) · [LeetCode #3699](https://leetcode.com/problems/number-of-zigzag-arrays-i/description/)。
