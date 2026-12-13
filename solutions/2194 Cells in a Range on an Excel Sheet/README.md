# [2194. Excel 表中某个范围内的单元格 (Cells in a Range on an Excel Sheet)](https://leetcode.cn/problems/cells-in-a-range-on-an-excel-sheet/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/cells-in-a-range-on-an-excel-sheet/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/description/) | 源码：[JavaScript](./2194%20Cells%20in%20a%20Range%20on%20an%20Excel%20Sheet.js) · [Go](./2194%20Cells%20in%20a%20Range%20on%20an%20Excel%20Sheet.go) · [Rust](./2194%20Cells%20in%20a%20Range%20on%20an%20Excel%20Sheet.rs)

## 题目描述

<p>Excel 表中的一个单元格 <code>(r, c)</code> 会以字符串 <code>"&lt;col&gt;&lt;row&gt;"</code> 的形式进行表示，其中：</p>

<ul>
	<li><code>&lt;col&gt;</code> 即单元格的列号 <code>c</code> 。用英文字母表中的 <strong>字母</strong> 标识。
    <ul>
    	<li>例如，第 <code>1</code> 列用 <code>'A'</code> 表示，第 <code>2</code> 列用 <code>'B'</code> 表示，第 <code>3</code> 列用 <code>'C'</code> 表示，以此类推。</li>
    </ul>
    </li>
    <li><code>&lt;row&gt;</code> 即单元格的行号 <code>r</code> 。第 <code>r</code> 行就用 <strong>整数</strong> <code>r</code> 标识。</li>

</ul>

<p>给你一个格式为 <code>"&lt;col1&gt;&lt;row1&gt;:&lt;col2&gt;&lt;row2&gt;"</code> 的字符串 <code>s</code> ，其中 <code>&lt;col1&gt;</code> 表示 <code>c1</code> 列，<code>&lt;row1&gt;</code> 表示 <code>r1</code> 行，<code>&lt;col2&gt;</code> 表示 <code>c2</code> 列，<code>&lt;row2&gt;</code> 表示 <code>r2</code> 行，并满足 <code>r1 &lt;= r2</code> 且 <code>c1 &lt;= c2</code> 。</p>

<p>找出所有满足&nbsp;<code>r1 &lt;= x &lt;= r2</code> 且 <code>c1 &lt;= y &lt;= c2</code> 的单元格，并以列表形式返回。单元格应该按前面描述的格式用 <strong>字符串</strong> 表示，并以 <strong>非递减</strong> 顺序排列（先按列排，再按行排）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1drawio.png" style="width: 250px; height: 160px;" /></p>

<pre>
<strong>输入：</strong>s = "K1:L2"
<strong>输出：</strong>["K1","K2","L1","L2"]
<strong>解释：</strong>
上图显示了列表中应该出现的单元格。
红色箭头指示单元格的出现顺序。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/exam2drawio.png" style="width: 500px; height: 50px;" /></p>

<pre>
<strong>输入：</strong>s = "A1:F1"
<strong>输出：</strong>["A1","B1","C1","D1","E1","F1"]
<strong>解释：</strong>
上图显示了列表中应该出现的单元格。 
红色箭头指示单元格的出现顺序。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s.length == 5</code></li>
	<li><code>'A' &lt;= s[0] &lt;= s[3] &lt;= 'Z'</code></li>
	<li><code>'1' &lt;= s[1] &lt;= s[4] &lt;= '9'</code></li>
	<li><code>s</code> 由大写英文字母、数字、和 <code>':'</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 给定形如 `A1:F2` 的矩形，按列优先再按行列出单元格。列与行范围都很小，双重循环即可。
>
> 外层枚举列字符，内层枚举行号，拼接成字符串。
>
> 起止列取 $s$ 的首尾字母，起止行取两端数字。

我们直接遍历范围内的所有单元格，将其添加到答案数组中。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为行数和列数的取值范围。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A range such as `A1:F2` should list cells column-major, then by row. Both spans are tiny, so a double loop is enough.
>
> Iterate column characters in the outer loop and row numbers in the inner loop, concatenating each cell.
>
> The start and end columns are the first and last letters of $s$; the rows are the two digits.

We directly traverse all the cells within the range and add them to the answer array.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the range of rows and columns, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入范围字符串 s"]) --> A["提取起止列字符与起止行数字，初始化 ans = []"]
    A --> B["外层按列字符从 s[0] 枚举至 s[3]"]
    B --> C["内层按行数字从 s[1] 枚举至 s[4]"]
    C --> D["拼接列字母与行号加入 ans"]
    D --> C
    C -->|"当前列完成"| B
    B -->|"枚举结束"| Z(["返回单元格列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2194 Cells in a Range on an Excel Sheet.js](./2194%20Cells%20in%20a%20Range%20on%20an%20Excel%20Sheet.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
function cellsInRange(s) {
    const ans = [];
    for(let i = s.charCodeAt(0); i <= s.charCodeAt(3); ++i){
        for(let j = s.charCodeAt(1); j <= s.charCodeAt(4); ++j){
            ans.push(String.fromCharCode(i) + String.fromCharCode(j));
        }
    }
    return ans;
}
```

### Go

> 源码：[2194 Cells in a Range on an Excel Sheet.go](./2194%20Cells%20in%20a%20Range%20on%20an%20Excel%20Sheet.go)

```go
// @desc see:https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/description/

func cellsInRange(s string) (ans []string) {
	for i := s[0]; i <= s[3]; i++ {
		for j := s[1]; j <= s[4]; j++ {
			ans = append(ans, string(i)+string(j))
		}
	}
	return
}
```

### Rust

> 源码：[2194 Cells in a Range on an Excel Sheet.rs](./2194%20Cells%20in%20a%20Range%20on%20an%20Excel%20Sheet.rs)

```rust
// @desc see:https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/description/

use std::str;

impl Solution {
    pub fn cells_in_range(s: String) -> Vec<String> {
        let [column_0, row_0, _, column_1, row_1] = s.into_bytes().try_into().ok().unwrap();
        let mut result = Vec::with_capacity(usize::from(column_1 - column_0 + 1));

        for column in column_0..=column_1 {
            for row in row_0..=row_1 {
                result.push(str::from_utf8(&[column, row]).unwrap().to_string());
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2194](https://leetcode.cn/problems/cells-in-a-range-on-an-excel-sheet/description/) · [LeetCode #2194](https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/description/)。
