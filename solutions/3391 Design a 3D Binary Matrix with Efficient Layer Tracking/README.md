# [3391. 设计一个高效的层跟踪三维二进制矩阵 (Design a 3D Binary Matrix with Efficient Layer Tracking) 🔒](https://leetcode.cn/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`矩阵`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/) | 源码：[JavaScript](./3391%20Design%20a%203D%20Binary%20Matrix%20with%20Efficient%20Layer%20Tracking.js) · [Go](./3391%20Design%20a%203D%20Binary%20Matrix%20with%20Efficient%20Layer%20Tracking.go) · [Rust](./3391%20Design%20a%203D%20Binary%20Matrix%20with%20Efficient%20Layer%20Tracking.rs)

## 题目描述

<p>给定一个&nbsp;<code>n x n x n</code>&nbsp;的 <strong>二进制&nbsp;</strong>三维数组&nbsp;<code>matrix</code>。</p>

<p>实现&nbsp;<code>Matrix3D</code>&nbsp;类：</p>

<ul>
	<li><code>Matrix3D(int n)</code>&nbsp;用三维二进制数组&nbsp;<code>matrix</code>&nbsp;初始化对象，其中 <strong>所有</strong>&nbsp;元素都初始化为 0。</li>
	<li><code>void setCell(int x, int y, int z)</code>&nbsp;将 <code>matrix[x][y][z]</code>&nbsp;的值设为 1。</li>
	<li><code>void unsetCell(int x, int y, int z)</code>&nbsp;将 <code>matrix[x][y][z]</code>&nbsp;的值设为 0。</li>
	<li><code>int largestMatrix()</code>&nbsp;返回包含最多 1 的 <code>matrix[x]</code>&nbsp;的下标&nbsp;<code>x</code>。如果这样的对应值有多个，返回&nbsp;<strong>最大的</strong>&nbsp;<code>x</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["Matrix3D", "setCell", "largestMatrix", "setCell", "largestMatrix", "setCell", "largestMatrix"]<br />
[[3], [0, 0, 0], [], [1, 1, 2], [], [0, 0, 1], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, 0, null, 1, null, 0] </span></p>

<p><strong>解释：</strong></p>
Matrix3D matrix3D = new Matrix3D(3); // 初始化一个&nbsp;<code>3 x 3 x 3</code>&nbsp;的三维数组&nbsp;<code>matrix</code>，用全 0 填充。<br />
matrix3D.setCell(0, 0, 0); // 将&nbsp;<code>matrix[0][0][0]</code> 设为 1。<br />
matrix3D.largestMatrix(); // 返回 0。<code>matrix[0]</code>&nbsp;1 的数量最多。<br />
matrix3D.setCell(1, 1, 2); // 将 <code>matrix[1][1][2]</code> 设为 1。<br />
matrix3D.largestMatrix(); // 返回 1。<code>matrix[0]</code> 和&nbsp;<code>matrix[1]</code>&nbsp;1 的数量一样多，但下标 1 更大。<br />
matrix3D.setCell(0, 0, 1); // 将 <code>matrix[0][0][1]</code> 设为 1。<br />
matrix3D.largestMatrix(); // 返回 0。<code>matrix[0]</code>&nbsp;1 的数量最多。</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["Matrix3D", "setCell", "largestMatrix", "unsetCell", "largestMatrix"]<br />
[[4], [2, 1, 1], [], [2, 1, 1], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, 2, null, 3] </span></p>

<p><strong>解释：</strong></p>
Matrix3D matrix3D = new matrix3D(4); // 初始化一个&nbsp;<code>4 x 4 x 4</code>&nbsp;的三维数组&nbsp;<code>matrix</code>，用全 0 填充。<br />
matrix3D.setCell(2, 1, 1); // 将&nbsp;<code>matrix[2][1][1]</code> 设为 1。<br />
matrix3D.largestMatrix(); // 返回 2。<code>matrix[2]</code>&nbsp;1 的数量最多。<br />
matrix3D.unsetCell(2, 1, 1); // 将 <code>matrix[2][1][1]</code> 设为 0。<br />
matrix3D.largestMatrix(); // 返回 3。0 到 3 的对应值都有相同数量的 1，但下标 3 最大。</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= x, y, z &lt; n</code></li>
	<li>最多总共调用&nbsp;<code>10<sup>5</sup></code>&nbsp;次&nbsp;<code>setCell</code> 和&nbsp;<code>unsetCell</code>。</li>
	<li>最多调用&nbsp;<code>10<sup>4</sup></code> 次&nbsp;<code>largestMatrix</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 有序集合

> **思考**
>
> 要在 $O(\log n)$ 内翻转格子，并查询 $1$ 最多的层（并列取更大层号）。 $n \le 100$，三维数组存值，另用每层计数。
>
> 有序集合按 $(-\textit{cnt}[x],-x)$ 排序，堆顶即所求层。置位/复位时先删旧对、改计数、再插新对。
>
> 计数降到 $0$ 则不入集合；集合为空时按题意返回 $n-1$。

我们使用一个三维数组 $g$ 来表示矩阵，其中 $g[x][y][z]$ 表示矩阵中坐标 $(x, y, z)$ 的值，用一个长度为 $n$ 的数组 $\textit{cnt}$ 来记录每一层的 $1$ 的个数，用一个有序集合 $sl$ 来维护每一层的 $1$ 的个数和层数，其中 $sl$ 中的元素是 $(\textit{cnt}[x], x)$，这样 $sl$ 就能按照 $1$ 的个数降序排序，如果 $1$ 的个数相同，则按照层数降序排序。

调用 `setCell` 方法时，我们先判断 $(x, y, z)$ 是否已经被设置为 $1$，如果是则直接返回，否则将 $g[x][y][z]$ 设置为 $1$，然后将 $(\textit{cnt}[x], x)$ 从 $sl$ 中删除，将 $\textit{cnt}[x]$ 加一，再将 $(\textit{cnt}[x], x)$ 加入 $sl$。

调用 `unsetCell` 方法时，我们先判断 $(x, y, z)$ 是否已经被设置为 $0$，如果是则直接返回，否则将 $g[x][y][z]$ 设置为 $0$，然后将 $(\textit{cnt}[x], x)$ 从 $sl$ 中删除，将 $\textit{cnt}[x]$ 减一，如果 $\textit{cnt}[x]$ 大于 $0$，则将 $(\textit{cnt}[x], x)$ 加入 $sl$。

调用 `largestMatrix` 方法时，我们返回 $sl$ 中第一个元素的第二个值，如果 $sl$ 为空，则返回 $n - 1$。

时间复杂度方面， $\textit{setCell}$ 和 $\textit{unsetCell}$ 方法的时间复杂度均为 $O(\log n)$， $\textit{largestMatrix}$ 方法的时间复杂度为 $O(1)$。空间复杂度 $O(n^3)$。

## Solution Explanation (English)

### Solution 1: Counting + Ordered Set

> **Thinking**
>
> We flip cells in $O(\log n)$ and query the layer with the most ones, breaking ties toward a larger index. With $n \le 100$ a 3D array stores bits and $\textit{cnt}[x]$ stores per-layer totals.
>
> An ordered set keyed by $(-\textit{cnt}[x],-x)$ has the answer at the front. Set and unset delete the old pair, update the count, then insert the new pair.
>
> A zero count is omitted; an empty set returns $n-1$ as specified.

We use a three-dimensional array $g$ to represent the matrix, where $g[x][y][z]$ represents the value at coordinate $(x, y, z)$ in the matrix. We use an array $\textit{cnt}$ of length $n$ to record the number of 1s in each layer. We use an ordered set $sl$ to maintain the number of 1s and the layer number for each layer. The elements in $sl$ are $(\textit{cnt}[x], x)$, so $sl$ can be sorted in descending order by the number of 1s, and in descending order by layer number if the number of 1s is the same.

When calling the `setCell` method, we first check if $(x, y, z)$ has already been set to 1. If it has, we return directly. Otherwise, we set $g[x][y][z]$ to 1, remove $(\textit{cnt}[x], x)$ from $sl$, increment $\textit{cnt}[x]$ by 1, and add $(\textit{cnt}[x], x)$ to $sl$.

When calling the `unsetCell` method, we first check if $(x, y, z)$ has already been set to 0. If it has, we return directly. Otherwise, we set $g[x][y][z]$ to 0, remove $(\textit{cnt}[x], x)$ from $sl$, decrement $\textit{cnt}[x]$ by 1, and if $\textit{cnt}[x]$ is greater than 0, add $(\textit{cnt}[x], x)$ to $sl$.

When calling the `largestMatrix` method, we return the second value of the first element in $sl$. If $sl$ is empty, we return $n - 1$.

In terms of time complexity, the $\textit{setCell}$ and $\textit{unsetCell}$ methods both have a time complexity of $O(\log n)$, and the $\textit{largestMatrix}$ method has a time complexity of $O(1)$. The space complexity is $O(n^3)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化三维矩阵与每层计数"]) --> A{"接收操作指令?"}
    A -->|"置 1 / 清 0"| B["更新格子状态并增减对应层计数"]
    B --> C["将新 (计数, 层号) 对压入最大堆"]
    A -->|"查最大层"| D{"堆顶计数与当前层计数不符或为 0?"}
    D -->|"是"| E["弹出堆顶过期条目继续检查"]
    E --> D
    D -->|"否"| Z(["堆空返回 n-1，否则返回堆顶层号"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3391 Design a 3D Binary Matrix with Efficient Layer Tracking.js](./3391%20Design%20a%203D%20Binary%20Matrix%20with%20Efficient%20Layer%20Tracking.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/
 */

/**
 * @param {number} n
 */
var Matrix3D = function(n) {
  this.n = n;
  this.matrix = new Set();
  this.layerCounts = new Array(n).fill(0);
};

/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {void}
 */
Matrix3D.prototype.setCell = function(x, y, z) {
  const key = `${x},${y},${z}`;
  if (!this.matrix.has(key)) {
    this.matrix.add(key);
    this.layerCounts[x]++;
  }
};

/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {void}
 */
Matrix3D.prototype.unsetCell = function(x, y, z) {
  const key = `${x},${y},${z}`;
  if (this.matrix.has(key)) {
    this.matrix.delete(key);
    this.layerCounts[x]--;
  }
};

/**
 * @return {number}
 */
Matrix3D.prototype.largestMatrix = function() {
  const maxCount = Math.max(...this.layerCounts);
  for (let i = this.n - 1; i >= 0; i--) {
    if (this.layerCounts[i] === maxCount) {
      return i;
    }
  }
  return this.n - 1;
};
```

### Go

> 源码：[3391 Design a 3D Binary Matrix with Efficient Layer Tracking.go](./3391%20Design%20a%203D%20Binary%20Matrix%20with%20Efficient%20Layer%20Tracking.go)

```go
// @desc see:https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/

type Matrix3D struct {
	n           int
	matrix      []bool
	layerCounts []int
}

func Constructor(n int) Matrix3D {
	return Matrix3D{
		n:           n,
		matrix:      make([]bool, n*n*n),
		layerCounts: make([]int, n),
	}
}

func (this *Matrix3D) SetCell(x int, y int, z int) {
	idx := (x*this.n+y)*this.n + z
	if !this.matrix[idx] {
		this.matrix[idx] = true
		this.layerCounts[x]++
	}
}

func (this *Matrix3D) UnsetCell(x int, y int, z int) {
	idx := (x*this.n+y)*this.n + z
	if this.matrix[idx] {
		this.matrix[idx] = false
		this.layerCounts[x]--
	}
}

func (this *Matrix3D) LargestMatrix() int {
	bestIdx := this.n - 1
	maxCount := -1
	for i := this.n - 1; i >= 0; i-- {
		if this.layerCounts[i] > maxCount {
			maxCount = this.layerCounts[i]
			bestIdx = i
		}
	}
	return bestIdx
}
```

### Rust

> 源码：[3391 Design a 3D Binary Matrix with Efficient Layer Tracking.rs](./3391%20Design%20a%203D%20Binary%20Matrix%20with%20Efficient%20Layer%20Tracking.rs)

```rust
// @desc see:https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/

use std::collections::BTreeSet;

struct Matrix3D {
    n: usize,
    grid: Vec<bool>,
    layer_counts: Vec<i32>,
    layers: BTreeSet<(i32, usize)>,
}

impl Matrix3D {
    fn new(n: i32) -> Self {
        let n = n as usize;
        let mut layers = BTreeSet::new();
        for x in 0..n {
            layers.insert((0, x));
        }
        Self {
            n,
            grid: vec![false; n * n * n],
            layer_counts: vec![0; n],
            layers,
        }
    }

    fn set_cell(&mut self, x: i32, y: i32, z: i32) {
        let (x, y, z) = (x as usize, y as usize, z as usize);
        let idx = (x * self.n + y) * self.n + z;
        if !self.grid[idx] {
            self.grid[idx] = true;
            self.layers.remove(&(self.layer_counts[x], x));
            self.layer_counts[x] += 1;
            self.layers.insert((self.layer_counts[x], x));
        }
    }

    fn unset_cell(&mut self, x: i32, y: i32, z: i32) {
        let (x, y, z) = (x as usize, y as usize, z as usize);
        let idx = (x * self.n + y) * self.n + z;
        if self.grid[idx] {
            self.grid[idx] = false;
            self.layers.remove(&(self.layer_counts[x], x));
            self.layer_counts[x] -= 1;
            self.layers.insert((self.layer_counts[x], x));
        }
    }

    fn largest_matrix(&self) -> i32 {
        self.layers.last().unwrap().1 as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3391](https://leetcode.cn/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/) · [LeetCode #3391](https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/)。
