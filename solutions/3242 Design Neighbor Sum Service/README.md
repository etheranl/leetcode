# [3242. 设计相邻元素求和服务 (Design Neighbor Sum Service)](https://leetcode.cn/problems/design-neighbor-sum-service/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/design-neighbor-sum-service/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-neighbor-sum-service/description/) | 源码：[JavaScript](./3242%20Design%20Neighbor%20Sum%20Service.js) · [Go](./3242%20Design%20Neighbor%20Sum%20Service.go) · [Rust](./3242%20Design%20Neighbor%20Sum%20Service.rs)

## 题目描述

<p>给你一个 <code>n x n</code> 的二维数组 <code>grid</code>，它包含范围 <code>[0, n<sup>2</sup> - 1]</code> 内的<strong>不重复</strong>元素。</p>

<p>实现 <code>neighborSum</code> 类：</p>

<ul>
	<li><code>neighborSum(int [][]grid)</code> 初始化对象。</li>
	<li><code>int adjacentSum(int value)</code> 返回在 <code>grid</code> 中与 <code>value</code> 相邻的元素之<strong>和</strong>，相邻指的是与 <code>value</code> 在上、左、右或下的元素。</li>
	<li><code>int diagonalSum(int value)</code> 返回在 <code>grid</code> 中与 <code>value</code> 对角线相邻的元素之<strong>和</strong>，对角线相邻指的是与 <code>value</code> 在左上、右上、左下或右下的元素。</li>
</ul>

<p><img alt="" src="./images/design.png" style="width: 400px; height: 248px;" /></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>["neighborSum", "adjacentSum", "adjacentSum", "diagonalSum", "diagonalSum"]</p>

<p>[[[[0, 1, 2], [3, 4, 5], [6, 7, 8]]], [1], [4], [4], [8]]</p>

<p><strong>输出：</strong> [null, 6, 16, 16, 4]</p>

<p><strong>解释：</strong></p>

<p><strong class="example"><img alt="" src="./images/designexample0.png" style="width: 250px; height: 249px;" /></strong></p>

<ul>
	<li>1 的相邻元素是 0、2 和 4。</li>
	<li>4 的相邻元素是 1、3、5 和 7。</li>
	<li>4 的对角线相邻元素是 0、2、6 和 8。</li>
	<li>8 的对角线相邻元素是 4。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>["neighborSum", "adjacentSum", "diagonalSum"]</p>

<p>[[[[1, 2, 0, 3], [4, 7, 15, 6], [8, 9, 10, 11], [12, 13, 14, 5]]], [15], [9]]</p>

<p><strong>输出：</strong> [null, 23, 45]</p>

<p><strong>解释：</strong></p>

<p><strong class="example"><img alt="" src="./images/designexample2.png" style="width: 300px; height: 300px;" /></strong></p>

<ul>
	<li>15 的相邻元素是 0、10、7 和 6。</li>
	<li>9 的对角线相邻元素是 4、12、14 和 15。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n == grid.length == grid[0].length &lt;= 10</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= n<sup>2</sup> - 1</code></li>
	<li>所有 <code>grid[i][j]</code> 值均不重复。</li>
	<li><code>adjacentSum</code> 和 <code>diagonalSum</code> 中的 <code>value</code> 均在范围 <code>[0, n<sup>2</sup> - 1]</code> 内。</li>
	<li>最多会调用 <code>adjacentSum</code> 和 <code>diagonalSum</code> 总共 <code>2 * n<sup>2</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 网格不超过 $10\times 10$，查询次数不多，每次四向扫描也可。反复找值为 $\textit{value}$ 的格子仍需线性搜。
>
> 初始化时把值映到坐标，邻和与对角和共用同一套偏移，只是方向组不同。查询时 $O(1)$ 取坐标再累加至多四个邻居。

我们可以用一个哈希表 $d$ 来存储每个元素的坐标，然后根据题意，分别计算相邻元素和对角线相邻元素的和。

时间复杂度方面，初始化哈希表的时间复杂度为 $O(mn)$，计算相邻元素和对角线相邻元素的和的时间复杂度为 $O(1)$。空间复杂度为 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The grid is at most $10\times 10$ and queries are few, so a four-neighbor scan would work, but finding the cell of $\textit{value}$ each time is still linear.
>
> Build a value-to-coordinate map at init. Adjacent and diagonal sums share the same helper and differ only by the offset set. A query is $O(1)$ after the lookup, summing at most four neighbors.

We can use a hash table $d$ to store the coordinates of each element. Then, according to the problem description, we separately calculate the sum of adjacent elements and diagonally adjacent elements.

In terms of time complexity, initializing the hash table has a time complexity of $O(mn)$, and calculating the sum of adjacent elements and diagonally adjacent elements has a time complexity of $O(1)$. The space complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 NeighborSum(grid)"]) --> A["遍历网格记录值到坐标 (i, j) 的映射 d"]
    A --> B["收到 adjacentSum 或 diagonalSum 查询"]
    B --> C["从 d 中 O(1) 读取目标值坐标 (x, y)"]
    C --> D["按上下左右或四对角方向偏移枚举邻居"]
    D --> E["合法范围内格点值累加求和"]
    E --> Z(["返回邻居元素和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3242 Design Neighbor Sum Service.js](./3242%20Design%20Neighbor%20Sum%20Service.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-neighbor-sum-service/description/
 */

/**
 * @param {number[][]} grid
 */
class NeighborSum {
    grid;
    d = new Map();
    dirs = [
        [
            -1,
            0,
            1,
            0,
            -1
        ],
        [
            -1,
            1,
            1,
            -1,
            -1
        ]
    ];
    constructor(grid){
        for(let i = 0; i < grid.length; ++i){
            for(let j = 0; j < grid[0].length; ++j){
                this.d.set(grid[i][j], [
                    i,
                    j
                ]);
            }
        }
        this.grid = grid;
    }
    adjacentSum(value) {
        return this.cal(value, 0);
    }
    diagonalSum(value) {
        return this.cal(value, 1);
    }
    cal(value, k) {
        const [i, j] = this.d.get(value);
        let s = 0;
        for(let q = 0; q < 4; ++q){
            const [x, y] = [
                i + this.dirs[k][q],
                j + this.dirs[k][q + 1]
            ];
            if (x >= 0 && x < this.grid.length && y >= 0 && y < this.grid[0].length) {
                s += this.grid[x][y];
            }
        }
        return s;
    }
}
```

### Go

> 源码：[3242 Design Neighbor Sum Service.go](./3242%20Design%20Neighbor%20Sum%20Service.go)

```go
// @desc see:https://leetcode.com/problems/design-neighbor-sum-service/description/

type NeighborSum struct {
	grid [][]int
	d    map[int][2]int
	dirs [2][5]int
}

func Constructor(grid [][]int) NeighborSum {
	d := map[int][2]int{}
	for i, row := range grid {
		for j, x := range row {
			d[x] = [2]int{i, j}
		}
	}
	dirs := [2][5]int{{-1, 0, 1, 0, -1}, {-1, 1, 1, -1, -1}}
	return NeighborSum{grid, d, dirs}
}

func (this *NeighborSum) AdjacentSum(value int) int {
	return this.cal(value, 0)
}

func (this *NeighborSum) DiagonalSum(value int) int {
	return this.cal(value, 1)
}

func (this *NeighborSum) cal(value, k int) int {
	p := this.d[value]
	s := 0
	for q := 0; q < 4; q++ {
		x, y := p[0]+this.dirs[k][q], p[1]+this.dirs[k][q+1]
		if x >= 0 && x < len(this.grid) && y >= 0 && y < len(this.grid[0]) {
			s += this.grid[x][y]
		}
	}
	return s
}

/**
 * Your NeighborSum object will be instantiated and called as such:
 * obj := Constructor(grid);
 * param_1 := obj.AdjacentSum(value);
 * param_2 := obj.DiagonalSum(value);
 */
```

### Rust

> 源码：[3242 Design Neighbor Sum Service.rs](./3242%20Design%20Neighbor%20Sum%20Service.rs)

```rust
// @desc see:https://leetcode.com/problems/design-neighbor-sum-service/description/

pub struct NeighborSum {
    precomputed: Box<[(u16, u16)]>,
}

impl NeighborSum {
    fn new(grid: Vec<Vec<i32>>) -> Self {
        let mut precomputed = vec![(0, 0); grid.len().pow(2)].into_boxed_slice();
        let get = |y: usize, x: usize| grid.get(y).and_then(|row| row.get(x)).copied().unwrap_or(0) as u16;

        for (y, row) in grid.iter().enumerate() {
            for (x, &value) in row.iter().enumerate() {
                precomputed[value.cast_unsigned() as usize] = (
                    get(y.wrapping_sub(1), x) + get(y, x.wrapping_sub(1)) + get(y, x + 1) + get(y + 1, x),
                    get(y.wrapping_sub(1), x.wrapping_sub(1))
                        + get(y.wrapping_sub(1), x + 1)
                        + get(y + 1, x.wrapping_sub(1))
                        + get(y + 1, x + 1),
                );
            }
        }

        Self { precomputed }
    }

    fn adjacent_sum(&self, value: i32) -> i32 {
        i32::from(self.precomputed[value.cast_unsigned() as usize].0)
    }

    fn diagonal_sum(&self, value: i32) -> i32 {
        i32::from(self.precomputed[value.cast_unsigned() as usize].1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3242](https://leetcode.cn/problems/design-neighbor-sum-service/description/) · [LeetCode #3242](https://leetcode.com/problems/design-neighbor-sum-service/description/)。
