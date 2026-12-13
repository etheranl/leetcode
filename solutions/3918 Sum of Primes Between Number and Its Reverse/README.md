# [3918. 数与其逆序数之间的质数和 (Sum of Primes Between Number and Its Reverse)](https://leetcode.cn/problems/sum-of-primes-between-number-and-its-reverse/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-primes-between-number-and-its-reverse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/) | 源码：[JavaScript](./3918%20Sum%20of%20Primes%20Between%20Number%20and%20Its%20Reverse.js) · [Go](./3918%20Sum%20of%20Primes%20Between%20Number%20and%20Its%20Reverse.go) · [Rust](./3918%20Sum%20of%20Primes%20Between%20Number%20and%20Its%20Reverse.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>令 <code>r</code> 为将 <code>n</code> 的数字反转后得到的整数。</p>

<p>返回从 <code>min(n, r)</code> 到 <code>max(n, r)</code>（包含两端）之间所有 <span data-keyword="prime-number">质数</span> 的&nbsp;<strong>总和</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 13</span></p>

<p><strong>输出：</strong> <span class="example-io">132</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>13 反转后为 31。因此，范围为 <code>[13, 31]</code>。</li>
	<li>该范围内的质数有 13、17、19、23、29 和 31。</li>
	<li>这些质数的总和为 <code>13 + 17 + 19 + 23 + 29 + 31 = 132</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">17</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>10 反转后为 1。因此，范围为 <code>[1, 10]</code>。</li>
	<li>该范围内的质数有 2、3、5 和 7。</li>
	<li>这些质数的总和为 <code>2 + 3 + 5 + 7 = 17</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>8 反转后仍为 8。因此，范围为 <code>[8, 8]</code>。</li>
	<li>该范围内没有质数，所以总和为 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理质数

> **思考**
>
> $n\le 1000$，反转后仍不超过四位，区间长度至多约 $1000$。对区间内每个数做试除判断质数可以接受，但多次询问或重复判断会浪费。
>
> 预先用埃氏筛得到 $1000$ 以内的质数表，再对 $[\min(n,r),\max(n,r)]$ 做一次线性累加即可。
>
> 筛表只需一次 $O(M \log \log M)$，查询本身为区间长度的线性。

我们注意到，数字 $n$ 的反转数 $r$ 不会超过 1000，因此我们可以预处理出 1000 以内的所有质数。

接下来，我们计算 $\textit{low} = \min(n, r)$ 和 $\textit{high} = \max(n, r)$，然后遍历 $[\textit{low}, \textit{high}]$ 范围内的所有整数，如果该整数是质数，则将其加入答案中。

时间复杂度 $O(n)$，空间复杂度 $O(M)$。其中 $M$ 是预处理质数的上限，这里为 1000。

## Solution Explanation (English)

### Solution 1: Precompute Primes

> **Thinking**
>
> $n\le 1000$, so the reverse has at most four digits and the interval length is at most about $1000$. Trial division on each entry is acceptable, but repeating primality tests is wasteful.
>
> Sieve all primes up to $1000$ once, then sum those that fall in $[\min(n,r),\max(n,r)]$.
>
> The sieve is $O(M \log \log M)$ and the query itself is linear in the interval length.

We note that the reversed number $r$ of $n$ will not exceed 1000, so we can precompute all prime numbers up to 1000.

Next, we compute $\textit{low} = \min(n, r)$ and $\textit{high} = \max(n, r)$, then iterate through all integers in the range $[\textit{low}, \textit{high}]$. If an integer is prime, we add it to the answer.

The time complexity is $O(n)$, and the space complexity is $O(M)$, where $M$ is the upper bound used for prime precomputation, which is 1000 here.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n (n ≤ 1000)"]) --> A["埃氏筛预处理 1000 以内质数标记表 isPrime"]
    A --> B["将 n 按十进制数位反转得到逆序数 r"]
    B --> C["确定闭区间 [min(n, r), max(n, r)]"]
    C --> D["遍历区间内每个整数 x，若 isPrime[x] 为真则累加 x"]
    D --> Z(["返回区间内所有质数之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3918 Sum of Primes Between Number and Its Reverse.js](./3918%20Sum%20of%20Primes%20Between%20Number%20and%20Its%20Reverse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/
 */

const LIMIT = 1000;
const isPrime = new Array(LIMIT + 1).fill(true);
isPrime[0] = isPrime[1] = false;
for(let i = 2; i * i <= LIMIT; i++){
    if (isPrime[i]) {
        for(let j = i * i; j <= LIMIT; j += i){
            isPrime[j] = false;
        }
    }
}
/**
 * @param {number} n
 * @return {number}
 */
function sumOfPrimesInRange(n) {
    const r = parseInt(n.toString().split('').reverse().join(''));
    const low = Math.min(n, r);
    const high = Math.max(n, r);
    let sum = 0;
    for(let x = low; x <= high; x++){
        if (isPrime[x]) sum += x;
    }
    return sum;
}
```

### Go

> 源码：[3918 Sum of Primes Between Number and Its Reverse.go](./3918%20Sum%20of%20Primes%20Between%20Number%20and%20Its%20Reverse.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/

var isPrime [1001]bool

func init() {
	for i := 0; i <= 1000; i++ {
		isPrime[i] = true
	}
	isPrime[0], isPrime[1] = false, false
	for i := 2; i*i <= 1000; i++ {
		if isPrime[i] {
			for j := i * i; j <= 1000; j += i {
				isPrime[j] = false
			}
		}
	}
}

func sumOfPrimesInRange(n int) (ans int) {
	r := 0
	for x := n; x > 0; x /= 10 {
		r = r*10 + x%10
	}
	low := min(n, r)
	high := max(n, r)
	for x := low; x <= high; x++ {
		if isPrime[x] {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[3918 Sum of Primes Between Number and Its Reverse.rs](./3918%20Sum%20of%20Primes%20Between%20Number%20and%20Its%20Reverse.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/

use std::mem;

impl Solution {
    fn reverse(mut n: u16) -> u16 {
        let mut result = n % 10;

        loop {
            n /= 10;

            if n == 0 {
                return result;
            }

            result = result * 10 + n % 10;
        }
    }

    pub fn sum_of_primes_in_range(n: i32) -> i32 {
        const PRIMES: &[u16; 168] = &[
            2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103,
            107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223,
            227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347,
            349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463,
            467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607,
            613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743,
            751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883,
            887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997,
        ];

        const PREFIX_SUMS: &[u32; 168] = &[
            2, 5, 10, 17, 28, 41, 58, 77, 100, 129, 160, 197, 238, 281, 328, 381, 440, 501, 568, 639, 712, 791, 874,
            963, 1060, 1161, 1264, 1371, 1480, 1593, 1720, 1851, 1988, 2127, 2276, 2427, 2584, 2747, 2914, 3087, 3266,
            3447, 3638, 3831, 4028, 4227, 4438, 4661, 4888, 5117, 5350, 5589, 5830, 6081, 6338, 6601, 6870, 7141, 7418,
            7699, 7982, 8275, 8582, 8893, 9206, 9523, 9854, 10191, 10538, 10887, 11240, 11599, 11966, 12339, 12718,
            13101, 13490, 13887, 14288, 14697, 15116, 15537, 15968, 16401, 16840, 17283, 17732, 18189, 18650, 19113,
            19580, 20059, 20546, 21037, 21536, 22039, 22548, 23069, 23592, 24133, 24680, 25237, 25800, 26369, 26940,
            27517, 28104, 28697, 29296, 29897, 30504, 31117, 31734, 32353, 32984, 33625, 34268, 34915, 35568, 36227,
            36888, 37561, 38238, 38921, 39612, 40313, 41022, 41741, 42468, 43201, 43940, 44683, 45434, 46191, 46952,
            47721, 48494, 49281, 50078, 50887, 51698, 52519, 53342, 54169, 54998, 55837, 56690, 57547, 58406, 59269,
            60146, 61027, 61910, 62797, 63704, 64615, 65534, 66463, 67400, 68341, 69288, 70241, 71208, 72179, 73156,
            74139, 75130, 76127,
        ];

        let mut n = n as u16;
        let mut n_reversed = Self::reverse(n);

        if n_reversed < n {
            mem::swap(&mut n, &mut n_reversed);
        }

        let i = PRIMES.partition_point(|&x| x < n);
        let s = &PRIMES[i..];
        let j = s.partition_point(|&x| x <= n_reversed);

        (PREFIX_SUMS.get((i + j).wrapping_sub(1)).copied().unwrap_or(0)
            - PREFIX_SUMS.get(i.wrapping_sub(1)).copied().unwrap_or(0))
        .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3918](https://leetcode.cn/problems/sum-of-primes-between-number-and-its-reverse/description/) · [LeetCode #3918](https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/)。
