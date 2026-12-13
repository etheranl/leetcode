# [3233. 统计不是特殊数字的数字数量 (Find the Count of Numbers Which Are Not Special)](https://leetcode.cn/problems/find-the-count-of-numbers-which-are-not-special/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-count-of-numbers-which-are-not-special/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/description/) | 源码：[JavaScript](./3233%20Find%20the%20Count%20of%20Numbers%20Which%20Are%20Not%20Special.js) · [Go](./3233%20Find%20the%20Count%20of%20Numbers%20Which%20Are%20Not%20Special.go) · [Rust](./3233%20Find%20the%20Count%20of%20Numbers%20Which%20Are%20Not%20Special.rs)

## 题目描述

<p>给你两个<strong> 正整数 </strong><code>l</code> 和 <code>r</code>。对于任何数字 <code>x</code>，<code>x</code> 的所有正因数（除了 <code>x</code> 本身）被称为 <code>x</code> 的 <strong>真因数</strong>。</p>

<p><span class="text-only" data-eleid="13" style="white-space: pre;">如果一个数字恰好仅有两个</span> <strong>真因数</strong>，则称该数字为 <strong>特殊数字</strong>。例如：</p>

<ul>
	<li>数字 4 是<strong> 特殊数字</strong>，因为它的真因数为 1 和 2。</li>
	<li>数字 6 不是 <strong>特殊数字</strong>，因为它的真因数为 1、2 和 3。</li>
</ul>

<p>返回区间 <code>[l, r]</code> 内<strong> 不是 特殊数字 </strong>的数字数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 5, r = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[5, 7]</code> 内不存在特殊数字。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 4, r = 16</span></p>

<p><strong>输出：</strong> <span class="reset-io">11</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[4, 16]</code> 内的特殊数字为 4 和 9。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= l &lt;= r &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 特殊数是「恰有 $3$ 个正因子」的数，即质数的平方。 $l,r\le 10^9$，无法遍历区间内每个数做试除。
>
> $[l,r]$ 中的特殊数一一对应 $[\lceil\sqrt{l}\rceil,\lfloor\sqrt{r}\rfloor]$ 中的质数。预处理到 $\sqrt{10^9}$ 的埃氏筛后，数这段内的质数个数，用区间长度减去它。

根据题目描述，我们可以发现，只有质数的平方才是特殊数字。因此，我们可以先预处理出小于等于 $\sqrt{10^9}$ 的所有质数，然后遍历区间 $[\lceil\sqrt{l}\rceil, \lfloor\sqrt{r}\rfloor]$，统计出区间内的质数个数 $\textit{cnt}$，最后返回 $r - l + 1 - \textit{cnt}$ 即可。

时间复杂度 $O(\sqrt{m})$，空间复杂度 $O(\sqrt{m})$。其中 $m = 10^9$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> A special number has exactly three positive divisors, i.e. it is the square of a prime. $l,r\le 10^9$, so trial-dividing every integer in the range is impossible.
>
> Special numbers in $[l,r]$ correspond to primes in $[\lceil\sqrt{l}\rceil,\lfloor\sqrt{r}\rfloor]$. After a sieve up to $\sqrt{10^9}$, count those primes and subtract from the interval length.

According to the problem description, we can observe that only the squares of prime numbers are special numbers. Therefore, we can first preprocess all prime numbers less than or equal to $\sqrt{10^9}$, and then iterate through the interval $[\lceil\sqrt{l}\rceil, \lfloor\sqrt{r}\rfloor]$, counting the number of primes $\textit{cnt}$ in the interval. Finally, we return $r - l + 1 - \textit{cnt}$.

The time complexity is $O(\sqrt{m})$, and the space complexity is $O(\sqrt{m})$, where $m = 10^9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [l, r]"]) --> A["埃氏筛预处理 √10^9 内所有质数"]
    A --> B["计算质数平方根区间 [ceil(√l), floor(√r)]"]
    B --> C["统计该区间内的质数个数 cnt"]
    C --> D["区间总长 (r - l + 1) 减去 cnt"]
    D --> Z(["返回非特殊数字个数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3233 Find the Count of Numbers Which Are Not Special.js](./3233%20Find%20the%20Count%20of%20Numbers%20Which%20Are%20Not%20Special.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/description/
 */

const m = 31623;
const primes = Array(m + 1).fill(true);
(()=>{
    primes[0] = primes[1] = false;
    for(let i = 2; i <= m; ++i){
        if (primes[i]) {
            for(let j = i * 2; j <= m; j += i){
                primes[j] = false;
            }
        }
    }
})();
/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
function nonSpecialCount(l, r) {
    const lo = Math.ceil(Math.sqrt(l));
    const hi = Math.floor(Math.sqrt(r));
    let cnt = 0;
    for(let i = lo; i <= hi; ++i){
        if (primes[i]) {
            ++cnt;
        }
    }
    return r - l + 1 - cnt;
}
```

### Go

> 源码：[3233 Find the Count of Numbers Which Are Not Special.go](./3233%20Find%20the%20Count%20of%20Numbers%20Which%20Are%20Not%20Special.go)

```go
// @desc see:https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/description/

const m = 31623

var primes [m + 1]bool

func init() {
	for i := range primes {
		primes[i] = true
	}
	primes[0] = false
	primes[1] = false
	for i := 2; i <= m; i++ {
		if primes[i] {
			for j := i * 2; j <= m; j += i {
				primes[j] = false
			}
		}
	}
}

func nonSpecialCount(l int, r int) int {
	lo := int(math.Ceil(math.Sqrt(float64(l))))
	hi := int(math.Floor(math.Sqrt(float64(r))))
	cnt := 0
	for i := lo; i <= hi; i++ {
		if primes[i] {
			cnt++
		}
	}
	return r - l + 1 - cnt
}
```

### Rust

> 源码：[3233 Find the Count of Numbers Which Are Not Special.rs](./3233%20Find%20the%20Count%20of%20Numbers%20Which%20Are%20Not%20Special.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/description/

impl Solution {
    fn ceil_isqrt(x: u32) -> u32 {
        let result = x.isqrt();

        result + u32::from(result * result != x)
    }

    fn sieve_of_eratosthenes(max: u32) -> Box<[usize]> {
        let mut states = vec![0; (max / usize::BITS + 1) as usize].into_boxed_slice();

        states[0] = 3; // 0 and 1 are not primes.

        for factor in 2..=max.isqrt() {
            let mut index = factor;

            if states[(index / usize::BITS) as usize] & (1 << (index % usize::BITS)) == 0 {
                index = factor * factor;

                while let Some(state) = states.get_mut((index / usize::BITS) as usize) {
                    *state |= 1 << (index % usize::BITS);
                    index += factor;
                }
            }
        }

        states
    }

    pub fn non_special_count(l: i32, r: i32) -> i32 {
        let left = l.cast_unsigned();
        let right = r.cast_unsigned();
        let ceil_sqrt_left = Self::ceil_isqrt(left);
        let floor_sqrt_right = right.isqrt();
        let primes = Self::sieve_of_eratosthenes(floor_sqrt_right);
        let left_bucket = ceil_sqrt_left / usize::BITS;
        let left_bit = ceil_sqrt_left % usize::BITS;
        let right_bucket = floor_sqrt_right / usize::BITS;
        let right_bit = floor_sqrt_right % usize::BITS;

        let non_primes = if left_bucket == right_bucket {
            (primes[left_bucket as usize] & ((usize::unbounded_shl(1, right_bit + 1 - left_bit) - 1) << left_bit))
                .count_ones()
        } else {
            primes[left_bucket as usize + 1..right_bucket as usize].iter().fold(
                (primes[left_bucket as usize] >> left_bit).count_ones()
                    + (primes[right_bucket as usize] << (usize::BITS - 1 - right_bit)).count_ones(),
                |sum, &state| sum + state.count_ones(),
            )
        };

        let primes = floor_sqrt_right + 1 - ceil_sqrt_left - non_primes;

        (right + 1 - left - primes).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3233](https://leetcode.cn/problems/find-the-count-of-numbers-which-are-not-special/description/) · [LeetCode #3233](https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/description/)。
