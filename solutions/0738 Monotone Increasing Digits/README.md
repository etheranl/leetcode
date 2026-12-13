# [738. 单调递增的数字 (Monotone Increasing Digits)](https://leetcode.cn/problems/monotone-increasing-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/monotone-increasing-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/monotone-increasing-digits/description/) | 源码：[JavaScript](./738%20Monotone%20Increasing%20Digits.js) · [Go](./738%20Monotone%20Increasing%20Digits.go) · [Rust](./738%20Monotone%20Increasing%20Digits.rs)

## 题目描述

<p>当且仅当每个相邻位数上的数字&nbsp;<code>x</code>&nbsp;和&nbsp;<code>y</code>&nbsp;满足&nbsp;<code>x &lt;= y</code>&nbsp;时，我们称这个整数是<strong>单调递增</strong>的。</p>

<p>给定一个整数 <code>n</code> ，返回 <em>小于或等于 <code>n</code> 的最大数字，且数字呈 <strong>单调递增</strong></em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> n = 10
<strong>输出:</strong> 9
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = 1234
<strong>输出:</strong> 1234
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> n = 332
<strong>输出:</strong> 299
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 求不超过 $n$ 的最大各位非降数。从 $n$ 向下逐个检查位数过多；需要直接改数字本身。
>
> 从高位找到第一处下降后，若只把后面改成 $9$，前面可能仍大于原数。应把下降处左侧连续偏大的位都减一，直到重新非降，再把右侧全部置 $9$，得到的是不超过 $n$ 的最大非降数。
>
> 先扫到第一处 $s[i-1]>s[i]$，再回退减一，最后把 $i$ 之后写成 $9$。位数为 $O(\log n)$。

从数字 `n` 的高位开始，找到第一个不满足 $n_{i-1} \le n_i$ 的位置 $i$。

然后，从后往前，只要发现 $n_{i-1} \gt n_i$，就将 $n_{i-1}$ 减 1。

最后将位置 $i$ 之后的所有数字都置为 9 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find the largest number $\le n$ whose digits are non-decreasing. Checking $n, n-1, \ldots$ is too slow; we should rewrite the digits.
>
> After the first descent, turning the tail into nines may still leave a prefix larger than $n$. Decrement the left run until the digits are non-decreasing again, then set the suffix to nines.
>
> Walk to the first drop, step back while decrementing, then fill nines. $O(\log n)$ digits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["将 n 拆为十进制数字数组 digits"]
    A --> B["从右向左扫描相邻位"]
    B --> C{"digits[i-1] 大于 digits[i]?"}
    C -->|"是"| D["令 digits[i-1] 减 1 并记录位置 offset = i"]
    C -->|"否"| E["继续向左检查"]
    D --> F["将 offset 及之后所有数位统一置为 9"]
    E --> F
    F --> Z(["拼接数字并返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[738 Monotone Increasing Digits.js](./738%20Monotone%20Increasing%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/monotone-increasing-digits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var monotoneIncreasingDigits = function(n) {
  const digits = String(n).split('').map(Number);
  let offset = digits.length;

  for (let i = digits.length - 1; i > 0; i--) {
    if (digits[i - 1] > digits[i]) {
      offset = i;
      digits[i - 1]--;
    }
  }

  for (let i = offset; i < digits.length; i++) {
    digits[i] = 9;
  }

  return +digits.join('');
};
```

### Go

> 源码：[738 Monotone Increasing Digits.go](./738%20Monotone%20Increasing%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/monotone-increasing-digits/description/

func monotoneIncreasingDigits(n int) int {
	s := []byte(strconv.Itoa(n))
	i := 1
	for ; i < len(s) && s[i-1] <= s[i]; i++ {
	}
	if i < len(s) {
		for ; i > 0 && s[i-1] > s[i]; i-- {
			s[i-1]--
		}
		i++
		for ; i < len(s); i++ {
			s[i] = '9'
		}
	}
	ans, _ := strconv.Atoi(string(s))
	return ans
}
```

### Rust

> 源码：[738 Monotone Increasing Digits.rs](./738%20Monotone%20Increasing%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/monotone-increasing-digits/description/

impl Solution {
    fn helper(mut n: u32) -> u32 {
        let mut result = 0;
        let mut base = 1;
        let mut prev = 9;

        while n != 0 {
            let digit = n % 10;

            n /= 10;

            if digit > prev {
                result = base * digit - 1;
                prev = digit - 1;
            } else {
                result += digit * base;
                prev = digit;
            }

            base *= 10;
        }

        result
    }

    pub fn monotone_increasing_digits(n: i32) -> i32 {
        Self::helper(n.cast_unsigned()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #738](https://leetcode.cn/problems/monotone-increasing-digits/description/) · [LeetCode #738](https://leetcode.com/problems/monotone-increasing-digits/description/)。
