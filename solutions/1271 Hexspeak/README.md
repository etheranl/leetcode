# [1271. 十六进制魔术数字 (Hexspeak) 🔒](https://leetcode.cn/problems/hexspeak/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/hexspeak/description/) · [LeetCode 英文题面](https://leetcode.com/problems/hexspeak/description/) | 源码：[JavaScript](./1271%20Hexspeak.js) · [Go](./1271%20Hexspeak.go) · [Rust](./1271%20Hexspeak.rs)

## 题目描述

<p>你有一个十进制数字，请按照此规则将它变成「十六进制魔术数字」：首先将它变成字母大写的十六进制字符串，然后将所有的数字&nbsp;<code>0</code> 变成字母&nbsp;<code>O</code> ，将数字&nbsp;<code>1</code> &nbsp;变成字母&nbsp;<code>I</code> 。</p>

<p>如果一个数字在转换后只包含&nbsp;<code>{&quot;A&quot;, &quot;B&quot;, &quot;C&quot;, &quot;D&quot;, &quot;E&quot;, &quot;F&quot;, &quot;I&quot;, &quot;O&quot;}</code>&nbsp;，那么我们就认为这个转换是有效的。</p>

<p>给你一个字符串&nbsp;<code>num</code> ，它表示一个十进制数 <code>N</code>，如果它的十六进制魔术数字转换是有效的，请返回转换后的结果，否则返回&nbsp;<code>&quot;ERROR&quot;</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = &quot;257&quot;
<strong>输出：</strong>&quot;IOI&quot;
<strong>解释：</strong>257 的十六进制表示是 101 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = &quot;3&quot;
<strong>输出：</strong>&quot;ERROR&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= N &lt;= 10^12</code></li>
	<li>给定字符串不会有前导 0 。</li>
	<li>结果中的所有字母都应该是大写字母。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 把十进制数写成十六进制，再把 $0,1$ 换成 $O,I$，其余数字则非法。 $N$ 达 $10^{12}$，先 $\textit{hex}$ 再替换并检查字符是否都在 $\textit{ABCDEFIO}$。模拟即题意。

将数字转换为十六进制字符串，然后遍历字符串，将数字 $0$ 转换为字母 $O$，将数字 $1$ 转换为字母 $I$，最后判断转换后的字符串是否合法。

时间复杂度 $O(\log n)$。其中 $n$ 为 $\textit{num}$ 所表示的十进制数字的大小。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Write the number in hexadecimal, map $0,1$ to $O,I$, and reject any other digit. $N$ reaches $10^{12}$: $\textit{hex}$, replace, and test membership in $\textit{ABCDEFIO}$. The simulation is the statement.

Convert the number to a hexadecimal string, then traverse the string, convert the number $0$ to the letter $O$, and the number $1$ to the letter $I$. Finally, check whether the converted string is valid.

The time complexity is $O(\log n)$, where $n$ is the size of the decimal number represented by $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入十进制串 num"]) --> A["转为大写十六进制串 hex"]
    A --> B{"含 0,1,A-F 以外数字?"}
    B -->|"是"| C(["返回 ERROR"])
    B -->|"否"| D["将 0 替换为 O, 1 替换为 I"]
    D --> Z(["返回魔术字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1271 Hexspeak.js](./1271%20Hexspeak.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/hexspeak/description/
 */

/**
 * @param {string} num
 * @return {string}
 */
var toHexspeak = function(num) {
  const hex = BigInt(num).toString(16).toUpperCase();
  const validChars = new Set(['0', '1', 'A', 'B', 'C', 'D', 'E', 'F']);

  for (const char of hex) {
    if (!validChars.has(char)) {
      return 'ERROR';
    }
  }

  return hex.replace(/0/g, 'O').replace(/1/g, 'I');
};
```

### Go

> 源码：[1271 Hexspeak.go](./1271%20Hexspeak.go)

```go
// @desc see:https://leetcode.com/problems/hexspeak/description/

func toHexspeak(num string) string {
	x, _ := strconv.Atoi(num)
	t := strings.ToUpper(fmt.Sprintf("%x", x))
	t = strings.ReplaceAll(t, "0", "O")
	t = strings.ReplaceAll(t, "1", "I")
	for _, c := range t {
		if c >= '2' && c <= '9' {
			return "ERROR"
		}
	}
	return t
}
```

### Rust

> 源码：[1271 Hexspeak.rs](./1271%20Hexspeak.rs)

```rust
// @desc see:https://leetcode.com/problems/hexspeak/description/

#[allow(clippy::wrong_self_convention)]
impl Solution {
    pub fn to_hexspeak(num: String) -> String {
        let x: i64 = num.parse::<i64>().unwrap();
        let s = format!("{:X}", x);
        let mut res: Vec<char> = vec![];
        for c in s.chars() {
            match c {
                '0' => res.push('O'),
                '1' => res.push('I'),
                c @ 'A'..='F' => res.push(c),
                _ => return "ERROR".to_string(),
            }
        }
        res.iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1271](https://leetcode.cn/problems/hexspeak/description/) · [LeetCode #1271](https://leetcode.com/problems/hexspeak/description/)。
