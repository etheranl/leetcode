# [1914. 循环轮转矩阵 (Cyclically Rotating a Grid)](https://leetcode.cn/problems/cyclically-rotating-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/cyclically-rotating-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cyclically-rotating-a-grid/description/) | 源码：[JavaScript](./1914%20Cyclically%20Rotating%20a%20Grid.js) · [Go](./1914%20Cyclically%20Rotating%20a%20Grid.go) · [Rust](./1914%20Cyclically%20Rotating%20a%20Grid.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的整数矩阵 <code>grid</code>​​​ ，其中 <code>m</code> 和 <code>n</code> 都是 <strong>偶数</strong> ；另给你一个整数 <code>k</code> 。</p>

<p>矩阵由若干层组成，如下图所示，每种颜色代表一层：</p>

<p><img alt="" src="./images/ringofgrid.png" style="width: 231px; height: 258px;"></p>

<p>矩阵的循环轮转是通过分别循环轮转矩阵中的每一层完成的。在对某一层进行一次循环旋转操作时，层中的每一个元素将会取代其 <strong>逆时针 </strong>方向的相邻元素。轮转示例如下：</p>
<img alt="" src="./images/explanation_grid.jpg" style="width: 500px; height: 268px;">
<p>返回执行 <code>k</code> 次循环轮转操作后的矩阵。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/rod2.png" style="width: 421px; height: 191px;">
<pre><strong>输入：</strong>grid = [[40,10],[30,20]], k = 1
<strong>输出：</strong>[[10,20],[40,30]]
<strong>解释：</strong>上图展示了矩阵在执行循环轮转操作时每一步的状态。</pre>

<p><strong>示例 2：</strong></p>
<strong><img alt="" src="./images/ringofgrid5.png" style="width: 231px; height: 262px;"></strong> <strong><img alt="" src="./images/ringofgrid6.png" style="width: 231px; height: 262px;"></strong> <strong><img alt="" src="./images/ringofgrid7.png" style="width: 231px; height: 262px;"></strong>

<pre><strong>输入：</strong>grid = [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]], k = 2
<strong>输出：</strong>[[3,4,8,12],[2,11,10,16],[1,7,6,15],[5,9,13,14]]
<strong>解释：</strong>上图展示了矩阵在执行循环轮转操作时每一步的状态。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>2 &lt;= m, n &lt;= 50</code></li>
	<li><code>m</code> 和 <code>n</code> 都是 <strong>偶数</strong></li>
	<li><code>1 &lt;= grid[i][j] &lt;=<sup> </sup>5000</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逐层模拟

> **思考**
>
> 各层是互不相交的环， $k$ 可能大于环长，按格逐步旋转会重复劳动。应将一层顺时针展开成一维，对 $k$ 取模后再写回。
>
> 从上、右、下、左四条边依次收集，旋转后再按同一顺序放回，层与层独立，总时间为矩阵规模的线性。

我们先计算得到矩阵的层数 $p$，然后从外到内逐层模拟循环轮转的过程。

对于每一层，我们按照顺时针方向，将上、右、下、左四条边的元素依次放入数组 $\textit{nums}$ 中。记数组 $\textit{nums}$ 的长度为 $l$。接下来，我们将 $k$ 模 $l$。然后从数组的第 $k$ 个位置开始，将数组中的元素依次放回矩阵的上、右、下、左四条边。

时间复杂度 $O(mn)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Layer-by-Layer Simulation

> **Thinking**
>
> Layers are disjoint cycles and $k$ may exceed a cycle length, so stepping cell by cell wastes work. Flatten each layer clockwise, reduce $k$ modulo its length, then write back.
>
> Collect top, right, bottom, and left in that order and restore in the same order. Layers are independent, so the total time is linear in the grid size.

First, we compute the number of layers in the matrix, denoted by $p$, and then simulate the cyclic rotation layer by layer from the outside to the inside.

For each layer, we traverse clockwise and append the elements on the top, right, bottom, and left edges to an array $\textit{nums}$ in order. Let the length of $\textit{nums}$ be $l$. Next, we take $k \bmod l$. Then, starting from index $k$ in the array, we write the elements back to the matrix along the top, right, bottom, and left edges in order.

The time complexity is $O(mn)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m×n 矩阵 grid 与轮转次数 k"]) --> A["从外到内枚举层数 p = 0..min(m,n)/2 - 1"]
    A --> B["按上、右、下、左顺时针收集第 p 层元素至 nums"]
    B --> C["计算步数 offset = k mod nums.length"]
    C --> D["从下标 offset 起依次将元素写回第 p 层四条边"]
    D --> E{"所有层处理完毕?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回轮转后的矩阵 grid"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1914 Cyclically Rotating a Grid.js](./1914%20Cyclically%20Rotating%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cyclically-rotating-a-grid/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
function rotateGrid(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const rotate = (p, k)=>{
        const nums = [];
        for(let j = p; j < n - p - 1; ++j){
            nums.push(grid[p][j]);
        }
        for(let i = p; i < m - p - 1; ++i){
            nums.push(grid[i][n - p - 1]);
        }
        for(let j = n - p - 1; j > p; --j){
            nums.push(grid[m - p - 1][j]);
        }
        for(let i = m - p - 1; i > p; --i){
            nums.push(grid[i][p]);
        }
        const l = nums.length;
        k %= l;
        if (k === 0) {
            return;
        }
        for(let j = p; j < n - p - 1; ++j){
            grid[p][j] = nums[k++ % l];
        }
        for(let i = p; i < m - p - 1; ++i){
            grid[i][n - p - 1] = nums[k++ % l];
        }
        for(let j = n - p - 1; j > p; --j){
            grid[m - p - 1][j] = nums[k++ % l];
        }
        for(let i = m - p - 1; i > p; --i){
            grid[i][p] = nums[k++ % l];
        }
    };
    for(let p = 0; p < Math.min(m, n) >> 1; ++p){
        rotate(p, k);
    }
    return grid;
}
```

### Go

> 源码：[1914 Cyclically Rotating a Grid.go](./1914%20Cyclically%20Rotating%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/cyclically-rotating-a-grid/description/

func rotateGrid(grid [][]int, k int) [][]int {
	m, n := len(grid), len(grid[0])

	rotate := func(p, k int) {
		nums := []int{}
		for j := p; j < n-p-1; j++ {
			nums = append(nums, grid[p][j])
		}
		for i := p; i < m-p-1; i++ {
			nums = append(nums, grid[i][n-p-1])
		}
		for j := n - p - 1; j > p; j-- {
			nums = append(nums, grid[m-p-1][j])
		}
		for i := m - p - 1; i > p; i-- {
			nums = append(nums, grid[i][p])
		}
		l := len(nums)
		k %= l
		if k == 0 {
			return
		}
		for j := p; j < n-p-1; j++ {
			grid[p][j] = nums[k]
			k = (k + 1) % l
		}
		for i := p; i < m-p-1; i++ {
			grid[i][n-p-1] = nums[k]
			k = (k + 1) % l
		}
		for j := n - p - 1; j > p; j-- {
			grid[m-p-1][j] = nums[k]
			k = (k + 1) % l
		}
		for i := m - p - 1; i > p; i-- {
			grid[i][p] = nums[k]
			k = (k + 1) % l
		}
	}

	for i := 0; i < m/2 && i < n/2; i++ {
		rotate(i, k)
	}
	return grid
}
```

### Rust

> 源码：[1914 Cyclically Rotating a Grid.rs](./1914%20Cyclically%20Rotating%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/cyclically-rotating-a-grid/description/

impl Solution {
    pub fn rotate_grid(grid: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
        let mut grid = grid;
        let m = grid.len();
        let n = grid[0].len();

        let mut rotate = |p: usize, mut k: usize| {
            let mut nums = Vec::new();
            for j in p..n - p - 1 {
                nums.push(grid[p][j]);
            }
            for i in p..m - p - 1 {
                nums.push(grid[i][n - p - 1]);
            }
            for j in (p + 1..n - p).rev() {
                nums.push(grid[m - p - 1][j]);
            }
            for i in (p + 1..m - p).rev() {
                nums.push(grid[i][p]);
            }
            let l = nums.len();
            if l == 0 {
                return;
            }
            k %= l;
            if k == 0 {
                return;
            }
            for j in p..n - p - 1 {
                grid[p][j] = nums[k];
                k = (k + 1) % l;
            }
            for i in p..m - p - 1 {
                grid[i][n - p - 1] = nums[k];
                k = (k + 1) % l;
            }
            for j in (p + 1..n - p).rev() {
                grid[m - p - 1][j] = nums[k];
                k = (k + 1) % l;
            }
            for i in (p + 1..m - p).rev() {
                grid[i][p] = nums[k];
                k = (k + 1) % l;
            }
        };

        let layers = std::cmp::min(m / 2, n / 2);
        for i in 0..layers {
            rotate(i, k as usize);
        }
        grid
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1914](https://leetcode.cn/problems/cyclically-rotating-a-grid/description/) · [LeetCode #1914](https://leetcode.com/problems/cyclically-rotating-a-grid/description/)。
