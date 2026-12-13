# [829. 连续整数求和 (Consecutive Numbers Sum)](https://leetcode.cn/problems/consecutive-numbers-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/consecutive-numbers-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/consecutive-numbers-sum/description/) | 源码：[JavaScript](./829%20Consecutive%20Numbers%20Sum.js) · [Go](./829%20Consecutive%20Numbers%20Sum.go) · [Rust](./829%20Consecutive%20Numbers%20Sum.rs)

## 题目描述

<p>给定一个正整数 <code>n</code>，返回 <em>连续正整数满足所有数字之和为 <code>n</code>&nbsp;的组数</em> 。&nbsp;</p>

<p>&nbsp;</p>

<p><strong>示</strong><strong>例 1:</strong></p>

<pre>
<strong>输入: </strong>n = 5
<strong>输出: </strong>2
<strong>解释: </strong>5 = 2 + 3，共有两组连续整数([5],[2,3])求和后为 5。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong>n = 9
<strong>输出: </strong>3
<strong>解释: </strong>9 = 4 + 5 = 2 + 3 + 4</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入: </strong>n = 15
<strong>输出: </strong>4
<strong>解释: </strong>15 = 8 + 7 = 4 + 5 + 6 = 1 + 2 + 3 + 4 + 5</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code>​​​​​​​</li>
</ul>

## 解题思路（中文）

### 方法一：数学推导

> **思考**
>
> $n$ 写成 $k$ 个连续正整数之和，即 $n=k\cdot a+k(k-1)/2$。 $n$ 达 $10^9$，枚举起点不可行，应枚举长度 $k$。
>
> 整理得 $2n/k-k+1$ 为偶数正整数。 $k(k+1)\le 2n$ 即可枚举完所有合法长度，判断整除与奇偶后计数。

连续正整数构成一个公差 $d = 1$ 的等差数列。我们假设等差数列的第一项为 $a$，项数为 $k$，那么 $n = (a + a + k - 1) \times k / 2$，即 $n \times 2 = (a \times 2 + k - 1) \times k$。这里我们可以得出 $k$ 一定能整除 $n \times 2$，并且 $(n \times 2) / k - k + 1$ 一定是偶数。

由于 $a \geq 1$，所以 $n \times 2 = (a \times 2 + k - 1) \times k \geq k \times (k + 1)$。

综上，我们可以得出：

1. $k$ 一定能整除 $n \times 2$；
2. $k \times (k + 1) \leq n \times 2$；
3. $(n \times 2) / k - k + 1$ 一定是偶数。

我们从 $k = 1$ 开始枚举，当 $k \times (k + 1) > n \times 2$ 时，我们可以结束枚举。在枚举的过程中，我们判断 $k$ 是否能整除 $n \times 2$，并且 $(n \times 2) / k - k + 1$ 是否是偶数，如果是则满足条件，答案加一。

枚举结束后，返回答案即可。

时间复杂度 $O(\sqrt{n})$，空间复杂度 $O(1)$。其中 $n$ 为给定的正整数。

## Solution Explanation (English)

### Solution 1: Mathematical Derivation

> **Thinking**
>
> Writing $n$ as $k$ consecutive positives is $n=k\cdot a+k(k-1)/2$. $n$ is up to $10^9$, so we enumerate the length $k$, not the start.
>
> $2n/k-k+1$ must be a positive even integer. It suffices to try $k$ with $k(k+1)\le 2n$ and count the lengths that satisfy the divisibility test.

Consecutive positive integers form an arithmetic sequence with a common difference $d = 1$. Let's assume the first term of the sequence is $a$, and the number of terms is $k$. Then, $n = (a + a + k - 1) \times k / 2$, which simplifies to $n \times 2 = (a \times 2 + k - 1) \times k$. From this, we can deduce that $k$ must divide $n \times 2$ evenly, and $(n \times 2) / k - k + 1$ must be an even number.

Given that $a \geq 1$, it follows that $n \times 2 = (a \times 2 + k - 1) \times k \geq k \times (k + 1)$.

In summary, we can conclude:

1. $k$ must divide $n \times 2$ evenly;
2. $k \times (k + 1) \leq n \times 2$;
3. $(n \times 2) / k - k + 1$ must be an even number.

We start enumerating from $k = 1$, and we can stop when $k \times (k + 1) > n \times 2$. During the enumeration, we check if $k$ divides $n \times 2$ evenly, and if $(n \times 2) / k - k + 1$ is an even number. If both conditions are met, it satisfies the criteria, and we increment the answer by one.

After finishing the enumeration, we return the answer.

The time complexity is $O(\sqrt{n})$, and the space complexity is $O(1)$, where $n$ is the given positive integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["令 m = 2n，枚举长度 k 从 1 到 k(k+1) ≤ m"]
    A --> B{"m % k == 0 且 (m/k + 1 - k) 为偶数?"}
    B -->|"是"| C["存在合法正整数首项 a，ans + 1"]
    B -->|"否"| D["跳过当前长度 k"]
    C --> E{"k(k+1) ≤ m 是否仍成立?"}
    D --> E
    E -->|"是"| A
    E -->|"否"| Z(["返回总表示方法数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[829 Consecutive Numbers Sum.js](./829%20Consecutive%20Numbers%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/consecutive-numbers-sum/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function consecutiveNumbersSum(n) {
    let ans = 0;
    n <<= 1;
    for(let k = 1; k * (k + 1) <= n; ++k){
        if (n % k === 0 && (Math.floor(n / k) + 1 - k) % 2 === 0) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[829 Consecutive Numbers Sum.go](./829%20Consecutive%20Numbers%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/consecutive-numbers-sum/description/

func consecutiveNumbersSum(n int) int {
	n <<= 1
	ans := 0
	for k := 1; k*(k+1) <= n; k++ {
		if n%k == 0 && (n/k+1-k)%2 == 0 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[829 Consecutive Numbers Sum.rs](./829%20Consecutive%20Numbers%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/consecutive-numbers-sum/description/

impl Solution {
    pub fn consecutive_numbers_sum(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let mut result = 1;
        let mut size = 2;
        let max_size = (f64::sqrt(f64::from(n * 2) + 0.25) + 0.5).ceil() as u32;

        loop {
            if size < max_size {
                if n % size == size / 2 {
                    result += 1;
                }

                size += 1;
            } else {
                break;
            }

            if size < max_size {
                if n.is_multiple_of(size) {
                    result += 1;
                }

                size += 1;
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #829](https://leetcode.cn/problems/consecutive-numbers-sum/description/) · [LeetCode #829](https://leetcode.com/problems/consecutive-numbers-sum/description/)。
