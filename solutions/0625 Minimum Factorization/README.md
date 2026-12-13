# [625. 最小因式分解 (Minimum Factorization) 🔒](https://leetcode.cn/problems/minimum-factorization/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-factorization/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-factorization/description/) | 源码：[JavaScript](./625%20Minimum%20Factorization.js) · [Go](./625%20Minimum%20Factorization.go) · [Rust](./625%20Minimum%20Factorization.rs)

## 题目描述

<p>给定一个正整数 <code>num</code>，找出最小的正整数 <code>x</code> 使得 <code>x</code> 的所有数位相乘恰好等于 <code>num</code>。</p>

<p>如果不存在这样的结果或者结果不是 32 位有符号整数，返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 48
<strong>输出：</strong>68
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 15
<strong>输出：</strong>35
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 因式分解

> **思考**
>
> 要把 $\textit{num}$ 拆成若干个 $2..9$ 的乘积，并使拼成的整数最小。拆法很多，穷举位数不可取。
>
> 位数越少、高位越小则数越小，故从 $9$ 往 $2$ 尽量整除，把因子从低位写入。若最后剩 $\textit{num}>1$ 或溢出 $32$ 位有符号范围，则无法构成。

我们先判断 $\textit{num}$ 是否小于 $2$，如果是，直接返回 $\textit{num}$。然后从 $9$ 开始，尽可能多地将数字分解为 $9$，然后分解为 $8$，以此类推，直到分解为 $2$。如果最后剩下的数字不是 $1$，或者结果超过了 $2^{31} - 1$，则返回 $0$。否则，我们返回结果。

> 注意，分解后的数字，应该依次填充到结果的个位、十位、百位、千位……上，因此我们需要维护一个变量 $\textit{mul}$，表示当前的位数。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{num}$ 的值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must write $\textit{num}$ as a product of digits $2..9$ and form the smallest integer. Searching all factorizations is unnecessary.
>
> Fewer digits and smaller high digits win, so divide by $9$ down to $2$ and write factors from the low end. If a remainder greater than $1$ remains or the value overflows $32$ bits, return $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A{"num 小于 2?"}
    A -->|"是"| B(["直接返回 num"])
    A -->|"否"| C["从除数 9 降到 2 贪心整除拆解因子存入 digits"]
    C --> D{"分解后 num 大于 1?"}
    D -->|"是"| E(["无法仅用 2..9 组成, 返回 0"])
    D -->|"否"| F["逆序拼接 digits 构造结果并检查 32 位溢出"]
    F --> Z(["未溢出返回结果, 否则返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[625 Minimum Factorization.js](./625%20Minimum%20Factorization.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-factorization/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
var smallestFactorization = function(num) {
  if (num < 2) return num;

  const digits = [];
  for (let divisor = 9; divisor > 1; divisor--) {
    while (num % divisor === 0) {
      digits.push(divisor);
      num /= divisor;
    }
  }

  if (num > 1) return 0;

  let result = 0;
  for (const digit of digits.reverse()) {
    result = result * 10 + digit;
    if (result > 2**31 - 1) return 0;
  }

  return result;
};
```

### Go

> 源码：[625 Minimum Factorization.go](./625%20Minimum%20Factorization.go)

```go
// @desc see:https://leetcode.com/problems/minimum-factorization/description/

func smallestFactorization(num int) int {
	if num < 2 {
		return num
	}
	ans, mul := 0, 1
	for i := 9; i >= 2; i-- {
		if num%i == 0 {
			for num%i == 0 {
				num /= i
				ans = mul*i + ans
				mul *= 10
			}
		}
	}
	if num < 2 && ans <= math.MaxInt32 {
		return ans
	}
	return 0
}
```

### Rust

> 源码：[625 Minimum Factorization.rs](./625%20Minimum%20Factorization.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-factorization/description/

impl Solution {
    pub fn smallest_factorization(mut a: i32) -> i32 {
        let mut res: Vec<i32> = vec![];
        if a == 1 {
            return 1;
        }
        for i in (2..=9).rev() {
            while a % i == 0 {
                res.push(i);
                a /= i;
            }
        }
        if a != 1 {
            return 0;
        }
        let n = res.len();
        let mut x: i64 = 0;
        for i in (0..n).rev() {
            x = x * 10 + res[i] as i64;
        }
        if x > std::i32::MAX as i64 {
            0
        } else {
            x as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #625](https://leetcode.cn/problems/minimum-factorization/description/) · [LeetCode #625](https://leetcode.com/problems/minimum-factorization/description/)。
