# [171. Excel 表列序号 (Excel Sheet Column Number)](https://leetcode.cn/problems/excel-sheet-column-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/excel-sheet-column-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/excel-sheet-column-number/description/) | 源码：[JavaScript](./171%20Excel%20Sheet%20Column%20Number.js) · [Go](./171%20Excel%20Sheet%20Column%20Number.go) · [Rust](./171%20Excel%20Sheet%20Column%20Number.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>columnTitle</code> ，表示 Excel 表格中的列名称。返回 <em>该列名称对应的列序号</em>&nbsp;。</p>

<p>例如：</p>

<pre>
A -&gt; 1
B -&gt; 2
C -&gt; 3
...
Z -&gt; 26
AA -&gt; 27
AB -&gt; 28 
...</pre>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> columnTitle = "A"
<strong>输出:</strong> 1
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入: </strong>columnTitle = "AB"
<strong>输出:</strong> 28
</pre>

<p><strong>示例&nbsp;3:</strong></p>

<pre>
<strong>输入: </strong>columnTitle = "ZY"
<strong>输出:</strong> 701</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= columnTitle.length &lt;= 7</code></li>
	<li><code>columnTitle</code> 仅由大写英文组成</li>
	<li><code>columnTitle</code> 在范围 <code>["A", "FXSHRXW"]</code> 内</li>
</ul>

## 解题思路（中文）

### 方法一：进制转换

> **思考**
>
> 列名转序号，是 $168$ 的逆过程：每位是 $1\ldots 26$ 的 $26$ 进制。从左到右累加 $\textit{ans}=\textit{ans}\times 26 + (c-'A'+1)$，与把十进制字符串转整数同一套路。

Excel 表格中的列名称是一种 26 进制的表示方法。例如，"AB" 表示的列序号是 $1 \times 26 + 2 = 28$。

因此，我们可以遍历字符串 `columnTitle`，将每个字符转换为对应的数值，然后计算结果即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $\textit{columnTitle}$ 的长度。

## Solution Explanation (English)

### Solution 1: Base Conversion

> **Thinking**
>
> Title to number is the inverse of problem $168$: each letter is a digit in $1\ldots 26$. Fold left to right with $\textit{ans}=\textit{ans}\times 26 + (c-'A'+1)$, the same pattern as parsing a decimal string.

The column name in Excel is a representation in base 26. For example, "AB" represents the column number $1 \times 26 + 2 = 28$.

Therefore, we can iterate through the string `columnTitle`, convert each character to its corresponding value, and then calculate the result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{columnTitle}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入列名 columnTitle"]) --> A["初始化序号累加器 ans = 0"]
    A --> B["从左到右读取字符 ch"]
    B --> C["映射字符为 1..26 数值 d = ch - A + 1"]
    C --> D["按 26 进制进位更新 ans = ans * 26 + d"]
    D --> E{"是否遍历完所有字符?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回列序号 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[171 Excel Sheet Column Number.js](./171%20Excel%20Sheet%20Column%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/excel-sheet-column-number/description/
 */

/**
 * @param {string} columnTitle
 * @return {number}
 */
var titleToNumber = function (columnTitle) {
  let number = 0;
  for (let i = 0; i < columnTitle.length; i++) number = number * 26 + columnTitle.charCodeAt(i) - 64;
  return number;
};
```

### Go

> 源码：[171 Excel Sheet Column Number.go](./171%20Excel%20Sheet%20Column%20Number.go)

```go
// @desc see:https://leetcode.com/problems/excel-sheet-column-number/description/

func titleToNumber(columnTitle string) (ans int) {
	for _, c := range columnTitle {
		ans = ans*26 + int(c-'A'+1)
	}
	return
}
```

### Rust

> 源码：[171 Excel Sheet Column Number.rs](./171%20Excel%20Sheet%20Column%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/excel-sheet-column-number/description/

impl Solution {
    pub fn title_to_number(s: String) -> i32 {
        let mut result = 0;

        for c in s.bytes() {
            result *= 26;
            result += i32::from(c - (b'A' - 1));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #171](https://leetcode.cn/problems/excel-sheet-column-number/description/) · [LeetCode #171](https://leetcode.com/problems/excel-sheet-column-number/description/)。
