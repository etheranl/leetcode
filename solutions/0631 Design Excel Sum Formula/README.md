# [631. 设计 Excel 求和公式 (Design Excel Sum Formula) 🔒](https://leetcode.cn/problems/design-excel-sum-formula/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`设计`、`拓扑排序`、`数组`、`哈希表`、`字符串`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/design-excel-sum-formula/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-excel-sum-formula/description/) | 源码：[JavaScript](./631%20Design%20Excel%20Sum%20Formula.js) · [Go](./631%20Design%20Excel%20Sum%20Formula.go) · [Rust](./631%20Design%20Excel%20Sum%20Formula.rs)

## 题目描述

<p>请你设计 <strong>Excel</strong> 中的基本功能，并实现求和公式。</p>

<p>实现 <code>Excel</code> 类：</p>

<ul>
	<li><code>Excel(int height, char width)</code>：用高度&nbsp;<code>height</code> 和宽度&nbsp;<code>width</code> 初始化对象。该表格是一个大小为 <code>height x width</code> 的整数矩阵 <code>mat</code>，其中行下标范围是 <code>[1, height]</code> ，列下标范围是 <code>['A', width]</code> 。初始情况下，所有的值都应该为 <strong>零</strong> 。</li>
	<li><code>void set(int row, char column, int val)</code>：将 <code>mat[row][column]</code> 的值更改为 <code>val</code> 。</li>
	<li><code>int get(int row, char column)</code>：返回 <code>mat[row][column]</code> 的值。</li>
	<li><code>int sum(int row, char column, List&lt;String&gt; numbers)</code>：将 <code>mat[row][column]</code> 的值设为由 <code>numbers</code> 表示的单元格的和，并返回 <code>mat[row][column]</code> 的值。此求和公式应该 <strong>长期作用于</strong> 该单元格，直到该单元格被另一个值或另一个求和公式覆盖。其中，<code>numbers[i]</code> 的格式可以为：
	<ul>
		<li><code>"ColRow"</code>：表示某个单元格。
		<ul>
			<li>例如，<code>"F7"</code> 表示单元格 <code>mat[7]['F']</code> 。</li>
		</ul>
		</li>
		<li><code>"ColRow1:ColRow2"</code>：表示一组单元格。该范围将始终为一个矩形，其中 <code>"ColRow1"</code> 表示左上角单元格的位置，<code>"ColRow2"</code> 表示右下角单元格的位置。
		<ul>
			<li>例如，<code>"B3:F7"</code> 表示 <code>3 &lt;= i &lt;= 7</code> 和 <code>'B' &lt;= j &lt;= 'F'</code> 的单元格 <code>mat[i][j]</code> 。</li>
		</ul>
		</li>
	</ul>
	</li>
</ul>

<p><strong>注意：</strong>可以假设不会出现循环求和引用。</p>

<ul>
	<li>例如，<code>mat[1]['A'] == sum(1, "B")</code>，且 <code>mat[1]['B'] == sum(1, "A")</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：
</strong>["Excel", "set", "sum", "set", "get"]
[[3, "C"], [1, "A", 2], [3, "C", ["A1", "A1:B2"]], [2, "B", 2], [3, "C"]]
<strong>输出：</strong>
[null, null, 4, null, 6]

<strong>解释：</strong>
执行以下操作：
Excel excel = new Excel(3, "C");
 // 构造一个 3 * 3 的二维数组，所有值初始化为零。
 //   A B C
 // 1 0 0 0
 // 2 0 0 0
 // 3 0 0 0
excel.set(1, "A", 2);
 // 将 mat[1]["A"] 设置为 2 。
 //   A B C
 // 1 2 0 0
 // 2 0 0 0
 // 3 0 0 0
excel.sum(3, "C", ["A1", "A1:B2"]); // 返回 4
 // 将 mat[3]["C"] 设置为 mat[1]["A"] 的值与矩形范围的单元格和的和，该范围的左上角单元格位置为 mat[1]["A"] ，右下角单元格位置为 mat[2]["B"] 。
 //   A B C
 // 1 2 0 0
 // 2 0 0 0
 // 3 0 0 4
excel.set(2, "B", 2);
 // 将 mat[2]["B"] 设置为 2 。注意 mat[3]["C"] 也应该更改。
 //   A B C
 // 1 2 0 0
 // 2 0 2 0
 // 3 0 0 6
excel.get(3, "C"); // 返回 6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= height &lt;= 26</code></li>
	<li><code>'A' &lt;= width &lt;= 'Z'</code></li>
	<li><code>1 &lt;= row &lt;= height</code></li>
	<li><code>'A' &lt;= column &lt;= width</code></li>
	<li><code>-100 &lt;= val &lt;= 100</code></li>
	<li><code>1 &lt;= numbers.length &lt;= 5</code></li>
	<li><code>numbers[i]</code> 的格式为 <code>"ColRow"</code> 或 <code>"ColRow1:ColRow2"</code> 。</li>
	<li>最多会对 <code>set</code> 、<code>get</code> 和 <code>sum</code> 进行 <code>100</code> 次调用。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 表格本身不大，但求和公式必须长期生效：被引用格改值后，求和格要跟着变。每次 `get` 若只读缓存而不回溯公式，会得到过期结果。
>
> 每个格子记录常量或公式区间；`get`/`sum` 时按公式递归求值，`set` 覆盖公式。题目保证无环，递归即可。当前题解页尚未填入实现代码。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The grid is small, but a `sum` formula must stay live: changing a referenced cell must change the sum. A cached number that is never reevaluated goes stale.
>
> Store either a constant or a formula on each cell; `get`/`sum` evaluate recursively, and `set` overwrites the formula. The statement forbids cycles. The solution tabs are still empty.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 set / sum / get"]) --> A{"操作类型?"}
    A -->|"set(r,c,v)"| B["清除该格旧公式并写入常量 v"]
    A -->|"sum(r,c,strs)"| C["解析区间列表存入 formulas[r,c]"]
    C --> D["递归求区间内各格之和并更新返回"]
    A -->|"get(r,c)"| E{"formulas 中存在该格?"}
    E -->|"是"| D
    E -->|"否"| F(["返回 matrix[r][c] 常量值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[631 Design Excel Sum Formula.js](./631%20Design%20Excel%20Sum%20Formula.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-excel-sum-formula/description/
 */

/**
 * @param {number} height
 * @param {character} width
 */
var Excel = function(height, width) {
  this.height = height;
  this.width = width.charCodeAt(0) - 64;
  this.matrix = new Array(height).fill().map(() => new Array(this.width).fill(0));
  this.formulas = new Map();
  this.dependencies = new Map();
};

/**
 * @param {number} row
 * @param {character} column
 * @param {number} val
 * @return {void}
 */
Excel.prototype.set = function(row, column, val) {
  const col = column.charCodeAt(0) - 65;
  const key = `${row}:${column}`;
  this.matrix[row - 1][col] = val;
  if (this.formulas.has(key)) {
    this.formulas.delete(key);
    this.dependencies.get(key)?.delete(key);
  }
  this.updateDependents(row, column);
};

/**
 * @param {number} row
 * @param {character} column
 * @return {number}
 */
Excel.prototype.get = function(row, column) {
  const col = column.charCodeAt(0) - 65;
  return this.matrix[row - 1][col];
};

/**
 * @param {number} row
 * @param {character} column
 * @param {string[]} numbers
 * @return {number}
 */
Excel.prototype.sum = function(row, column, numbers) {
  const col = column.charCodeAt(0) - 65;
  const cellKey = `${row}:${column}`;
  const cells = [];

  for (const num of numbers) {
    if (num.includes(':')) {
      const [start, end] = num.split(':');
      const startCol = start[0].charCodeAt(0) - 65;
      const startRow = parseInt(start.slice(1)) - 1;
      const endCol = end[0].charCodeAt(0) - 65;
      const endRow = parseInt(end.slice(1)) - 1;

      for (let r = startRow; r <= endRow; r++) {
        for (let c = startCol; c <= endCol; c++) {
          cells.push([r, c]);
        }
      }
    } else {
      const c = num[0].charCodeAt(0) - 65;
      const r = parseInt(num.slice(1)) - 1;
      cells.push([r, c]);
    }
  }

  if (this.formulas.has(cellKey)) {
    for (const [r, c] of this.formulas.get(cellKey)) {
      const depKey = `${r + 1}:${String.fromCharCode(c + 65)}`;
      this.dependencies.get(depKey)?.delete(cellKey);
    }
  }

  this.formulas.set(cellKey, cells);
  for (const [r, c] of cells) {
    const depKey = `${r + 1}:${String.fromCharCode(c + 65)}`;
    if (!this.dependencies.has(depKey)) {
      this.dependencies.set(depKey, new Set());
    }
    this.dependencies.get(depKey).add(cellKey);
  }

  const total = this.calculateSum(cells);
  this.matrix[row - 1][col] = total;
  this.updateDependents(row, column);
  return total;
};

Excel.prototype.calculateSum = function(cells) {
  return cells.reduce((sum, [r, c]) => sum + this.matrix[r][c], 0);
};

Excel.prototype.updateDependents = function(row, column) {
  const key = `${row}:${column}`;
  if (!this.dependencies.has(key)) return;

  for (const depKey of this.dependencies.get(key)) {
    const [depRow, depCol] = depKey.split(':');
    const col = depCol.charCodeAt(0) - 65;
    const cells = this.formulas.get(depKey);
    if (cells) {
      const newSum = this.calculateSum(cells);
      this.matrix[parseInt(depRow) - 1][col] = newSum;
      this.updateDependents(parseInt(depRow), depCol);
    }
  }
};
```

### Go

> 源码：[631 Design Excel Sum Formula.go](./631%20Design%20Excel%20Sum%20Formula.go)

```go
// @desc see:https://leetcode.com/problems/design-excel-sum-formula/description/

import (
	"fmt"
	"strconv"
	"strings"
)

type Excel struct {
	height       int
	width        int
	matrix       [][]int
	formulas     map[string][][2]int
	dependencies map[string]map[string]struct{}
}

func Constructor(height int, width byte) Excel {
	w := int(width-'A') + 1
	matrix := make([][]int, height)
	for i := range matrix {
		matrix[i] = make([]int, w)
	}
	return Excel{
		height:       height,
		width:        w,
		matrix:       matrix,
		formulas:     make(map[string][][2]int),
		dependencies: make(map[string]map[string]struct{}),
	}
}

func (this *Excel) clearFormula(cellKey string) {
	oldCells, ok := this.formulas[cellKey]
	if !ok {
		return
	}
	for _, rc := range oldCells {
		depKey := fmt.Sprintf("%d:%c", rc[0]+1, byte('A'+rc[1]))
		if deps := this.dependencies[depKey]; deps != nil {
			delete(deps, cellKey)
		}
	}
	delete(this.formulas, cellKey)
}

func (this *Excel) Set(row int, column byte, val int) {
	col := int(column - 'A')
	key := fmt.Sprintf("%d:%c", row, column)
	this.matrix[row-1][col] = val
	this.clearFormula(key)
	this.updateDependents(row, column)
}

func (this *Excel) Get(row int, column byte) int {
	col := int(column - 'A')
	return this.matrix[row-1][col]
}

func (this *Excel) Sum(row int, column byte, numbers []string) int {
	col := int(column - 'A')
	cellKey := fmt.Sprintf("%d:%c", row, column)
	var cells [][2]int

	for _, num := range numbers {
		if idx := strings.IndexByte(num, ':'); idx != -1 {
			start := num[:idx]
			end := num[idx+1:]
			startCol := int(start[0] - 'A')
			startRow, _ := strconv.Atoi(start[1:])
			startRow--
			endCol := int(end[0] - 'A')
			endRow, _ := strconv.Atoi(end[1:])
			endRow--
			for r := startRow; r <= endRow; r++ {
				for c := startCol; c <= endCol; c++ {
					cells = append(cells, [2]int{r, c})
				}
			}
		} else {
			c := int(num[0] - 'A')
			r, _ := strconv.Atoi(num[1:])
			r--
			cells = append(cells, [2]int{r, c})
		}
	}

	this.clearFormula(cellKey)
	this.formulas[cellKey] = cells
	for _, rc := range cells {
		depKey := fmt.Sprintf("%d:%c", rc[0]+1, byte('A'+rc[1]))
		if this.dependencies[depKey] == nil {
			this.dependencies[depKey] = make(map[string]struct{})
		}
		this.dependencies[depKey][cellKey] = struct{}{}
	}

	total := this.calculateSum(cells)
	this.matrix[row-1][col] = total
	this.updateDependents(row, column)
	return total
}

func (this *Excel) calculateSum(cells [][2]int) int {
	sum := 0
	for _, rc := range cells {
		sum += this.matrix[rc[0]][rc[1]]
	}
	return sum
}

func (this *Excel) updateDependents(row int, column byte) {
	key := fmt.Sprintf("%d:%c", row, column)
	deps := this.dependencies[key]
	if len(deps) == 0 {
		return
	}
	for depKey := range deps {
		colon := strings.IndexByte(depKey, ':')
		depRow, _ := strconv.Atoi(depKey[:colon])
		depCol := depKey[colon+1]
		col := int(depCol - 'A')
		if cells, ok := this.formulas[depKey]; ok {
			this.matrix[depRow-1][col] = this.calculateSum(cells)
			this.updateDependents(depRow, depCol)
		}
	}
}
```

### Rust

> 源码：[631 Design Excel Sum Formula.rs](./631%20Design%20Excel%20Sum%20Formula.rs)

```rust
// @desc see:https://leetcode.com/problems/design-excel-sum-formula/description/

#[derive(Debug, Clone)]
enum Cell {
    Value(i32),
    Sum(Vec<(usize, usize)>),
}
struct Excel {
    mat: Vec<Vec<Cell>>,
}

impl Excel {
    fn new(h: i32, w: char) -> Self {
        let n = h as usize;
        let m = (w as u8 - b'A' + 1) as usize;
        let mat = vec![vec![Cell::Value(0); m]; n];
        Excel { mat }
    }

    fn set(&mut self, r: i32, c: char, v: i32) {
        let i = Self::row(r);
        let j = Self::col(c);
        self.mat[i][j] = Cell::Value(v);
    }

    fn get(&self, r: i32, c: char) -> i32 {
        let i = Self::row(r);
        let j = Self::col(c);
        self.get_by_index(i, j)
    }

    fn get_by_index(&self, i: usize, j: usize) -> i32 {
        match &self.mat[i][j] {
            Cell::Value(v) => *v,
            Cell::Sum(nums) => nums.iter().map(|&(i, j)| self.get_by_index(i, j)).sum(),
        }
    }

    fn sum(&mut self, r: i32, c: char, strs: Vec<String>) -> i32 {
        let i = Self::row(r);
        let j = Self::col(c);
        let mut nums = vec![];
        for s in strs {
            let parts: Vec<&str> = s.split(':').collect();
            if parts.len() == 1 {
                nums.push(Self::cell(parts[0]));
            } else {
                let top_left = Self::cell(parts[0]);
                let bottom_right = Self::cell(parts[1]);
                for i in top_left.0..=bottom_right.0 {
                    for j in top_left.1..=bottom_right.1 {
                        nums.push((i, j));
                    }
                }
            }
        }
        self.mat[i][j] = Cell::Sum(nums);
        self.get_by_index(i, j)
    }

    fn row(r: i32) -> usize {
        (r - 1) as usize
    }

    fn col(c: char) -> usize {
        (c as u8 - b'A') as usize
    }

    fn cell(s: &str) -> (usize, usize) {
        let mut col = 0;
        let mut row = 0;
        for (i, c) in s.char_indices() {
            if i == 0 {
                col = (c as u8 - b'A') as usize;
            } else {
                row *= 10;
                row += (c as u8 - b'0') as usize;
            }
        }
        row -= 1;
        (row, col)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #631](https://leetcode.cn/problems/design-excel-sum-formula/description/) · [LeetCode #631](https://leetcode.com/problems/design-excel-sum-formula/description/)。
