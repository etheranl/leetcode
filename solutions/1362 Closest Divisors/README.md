# [1362. 最接近的因数 (Closest Divisors)](https://leetcode.cn/problems/closest-divisors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-divisors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-divisors/description/) | 源码：[JavaScript](./1362%20Closest%20Divisors.js) · [Go](./1362%20Closest%20Divisors.go) · [Rust](./1362%20Closest%20Divisors.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>num</code>，请你找出同时满足下面全部要求的两个整数：</p>

<ul>
	<li>两数乘积等于 &nbsp;<code>num + 1</code>&nbsp;或&nbsp;<code>num + 2</code></li>
	<li>以绝对差进行度量，两数大小最接近</li>
</ul>

<p>你可以按任意顺序返回这两个整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = 8
<strong>输出：</strong>[3,3]
<strong>解释：</strong>对于 num + 1 = 9，最接近的两个因数是 3 &amp; 3；对于 num + 2 = 10, 最接近的两个因数是 2 &amp; 5，因此返回 3 &amp; 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = 123
<strong>输出：</strong>[5,25]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>num = 999
<strong>输出：</strong>[40,25]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 找乘积为 $\textit{num}+1$ 或 $\textit{num}+2$ 的一对因数，使二者差最小。 $\textit{num} \le 10^9$，不能从 $1$ 扫到 $x$。差最小的一对必在 $\sqrt{x}$ 附近，故从 $\lfloor\sqrt{x}\rfloor$ 向下找第一个整除者。对 $\textit{num}+1$ 与 $\textit{num}+2$ 各求一对，取差更小者。

我们设计一个函数 $f(x)$，该函数返回乘积等于 $x$ 的两个数，且这两个数的差的绝对值最小。我们可以从 $\sqrt{x}$ 开始枚举 $i$，如果 $x$ 能被 $i$ 整除，那么 $\frac{x}{i}$ 就是另一个因数，此时我们就找到了一个乘积等于 $x$ 的两个因数，我们将其返回即可。否则我们减小 $i$ 的值，继续枚举。

接下来，我们只需要分别计算 $f(\textit{num} + 1)$ 和 $f(\textit{num} + 2)$，然后比较两个函数的返回值，返回差的绝对值更小的那个即可。

时间复杂度 $O(\sqrt{\textit{num}})$，空间复杂度 $O(1)$。其中 $\textit{num}$ 是给定的整数。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Find a factor pair of $\textit{num}+1$ or $\textit{num}+2$ with the smallest gap. $\textit{num} \le 10^9$ forbids scanning up to $x$. The closest pair sits near $\sqrt{x}$, so we walk downward from $\lfloor\sqrt{x}\rfloor$ until a divisor appears. Do this for both $\textit{num}+1$ and $\textit{num}+2$ and keep the tighter pair.

We design a function $f(x)$ that returns two numbers whose product equals $x$ and the absolute difference between these two numbers is the smallest. We can start enumerating $i$ from $\sqrt{x}$. If $x$ can be divided by $i$, then $\frac{x}{i}$ is another factor. At this point, we have found two factors whose product equals $x$. We can return them directly. Otherwise, we decrease the value of $i$ and continue to enumerate.

Next, we only need to calculate $f(\textit{num} + 1)$ and $f(\textit{num} + 2)$ respectively, and then compare the return values of the two functions. We return the one with the smaller absolute difference.

The time complexity is $O(\sqrt{\textit{num}})$, and the space complexity is $O(1)$, where $\textit{num}$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A["定义函数求乘积为 x 且差最小的因数对"]
    A --> B["从 floor(sqrt(x)) 向下枚举第一个整除 x 的因数 i"]
    B --> C["分别对 num+1 与 num+2 求解因数对 pair1, pair2"]
    C --> D{"pair1 的两数差 ≤ pair2 的两数差?"}
    D -->|"是"| E(["返回 pair1"])
    D -->|"否"| F(["返回 pair2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1362 Closest Divisors.js](./1362%20Closest%20Divisors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-divisors/description/
 */

/**
 * @param {number} num
 * @return {number[]}
 */
function closestDivisors(num) {
  const pair1 = findClosestPair(num + 1);
  const pair2 = findClosestPair(num + 2);

  return Math.abs(pair1[1] - pair1[0]) <= Math.abs(pair2[1] - pair2[0]) ? pair1 : pair2;

  function findClosestPair(target) {
    let minDifference = Infinity;
    let pair = [];

    for (let divisor = 1; divisor <= Math.sqrt(target); divisor++) {
      if (target % divisor === 0) {
        const complement = target / divisor;
        const difference = Math.abs(complement - divisor);
        if (difference < minDifference) {
          minDifference = difference;
          pair = [divisor, complement];
        }
      }
    }

    return pair;
  }
}
```

### Go

> 源码：[1362 Closest Divisors.go](./1362%20Closest%20Divisors.go)

```go
// @desc see:https://leetcode.com/problems/closest-divisors/description/

func closestDivisors(num int) []int {
	f := func(x int) []int {
		for i := int(math.Sqrt(float64(x))); ; i-- {
			if x%i == 0 {
				return []int{i, x / i}
			}
		}
	}
	a, b := f(num+1), f(num+2)
	if abs(a[0]-a[1]) < abs(b[0]-b[1]) {
		return a
	}
	return b
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1362 Closest Divisors.rs](./1362%20Closest%20Divisors.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-divisors/description/

use std::num::NonZeroU32;

impl Solution {
    pub fn closest_divisors(num: i32) -> Vec<i32> {
        let num = num.cast_unsigned();
        let num_1 = num + 1;
        let num_2 = num + 2;
        let mut lhs = num_2.isqrt();

        loop {
            let non_zero_lhs = NonZeroU32::new(lhs).unwrap();

            let num = if num_1 % non_zero_lhs == 0 {
                num_1
            } else if num_2 % non_zero_lhs == 0 {
                num_2
            } else {
                lhs -= 1;

                continue;
            };

            return vec![non_zero_lhs.get() as _, (num / non_zero_lhs) as _];
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1362](https://leetcode.cn/problems/closest-divisors/description/) · [LeetCode #1362](https://leetcode.com/problems/closest-divisors/description/)。
