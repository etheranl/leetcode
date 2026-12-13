# [204. 计数质数 (Count Primes)](https://leetcode.cn/problems/count-primes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`数论`、`素性测试`、`筛法`、`素数筛法`
>
> [力扣中文题面](https://leetcode.cn/problems/count-primes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-primes/description/) | 源码：[JavaScript](./204%20Count%20Primes.js) · [Go](./204%20Count%20Primes.go) · [Rust](./204%20Count%20Primes.rs)

## 题目描述

<p>给定整数 <code>n</code> ，返回 <em>所有小于非负整数&nbsp;<code>n</code>&nbsp;的质数的数量</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 10
<strong>输出：</strong>4
<strong>解释：</strong>小于 10 的质数一共有 4 个, 它们是 2, 3, 5, 7 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 0
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出</strong>：0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 5 * 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：埃氏筛

> **思考**
>
> 对每个 $x$ 试除到 $\sqrt{x}$ 可统计素数，但 $n$ 可达 $5\times 10^6$，重复试除偏慢。若 $x$ 为素数，则 $2x,3x,\ldots$ 必为合数。
>
> 为此用埃氏筛：从小到大扫描，遇到素数便将其倍数标记为合数，最后统计仍为素数的个数。每个合数只被其因子划去，时间约为 $O(n \log \log n)$。

如果 $x$ 是质数，那么大于 $x$ 的 $x$ 的倍数 $2x$,$3x$,… 一定不是质数，因此我们可以从这里入手。

设 $\textit{primes}[i]$ 表示数 $i$ 是不是质数，如果是质数则为 $\textit{true}$，否则为 $\textit{false}$。

我们在 $[2,n]$ 范围内顺序遍历每个数 $i$，如果这个数为质数（ $\textit{primes}[i] = \textit{true}$），质数个数增 1，然后将其所有的倍数 $j$ 都标记为合数（除了该质数本身），即 $\textit{primes}[j]=\textit{false}$，这样在运行结束的时候我们即能知道质数的个数。

时间复杂度 $O(n \log \log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Trial division up to $\sqrt{x}$ counts primes, but $n$ can be $5\times 10^6$, so repeated tests are slow. If $x$ is prime, its multiples $2x,3x,\ldots$ are composite.
>
> The Sieve of Eratosthenes marks those multiples as we scan upward, then counts unmarked values. Each composite is crossed off by a factor, in about $O(n \log\log n)$ time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数上限 n"]) --> A["建合数标记数组 map, 枚举 i 从 2 到 sqrt(n)"]
    A --> B{"map[i] 是否未标记(即质数)?"}
    B -->|"否"| A
    B -->|"是"| C["从 j = i * i 起步长 i 将倍数标为合数"]
    C --> D{"是否遍历完 i ≤ sqrt(n)?"}
    D -->|"否"| A
    D -->|"是"| E["统计 [2, n - 1] 未标记元素个数"]
    E --> Z(["返回质数总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[204 Count Primes.js](./204%20Count%20Primes.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/count-primes/description/
*/

/**
 * @param {number} n
 * @return {number}
 */
var countPrimes = function (n) {
  let map = new Array(n)
    , a = Math.sqrt(n);
  let result = 0;
  for (let i = 2; i <= a; i++) {
    if (!map[i]) {
      for (var j = i * i; j < n; j += i) {
        map[j] = true;
      }
    }
  }
  for (let i = 2; i < n; i++) {
    if (!map[i]) result++;
  }
  return result;
};

console.log(countPrimes(19));
```

### Go

> 源码：[204 Count Primes.go](./204%20Count%20Primes.go)

```go
// @desc see:https://leetcode.com/problems/count-primes/description/

func countPrimes(n int) int {
	primes := make([]bool, n)
	for i := range primes {
		primes[i] = true
	}
	ans := 0
	for i := 2; i < n; i++ {
		if primes[i] {
			ans++
			for j := i + i; j < n; j += i {
				primes[j] = false
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[204 Count Primes.rs](./204%20Count%20Primes.rs)

```rust
// @desc see:https://leetcode.com/problems/count-primes/description/

impl Solution {
    pub fn count_primes(n: i32) -> i32 {
        let n = n.cast_unsigned();

        if n < 3 {
            0
        } else {
            let mut candidates = vec![false; ((n - 2) / 2) as _];

            for (mut i, num) in (3..=(n - 1).isqrt() as _).step_by(2).enumerate() {
                if !candidates[i] {
                    i += num;

                    while let Some(slot) = candidates.get_mut(i) {
                        *slot = true;
                        i += num;
                    }
                }
            }

            let mut result = 1;

            for value in candidates {
                if !value {
                    result += 1;
                }
            }

            result
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #204](https://leetcode.cn/problems/count-primes/description/) · [LeetCode #204](https://leetcode.com/problems/count-primes/description/)。
