# [3179. K 秒后第 N 个元素的值 (Find the N-th Value After K Seconds)](https://leetcode.cn/problems/find-the-n-th-value-after-k-seconds/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`组合数学`、`前缀和`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-n-th-value-after-k-seconds/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/description/) | 源码：[JavaScript](./3179%20Find%20the%20N-th%20Value%20After%20K%20Seconds.js) · [Go](./3179%20Find%20the%20N-th%20Value%20After%20K%20Seconds.go) · [Rust](./3179%20Find%20the%20N-th%20Value%20After%20K%20Seconds.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>最初，你有一个长度为 <code>n</code> 的整数数组 <code>a</code>，对所有 <code>0 &lt;= i &lt;= n - 1</code>，都有 <code>a[i] = 1</code> 。每过一秒，你会同时更新每个元素为其前面所有元素的和加上该元素本身。例如，一秒后，<code>a[0]</code> 保持不变，<code>a[1]</code> 变为 <code>a[0] + a[1]</code>，<code>a[2]</code> 变为 <code>a[0] + a[1] + a[2]</code>，以此类推。</p>

<p>返回 <code>k</code> 秒后 <code>a[n - 1]</code> 的<strong>值</strong>。</p>

<p>由于答案可能非常大，返回其对 <code>10<sup>9</sup> + 7</code> <strong>取余 </strong>后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 4, k = 5</span></p>

<p><strong>输出：</strong><span class="example-io">56</span></p>

<p><strong>解释：</strong></p>

<table border="1">
	<tbody>
		<tr>
			<th>时间（秒）</th>
			<th>数组状态</th>
		</tr>
		<tr>
			<td>0</td>
			<td>[1,1,1,1]</td>
		</tr>
		<tr>
			<td>1</td>
			<td>[1,2,3,4]</td>
		</tr>
		<tr>
			<td>2</td>
			<td>[1,3,6,10]</td>
		</tr>
		<tr>
			<td>3</td>
			<td>[1,4,10,20]</td>
		</tr>
		<tr>
			<td>4</td>
			<td>[1,5,15,35]</td>
		</tr>
		<tr>
			<td>5</td>
			<td>[1,6,21,56]</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 5, k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">35</span></p>

<p><strong>解释：</strong></p>

<table border="1">
	<tbody>
		<tr>
			<th>时间（秒）</th>
			<th>数组状态</th>
		</tr>
		<tr>
			<td>0</td>
			<td>[1,1,1,1,1]</td>
		</tr>
		<tr>
			<td>1</td>
			<td>[1,2,3,4,5]</td>
		</tr>
		<tr>
			<td>2</td>
			<td>[1,3,6,10,15]</td>
		</tr>
		<tr>
			<td>3</td>
			<td>[1,4,10,20,35]</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每秒每个位置变成其前缀和。闭式是组合数 $\binom{n+k-1}{n-1}$，但 $n,k\le 1000$ 时直接模拟更直观且取模方便。
>
> 数组长度固定为 $n$，从左更新即可原地做前缀和。
>
> 初始化全 $1$，重复 $k$ 次 $a[i]+=a[i-1]$ 并取模，返回 $a[n-1]$。

我们注意到，整数 $n$ 的范围是 $1 \leq n \leq 1000$，因此我们可以直接模拟这个过程。

我们定义一个长度为 $n$ 的数组 $a$，并初始化所有元素为 $1$。然后我们模拟 $k$ 秒的过程，每一秒我们都更新数组 $a$ 的元素，直到 $k$ 秒结束。

最后，我们返回 $a[n - 1]$ 即可。

时间复杂度 $O(nk)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $a$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each second every entry becomes a prefix sum. The closed form is $\binom{n+k-1}{n-1}$, but $n,k\le 1000$ makes a direct simulation simpler under a modulus.
>
> The array length stays $n$, so prefix sums can be written in place from the left.
>
> Start from all ones, repeat $a[i]+=a[i-1]$ modulo $10^9+7$ for $k$ seconds, and return $a[n-1]$.

We notice that the range of the integer $n$ is $1 \leq n \leq 1000$, so we can directly simulate this process.

We define an array $a$ of length $n$ and initialize all elements to $1$. Then we simulate the process for $k$ seconds, updating the elements of array $a$ every second until $k$ seconds have passed.

Finally, we return $a[n - 1]$.

The time complexity is $O(nk)$, and the space complexity is $O(n)$, where $n$ is the length of the array $a$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与秒数 k"]) --> A["初始化长 n 的全 1 数组 a"]
    A --> B{"外层循环是否还有剩余秒数?"}
    B -->|"是"| C["从 i = 1 至 n - 1 原地求前缀和"]
    C --> D["执行 a[i] = (a[i] + a[i-1]) % (10^9+7)"]
    D --> B
    B --> Z(["返回末位元素 a[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3179 Find the N-th Value After K Seconds.js](./3179%20Find%20the%20N-th%20Value%20After%20K%20Seconds.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function valueAfterKSeconds(n, k) {
    const a = Array(n).fill(1);
    const mod = 10 ** 9 + 7;
    while(k--){
        for(let i = 1; i < n; ++i){
            a[i] = (a[i] + a[i - 1]) % mod;
        }
    }
    return a[n - 1];
}
```

### Go

> 源码：[3179 Find the N-th Value After K Seconds.go](./3179%20Find%20the%20N-th%20Value%20After%20K%20Seconds.go)

```go
// @desc see:https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/description/

func valueAfterKSeconds(n int, k int) int {
	const mod int = 1e9 + 7
	a := make([]int, n)
	for i := range a {
		a[i] = 1
	}
	for ; k > 0; k-- {
		for i := 1; i < n; i++ {
			a[i] = (a[i] + a[i-1]) % mod
		}
	}
	return a[n-1]
}
```

### Rust

> 源码：[3179 Find the N-th Value After K Seconds.rs](./3179%20Find%20the%20N-th%20Value%20After%20K%20Seconds.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn exp_mod(mut base: u64, mut exponent: u64) -> u64 {
        let mut result = 1;

        loop {
            if exponent & 1 != 0 {
                result = (result * base) % Self::MODULUS;

                if exponent == 1 {
                    break;
                }
            }

            exponent >>= 1;
            base = (base * base) % Self::MODULUS;
        }

        result
    }

    // See <https://en.wikipedia.org/wiki/Modular_multiplicative_inverse#Using_Euler's_theorem>.
    fn mod_inv(x: u64) -> u64 {
        Self::exp_mod(x, Self::MODULUS - 2)
    }

    fn binomial(n: u64, k: u64) -> u64 {
        let n_minus_k = n - k;
        let (k, n_minus_k) = if n_minus_k < k { (n_minus_k, k) } else { (k, n_minus_k) };
        let mut factorial = 1;

        for i in 2..=k {
            factorial = (factorial * i) % Self::MODULUS;
        }

        let factorial_k = factorial;

        for i in k + 1..=n_minus_k {
            factorial = (factorial * i) % Self::MODULUS;
        }

        let factorial_n_minus_k = factorial;

        for i in n_minus_k + 1..=n {
            factorial = (factorial * i) % Self::MODULUS;
        }

        let factorial_n = factorial;

        (factorial_n * Self::mod_inv((factorial_k * factorial_n_minus_k) % Self::MODULUS)) % Self::MODULUS
    }

    pub fn value_after_k_seconds(n: i32, k: i32) -> i32 {
        let n = u64::from(n.cast_unsigned());
        let k = u64::from(k.cast_unsigned());

        Self::binomial(n + k - 1, n - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3179](https://leetcode.cn/problems/find-the-n-th-value-after-k-seconds/description/) · [LeetCode #3179](https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/description/)。
