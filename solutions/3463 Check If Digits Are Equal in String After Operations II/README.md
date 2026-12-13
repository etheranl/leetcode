# [3463. 判断操作后字符串中的数字是否相等 II (Check If Digits Are Equal in String After Operations II)](https://leetcode.cn/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`组合数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/) | 源码：[JavaScript](./3463%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20II.js) · [Go](./3463%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20II.go) · [Rust](./3463%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20II.rs)

## 题目描述

<p>给你一个由数字组成的字符串 <code>s</code>&nbsp;。重复执行以下操作，直到字符串恰好包含&nbsp;<strong>两个&nbsp;</strong>数字：</p>

<ul>
	<li>从第一个数字开始，对于 <code>s</code> 中的每一对连续数字，计算这两个数字的和&nbsp;<strong>模&nbsp;</strong>10。</li>
	<li>用计算得到的新数字依次替换 <code>s</code>&nbsp;的每一个字符，并保持原本的顺序。</li>
</ul>

<p>如果 <code>s</code>&nbsp;最后剩下的两个数字相同，则返回 <code>true</code>&nbsp;。否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "3902"</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一开始，<code>s = "3902"</code></li>
	<li>第一次操作：
	<ul>
		<li><code>(s[0] + s[1]) % 10 = (3 + 9) % 10 = 2</code></li>
		<li><code>(s[1] + s[2]) % 10 = (9 + 0) % 10 = 9</code></li>
		<li><code>(s[2] + s[3]) % 10 = (0 + 2) % 10 = 2</code></li>
		<li><code>s</code> 变为 <code>"292"</code></li>
	</ul>
	</li>
	<li>第二次操作：
	<ul>
		<li><code>(s[0] + s[1]) % 10 = (2 + 9) % 10 = 1</code></li>
		<li><code>(s[1] + s[2]) % 10 = (9 + 2) % 10 = 1</code></li>
		<li><code>s</code> 变为 <code>"11"</code></li>
	</ul>
	</li>
	<li>由于 <code>"11"</code> 中的数字相同，输出为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "34789"</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一开始，<code>s = "34789"</code>。</li>
	<li>第一次操作后，<code>s = "7157"</code>。</li>
	<li>第二次操作后，<code>s = "862"</code>。</li>
	<li>第三次操作后，<code>s = "48"</code>。</li>
	<li>由于 <code>'4' != '8'</code>，输出为 <code>false</code>。</li>
</ul>

<p>&nbsp;</p>
</div>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由数字组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 操作与 I 相同，但 $n\le 10^5$，不能再层层模拟。最终两位是原串的线性组合，系数为正二项式系数模 $10$。
>
> 第 $i$ 位对最终左（右）位的贡献为 $C_{n-2}^{i}\,s[i]$（或 $C_{n-2}^{i-1}$）。模 $10$ 不是质数，需按 $2$ 与 $5$ 分别用 Lucas，再 CRT 合并。
>
> 算出两位模 $10$ 的加权和，比较是否相等。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The process matches part I, but $n\le 10^5$ forbids layer-by-layer simulation. The final two digits are linear forms of the original string with binomial coefficients modulo $10$.
>
> Index $i$ contributes $C_{n-2}^{i}\,s[i]$ (or $C_{n-2}^{i-1}$) to the left (right) digit. Since $10$ is composite, we apply Lucas modulo $2$ and $5$ and combine with CRT.
>
> Compare the two weighted sums modulo $10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s"]) --> A["推导末两位为原串与 C(n-2, i) 模 10 的加权和"]
    A --> B["分别用 Lucas 定理计算 C(n-2, i) 模 2 与模 5"]
    B --> C["通过中国剩余定理 CRT 合并求得模 10 系数"]
    C --> D["计算左位与右位模 10 最终值并判等"]
    D --> Z(["返回两数是否相等"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3463 Check If Digits Are Equal in String After Operations II.js](./3463%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var hasSameDigits = function(s) {
  const n = s.length;
  const binomialMod2 = (k, n) => (k & n) === k ? 1 : 0;
  const binomialMod5 = (k, n) => {
    if (k > n) return 0;
    let result = 1;
    const pascalMod5 = [
      [1, 0, 0, 0, 0],
      [1, 1, 0, 0, 0],
      [1, 2, 1, 0, 0],
      [1, 3, 3, 1, 0],
      [1, 4, 1, 4, 1]
    ];

    while (k > 0 || n > 0) {
      const ki = k % 5;
      const ni = n % 5;
      if (ki > ni) return 0;
      result = (result * pascalMod5[ni][ki]) % 5;
      k = Math.floor(k / 5);
      n = Math.floor(n / 5);
    }
    return result;
  };

  const binomialMod10 = (k, n) => {
    const mod2 = binomialMod2(k, n);
    const mod5 = binomialMod5(k, n);
    for (let i = 0; i < 10; i++) {
      if (i % 2 === mod2 && i % 5 === mod5) return i;
    }
    return 0;
  };

  let sum1 = 0;
  let sum2 = 0;
  for (let i = 0; i <= n - 2; i++) {
    const coeff = binomialMod10(i, n - 2);
    sum1 = (sum1 + coeff * +s[i]) % 10;
    sum2 = (sum2 + coeff * +s[i + 1]) % 10;
  }

  return sum1 === sum2;
};
```

### Go

> 源码：[3463 Check If Digits Are Equal in String After Operations II.go](./3463%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20II.go)

```go
// @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/

func hasSameDigits(s string) bool {
	n := len(s)
	pascalMod5 := [5][5]int{
		{1, 0, 0, 0, 0},
		{1, 1, 0, 0, 0},
		{1, 2, 1, 0, 0},
		{1, 3, 3, 1, 0},
		{1, 4, 1, 4, 1},
	}

	binomialMod5 := func(k, n int) int {
		if k > n {
			return 0
		}
		res := 1
		for k > 0 || n > 0 {
			ki := k % 5
			ni := n % 5
			if ki > ni {
				return 0
			}
			res = (res * pascalMod5[ni][ki]) % 5
			k /= 5
			n /= 5
		}
		return res
	}

	binomialMod10 := func(k, n int) int {
		mod2 := 0
		if (k & n) == k {
			mod2 = 1
		}
		mod5 := binomialMod5(k, n)
		for i := 0; i < 10; i++ {
			if i%2 == mod2 && i%5 == mod5 {
				return i
			}
		}
		return 0
	}

	sum1, sum2 := 0, 0
	for i := 0; i <= n-2; i++ {
		coeff := binomialMod10(i, n-2)
		sum1 = (sum1 + coeff*int(s[i]-'0')) % 10
		sum2 = (sum2 + coeff*int(s[i+1]-'0')) % 10
	}
	return sum1 == sum2
}
```

### Rust

> 源码：[3463 Check If Digits Are Equal in String After Operations II.rs](./3463%20Check%20If%20Digits%20Are%20Equal%20in%20String%20After%20Operations%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/

impl Solution {
    pub fn has_same_digits(s: String) -> bool {
        fn binomial_mod2(k: usize, n: usize) -> usize {
            if (k & n) == k { 1 } else { 0 }
        }

        fn binomial_mod5(mut k: usize, mut n: usize) -> usize {
            const PASCAL: [[usize; 5]; 5] = [
                [1, 0, 0, 0, 0],
                [1, 1, 0, 0, 0],
                [1, 2, 1, 0, 0],
                [1, 3, 3, 1, 0],
                [1, 4, 1, 4, 1],
            ];
            if k > n {
                return 0;
            }
            let mut res = 1;
            while k > 0 || n > 0 {
                let ki = k % 5;
                let ni = n % 5;
                if ki > ni {
                    return 0;
                }
                res = (res * PASCAL[ni][ki]) % 5;
                k /= 5;
                n /= 5;
            }
            res
        }

        fn binomial_mod10(k: usize, n: usize) -> usize {
            let m2 = binomial_mod2(k, n);
            let m5 = binomial_mod5(k, n);
            (5 * m2 + 6 * m5) % 10
        }

        let b = s.as_bytes();
        let n = b.len();
        let (mut sum1, mut sum2) = (0usize, 0usize);
        for i in 0..=n - 2 {
            let coeff = binomial_mod10(i, n - 2);
            sum1 = (sum1 + coeff * (b[i] - b'0') as usize) % 10;
            sum2 = (sum2 + coeff * (b[i + 1] - b'0') as usize) % 10;
        }
        sum1 == sum2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3463](https://leetcode.cn/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/) · [LeetCode #3463](https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/)。
