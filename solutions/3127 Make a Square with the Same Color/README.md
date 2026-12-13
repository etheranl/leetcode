# [3127. 构造相同颜色的正方形 (Make a Square with the Same Color)](https://leetcode.cn/problems/make-a-square-with-the-same-color/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/make-a-square-with-the-same-color/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-a-square-with-the-same-color/description/) | 源码：[JavaScript](./3127%20Make%20a%20Square%20with%20the%20Same%20Color.js) · [Go](./3127%20Make%20a%20Square%20with%20the%20Same%20Color.go) · [Rust](./3127%20Make%20a%20Square%20with%20the%20Same%20Color.rs)

## 题目描述

<p>给你一个二维 <code>3 x 3</code>&nbsp;的矩阵&nbsp;<code>grid</code>&nbsp;，每个格子都是一个字符，要么是&nbsp;<code>'B'</code>&nbsp;，要么是&nbsp;<code>'W'</code>&nbsp;。字符&nbsp;<code>'W'</code>&nbsp;表示白色，字符&nbsp;<code>'B'</code>&nbsp;表示黑色。</p>

<p>你的任务是改变 <strong>至多一个</strong>&nbsp;格子的颜色，使得矩阵中存在一个 <code>2 x 2</code>&nbsp;颜色完全相同的正方形。<!-- notionvc: adf957e1-fa0f-40e5-9a2e-933b95e276a7 --></p>

<p>如果可以得到一个相同颜色的 <code>2 x 2</code>&nbsp;正方形，那么返回 <code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>
<style type="text/css">.grid-container {
  display: grid;
  grid-template-columns: 30px 30px 30px;
  padding: 10px;
}
.grid-item {
  background-color: black;
  border: 1px solid gray;
  height: 30px;
  font-size: 30px;
  text-align: center;
}
.grid-item-white {
  background-color: white;
}
</style>
<style class="darkreader darkreader--sync" media="screen" type="text/css">
</style>
<p><strong class="example">示例 1：</strong></p>

<div class="grid-container">
<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>
</div>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [["B","W","B"],["B","W","W"],["B","W","B"]]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p>修改&nbsp;<code>grid[0][2]</code> 的颜色，可以满足要求。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="grid-container">
<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>
</div>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [["B","W","B"],["W","B","W"],["B","W","B"]]</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><strong>解释：</strong></p>

<p>只改变一个格子颜色无法满足要求。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="grid-container">
<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>

<div class="grid-item grid-item-white">&nbsp;</div>
</div>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>grid = [["B","W","B"],["B","W","W"],["B","W","W"]]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p><code>grid</code>&nbsp;已经包含一个&nbsp;<code>2 x 2</code>&nbsp;颜色相同的正方形了。<!-- notionvc: 9a8b2d3d-1e73-457a-abe0-c16af51ad5c2 --></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>grid.length == 3</code></li>
	<li><code>grid[i].length == 3</code></li>
	<li><code>grid[i][j]</code>&nbsp;要么是&nbsp;<code>'W'</code>&nbsp;，要么是&nbsp;<code>'B'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 网格固定为 $3\times 3$，一次改色后须出现同色 $2\times 2$。枚举改哪个格子再检查，情况虽少但比直接看每个 $2\times 2$ 更绕。
>
> 一个 $2\times 2$ 已有三格同色时，一次修改即可补齐；四格已经同色则无需修改。等价于该窗内黑白个数不等。
>
> 因此枚举四个可能的 $2\times 2$，统计 `W` 与 `B`，一旦不等即可返回真。网格尺寸为常数。

我们可以枚举每个 $2 \times 2$ 的正方形，统计黑色和白色的个数，如果两者个数不相等，那么就可以构造一个相同颜色的正方形，返回 `true`。

否则，遍历结束后返回 `false`。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The board is $3\times 3$ and one recolor should create a monochrome $2\times 2$. Trying every cell to flip is possible but less direct than inspecting each window.
>
> A $2\times 2$ that is already unbalanced (three of one color) becomes solid after one change; a solid window needs none. Both cases are exactly “black count $\neq$ white count”.
>
> Enumerate the four windows, count `W` and `B`, and return true on the first imbalance. The board size is constant.

We can enumerate each $2 \times 2$ square, count the number of black and white cells. If the counts are not equal, then we can construct a square of the same color, and return `true`.

Otherwise, return `false` after the traversal.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 3x3 字符矩阵 grid"]) --> A["枚举 4 个 2x2 子方阵左上角坐标"]
    A --> B["统计当前 2x2 区域内 W 与 B 的数量"]
    B --> C{"W 与 B 数量不相等?"}
    C -->|"是"| D(["存在全同或仅差 1 格, 返回 true"])
    C -->|"否"| E{"4 个子方阵均已枚举?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3127 Make a Square with the Same Color.js](./3127%20Make%20a%20Square%20with%20the%20Same%20Color.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-a-square-with-the-same-color/description/
 */

/**
 * @param {character[][]} grid
 * @return {boolean}
 */
function canMakeSquare(grid) {
    const dirs = [
        0,
        0,
        1,
        1,
        0
    ];
    for(let i = 0; i < 2; ++i){
        for(let j = 0; j < 2; ++j){
            let [cnt1, cnt2] = [
                0,
                0
            ];
            for(let k = 0; k < 4; ++k){
                const [x, y] = [
                    i + dirs[k],
                    j + dirs[k + 1]
                ];
                if (grid[x][y] === 'W') {
                    ++cnt1;
                } else {
                    ++cnt2;
                }
            }
            if (cnt1 !== cnt2) {
                return true;
            }
        }
    }
    return false;
}
```

### Go

> 源码：[3127 Make a Square with the Same Color.go](./3127%20Make%20a%20Square%20with%20the%20Same%20Color.go)

```go
// @desc see:https://leetcode.com/problems/make-a-square-with-the-same-color/description/

func canMakeSquare(grid [][]byte) bool {
	dirs := [5]int{0, 0, 1, 1, 0}
	for i := 0; i < 2; i++ {
		for j := 0; j < 2; j++ {
			cnt1, cnt2 := 0, 0
			for k := 0; k < 4; k++ {
				x, y := i+dirs[k], j+dirs[k+1]
				if grid[x][y] == 'W' {
					cnt1++
				} else {
					cnt2++
				}
			}
			if cnt1 != cnt2 {
				return true
			}
		}
	}
	return false
}
```

### Rust

> 源码：[3127 Make a Square with the Same Color.rs](./3127%20Make%20a%20Square%20with%20the%20Same%20Color.rs)

```rust
// @desc see:https://leetcode.com/problems/make-a-square-with-the-same-color/description/

impl Solution {
    pub fn can_make_square(grid: Vec<Vec<char>>) -> bool {
        let [[m00, m01, m02], [m10, m11, m12], [m20, m21, m22]] = <[_; 3]>::try_from(grid)
            .ok()
            .unwrap()
            .map(|row| <[_; 3]>::try_from(row).ok().unwrap());

        [
            [m00, m01, m10, m11],
            [m01, m02, m11, m12],
            [m10, m11, m20, m21],
            [m11, m12, m21, m22],
        ]
        .iter()
        .any(|values| values.iter().filter(|&&c| c == 'B').count() != 2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3127](https://leetcode.cn/problems/make-a-square-with-the-same-color/description/) · [LeetCode #3127](https://leetcode.com/problems/make-a-square-with-the-same-color/description/)。
