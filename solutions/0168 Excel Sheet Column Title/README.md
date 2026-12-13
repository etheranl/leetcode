# [168. Excel 表列名称 (Excel Sheet Column Title)](https://leetcode.cn/problems/excel-sheet-column-title/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/excel-sheet-column-title/description/) · [LeetCode 英文题面](https://leetcode.com/problems/excel-sheet-column-title/description/) | 源码：[JavaScript](./168%20Excel%20Sheet%20Column%20Title.js) · [Go](./168%20Excel%20Sheet%20Column%20Title.go) · [Rust](./168%20Excel%20Sheet%20Column%20Title.rs)

## 题目描述

<p>给你一个整数 <code>columnNumber</code> ，返回它在 Excel 表中相对应的列名称。</p>

<p>例如：</p>

<pre>
A -> 1
B -> 2
C -> 3
...
Z -> 26
AA -> 27
AB -> 28 
...
</pre>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>columnNumber = 1
<strong>输出：</strong>"A"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>columnNumber = 28
<strong>输出：</strong>"AB"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>columnNumber = 701
<strong>输出：</strong>"ZY"
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>columnNumber = 2147483647
<strong>输出：</strong>"FXSHRXW"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= columnNumber <= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 把正整数转成 Excel 列名，本质是 $1\ldots 26$ 对应 $A\ldots Z$ 的进制，没有 $0$。普通 $26$ 进制会把余 $0$ 写成 $0$ 而不是 $Z$。每次先减 $1$ 再模 $26$，余数对上 $A$ 到 $Z$，商继续，最后反转字符。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Map a positive integer to an Excel column title: base $26$ with $A\ldots Z$ as $1\ldots 26$, and no zero. Ordinary base $26$ would emit $0$ instead of $Z$ on a zero remainder. Subtract $1$ before $\bmod 26$, map the remainder to $A$– $Z$, continue with the quotient, and reverse.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 columnNumber"]) --> A{"columnNumber 大于 0?"}
    A -->|"否"| Z(["返回拼好的列名字符串"])
    A -->|"是"| B["先减一消除无零偏移: columnNumber--"]
    B --> C["取余 columnNumber % 26 转为 A..Z 字符"]
    C --> D["将字符拼到结果串前端"]
    D --> E["更新 columnNumber = floor(columnNumber / 26)"]
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[168 Excel Sheet Column Title.js](./168%20Excel%20Sheet%20Column%20Title.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/excel-sheet-column-title/description/
 */

/**
 * @param {number} columnNumber
 * @return {string}
 */
var convertToTitle = function (columnNumber) {
  let title = '';
  while (columnNumber > 0) {
    columnNumber--;
    title = String.fromCharCode(65 + (columnNumber % 26)) + title;
    columnNumber = Math.floor(columnNumber / 26);
  }
  return title;
};
```

### Go

> 源码：[168 Excel Sheet Column Title.go](./168%20Excel%20Sheet%20Column%20Title.go)

```go
// @desc see:https://leetcode.com/problems/excel-sheet-column-title/description/

func convertToTitle(columnNumber int) string {
	res := []rune{}
	for columnNumber != 0 {
		columnNumber -= 1
		res = append([]rune{rune(columnNumber%26 + int('A'))}, res...)
		columnNumber /= 26
	}
	return string(res)
}
```

### Rust

> 源码：[168 Excel Sheet Column Title.rs](./168%20Excel%20Sheet%20Column%20Title.rs)

```rust
// @desc see:https://leetcode.com/problems/excel-sheet-column-title/description/

impl Solution {
    #[allow(dead_code)]
    pub fn convert_to_title(column_number: i32) -> String {
        let mut ret = String::from("");
        let mut column_number = column_number;

        while column_number > 0 {
            if column_number <= 26 {
                ret.push((('A' as u8) + (column_number as u8) - 1) as char);
                break;
            } else {
                let mut left = column_number % 26;
                left = if left == 0 { 26 } else { left };
                ret.push((('A' as u8) + (left as u8) - 1) as char);
                column_number = (column_number - 1) / 26;
            }
        }

        ret.chars().rev().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #168](https://leetcode.cn/problems/excel-sheet-column-title/description/) · [LeetCode #168](https://leetcode.com/problems/excel-sheet-column-title/description/)。
