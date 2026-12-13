# [405. 数字转换为十六进制数 (Convert a Number to Hexadecimal)](https://leetcode.cn/problems/convert-a-number-to-hexadecimal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-a-number-to-hexadecimal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-a-number-to-hexadecimal/description/) | 源码：[JavaScript](./405%20Convert%20a%20Number%20to%20Hexadecimal.js) · [Go](./405%20Convert%20a%20Number%20to%20Hexadecimal.go) · [Rust](./405%20Convert%20a%20Number%20to%20Hexadecimal.rs)

## 题目描述

<p>给定一个整数，编写一个算法将这个数转换为十六进制数。对于负整数，我们通常使用&nbsp;<a href="https://baike.baidu.com/item/%E8%A1%A5%E7%A0%81/6854613?fr=aladdin">补码运算</a>&nbsp;方法。</p>

<p>答案字符串中的所有字母都应该是小写字符，并且除了 0 本身之外，答案中不应该有任何前置零。</p>

<p><strong>注意: </strong>不允许使用任何由库提供的将数字直接转换或格式化为十六进制的方法来解决这个问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>num = 26
<b>输出：</b>"1a"
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>num = -1
<b>输出：</b>"ffffffff"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> &lt;= num &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 补码 $32$ 位整数转十六进制，负数亦按位解释。逐位模拟十进制转码需要处理符号，不如直接按 $4$ 位一组取出。
>
> 从高到低共 $8$ 组，每组与 `0xF` 得到 $0$– $15$，再映射到字符表。跳过尚未写出的前导零； $0$ 单独返回。
>
> 从高位开始扫描，才能在不反转缓冲区的前提下丢掉前导零。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A $32$-bit two's-complement integer must be printed in hex, including negatives. Digit-by-digit decimal conversion fights the sign; grouping $4$ bits does not.
>
> Eight groups from high to low, each masked with `0xF`, map through a digit table. Skip leading zeros until a nonzero nibble appears; treat $0$ as a special case.
>
> Scanning from the high end lets us drop leading zeros without reversing a buffer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 32 位整数 num"]) --> A{"num 是否等于 0?"}
    A -->|"是"| B(["直接返回字符串 0"])
    A -->|"否"| C["按无符号 32 位从最高 4 位组开始扫描 8 组"]
    C --> D["取出当前 4 位值 nibble = (num 无符号右移 4*i) & 0xF"]
    D --> E{"遇到非零位或已开始输出?"}
    E -->|"是"| F["映射 nibble 为十六进制字符并追加到结果"]
    E -->|"否"| C
    F --> Z(["8 组扫描完毕返回十六进制串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[405 Convert a Number to Hexadecimal.js](./405%20Convert%20a%20Number%20to%20Hexadecimal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-a-number-to-hexadecimal/description/
 */

/**
 * @param {number} num
 * @return {string}
 */
var toHex = function (num) {
  return (num >>> 0).toString(16);
};
```

### Go

> 源码：[405 Convert a Number to Hexadecimal.go](./405%20Convert%20a%20Number%20to%20Hexadecimal.go)

```go
// @desc see:https://leetcode.com/problems/convert-a-number-to-hexadecimal/description/

func toHex(num int) string {
	if num == 0 {
		return "0"
	}
	sb := &strings.Builder{}
	for i := 7; i >= 0; i-- {
		x := num >> (4 * i) & 0xf
		if x > 0 || sb.Len() > 0 {
			var c byte
			if x < 10 {
				c = '0' + byte(x)
			} else {
				c = 'a' + byte(x-10)
			}
			sb.WriteByte(c)
		}
	}
	return sb.String()
}
```

### Rust

> 源码：[405 Convert a Number to Hexadecimal.rs](./405%20Convert%20a%20Number%20to%20Hexadecimal.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-a-number-to-hexadecimal/description/

impl Solution {
    pub fn to_hex(num: i32) -> String {
        let num = u32::from_le_bytes(num.to_le_bytes());

        format!("{num:x}")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #405](https://leetcode.cn/problems/convert-a-number-to-hexadecimal/description/) · [LeetCode #405](https://leetcode.com/problems/convert-a-number-to-hexadecimal/description/)。
