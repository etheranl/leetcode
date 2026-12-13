# [3954. 区间内的兼容数字之和 I (Sum of Compatible Numbers in Range I)](https://leetcode.cn/problems/sum-of-compatible-numbers-in-range-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`动态规划`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-compatible-numbers-in-range-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/description/) | 源码：[JavaScript](./3954%20Sum%20of%20Compatible%20Numbers%20in%20Range%20I.js) · [Go](./3954%20Sum%20of%20Compatible%20Numbers%20in%20Range%20I.go) · [Rust](./3954%20Sum%20of%20Compatible%20Numbers%20in%20Range%20I.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>如果一个 <strong>正</strong>&nbsp;整数 <code>x</code> 同时满足以下两个条件，则称其为 <strong>兼容</strong> 整数：</p>

<ul>
	<li><code>abs(n - x) &lt;= k</code></li>
	<li><code>(n &amp; x) == 0</code></li>
</ul>

<p>返回所有&nbsp;<strong>兼容</strong>&nbsp;整数 <code>x</code> 的总和。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>这里，<code>&amp;</code> 表示&nbsp;<strong>按位与&nbsp;</strong>运算符。</li>
	<li>整数 <code>i</code> 和 <code>j</code> 之间的<strong>&nbsp;绝对&nbsp;</strong>差定义为 <code>abs(i - j)</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>兼容整数为：</p>

<ul>
	<li><code>x = 1</code>，因为 <code>abs(2 - 1) = 1</code> 且 <code>2 &amp; 1 = 0</code>。</li>
	<li><code>x = 4</code>，因为 <code>abs(2 - 4) = 2</code> 且 <code>2 &amp; 4 = 0</code>。</li>
	<li><code>x = 5</code>，因为 <code>abs(2 - 5) = 3</code> 且 <code>2 &amp; 5 = 0</code>。</li>
</ul>

<p>因此，答案为 <code>1 + 4 + 5 = 10</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[4, 6]</code> 中没有兼容整数。因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 区间 $[n-k,n+k]$ 长度只有 $O(k)$， $k\le 100$，枚举每个 $x$ 判断 $n$ 与 $x$ 按位与是否为 $0$ 即可。为 $0$ 则累加 $x$，下界与 $1$ 取最大以免非正数。
>
> 无需更复杂的数位讨论。

我们在 $[\max(1, n - k), n + k]$ 的范围内枚举 $x$，如果 $n$ 与 $x$ 的按位与结果为 $0$，则将 $x$ 累加到答案中。

枚举结束后，返回答案即可。

时间复杂度 $O(k)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The interval $[n-k,n+k]$ has length $O(k)$ and $k\le 100$, so we test $n\&x=0$ for each $x$ and add the hits. The left end is clamped at $1$ to skip non-positive integers.
>
> No digit-DP is required.

We iterate through $x$ within the range $[\max(1, n - k), n + k]$. If the bitwise AND result of $n$ and $x$ is $0$, we accumulate $x$ into the answer.

After the iteration ends, simply return the answer.

The time complexity is $O(k)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与范围 k"]) --> A["确定枚举下界 max(1, n - k) 与上界 n + k"]
    A --> B["循环枚举区间内整数 x"]
    B --> C{"按位与 n & x 是否等于 0?"}
    C -->|"是"| D["将兼容数字 x 累加至答案"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| Z(["返回累加总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3954 Sum of Compatible Numbers in Range I.js](./3954%20Sum%20of%20Compatible%20Numbers%20in%20Range%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function sumOfGoodIntegers(n, k) {
    let ans = 0;
    const start = Math.max(1, n - k);
    const end = n + k;
    for(let x = start; x <= end; x++){
        if ((n & x) === 0) {
            ans += x;
        }
    }
    return ans;
}
```

### Go

> 源码：[3954 Sum of Compatible Numbers in Range I.go](./3954%20Sum%20of%20Compatible%20Numbers%20in%20Range%20I.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/description/

func sumOfGoodIntegers(n int, k int) (ans int) {
	start := max(1, n-k)
	end := n + k
	for x := start; x <= end; x++ {
		if (n & x) == 0 {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[3954 Sum of Compatible Numbers in Range I.rs](./3954%20Sum%20of%20Compatible%20Numbers%20in%20Range%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/description/

impl Solution {
    pub fn sum_of_good_integers(n: i32, k: i32) -> i32 {
        let start = 1.max(n - k);
        let end = n + k;
        (start..=end).filter(|&x| (n & x) == 0).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3954](https://leetcode.cn/problems/sum-of-compatible-numbers-in-range-i/description/) · [LeetCode #3954](https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/description/)。
