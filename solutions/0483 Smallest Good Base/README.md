# [483. 最小好进制 (Smallest Good Base)](https://leetcode.cn/problems/smallest-good-base/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-good-base/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-good-base/description/) | 源码：[JavaScript](./483%20Smallest%20Good%20Base.js) · [Go](./483%20Smallest%20Good%20Base.go) · [Rust](./483%20Smallest%20Good%20Base.rs)

## 题目描述

<p>以字符串的形式给出 <code>n</code>&nbsp;, 以字符串的形式返回<em> <code>n</code> 的最小 <strong>好进制</strong> </em>&nbsp;。</p>

<p>如果 <code>n</code> 的 &nbsp;<code>k(k&gt;=2)</code>&nbsp;进制数的所有数位全为1，则称&nbsp;<code>k(k&gt;=2)</code>&nbsp;是 <code>n</code> 的一个&nbsp;<strong>好进制&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = "13"
<strong>输出：</strong>"3"
<strong>解释：</strong>13 的 3 进制是 111。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = "4681"
<strong>输出：</strong>"8"
<strong>解释：</strong>4681 的 8 进制是 11111。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = "1000000000000000000"
<strong>输出：</strong>"999999999999999999"
<strong>解释：</strong>1000000000000000000 的 999999999999999999 进制是 11。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n</code> 的取值范围是&nbsp;<code>[3, 10<sup>18</sup>]</code></li>
	<li><code>n</code> 没有前导 0</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 找最小进制 $k\ge 2$，使 $n$ 在该进制下全是 $1$。 $k=n-1$ 一定可行（ $11_k$），但 $n$ 达 $10^{18}$，不能从 $2$ 扫到 $n$。
>
> 位数 $m+1$ 满足 $m<60$。从大 $m$ 往小枚举，对 $k$ 二分使 $1+k+\cdots+k^m$ 等于 $n$。更大的 $m$ 对应更小的 $k$，因此从 $63$ 向下能先碰到最小进制。
>
> 等比和关于 $k$ 单调，二分有意义。找不到则退回 $n-1$。

假设 $n$ 在 $k$ 进制下的所有位数均为 $1$，且位数为 $m+1$，那么有式子 ①：

$$
n=k^0+k^1+k^2+...+k^m
$$

当 $m=0$ 时，上式 $n=1$，而题目 $n$ 取值范围为 $[3, 10^{18}]$，因此 $m>0$。

当 $m=1$ 时，上式 $n=k^0+k^1=1+k$，即 $k = n - 1 \ge 2$。

我们来证明一般情况下的两个结论，以帮助解决本题。

**结论一：** $m<\log _{k} n$

注意到式子 ① 是个首项为 $1$，且公比为 $k$ 的等比数列。利用等比数列求和公式，我们可以得出：

$$
n=\frac{1-k^{m+1}}{1-k}
$$

变形得：

$$
k^{m+1}=k \times n-n+1 < k \times n
$$

移项得：

$$
m<\log _{k} n
$$

题目 $n$ 取值范围为 $[3, 10^{18}]$，又因为 $k \ge 2$，因此 $m<\log _{k} n<\log _{2} 10^{18}<60$。

依据结论一， $m$ 的取值落在 $[1, \log_k n)$ 内，且 $m=1$ 时 $k=n-1$ 必然有解。位数越大，对应的进制越小，因此从 $m=63$ 向下枚举，第一个使等比和等于 $n$ 的 $k$ 就是最小好进制。

对固定的 $m$，等比和 $1+k+\cdots+k^m$ 关于 $k$ 单调递增。在 $[2, n-1]$ 上二分 $k$，找到使该和大于等于 $n$ 的最小整数，再检查它是否恰好等于 $n$。乘法溢出时把和视为大于 $n$。若所有位数都未命中，返回 $n-1$。

时间复杂度 $O(\log^2 n)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The smallest base $k\ge 2$ in which $n$ is all ones. $k=n-1$ always works ($11_k$), but $n$ can be $10^{18}$, so scanning $k$ is impossible.
>
> The number of ones $m+1$ satisfies $m<60$. Try $m$ from large to small and binary-search $k$ so that $1+k+\cdots+k^m=n$. A larger $m$ yields a smaller $k$, so going downward finds the smallest base first.
>
> The geometric sum is monotone in $k$, so the binary search is valid. If none hits, fall back to $n-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大整数字符串 n"]) --> A["从最大可能位数 m 到 2 递减枚举全 1 长度"]
    A --> B["根据 k^m 小于 n 确定底数 k 的二分上下界"]
    B --> C["计算等比求和 sum = 1 + k + ... + k^m"]
    C --> D{"sum 与 n 大小关系?"}
    D -->|"相等"| Z(["返回当前最小好进制 k"])
    D -->|"偏小或偏大"| E["收缩二分区间 lo 或 hi 继续查找"]
    E -->|"当前 m 无解"| A
    A -->|"未找到更小底数"| F(["返回兜底进制 n - 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[483 Smallest Good Base.js](./483%20Smallest%20Good%20Base.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-good-base/description/
 */

/**
 * @param {string} n
 * @return {string}
 */
var smallestGoodBase = function (n) {
  const num = BigInt(n);
  for (let m = Math.floor(Math.log2(Number(num))) + 1; m >= 2; m--) {
    let lo = 2n, hi = BigInt(Math.floor(Math.pow(Number(num), 1 / m))) + 1n;
    while (lo <= hi) {
      const mid = (lo + hi) / 2n;
      let sum = 0n;
      for (let i = 0; i <= m; i++) sum = sum * mid + 1n;
      if (sum === num) return mid.toString();
      if (sum < num) lo = mid + 1n; else hi = mid - 1n;
    }
  }
  return (num - 1n).toString();
};
```

### Go

> 源码：[483 Smallest Good Base.go](./483%20Smallest%20Good%20Base.go)

```go
// @desc see:https://leetcode.com/problems/smallest-good-base/description/

import (
	"math"
	"math/bits"
	"strconv"
)

func smallestGoodBase(n string) string {
	nVal, _ := strconv.Atoi(n)
	mMax := bits.Len(uint(nVal)) - 1
	for m := mMax; m > 1; m-- {
		k := int(math.Pow(float64(nVal), 1/float64(m)))
		mul, sum := 1, 1
		for i := 0; i < m; i++ {
			mul *= k
			sum += mul
		}
		if sum == nVal {
			return strconv.Itoa(k)
		}
	}
	return strconv.Itoa(nVal - 1)
}
```

### Rust

> 源码：[483 Smallest Good Base.rs](./483%20Smallest%20Good%20Base.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-good-base/description/

impl Solution {
    fn write_u64(value: u64, mut target: String) -> String {
        use std::fmt::Write;

        target.clear();

        write!(target, "{value}").unwrap();

        target
    }

    fn get_value(base: u64, length: u32) -> u64 {
        let base = u128::from(base);

        ((base.pow(length) - 1) / (base - 1)) as _
    }

    pub fn smallest_good_base(n: String) -> String {
        let n_value = n.parse::<u64>().unwrap();

        #[expect(clippy::cast_precision_loss, reason = "optimal")]
        let n_f64 = n_value as f64;

        for length in (3..65 - n_value.leading_zeros()).rev() {
            let base = n_f64.powf(f64::from(length - 1).recip()) as u64;

            if Self::get_value(base, length) == n_value {
                return Self::write_u64(base, n);
            }
        }

        Self::write_u64(n_value - 1, n)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Go 题解实现参考自 [halfrost/LeetCode-Go](https://github.com/halfrost/LeetCode-Go)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #483](https://leetcode.cn/problems/smallest-good-base/description/) · [LeetCode #483](https://leetcode.com/problems/smallest-good-base/description/)。
