# [3821. 二进制中恰好K个1的第N小整数 (Find Nth Smallest Integer With K One Bits)](https://leetcode.cn/problems/find-nth-smallest-integer-with-k-one-bits/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-nth-smallest-integer-with-k-one-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-nth-smallest-integer-with-k-one-bits/description/) | 源码：[JavaScript](./3821%20Find%20Nth%20Smallest%20Integer%20With%20K%20One%20Bits.js) · [Go](./3821%20Find%20Nth%20Smallest%20Integer%20With%20K%20One%20Bits.go) · [Rust](./3821%20Find%20Nth%20Smallest%20Integer%20With%20K%20One%20Bits.rs)

## 题目描述

<p>给你两个正整数 <code>n</code> 和 <code>k</code>。</p>

<p>返回一个整数，表示其二进制表示中&nbsp;<strong>恰好&nbsp;</strong>包含 <code>k</code> 个 1 的第 <code>n</code> 小的正整数。题目保证答案&nbsp;<strong>严格小于</strong> <code>2<sup>50</sup></code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>二进制表示中恰好包含 <code>k = 2</code> 个 1 的前 4 个正整数分别是：</p>

<ul>
	<li><code>3 = 11<sub>2</sub></code></li>
	<li><code>5 = 101<sub>2</sub></code></li>
	<li><code>6 = 110<sub>2</sub></code></li>
	<li><code>9 = 1001<sub>2</sub></code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>二进制表示中恰好包含 <code>k = 1</code> 个 1 的前 3 个正整数分别是：</p>

<ul>
	<li><code>1 = 1<sub>2</sub></code></li>
	<li><code>2 = 10<sub>2</sub></code></li>
	<li><code>4 = 100<sub>2</sub></code></li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>50</sup></code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
	<li>答案严格小于 <code>2<sup>50</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一：组合数学 + 贪心

> **思考**
>
> 求二进制恰好 $k$ 个 $1$ 的第 $n$ 小正整数，答案小于 $2^{50}$。枚举自然数并计数位会远超时限。
>
> 从高位到低位决定该位是否放 $1$：若低 $i$ 位放满剩余 $k$ 个 $1$ 的组合数小于 $n$，则当前位必须为 $1$。
>
> 预处理 $\binom{i}{k}$，自第 $49$ 位向下：若 $n>C(i,k)$ 则置位、扣除组合数并减少剩余 $1$ 的个数。
>
> 试填保证字典序意义下第 $n$ 个恰好 $k$ 个 $1$ 的数被唯一确定。

我们需要找到第 $n$ 个二进制表示中恰好包含 $k$ 个 $1$ 的正整数。我们可以从高位到低位依次确定每一位是 $0$ 还是 $1$。

假设当前处理的是第 $i$ 位（从 $49$ 开始到 $0$），如果我们将该位设置为 $0$，那么剩下的 $k$ 个 $1$ 需要从低 $i$ 位中选择，可能的组合数为 $C(i, k)$。如果 $n$ 大于 $C(i, k)$，说明第 $n$ 个数的第 $i$ 位必须是 $1$，我们将该位设置为 $1$，并将 $n$ 减去 $C(i, k)$，同时将 $k$ 减 $1$（因为我们已经使用了一个 $1$）。否则，我们将该位设置为 $0$。

我们重复上述过程，直到处理完所有位或者 $k$ 减为 $0$。

时间复杂度 $O(\log^2 M)$，空间复杂度 $O(\log^2 M)$。其中 $M$ 是答案的上限 $2^{50}$。

## Solution Explanation (English)

### Solution 1: Combinatorics + Greedy

> **Thinking**
>
> We want the $n$-th positive integer with exactly $k$ ones; it is below $2^{50}$. Scanning naturals and counting bits is far too slow.
>
> Decide bits from high to low: if the ways to place the remaining $k$ ones in the lower $i$ bits are fewer than $n$, the current bit must be $1$.
>
> Precompute $\binom{i}{k}$. From bit $49$ downward, if $n>C(i,k)$ set the bit, subtract that count, and decrease $k$.
>
> This greedy filling uniquely identifies the $n$-th such integer in numerical order.

We need to find the $n$-th smallest positive integer that contains exactly $k$ ones in its binary representation. We can determine each bit from the most significant to the least significant, deciding whether it is $0$ or $1$.

Suppose we are currently processing the $i$-th bit (from $49$ down to $0$). If we set this bit to $0$, then the remaining $k$ ones need to be chosen from the lower $i$ bits, and the number of possible combinations is $C(i, k)$. If $n$ is greater than $C(i, k)$, it implies that the $i$-th bit of the $n$-th number must be $1$. In this case, we set this bit to $1$, subtract $C(i, k)$ from $n$, and decrement $k$ by $1$ (since we have already used one $1$). Otherwise, we set this bit to $0$.

We repeat the above process until all bits are processed or $k$ becomes $0$.

The time complexity is $O(\log^2 M)$, and the space complexity is $O(\log^2 M)$, where $M$ is the upper bound of the answer, $2^{50}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排名 n 与置位数 k"]) --> A["预处理组合数表 C(i, j)"]
    A --> B["从高位 bit = 49 向第 0 位逐位试填"]
    B --> C{"当前位填 0 的组合数 C(bit, k) 小于 n?"}
    C -->|"是"| D["该位必须置 1：扣除组合数 n -= C(bit, k) 且 k--"]
    C -->|"否"| E["该位填 0 继续向下试填"]
    D --> B
    E --> B
    B -->|"试填完所有位"| Z(["返回构造出的第 n 小整数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3821 Find Nth Smallest Integer With K One Bits.js](./3821%20Find%20Nth%20Smallest%20Integer%20With%20K%20One%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-nth-smallest-integer-with-k-one-bits/description/
 */

const MX = 50;
const c = Array.from({
    length: MX
}, ()=>Array(MX + 1).fill(0n));
for(let i = 0; i < MX; i++){
    c[i][0] = 1n;
    for(let j = 1; j <= i; j++){
        c[i][j] = c[i - 1][j - 1] + c[i - 1][j];
    }
}
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function nthSmallest(n, k) {
    let nn = BigInt(n);
    let ans = 0n;
    for(let i = 49; i >= 0; i--){
        if (nn > c[i][k]) {
            nn -= c[i][k];
            ans |= 1n << BigInt(i);
            if (--k === 0) {
                break;
            }
        }
    }
    return Number(ans);
}
```

### Go

> 源码：[3821 Find Nth Smallest Integer With K One Bits.go](./3821%20Find%20Nth%20Smallest%20Integer%20With%20K%20One%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/find-nth-smallest-integer-with-k-one-bits/description/

const MX = 50

var c [MX][MX + 1]int64

func init() {
	for i := 0; i < MX; i++ {
		c[i][0] = 1
		for j := 1; j <= i; j++ {
			c[i][j] = c[i-1][j-1] + c[i-1][j]
		}
	}
}

func nthSmallest(n int64, k int) int64 {
	var ans int64 = 0
	for i := 49; i >= 0; i-- {
		if n > c[i][k] {
			n -= c[i][k]
			ans |= 1 << i
			k--
			if k == 0 {
				break
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3821 Find Nth Smallest Integer With K One Bits.rs](./3821%20Find%20Nth%20Smallest%20Integer%20With%20K%20One%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/find-nth-smallest-integer-with-k-one-bits/description/

impl Solution {
    pub fn nth_smallest(mut n: i64, k: i32) -> i64 {
        const MX: usize = 50;
        let mut c = [[0i64; MX + 1]; MX];
        for i in 0..MX {
            c[i][0] = 1;
            for j in 1..=i {
                c[i][j] = c[i - 1][j - 1] + c[i - 1][j];
            }
        }

        let mut k = k as usize;
        let mut ans = 0i64;
        for i in (0..MX).rev() {
            if n > c[i][k] {
                n -= c[i][k];
                ans |= 1i64 << i;
                k -= 1;
                if k == 0 {
                    break;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3821](https://leetcode.cn/problems/find-nth-smallest-integer-with-k-one-bits/description/) · [LeetCode #3821](https://leetcode.com/problems/find-nth-smallest-integer-with-k-one-bits/description/)。
