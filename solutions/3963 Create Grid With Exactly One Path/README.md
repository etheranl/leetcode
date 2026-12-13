# [3963. 构造恰好一条路径的网格 (Create Grid With Exactly One Path)](https://leetcode.cn/problems/create-grid-with-exactly-one-path/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/create-grid-with-exactly-one-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-grid-with-exactly-one-path/description/) | 源码：[JavaScript](./3963%20Create%20Grid%20With%20Exactly%20One%20Path.js) · [Go](./3963%20Create%20Grid%20With%20Exactly%20One%20Path.go) · [Rust](./3963%20Create%20Grid%20With%20Exactly%20One%20Path.rs)

## 题目描述

<p>给你两个整数 <code>m</code> 和 <code>n</code>，分别表示网格的行数和列数。</p>

<p>请你构造 <strong>任意</strong> 一个只包含字符 <code>'.'</code> 和 <code>'#'</code> 的 <code>m x n</code> 网格，其中：</p>

<ul>
	<li><code>'.'</code> 表示空单元格。</li>
	<li><code>'#'</code> 表示障碍物单元格。</li>
</ul>

<p><strong>有效路径</strong> 是满足以下条件的空单元格序列：</p>

<ul>
	<li>从左上角单元格 <code>(0, 0)</code> 开始。</li>
	<li>在右下角单元格 <code>(m - 1, n - 1)</code> 结束。</li>
	<li>只能向：
	<ul>
		<li>右移动，从 <code>(i, j)</code> 到 <code>(i, j + 1)</code>，或者</li>
		<li>下移动，从 <code>(i, j)</code> 到 <code>(i + 1, j)</code>。</li>
	</ul>
	</li>
</ul>

<p>返回任意一个从左上角到右下角 <strong>恰好只有一条有效路径</strong> 的网格。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 2, n = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">["..#","#.."]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-26-at-61005pm.png" style="width: 200px; height: 95px;" /></p>

<p>唯一的有效路径是：<code>(0,0) → (0,1) → (1,1) → (1,2)</code></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 3, n = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">["..#","#..","##."]</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-26-at-61129pm.png" style="width: 220px; height: 150px;" /></p>

<p>唯一的有效路径是：<code>(0,0) → (0,1) → (1,1) → (1,2) → (2,2)</code></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 1, n = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">["...."]</span></p>

<p><strong>解释：</strong></p>

<p>唯一的有效路径是：<code>(0,0) → (0,1) → (0,2) → (0,3)</code></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 25</code></li>
</ul>

## 解题思路（中文）

### 方法一：构造

> **思考**
>
> 只需构造恰好一条从左上到右下、只向右或向下的通路。先铺满障碍，再把第一行与最后一列打通，形成「先走完顶行再走右列」的唯一折线。
>
> $m,n\le 25$，构造本身为网格规模线性。

我们按照如下方式构造网格：

- 先构造一个全为 `#` 的网格。
- 将第一行的所有元素都设置为 `.`。
- 将最后一列的所有元素都设置为 `.`。
- 返回构造好的网格。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Construction

> **Thinking**
>
> We only need exactly one down/right path from the top-left to the bottom-right. Fill the grid with walls, then open the first row and the last column, leaving the unique polyline “across the top, then down the right”.
>
> $m,n\le 25$, so construction is linear in the grid size.

We construct the grid as follows:

- First, construct a grid filled entirely with `#`.
- Set all elements in the first row to `.`.
- Set all elements in the last column to `.`.
- Return the constructed grid.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格行数 m 与列数 n"]) --> A["初始化 m × n 全为障碍 # 的网格"]
    A --> B["将第 0 行全部置为通路 ."]
    B --> C["将第 n-1 列全部置为通路 ."]
    C --> D["形成先向右再向下的唯一折线路径"]
    D --> Z(["拼接每行字符串返回网格"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3963 Create Grid With Exactly One Path.js](./3963%20Create%20Grid%20With%20Exactly%20One%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-grid-with-exactly-one-path/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @return {string[]}
 */
function createGrid(m, n) {
    const g = Array.from({
        length: m
    }, ()=>Array(n).fill('#'));
    g[0].fill('.');
    for(let i = 0; i < m; i++){
        g[i][n - 1] = '.';
    }
    return g.map((row)=>row.join(''));
}
```

### Go

> 源码：[3963 Create Grid With Exactly One Path.go](./3963%20Create%20Grid%20With%20Exactly%20One%20Path.go)

```go
// @desc see:https://leetcode.com/problems/create-grid-with-exactly-one-path/description/

func createGrid(m int, n int) []string {
    g := make([][]byte, m)
    for i := range g {
        g[i] = make([]byte, n)
        for j := range g[i] {
            g[i][j] = '#'
        }
    }

    for j := 0; j < n; j++ {
        g[0][j] = '.'
    }

    for i := 0; i < m; i++ {
        g[i][n-1] = '.'
    }

    ans := make([]string, m)
    for i := range g {
        ans[i] = string(g[i])
    }
    return ans
}
```

### Rust

> 源码：[3963 Create Grid With Exactly One Path.rs](./3963%20Create%20Grid%20With%20Exactly%20One%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/create-grid-with-exactly-one-path/description/

use std::iter;

impl Solution {
    pub fn create_grid(m: i32, n: i32) -> Vec<String> {
        let m = m.cast_unsigned() as usize;
        let n = n.cast_unsigned() as usize;

        iter::once(".".repeat(n))
            .chain(iter::repeat_n(
                iter::repeat_n('#', n - 1).chain(iter::once('.')).collect(),
                m - 1,
            ))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3963](https://leetcode.cn/problems/create-grid-with-exactly-one-path/description/) · [LeetCode #3963](https://leetcode.com/problems/create-grid-with-exactly-one-path/description/)。
