# [2338. 统计理想数组的数目 (Count the Number of Ideal Arrays)](https://leetcode.cn/problems/count-the-number-of-ideal-arrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`、`数论`、`质因数分解`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-ideal-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-ideal-arrays/description/) | 源码：[JavaScript](./2338%20Count%20the%20Number%20of%20Ideal%20Arrays.js) · [Go](./2338%20Count%20the%20Number%20of%20Ideal%20Arrays.go) · [Rust](./2338%20Count%20the%20Number%20of%20Ideal%20Arrays.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>maxValue</code> ，用于描述一个 <strong>理想数组</strong> 。</p>

<p>对于下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的整数数组 <code>arr</code> ，如果满足以下条件，则认为该数组是一个 <strong>理想数组</strong> ：</p>

<ul>
	<li>每个 <code>arr[i]</code> 都是从 <code>1</code> 到 <code>maxValue</code> 范围内的一个值，其中 <code>0 &lt;= i &lt; n</code> 。</li>
	<li>每个 <code>arr[i]</code> 都可以被 <code>arr[i - 1]</code> 整除，其中 <code>0 &lt; i &lt; n</code> 。</li>
</ul>

<p>返回长度为 <code>n</code> 的 <strong>不同</strong> 理想数组的数目。由于答案可能很大，返回对 <code>10<sup>9</sup> + 7</code> 取余的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 2, maxValue = 5
<strong>输出：</strong>10
<strong>解释：</strong>存在以下理想数组：
- 以 1 开头的数组（5 个）：[1,1]、[1,2]、[1,3]、[1,4]、[1,5]
- 以 2 开头的数组（2 个）：[2,2]、[2,4]
- 以 3 开头的数组（1 个）：[3,3]
- 以 4 开头的数组（1 个）：[4,4]
- 以 5 开头的数组（1 个）：[5,5]
共计 5 + 2 + 1 + 1 + 1 = 10 个不同理想数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 5, maxValue = 3
<strong>输出：</strong>11
<strong>解释：</strong>存在以下理想数组：
- 以 1 开头的数组（9 个）：
   - 不含其他不同值（1 个）：[1,1,1,1,1] 
   - 含一个不同值 2（4 个）：[1,1,1,1,2], [1,1,1,2,2], [1,1,2,2,2], [1,2,2,2,2]
   - 含一个不同值 3（4 个）：[1,1,1,1,3], [1,1,1,3,3], [1,1,3,3,3], [1,3,3,3,3]
- 以 2 开头的数组（1 个）：[2,2,2,2,2]
- 以 3 开头的数组（1 个）：[3,3,3,3,3]
共计 9 + 1 + 1 = 11 个不同理想数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= maxValue &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 理想数组要求后项能整除前项。 $n$ 与 $\textit{maxValue}$ 均可达 $10^4$，不能枚举数组。一条严格倍增链的长度不超过 $\log \textit{maxValue}$。
>
> 先统计以 $i$ 结尾、含 $j$ 个不同值的链数 $f[i][j]$，再把长度为 $j$ 的链用隔板法扩成 $n$ 位，乘组合数 $c_{n-1}^{j-1}$。组合数按行递推，链长上限取 $16$。

设 $f[i][j]$ 表示以 $i$ 结尾，且由 $j$ 个不同元素构成的序列的方案数。初始值 $f[i][1]=1$。

考虑 $n$ 个小球，最终划分为 $j$ 份，那么可以用“隔板法”，即在 $n-1$ 个位置上插入 $j-1$ 个隔板，那么组合数为 $c_{n-1}^{j-1}$。

我们可以预处理组合数 $c[i][j]$，根据递推公式 $c[i][j]=c[i-1][j]+c[i-1][j-1]$ 求得，特别地，当 $j=0$ 时， $c[i][j]=1$。

最终的答案为

$$
\sum\limits_{i=1}^{k}\sum\limits_{j=1}^{\log_2 k + 1} f[i][j] \times c_{n-1}^{j-1}
$$

其中 $k$ 表示数组的最大值，即 $\textit{maxValue}$。

时间复杂度 $O(m \log^2 m)$，空间复杂度 $O(m \log m)$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each next value must be a multiple of the previous. Both $n$ and $\textit{maxValue}$ reach $10^4$, so arrays cannot be listed. A strictly multiplying chain has length at most $\log \textit{maxValue}$.
>
> Count chains $f[i][j]$ that end at $i$ with $j$ distinct values, then expand a chain of $j$ values into $n$ positions by stars and bars, multiplying $c_{n-1}^{j-1}$. Combinations are built row-wise; chain length is capped at $16$.

Let $f[i][j]$ represent the number of sequences ending with $i$ and consisting of $j$ distinct elements. The initial value is $f[i][1] = 1$.

Consider $n$ balls, which are eventually divided into $j$ parts. Using the "separator method," we can insert $j-1$ separators into the $n-1$ positions, and the number of combinations is $c_{n-1}^{j-1}$.

We can preprocess the combination numbers $c[i][j]$ using the recurrence relation $c[i][j] = c[i-1][j] + c[i-1][j-1]$. Specifically, when $j=0$, $c[i][j] = 1$.

The final answer is:

$$
\sum\limits_{i=1}^{k}\sum\limits_{j=1}^{\log_2 k + 1} f[i][j] \times c_{n-1}^{j-1}
$$

where $k$ represents the maximum value of the array, i.e., $\textit{maxValue}$.

The time complexity is $O(m \log^2 m)$, and the space complexity is $O(m \log m)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与上限 maxValue"]) --> A["预处理杨辉三角组合数 c[i][j] (j 小于 16)"]
    A --> B["DP 统计以值 i 结尾且含 j 个不同值的倍增链数 f[i][j]"]
    B --> C["枚举链尾倍数转移到 f[k*i][j+1]"]
    C --> D["用隔板法将长度 j 的链扩成 n 位: 乘以 c[n-1][j-1]"]
    D --> E["累加所有合法状态并对 1e9+7 取模"]
    E --> Z(["返回理想数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2338 Count the Number of Ideal Arrays.js](./2338%20Count%20the%20Number%20of%20Ideal%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-ideal-arrays/description/
 */

/**
 * @param {number} n
 * @param {number} maxValue
 * @return {number}
 */
function idealArrays(n, maxValue) {
    const mod = 1e9 + 7;
    const c = Array.from({
        length: n
    }, ()=>Array(16).fill(0));
    for(let i = 0; i < n; i++){
        for(let j = 0; j <= i && j < 16; j++){
            if (j === 0) {
                c[i][j] = 1;
            } else {
                c[i][j] = (c[i - 1][j] + c[i - 1][j - 1]) % mod;
            }
        }
    }
    const f = Array.from({
        length: maxValue + 1
    }, ()=>Array(16).fill(0));
    for(let i = 1; i <= maxValue; i++){
        f[i][1] = 1;
    }
    for(let j = 1; j < 15; j++){
        for(let i = 1; i <= maxValue; i++){
            for(let k = 2; k * i <= maxValue; k++){
                f[k * i][j + 1] = (f[k * i][j + 1] + f[i][j]) % mod;
            }
        }
    }
    let ans = 0;
    for(let i = 1; i <= maxValue; i++){
        for(let j = 1; j < 16; j++){
            ans = (ans + f[i][j] * c[n - 1][j - 1]) % mod;
        }
    }
    return ans;
}
```

### Go

> 源码：[2338 Count the Number of Ideal Arrays.go](./2338%20Count%20the%20Number%20of%20Ideal%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-ideal-arrays/description/

func idealArrays(n int, maxValue int) (ans int) {
	const mod = int(1e9 + 7)
	c := make([][]int, n)
	for i := 0; i < n; i++ {
		c[i] = make([]int, 16)
		for j := 0; j <= i && j < 16; j++ {
			if j == 0 {
				c[i][j] = 1
			} else {
				c[i][j] = (c[i-1][j] + c[i-1][j-1]) % mod
			}
		}
	}

	f := make([][16]int, maxValue+1)
	for i := 1; i <= maxValue; i++ {
		f[i][1] = 1
	}
	for j := 1; j < 15; j++ {
		for i := 1; i <= maxValue; i++ {
			for k := 2; k*i <= maxValue; k++ {
				f[k*i][j+1] = (f[k*i][j+1] + f[i][j]) % mod
			}
		}
	}

	for i := 1; i <= maxValue; i++ {
		for j := 1; j < 16; j++ {
			ans = (ans + f[i][j]*c[n-1][j-1]) % mod
		}
	}
	return
}
```

### Rust

> 源码：[2338 Count the Number of Ideal Arrays.rs](./2338%20Count%20the%20Number%20of%20Ideal%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-ideal-arrays/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn exp_mod(mut base: u64, mut exponent: u32) -> u64 {
        let mut result = 1;

        loop {
            if exponent & 1 != 0 {
                result = (result * base) % Self::MODULUS;
            }

            exponent >>= 1;

            if exponent == 0 {
                break;
            }

            base = (base * base) % Self::MODULUS;
        }

        result
    }

    fn mod_inverse(x: u64) -> u64 {
        Self::exp_mod(x, Self::MODULUS as u32 - 2)
    }

    pub fn ideal_arrays(n: i32, max_value: i32) -> i32 {
        let n = n.cast_unsigned() as usize;
        let max_value = max_value.cast_unsigned() as usize;

        #[expect(clippy::manual_bit_width, reason = "compatibility")]
        let max_unique_values = n.min((usize::BITS - max_value.leading_zeros()) as _);

        let mut cache = vec![0_u32; max_value * max_unique_values].into_boxed_slice();
        let mut iter = cache.chunks_exact_mut(max_value);
        let mut prev_row = iter.next().unwrap();
        let mut start = 1;

        prev_row.fill(1);

        iter.for_each(|current_row| {
            (start..).zip(&prev_row[start - 1..]).for_each(|(value, &count)| {
                if count != 0 {
                    let mut index = value * 2 - 1;

                    while let Some(target) = current_row.get_mut(index) {
                        *target += count;

                        index += value;
                    }
                }
            });

            prev_row = current_row;
            start <<= 1;
        });

        let mut factorials = vec![0_u32; n].into_boxed_slice();
        let mut factorial = 1;

        (1..).zip(&mut *factorials).for_each(|(factor, target)| {
            *target = factorial as _;
            factorial = (factorial * factor) % Self::MODULUS;
        });

        let top = u64::from(*factorials.last().unwrap());

        cache
            .chunks_exact(max_value)
            .enumerate()
            .fold(0, |mut result, (k, row)| {
                let count = row[(1 << k) - 1..].iter().sum::<u32>();

                let combinations = (top
                    * Self::mod_inverse((u64::from(factorials[k]) * u64::from(factorials[n - 1 - k])) % Self::MODULUS))
                    % Self::MODULUS;

                result += (combinations * u64::from(count) % Self::MODULUS) as u32;

                result.checked_sub(Self::MODULUS as _).unwrap_or(result)
            }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2338](https://leetcode.cn/problems/count-the-number-of-ideal-arrays/description/) · [LeetCode #2338](https://leetcode.com/problems/count-the-number-of-ideal-arrays/description/)。
