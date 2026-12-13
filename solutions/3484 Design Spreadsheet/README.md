# [3484. 设计电子表格 (Design Spreadsheet)](https://leetcode.cn/problems/design-spreadsheet/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`字符串`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/design-spreadsheet/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-spreadsheet/description/) | 源码：[JavaScript](./3484%20Design%20Spreadsheet.js) · [Go](./3484%20Design%20Spreadsheet.go) · [Rust](./3484%20Design%20Spreadsheet.rs)

## 题目描述

<p>电子表格是一个网格，它有 26 列（从 <code>'A'</code> 到 <code>'Z'</code>）和指定数量的 <code>rows</code>。每个单元格可以存储一个 0 到 10<sup>5</sup>&nbsp;之间的整数值。</p>

<p>请你实现一个&nbsp;<code>Spreadsheet</code> 类：</p>

<ul>
	<li><code>Spreadsheet(int rows)</code> 初始化一个具有 26 列（从 <code>'A'</code> 到 <code>'Z'</code>）和指定行数的电子表格。所有单元格最初的值都为 0 。</li>
	<li><code>void setCell(String cell, int value)</code> 设置指定单元格的值。单元格引用以 <code>"AX"</code> 的格式提供（例如，<code>"A1"</code>，<code>"B10"</code>），其中字母表示列（从 <code>'A'</code> 到 <code>'Z'</code>），数字表示从<strong>&nbsp;</strong><strong>1</strong>&nbsp;开始的行号。</li>
	<li><code>void resetCell(String cell)</code> 重置指定单元格的值为 0 。</li>
	<li><code>int getValue(String formula)</code> 计算一个公式的值，格式为 <code>"=X+Y"</code>，其中 <code>X</code> 和 <code>Y</code>&nbsp;<strong>要么</strong> 是单元格引用，要么非负整数，返回计算的和。</li>
</ul>

<p><strong>注意：</strong> 如果 <code>getValue</code> 引用一个未通过 <code>setCell</code> 明确设置的单元格，则该单元格的值默认为 0 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["Spreadsheet", "getValue", "setCell", "getValue", "setCell", "getValue", "resetCell", "getValue"]<br />
[[3], ["=5+7"], ["A1", 10], ["=A1+6"], ["B2", 15], ["=A1+B2"], ["A1"], ["=A1+B2"]]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, 12, null, 16, null, 25, null, 15] </span></p>

<p><strong>解释</strong></p>
Spreadsheet spreadsheet = new Spreadsheet(3); // 初始化一个具有 3 行和 26 列的电子表格<br data-end="321" data-start="318" />
spreadsheet.getValue("=5+7"); // 返回 12 (5+7)<br data-end="373" data-start="370" />
spreadsheet.setCell("A1", 10); // 设置 A1 为 10<br data-end="423" data-start="420" />
spreadsheet.getValue("=A1+6"); // 返回 16 (10+6)<br data-end="477" data-start="474" />
spreadsheet.setCell("B2", 15); // 设置 B2 为 15<br data-end="527" data-start="524" />
spreadsheet.getValue("=A1+B2"); // 返回 25 (10+15)<br data-end="583" data-start="580" />
spreadsheet.resetCell("A1"); // 重置 A1 为 0<br data-end="634" data-start="631" />
spreadsheet.getValue("=A1+B2"); // 返回 15 (0+15)</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rows &lt;= 10<sup>3</sup></code></li>
	<li><code>0 &lt;= value &lt;= 10<sup>5</sup></code></li>
	<li>公式保证采用 <code>"=X+Y"</code> 格式，其中 <code>X</code> 和 <code>Y</code> 要么是有效的单元格引用，要么是小于等于 <code>10<sup>5</sup></code> 的 <strong>非负</strong> 整数。</li>
	<li>每个单元格引用由一个大写字母 <code>'A'</code> 到 <code>'Z'</code> 和一个介于 <code>1</code> 和 <code>rows</code> 之间的行号组成。</li>
	<li><strong>总共</strong> 最多会对 <code>setCell</code>、<code>resetCell</code> 和 <code>getValue</code> 调用 <code>10<sup>4</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 单元格按引用读写，公式固定为 $=X+Y$，其中 $X,Y$ 是引用或整数。调用次数 $10^4$，用哈希表即可，不必开完整网格。
>
> 未赋值的引用视为 $0$，重置即删除键。
>
> $\textit{getValue}$ 去掉等号后按 $+$ 拆开：数字段直接转换，引用段用 $d.\textit{get}(\textit{cell},0)$。

我们用一个哈希表 $d$ 来记录所有单元格的值，其中键为单元格引用，值为单元格的值。

调用 `setCell` 方法时，我们将单元格引用和值存入哈希表中。

调用 `resetCell` 方法时，我们将单元格引用从哈希表中删除。

调用 $\textit{getValue}$ 方法时，我们将公式分割成两个单元格引用，然后计算它们的值，最后返回它们的和。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为公式的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Cells are addressed by reference; a formula is always $=X+Y$ with references or integers. $10^4$ calls fit a hash map; a full grid is unnecessary.
>
> A missing reference is $0$; reset deletes the key.
>
> $\textit{getValue}$ strips the equals sign and splits on $+$: a digit token is parsed, a reference uses $d.\textit{get}(\textit{cell},0)$.

We use a hash table $d$ to record the values of all cells, where the key is the cell reference and the value is the cell's value.

When calling the `setCell` method, we store the cell reference and value in the hash table.

When calling the `resetCell` method, we remove the cell reference from the hash table.

When calling the $\textit{getValue}$ method, we split the formula into two cell references, calculate their values, and then return their sum.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the length of the formula.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化电子表格"]) --> A["用哈希表 d 存储非零单元格引用与值"]
    A --> B{"接收操作指令?"}
    B -->|"setCell"| C["写入哈希表 d[cell] = value"]
    B -->|"resetCell"| D["从哈希表中删除该键"]
    B -->|"getValue"| E["去掉等号按加号拆段，数值直转、引用查 d 求和"]
    C --> Z(["返回操作结果"])
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3484 Design Spreadsheet.js](./3484%20Design%20Spreadsheet.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-spreadsheet/description/
 */

/**
 * @param {number} rows
 */
class Spreadsheet {
    d;
    constructor(rows){
        this.d = new Map();
    }
    setCell(cell, value) {
        this.d.set(cell, value);
    }
    resetCell(cell) {
        this.d.delete(cell);
    }
    getValue(formula) {
        let ans = 0;
        const cells = formula.slice(1).split('+');
        for (const cell of cells){
            ans += isNaN(Number(cell)) ? this.d.get(cell) || 0 : Number(cell);
        }
        return ans;
    }
}
```

### Go

> 源码：[3484 Design Spreadsheet.go](./3484%20Design%20Spreadsheet.go)

```go
// @desc see:https://leetcode.com/problems/design-spreadsheet/description/

type Spreadsheet struct {
    d map[string]int
}

func Constructor(rows int) Spreadsheet {
    return Spreadsheet{d: make(map[string]int)}
}

func (this *Spreadsheet) SetCell(cell string, value int) {
    this.d[cell] = value
}

func (this *Spreadsheet) ResetCell(cell string) {
    delete(this.d, cell)
}

func (this *Spreadsheet) GetValue(formula string) int {
    ans := 0
    cells := strings.Split(formula[1:], "+")
    for _, cell := range cells {
        if val, err := strconv.Atoi(cell); err == nil {
            ans += val
        } else {
            ans += this.d[cell]
        }
    }
    return ans
}


/**
 * Your Spreadsheet object will be instantiated and called as such:
 * obj := Constructor(rows);
 * obj.SetCell(cell,value);
 * obj.ResetCell(cell);
 * param_3 := obj.GetValue(formula);
 */
```

### Rust

> 源码：[3484 Design Spreadsheet.rs](./3484%20Design%20Spreadsheet.rs)

```rust
// @desc see:https://leetcode.com/problems/design-spreadsheet/description/

use std::collections::HashMap;

struct Spreadsheet {
    d: HashMap<String, i32>,
}

impl Spreadsheet {
    fn new(_rows: i32) -> Self {
        Spreadsheet { d: HashMap::new() }
    }

    fn set_cell(&mut self, cell: String, value: i32) {
        self.d.insert(cell, value);
    }

    fn reset_cell(&mut self, cell: String) {
        self.d.remove(&cell);
    }

    fn get_value(&self, formula: String) -> i32 {
        let mut ans = 0;
        for cell in formula[1..].split('+') {
            if cell.chars().next().unwrap().is_ascii_digit() {
                ans += cell.parse::<i32>().unwrap();
            } else {
                ans += *self.d.get(cell).unwrap_or(&0);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3484](https://leetcode.cn/problems/design-spreadsheet/description/) · [LeetCode #3484](https://leetcode.com/problems/design-spreadsheet/description/)。
