# [3792. 递增乘积块之和 (Sum of Increasing Product Blocks) 🔒](https://leetcode.cn/problems/sum-of-increasing-product-blocks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-increasing-product-blocks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-increasing-product-blocks/description/) | 源码：[JavaScript](./3792%20Sum%20of%20Increasing%20Product%20Blocks.js) · [Go](./3792%20Sum%20of%20Increasing%20Product%20Blocks.go) · [Rust](./3792%20Sum%20of%20Increasing%20Product%20Blocks.rs)

## 题目描述

<p>给定一个整数&nbsp;<code>n</code>。</p>

<p>一个序列的形成如下：</p>

<ul>
	<li>第&nbsp;<code>1</code>&nbsp;块包含&nbsp;<code>1</code>。</li>
	<li>第&nbsp;<code>2</code>&nbsp;块包含&nbsp;<code>2 * 3</code>。</li>
	<li>第&nbsp;<code>i</code>&nbsp;块是之后&nbsp;<code>i</code>&nbsp;个连续整数的乘积。</li>
</ul>

<p>令&nbsp;<code>F(n)</code>&nbsp;为前 <code>n</code>&nbsp;块之和。</p>

<p>返回一个整数表示&nbsp;<code>F(n)</code> <strong>模上</strong>&nbsp;<code>10<sup>9</sup> + 7</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3</span></p>

<p><span class="example-io"><b>输出：</b>127</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>块 1：<code>1</code></li>
	<li>块 2：<code>2 * 3 = 6</code></li>
	<li>块 3：<code>4 * 5 * 6 = 120</code></li>
</ul>

<p><code>F(3) = 1 + 6 + 120 = 127</code></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 7</span></p>

<p><span class="example-io"><b>输出：</b>6997165</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>块 1：<code>1</code></li>
	<li>块 2：<code>2 * 3 = 6</code></li>
	<li>块 3：<code>4 * 5 * 6 = 120</code></li>
	<li>块 4：<code>7 * 8 * 9 * 10 = 5040</code></li>
	<li>块 5：<code>11 * 12 * 13 * 14 * 15 = 360360</code></li>
	<li>块 6：<code>16 * 17 * 18 * 19 * 20 * 21 = 39070080</code></li>
	<li>块 7：<code>22 * 23 * 24 * 25 * 26 * 27 * 28 = 5967561600</code></li>
</ul>

<p><code>F(7) = 6006997207 % (10<sup>9</sup> + 7) = 6997165</code></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n\le 1000$，第 $i$ 块是 $i$ 个连续整数之积。直接按块模拟乘法并对 $10^9+7$ 取模，总运算量是 $1+2+\cdots+n=O(n^2)$。

我们可以直接模拟每一块的乘积并累加到答案中。需要注意的是，由于乘积可能会非常大，我们需要在每一步计算时对结果取模。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n\le 1000$ and the $i$-th block is a product of $i$ consecutive integers. We multiply inside each block modulo $10^9+7$; the total work is $1+2+\cdots+n=O(n^2)$.

We can directly simulate the product of each block and accumulate it to the answer. Note that since the product can be very large, we need to take the modulo at each step of the calculation.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与模数 10^9+7"]) --> A["初始化起始整数 k = 1 与总和 ans = 0"]
    A --> B["外层循环枚举第 i 块 (1 至 n)"]
    B --> C["内层计算连续 i 个数 k 至 k+i-1 的取模乘积 x"]
    C --> D["累加块积 ans = (ans + x) % mod 且 k += i"]
    D --> B
    B -->|"所有块累加完"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3792 Sum of Increasing Product Blocks.js](./3792%20Sum%20of%20Increasing%20Product%20Blocks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-increasing-product-blocks/description/
 */

function sumOfBlocks(n) {
    const mod = 1000000007;
    let k = 1;
    let ans = 0;
    for(let i = 1; i <= n; i++){
        let x = 1;
        for(let j = k; j < k + i; j++){
            x = x * j % mod;
        }
        ans = (ans + x) % mod;
        k += i;
    }
    return ans;
}
```

### Go

> 源码：[3792 Sum of Increasing Product Blocks.go](./3792%20Sum%20of%20Increasing%20Product%20Blocks.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-increasing-product-blocks/description/

func sumOfBlocks(n int) (ans int) {
	const mod int = 1e9 + 7
	k := 1
	for i := 1; i <= n; i++ {
		x := 1
		for j := k; j < k+i; j++ {
			x = x * j % mod
		}
		ans = (ans + x) % mod
		k += i
	}
	return
}
```

### Rust

> 源码：[3792 Sum of Increasing Product Blocks.rs](./3792%20Sum%20of%20Increasing%20Product%20Blocks.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-increasing-product-blocks/description/

impl Solution {
    pub fn sum_of_blocks(n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ans = 0i64;
        let mut k = 1i64;
        for i in 1..=(n as i64) {
            let mut x = 1i64;
            for j in k..(k + i) {
                x = x * j % MOD;
            }
            ans = (ans + x) % MOD;
            k += i;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3792](https://leetcode.cn/problems/sum-of-increasing-product-blocks/description/) · [LeetCode #3792](https://leetcode.com/problems/sum-of-increasing-product-blocks/description/)。
