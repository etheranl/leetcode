# [3602. 十六进制和三十六进制转化 (Hexadecimal and Hexatrigesimal Conversion)](https://leetcode.cn/problems/hexadecimal-and-hexatrigesimal-conversion/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/hexadecimal-and-hexatrigesimal-conversion/description/) · [LeetCode 英文题面](https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/description/) | 源码：[JavaScript](./3602%20Hexadecimal%20and%20Hexatrigesimal%20Conversion.js) · [Go](./3602%20Hexadecimal%20and%20Hexatrigesimal%20Conversion.go) · [Rust](./3602%20Hexadecimal%20and%20Hexatrigesimal%20Conversion.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>返回 <code>n<sup>2</sup></code> 的&nbsp;<strong>十六进制表示</strong> 和 <code>n<sup>3</sup></code> 的&nbsp;<strong>三十六进制表示</strong> 拼接成的字符串。</p>

<p><strong>十六进制&nbsp;</strong>数定义为使用数字 <code>0 – 9</code> 和大写字母 <code>A - F</code> 表示 0 到 15 的值。</p>

<p><strong>三十六进制&nbsp;</strong>数定义为使用数字 <code>0 – 9</code> 和大写字母 <code>A - Z</code> 表示 0 到 35 的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 13</span></p>

<p><strong>输出：&nbsp;</strong><span class="example-io">"A91P1"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>n<sup>2</sup> = 13 * 13 = 169</code>。在十六进制中，它转换为 <code>(10 * 16) + 9 = 169</code>，对应于 <code>"A9"</code>。</li>
	<li><code>n<sup>3</sup> = 13 * 13 * 13 = 2197</code>。在三十六进制中，它转换为 <code>(1 * 36<sup>2</sup>) + (25 * 36) + 1 = 2197</code>，对应于 <code>"1P1"</code>。</li>
	<li>连接两个结果得到 <code>"A9" + "1P1" = "A91P1"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 36</span></p>

<p><strong>输出：</strong><span class="example-io">"5101000"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>n<sup>2</sup> = 36 * 36 = 1296</code>。在十六进制中，它转换为 <code>(5 * 16<sup>2</sup>) + (1 * 16) + 0 = 1296</code>，对应于 <code>"510"</code>。</li>
	<li><code>n<sup>3</sup> = 36 * 36 * 36 = 46656</code>。在三十六进制中，它转换为 <code>(1 * 36<sup>3</sup>) + (0 * 36<sup>2</sup>) + (0 * 36) + 0 = 46656</code>，对应于 <code>"1000"</code>。</li>
	<li>连接两个结果得到 <code>"510" + "1000" = "5101000"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 需要同时给出 $n^2$ 的十六进制与 $n^3$ 的三十六进制。语言内置转换通常只覆盖十六进制，两套逻辑并不统一。
>
> 任意进制表示都可由反复取模与整除得到。为此抽象 $f(x,k)$：余数不大于 $9$ 时写数字，否则映射为字母，再将低位序列反转。
>
> 计算 $x=n^2$、 $y=n^3$ 后返回 $f(x,16)+f(y,36)$。 $n$ 的量级使循环次数为对数级。

我们定义一个函数 $f(x, k)$，它将整数 $x$ 转换为以 $k$ 进制表示的字符串。该函数通过不断取模和整除来构建结果字符串。

对于给定的整数 $n$，我们计算 $n^2$ 和 $n^3$，然后分别将它们转换为十六进制和三十六进制字符串。最后，将这两个字符串连接起来返回。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We need $n^2$ in base $16$ and $n^3$ in base $36$. Built-in converters usually cover only hexadecimal, so the two bases would otherwise diverge.
>
> Any base is obtained by repeated modulo and division. Factor $f(x,k)$: write a digit when the remainder is at most $9$, otherwise a letter, then reverse the low-order sequence.
>
> With $x=n^2$ and $y=n^3$, return $f(x,16)+f(y,36)$. The loop length is logarithmic in $n$.

We define a function $f(x, k)$, which converts an integer $x$ to its string representation in base $k$. This function constructs the result string by repeatedly taking the modulus and dividing.

For a given integer $n$, we compute $n^2$ and $n^3$, then convert them to hexadecimal and base-36 strings, respectively. Finally, we concatenate these two strings and return the result.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["定义通用进制转换函数 f(x, k)"]
    A --> B["循环取模 x % k 映射字符并令 x = x / k"]
    B --> C["分别计算 n^2 的十六进制串 f(n^2, 16)"]
    C --> D["计算 n^3 的三十六进制串 f(n^3, 36)"]
    D --> Z(["拼接两串结果返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3602 Hexadecimal and Hexatrigesimal Conversion.js](./3602%20Hexadecimal%20and%20Hexatrigesimal%20Conversion.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
function concatHex36(n) {
    function f(x, k) {
        const digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let res = '';
        while(x > 0){
            const v = x % k;
            res = digits[v] + res;
            x = Math.floor(x / k);
        }
        return res;
    }
    const x = n * n;
    const y = n * n * n;
    return f(x, 16) + f(y, 36);
}
```

### Go

> 源码：[3602 Hexadecimal and Hexatrigesimal Conversion.go](./3602%20Hexadecimal%20and%20Hexatrigesimal%20Conversion.go)

```go
// @desc see:https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/description/

func concatHex36(n int) string {
	x := n * n
	y := n * n * n
	return f(x, 16) + f(y, 36)
}

func f(x, k int) string {
	res := []byte{}
	for x > 0 {
		v := x % k
		if v <= 9 {
			res = append(res, byte('0'+v))
		} else {
			res = append(res, byte('A'+v-10))
		}
		x /= k
	}
	for i, j := 0, len(res)-1; i < j; i, j = i+1, j-1 {
		res[i], res[j] = res[j], res[i]
	}
	return string(res)
}
```

### Rust

> 源码：[3602 Hexadecimal and Hexatrigesimal Conversion.rs](./3602%20Hexadecimal%20and%20Hexatrigesimal%20Conversion.rs)

```rust
// @desc see:https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/description/

impl Solution {
    fn write_integer<const RADIX: u32>(mut n: u32, result: &mut Vec<u8>) {
        let start = result.len();

        while n != 0 {
            let digit = (n % RADIX) as u8;

            n /= RADIX;

            result.push(if digit < 10 { b'0' } else { b'A' - 10 } + digit);
        }

        result[start..].reverse();
    }

    pub fn concat_hex36(n: i32) -> String {
        let n = n.cast_unsigned();
        let n_squared = n * n;
        let n_cubed = n_squared * n;
        let mut result = Vec::new();

        Self::write_integer::<16>(n_squared, &mut result);
        Self::write_integer::<36>(n_cubed, &mut result);

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3602](https://leetcode.cn/problems/hexadecimal-and-hexatrigesimal-conversion/description/) · [LeetCode #3602](https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/description/)。
