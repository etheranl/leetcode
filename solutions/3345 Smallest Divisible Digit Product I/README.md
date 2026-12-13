# [3345. 最小可整除数位乘积 I (Smallest Divisible Digit Product I)](https://leetcode.cn/problems/smallest-divisible-digit-product-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-divisible-digit-product-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-divisible-digit-product-i/description/) | 源码：[JavaScript](./3345%20Smallest%20Divisible%20Digit%20Product%20I.js) · [Go](./3345%20Smallest%20Divisible%20Digit%20Product%20I.go) · [Rust](./3345%20Smallest%20Divisible%20Digit%20Product%20I.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>n</code> 和&nbsp;<code>t</code>&nbsp;。请你返回大于等于&nbsp;<code>n</code>&nbsp;的&nbsp;<strong>最小</strong>&nbsp;整数，且该整数的&nbsp;<strong>各数位之积</strong>&nbsp;能被&nbsp;<code>t</code>&nbsp;整除。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 10, t = 2</span></p>

<p><span class="example-io"><b>输出：</b>10</span></p>

<p><strong>解释：</strong></p>

<p>10 的数位乘积为 0 ，可以被 2 整除，所以它是大于等于 10 且满足题目要求的最小整数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 15, t = 3</span></p>

<p><span class="example-io"><b>输出：</b>16</span></p>

<p><strong>解释：</strong></p>

<p>16 的数位乘积为 6 ，可以被 3 整除，所以它是大于等于 15 且满足题目要求的最小整数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= t &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 求不小于 $n$ 且数位积能被 $t$ 整除的最小整数。 $n \le 100$、 $t \le 10$，每十个数中必出现带 $0$ 的数，其数位积为 $0$，一定被 $t$ 整除。
>
> 因此从 $n$ 起连续检查，步数被常数上限住，不必构造特殊数。
>
> 对每个候选拆位求积，遇到 $p \bmod t = 0$ 即返回。

我们注意到，每 $10$ 个数里一定会出现数位乘积为 $0$ 的整数，因此我们可以直接枚举大于等于 $n$ 的整数，直到找到一个数位乘积能被 $t$ 整除的整数。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We want the smallest integer at least $n$ whose digit product is divisible by $t$. With $n \le 100$ and $t \le 10$, a number containing $0$ appears within ten candidates, and its product $0$ is always divisible by $t$.
>
> So a linear scan from $n$ is bounded by a constant; we need not construct a special number.
>
> For each candidate we multiply digits and return the first $p$ with $p \bmod t = 0$.

We note that within every $10$ numbers, there will definitely be an integer whose digit product is $0$. Therefore, we can directly enumerate integers greater than or equal to $n$ until we find an integer whose digit product is divisible by $t$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 n 与除数 t"]) --> A["置当前候选数 i = n"]
    A --> B["拆解 i 的各位数字计算数位乘积 p"]
    B --> C{"p mod t = 0?"}
    C -->|"是"| Z(["返回当前最小整数 i"])
    C -->|"否"| D["候选数 i 自增 1"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3345 Smallest Divisible Digit Product I.js](./3345%20Smallest%20Divisible%20Digit%20Product%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-divisible-digit-product-i/description/
 */

/**
 * @param {number} n
 * @param {number} t
 * @return {number}
 */
function smallestNumber(n, t) {
    for(let i = n;; ++i){
        let p = 1;
        for(let x = i; x; x = Math.floor(x / 10)){
            p *= x % 10;
        }
        if (p % t === 0) {
            return i;
        }
    }
}
```

### Go

> 源码：[3345 Smallest Divisible Digit Product I.go](./3345%20Smallest%20Divisible%20Digit%20Product%20I.go)

```go
// @desc see:https://leetcode.com/problems/smallest-divisible-digit-product-i/description/

func smallestNumber(n int, t int) int {
	for i := n; ; i++ {
		p := 1
		for x := i; x > 0; x /= 10 {
			p *= x % 10
		}
		if p%t == 0 {
			return i
		}
	}
}
```

### Rust

> 源码：[3345 Smallest Divisible Digit Product I.rs](./3345%20Smallest%20Divisible%20Digit%20Product%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-divisible-digit-product-i/description/

use std::num::NonZero;

impl Solution {
    pub fn smallest_number(n: i32, t: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let t = NonZero::new(t.cast_unsigned()).unwrap();

        while {
            let mut product = 1;
            let mut x = n;

            while x != 0 {
                product *= x % 10;
                x /= 10;
            }

            product % t != 0
        } {
            n += 1;
        }

        n.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3345](https://leetcode.cn/problems/smallest-divisible-digit-product-i/description/) · [LeetCode #3345](https://leetcode.com/problems/smallest-divisible-digit-product-i/description/)。
