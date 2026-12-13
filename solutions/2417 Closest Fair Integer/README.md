# [2417. 最近的公平整数 (Closest Fair Integer) 🔒](https://leetcode.cn/problems/closest-fair-integer/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-fair-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-fair-integer/description/) | 源码：[JavaScript](./2417%20Closest%20Fair%20Integer.js) · [Go](./2417%20Closest%20Fair%20Integer.go) · [Rust](./2417%20Closest%20Fair%20Integer.rs)

## 题目描述

<p>给定一个 <strong>正整数</strong>&nbsp;<code>n</code>。</p>

<p>如果一个整数 <code>k</code> 中的&nbsp;<strong>偶数&nbsp;</strong>位数与<strong> 奇数</strong> 位数相等，那么我们称&nbsp;<code>k</code> 为公平整数。</p>

<p>返回&nbsp;<em><strong>大于或等于&nbsp;</strong></em><code>n</code><em> 的&nbsp;<strong>最小&nbsp;</strong>的公平整数。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> n = 2
<strong>输出:</strong> 10
<strong>解释:</strong> 大于等于 2 的最小的公平整数是 10。
10是公平整数，因为它的偶数和奇数个数相等 (一个奇数和一个偶数)。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = 403
<strong>输出:</strong> 1001
<strong>解释:</strong> 大于或等于 403 的最小的公平整数是 1001。
1001 是公平整数，因为它有相等数量的偶数和奇数 (两个奇数和两个偶数)。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 公平整数要求偶数位与奇数位个数相等，故位数必须为偶数。 $n$ 本身可能已公平；否则要找不小于 $n$ 的最近者。
>
> 若当前位数 $k$ 为奇数，任何 $k$ 位数都不可能公平，直接构造 $k+1$ 位的最小公平数：最高位为 $1$，低一半为 $1$。若 $k$ 为偶数且 $n$ 尚未公平，则对 $n+1$ 递归，直到落入上述两类之一。

我们记 $n$ 的位数为 $k$，奇数位数、偶数位数分别为 $a$ 和 $b$。

- 若 $a=b$，则 $n$ 本身就是 `fair` 的，直接返回 $n$ 即可；
- 否则，若 $k$ 为奇数，那么我们找到 $k+1$ 位的最小 `fair` 数即可，形如 `10000111`；若 $k$ 为偶数，我们直接暴力递归 `closestFair(n+1)` 即可。

时间复杂度 $O(\sqrt{n} \log_{10} n)$。

## Solution Explanation (English)

### Solution 1: Case Discussion

> **Thinking**
>
> A fair integer needs equally many even and odd digits, so its length must be even. $n$ itself may already be fair; otherwise we want the nearest integer that is at least $n$.
>
> If the current length $k$ is odd, no $k$-digit number works; build the smallest $(k+1)$-digit fair number ($1$ followed by zeros, then ones on the lower half). If $k$ is even and $n$ is not yet fair, recurse on $n+1$ until one of these cases applies.

We denote the number of digits of $n$ as $k$, and the number of odd and even digits as $a$ and $b$ respectively.

- If $a = b$, then $n$ itself is `fair`, and we can directly return $n$;
- Otherwise, if $k$ is odd, we can find the smallest `fair` number with $k+1$ digits, in the form of `10000111`. If $k$ is even, we can directly brute force `closestFair(n+1)`.

The time complexity is $O(\sqrt{n} \log_{10} n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["统计 n 的十进制位数 digitCount"]
    A --> B{"digitCount 是否为奇数?"}
    B -->|"是"| C(["构造 digitCount + 1 位的最小公平整数并返回"])
    B -->|"否"| D{"n 的奇数位与偶数位数字个数相等?"}
    D -->|"是"| E(["n 本身已是公平整数，返回 n"])
    D -->|"否"| F["将 n 加 1，继续判断下一整数"]
    F --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2417 Closest Fair Integer.js](./2417%20Closest%20Fair%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-fair-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var closestFair = function(n) {
  const digitCount = n.toString().length;
  if (digitCount % 2 === 1) {
    return smallestFairNumberWithLength(digitCount + 1);
  }

  return hasEqualEvenOddDigits(n) ? n : closestFair(n + 1);

  function hasEqualEvenOddDigits(num) {
    const counts = [0, 0];
    while (num > 0) {
      counts[(num % 10) % 2]++;
      num = Math.floor(num / 10);
    }
    return counts[0] === counts[1];
  }

  function smallestFairNumberWithLength(length) {
    let result = '1';
    for (let i = 1; i <= length / 2; i++) {
      result += '0';
    }
    for (let i = length / 2 + 1; i < length; i++) {
      result += '1';
    }
    return parseInt(result);
  }
};
```

### Go

> 源码：[2417 Closest Fair Integer.go](./2417%20Closest%20Fair%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/closest-fair-integer/description/

func closestFair(n int) int {
	a, b := 0, 0
	t, k := n, 0
	for t > 0 {
		if (t%10)%2 == 1 {
			a++
		} else {
			b++
		}
		k++
		t /= 10
	}
	if a == b {
		return n
	}
	if k%2 == 1 {
		x := int(math.Pow(10, float64(k)))
		y := 0
		for i := 0; i < k>>1; i++ {
			y = y*10 + 1
		}
		return x + y
	}
	return closestFair(n + 1)
}
```

### Rust

> 源码：[2417 Closest Fair Integer.rs](./2417%20Closest%20Fair%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-fair-integer/description/

impl Solution {
    pub fn closest_fair(n: i32) -> i32 {
        let mut cur = n;
        loop {
            let mut a = 0;
            let mut b = 0;
            let mut t = cur;
            let mut k = 0u32;
            while t > 0 {
                if (t % 10) % 2 == 1 {
                    a += 1;
                } else {
                    b += 1;
                }
                k += 1;
                t /= 10;
            }
            if a == b {
                return cur;
            }
            if k % 2 == 1 {
                let x = 10i32.pow(k);
                let mut y = 0;
                for _ in 0..(k >> 1) {
                    y = y * 10 + 1;
                }
                return x + y;
            }
            cur += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2417](https://leetcode.cn/problems/closest-fair-integer/description/) · [LeetCode #2417](https://leetcode.com/problems/closest-fair-integer/description/)。
