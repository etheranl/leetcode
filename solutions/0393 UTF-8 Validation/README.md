# [393. UTF-8 编码验证 (UTF-8 Validation)](https://leetcode.cn/problems/utf-8-validation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/utf-8-validation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/utf-8-validation/description/) | 源码：[JavaScript](./393%20UTF-8%20Validation.js) · [Go](./393%20UTF-8%20Validation.go) · [Rust](./393%20UTF-8%20Validation.rs)

## 题目描述

<p>给定一个表示数据的整数数组&nbsp;<code>data</code>&nbsp;，返回它是否为有效的 <strong>UTF-8</strong> 编码。</p>

<p><strong>UTF-8</strong> 中的一个字符可能的长度为 <strong>1 到 4 字节</strong>，遵循以下的规则：</p>

<ol>
	<li>对于 <strong>1 字节</strong>&nbsp;的字符，字节的第一位设为 0 ，后面 7 位为这个符号的 unicode 码。</li>
	<li>对于 <strong>n 字节</strong>&nbsp;的字符 (n &gt; 1)，第一个字节的前 n 位都设为1，第 n+1 位设为 0 ，后面字节的前两位一律设为 10 。剩下的没有提及的二进制位，全部为这个符号的 unicode 码。</li>
</ol>

<p>这是 UTF-8 编码的工作方式：</p>

<pre>
<code>      </code>Number of Bytes<code>  |        UTF-8 octet sequence
                       |              (binary)
   --------------------+---------------------------------------------
            1          | 0xxxxxxx
            2          | 110xxxxx 10xxxxxx
            3          | 1110xxxx 10xxxxxx 10xxxxxx
            4          | 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
</code></pre>

<p><code>x</code>&nbsp;表示二进制形式的一位，可以是 <code>0</code>&nbsp;或 <code>1</code>。</p>

<p><strong>注意：</strong>输入是整数数组。只有每个整数的 <strong>最低 8 个有效位</strong> 用来存储数据。这意味着每个整数只表示 1 字节的数据。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>data = [197,130,1]
<strong>输出：</strong>true
<strong>解释：</strong>数据表示字节序列:<strong>11000101 10000010 00000001</strong>。
这是有效的 utf-8 编码，为一个 2 字节字符，跟着一个 1 字节字符。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>data = [235,140,4]
<strong>输出：</strong>false
<strong>解释：</strong>数据表示 8 位的序列: <strong>11101011 10001100 00000100</strong>.
前 3 位都是 1 ，第 4 位为 0 表示它是一个 3 字节字符。
下一个字节是开头为 10 的延续字节，这是正确的。
但第二个延续字节不以 10 开头，所以是不符合规则的。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= data.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= data[i] &lt;= 255</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 校验整数数组是否为合法 UTF-8 字节流。需按首字节的前缀确定后续 $10$ 开头的个数。一次扫描即可。
>
> $\textit{cnt}$ 为仍待匹配的续字节。续字节须 `10xxxxxx`；否则按前缀判 $1$– $4$ 字节首部并设置 $\textit{cnt}$。结束时 $\textit{cnt}$ 须为 $0$，中途不符则失败。

我们用一个变量 $\textit{cnt}$ 记录当前需要填充的以 $10$ 开头的字节的个数，初始时 $\textit{cnt} = 0$。

遍历数组中的每个整数，对于每个整数 $v$：

- 如果 $\textit{cnt} > 0$，则判断 $v$ 是否以 $10$ 开头，如果不是，则返回 `false`，否则 $\textit{cnt}$ 减一。
- 如果 $v$ 的最高位为 $0$，则 $\textit{cnt} = 0$。
- 如果 $v$ 的最高两位为 $110$，则 $\textit{cnt} = 1$。
- 如果 $v$ 的最高三位为 $1110$，则 $\textit{cnt} = 2$。
- 如果 $v$ 的最高四位为 $11110$，则 $\textit{cnt} = 3$。
- 否则，返回 `false`。

最后，如果 $\textit{cnt} = 0$，则返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{data}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Validate a UTF-8 byte stream given as integers. The leading prefix dictates how many `10xxxxxx` bytes follow. One pass is enough.
>
> $\textit{cnt}$ is remaining continuation bytes, which must be `10xxxxxx`. Otherwise decode a 1–4-byte header and set $\textit{cnt}$. Fail on a bad prefix; success requires `cnt=0` at the end.

We use a variable $\textit{cnt}$ to record the current number of bytes that need to be filled starting with $10$, initially $\textit{cnt} = 0$.

For each integer $v$ in the array:

- If $\textit{cnt} > 0$, then check if $v$ starts with $10$. If not, return `false`, otherwise decrement $\textit{cnt}$.
- If the highest bit of $v$ is $0$, then $\textit{cnt} = 0$.
- If the highest two bits of $v$ are $110$, then $\textit{cnt} = 1$.
- If the highest three bits of $v$ are $1110$, then $\textit{cnt} = 2$.
- If the highest four bits of $v$ are $11110$, then $\textit{cnt} = 3$.
- Otherwise, return `false`.

Finally, if $\textit{cnt} = 0$, return `true`, otherwise return `false`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{data}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字节数组 data"]) --> A["初始化待匹配续字节计数 rem = 0"]
    A --> B["顺序遍历每个字节 byte"]
    B --> C{"rem 大于 0?"}
    C -->|"是"| D{"byte 前两位是否为 10?"}
    D -->|"否"| E(["续字节非法返回 false"])
    D -->|"是"| F["令 rem 减 1 继续扫描"]
    C -->|"否"| G["按首字节前缀 0/110/1110/11110 设置 rem"]
    F --> B
    G --> Z(["全部合法且结束时 rem == 0 返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[393 UTF-8 Validation.js](./393%20UTF-8%20Validation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/utf-8-validation/description/
 */

/**
 * @param {number[]} data
 * @return {boolean}
 */
var validUtf8 = function (data) {
  let remaining = 0;
  for (const byte of data) {
    if (remaining > 0) {
      if ((byte >> 6) !== 0b10) return false;
      remaining--;
    } else if ((byte >> 7) === 0) remaining = 0;
    else if ((byte >> 5) === 0b110) remaining = 1;
    else if ((byte >> 4) === 0b1110) remaining = 2;
    else if ((byte >> 3) === 0b11110) remaining = 3;
    else return false;
  }
  return remaining === 0;
};
```

### Go

> 源码：[393 UTF-8 Validation.go](./393%20UTF-8%20Validation.go)

```go
// @desc see:https://leetcode.com/problems/utf-8-validation/description/

func validUtf8(data []int) bool {
	cnt := 0
	for _, v := range data {
		if cnt > 0 {
			if v>>6 != 0b10 {
				return false
			}
			cnt--
		} else if v>>7 == 0 {
			cnt = 0
		} else if v>>5 == 0b110 {
			cnt = 1
		} else if v>>4 == 0b1110 {
			cnt = 2
		} else if v>>3 == 0b11110 {
			cnt = 3
		} else {
			return false
		}
	}
	return cnt == 0
}
```

### Rust

> 源码：[393 UTF-8 Validation.rs](./393%20UTF-8%20Validation.rs)

```rust
// @desc see:https://leetcode.com/problems/utf-8-validation/description/

impl Solution {
    pub fn valid_utf8(data: Vec<i32>) -> bool {
        let mut i = 0;

        while let Some(first) = data.get(i) {
            match first {
                0..=127 => i += 1,
                192..=223 => {
                    if let Some([128..=191]) = data.get(i + 1..i + 2) {
                        i += 2;
                    } else {
                        return false;
                    }
                }
                224..=239 => {
                    if let Some([128..=191, 128..=191]) = data.get(i + 1..i + 3) {
                        i += 3;
                    } else {
                        return false;
                    }
                }
                240..=247 => {
                    if let Some([128..=191, 128..=191, 128..=191]) = data.get(i + 1..i + 4) {
                        i += 4;
                    } else {
                        return false;
                    }
                }
                _ => return false,
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #393](https://leetcode.cn/problems/utf-8-validation/description/) · [LeetCode #393](https://leetcode.com/problems/utf-8-validation/description/)。
