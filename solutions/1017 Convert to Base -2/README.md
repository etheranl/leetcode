# [1017. 负二进制转换 (Convert to Base -2)](https://leetcode.cn/problems/convert-to-base-2/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-to-base-2/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-to-base-2/description/) | 源码：[JavaScript](./1017%20Convert%20to%20Base%20-2.js) · [Go](./1017%20Convert%20to%20Base%20-2.go) · [Rust](./1017%20Convert%20to%20Base%20-2.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，以二进制字符串的形式返回该整数的 <strong>负二进制（<code>base -2</code>）</strong>表示。</p>

<p><strong>注意，</strong>除非字符串就是&nbsp;<code>"0"</code>，否则返回的字符串中不能含有前导零。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>"110"
<strong>解释：</strong>(-2)<sup>2</sup> + (-2)<sup>1</sup> = 2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>"111"
<strong>解释：</strong>(-2)<sup>2</sup> + (-2)<sup>1</sup> + (-2)<sup>0</sup> = 3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>"100"
<strong>解释：</strong>(-2)<sup>2</sup> = 4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 普通正基转换对 $-2$ 会得到负余数，不能直接套用「除基取余」。 $n\le 10^9$，位数约为 $O(\log n)$，按位模拟足够。
>
> 当前最低位为 $n\bmod 2$。若该位为 $1$，减去这一位的权值 $k$（在奇数位为 $-1$ 的幂）才能使剩余部分仍能被 $2$ 整除，然后再除以 $2$ 并翻转 $k$ 的符号。
>
> 从低到高收集 $0/1$，最后反转；若 $n$ 一开始就是 $0$，则答案为 $\texttt{0}$。

我们可以判断 $n$ 从低位到高位的每一位，如果该位为 $1$，那么答案的该位为 $1$，否则为 $0$。如果该位为 $1$，那么我们需要将 $n$ 减去 $k$。接下来我们更新 $n = \lfloor n / 2 \rfloor$, $k = -k$。继续判断下一位。

最后，我们将答案反转后返回即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为给定的整数。

相似题目：

- [1073. 负二进制数相加](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1073.Adding%20Two%20Negabinary%20Numbers/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Ordinary conversion to a positive base yields negative remainders for $-2$ and cannot be used as-is. $n\le 10^9$ gives $O(\log n)$ bits, so a digit-by-digit simulation is enough.
>
> The least bit is $n\bmod 2$. When it is $1$ we subtract the current place value $k$ (a power of $-1$ on odd positions) so the rest stays even, then divide by $2$ and flip the sign of $k$.
>
> Bits are collected from low to high and reversed. The number $0$ maps to $\texttt{0}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A{"n 等于 0?"}
    A -->|"是"| B(["返回字符串 0"])
    A -->|"否"| C["设符号因子 k = 1, 循环直到 n 为 0"]
    C --> D{"n % 2 不为 0?"}
    D -->|"是"| E["结果追加 1 并执行 n -= k"]
    D -->|"否"| F["结果追加 0"]
    E --> G["令 k *= -1 且 n /= 2"]
    F --> G
    G --> C
    C -->|"循环结束"| Z(["反转字符数组并拼接返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1017 Convert to Base -2.js](./1017%20Convert%20to%20Base%20-2.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-to-base-2/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
function baseNeg2(n) {
    if (n === 0) {
        return '0';
    }
    let k = 1;
    const ans = [];
    while(n){
        if (n % 2) {
            ans.push('1');
            n -= k;
        } else {
            ans.push('0');
        }
        k *= -1;
        n /= 2;
    }
    return ans.reverse().join('');
}
```

### Go

> 源码：[1017 Convert to Base -2.go](./1017%20Convert%20to%20Base%20-2.go)

```go
// @desc see:https://leetcode.com/problems/convert-to-base-2/description/

func baseNeg2(n int) string {
	if n == 0 {
		return "0"
	}
	ans := []byte{}
	k := 1
	for n != 0 {
		if n%2 != 0 {
			ans = append(ans, '1')
			n -= k
		} else {
			ans = append(ans, '0')
		}
		k *= -1
		n /= 2
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return string(ans)
}
```

### Rust

> 源码：[1017 Convert to Base -2.rs](./1017%20Convert%20to%20Base%20-2.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-to-base-2/description/

impl Solution {
    pub fn base_neg2(n: i32) -> String {
        if n == 0 {
            return "0".to_string();
        }
        let mut k = 1;
        let mut ans = String::new();
        let mut num = n;
        while num != 0 {
            if num % 2 != 0 {
                ans.push('1');
                num -= k;
            } else {
                ans.push('0');
            }
            k *= -1;
            num /= 2;
        }
        ans.chars().rev().collect::<String>()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1017](https://leetcode.cn/problems/convert-to-base-2/description/) · [LeetCode #1017](https://leetcode.com/problems/convert-to-base-2/description/)。
