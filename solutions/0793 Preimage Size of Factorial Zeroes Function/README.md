# [793. 阶乘函数后 K 个零 (Preimage Size of Factorial Zeroes Function)](https://leetcode.cn/problems/preimage-size-of-factorial-zeroes-function/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/preimage-size-of-factorial-zeroes-function/description/) · [LeetCode 英文题面](https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/description/) | 源码：[JavaScript](./793%20Preimage%20Size%20of%20Factorial%20Zeroes%20Function.js) · [Go](./793%20Preimage%20Size%20of%20Factorial%20Zeroes%20Function.go) · [Rust](./793%20Preimage%20Size%20of%20Factorial%20Zeroes%20Function.rs)

## 题目描述

<p>&nbsp;<code>f(x)</code>&nbsp;是&nbsp;<code>x!</code>&nbsp;末尾是 0 的数量。回想一下&nbsp;<code>x! = 1 * 2 * 3 * ... * x</code>，且 <code>0! = 1</code>&nbsp;。</p>

<ul>
	<li>例如，&nbsp;<code>f(3) = 0</code>&nbsp;，因为 <code>3! = 6</code> 的末尾没有 0 ；而 <code>f(11) = 2</code>&nbsp;，因为 <code>11!= 39916800</code> 末端有 2 个 0 。</li>
</ul>

<p>给定&nbsp;<code>k</code>，找出返回能满足 <code>f(x) = k</code>&nbsp;的非负整数 <code>x</code>&nbsp;的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong><strong> </strong></p>

<pre>
<strong>输入：</strong>k = 0<strong>
输出：</strong>5<strong>
解释：</strong>0!, 1!, 2!, 3!, 和 4!&nbsp;均符合 k = 0 的条件。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>k = 5
<strong>输出：</strong>0
<strong>解释：</strong>没有匹配到这样的 x!，符合 k = 5 的条件。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> k = 3
<strong>输出:</strong> 5
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> $f(x)$ 为 $x!$ 尾零个数，问有多少 $x$ 使 $f(x)=k$。 $f$ 单调不降且会跳过某些值，跳过则答案为 $0$，否则一段连续 $x$ 同值，长度多为 $5$。
>
> 最小的满足 $f(x)\ge k$ 的 $x$ 记为 $g(k)$，所求即 $g(k+1)-g(k)$。 $f(x)\ge x/5$，故在 $[0,5k]$ 上二分 $g$。

定义 $f(x)$ 为 $x!$ 末尾零的个数，那么

$$
f(x)=
\begin{cases}
0, x=0\\
x/5+f(x/5), x>0
\end{cases}
$$

定义 $g(k)$ 表示 $x!$ 末尾为零的个数为 $k$ 的最小的 $x$ 值，那么题目等价于求解 $g(k+1)-g(k)$。

由于 $g(k)$ 是单调递增的，因此可以使用二分查找求解 $g(k)$。

同时，由于 $f(x)=x/5+f(x/5) \ge x/5$，因此 $f(5k)\ge k$。所以，求解 $g(k)$ 时，二分的右边界可以取 $5k$。

时间复杂度 $O(\log^2 k)$。其中 $k$ 为题目给定的整数。二分查找 $g(k)$ 的时间复杂度为 $O(\log k)$，计算 $f(x)$ 的时间复杂度为 $O(\log x)$，因此总时间复杂度为 $O(\log^2 k)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $f(x)$ is the trailing zeros of $x!$. The preimage of $k$ is empty when $f$ skips $k$, otherwise a run of $x$ (usually length $5$).
>
> $g(k)$ is the least $x$ with $f(x)\ge k$; the answer is $g(k+1)-g(k)$. Since $f(x)\ge x/5$, binary-search $g$ in $[0,5k]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标尾零数 k"]) --> A["定义尾零函数 f(x) = ∑ floor(x / 5^i)"]
    A --> B["构造下界二分 g(t)：找最小 x 使 f(x) ≥ t"]
    B --> C["在 [0, 5k+5] 内分别二分求出 g(k) 与 g(k+1)"]
    C --> D["区间长度 g(k+1) - g(k) 即满足 f(x) == k 的个数"]
    D --> Z(["返回 g(k+1) - g(k)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[793 Preimage Size of Factorial Zeroes Function.js](./793%20Preimage%20Size%20of%20Factorial%20Zeroes%20Function.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/description/
 */

/**
 * @param {number} k
 * @return {number}
 */
var preimageSizeFZF = function(k) {
  return findUpperBound(k) - findLowerBound(k);
};

function findLowerBound(k) {
  let left = 0;
  let right = 5 * (10 ** 10);

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const zeroes = countTrailingZeroes(mid);

    if (zeroes < k) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}

function findUpperBound(k) {
  let left = 0;
  let right = 5 * (10 ** 10);

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const zeroes = countTrailingZeroes(mid);

    if (zeroes <= k) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}

function countTrailingZeroes(n) {
  let count = 0;
  let powerOfFive = 5;

  while (n >= powerOfFive) {
    count += Math.floor(n / powerOfFive);
    powerOfFive *= 5;
  }

  return count;
}
```

### Go

> 源码：[793 Preimage Size of Factorial Zeroes Function.go](./793%20Preimage%20Size%20of%20Factorial%20Zeroes%20Function.go)

```go
// @desc see:https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/description/

func preimageSizeFZF(k int) int {
	f := func(x int) int {
		res := 0
		for x != 0 {
			x /= 5
			res += x
		}
		return res
	}

	g := func(k int) int {
		left, right := 0, k*5
		for left < right {
			mid := (left + right) >> 1
			if f(mid) >= k {
				right = mid
			} else {
				left = mid + 1
			}
		}
		return left
	}

	return g(k+1) - g(k)
}
```

### Rust

> 源码：[793 Preimage Size of Factorial Zeroes Function.rs](./793%20Preimage%20Size%20of%20Factorial%20Zeroes%20Function.rs)

```rust
// @desc see:https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/description/

use std::cmp::Ordering;

impl Solution {
    // Number of trailing zeros in (5 * n)!: https://oeis.org/A191610.
    fn f(mut n: u32) -> u32 {
        let mut result = 0;

        while n != 0 {
            result += n;
            n /= 5;
        }

        result
    }

    pub fn preimage_size_fzf(k: i32) -> i32 {
        let k = k.cast_unsigned();
        let mut left = (k + 1) * 4 / 5;
        let mut right = k;

        while left < right {
            let middle = u32::midpoint(left, right);

            match Self::f(middle).cmp(&k) {
                Ordering::Less => left = middle + 1,
                Ordering::Equal => return 5,
                Ordering::Greater => right = middle,
            }
        }

        if Self::f(left) == k { 5 } else { 0 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #793](https://leetcode.cn/problems/preimage-size-of-factorial-zeroes-function/description/) · [LeetCode #793](https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/description/)。
