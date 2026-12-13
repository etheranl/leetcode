# [733. 图像渲染 (Flood Fill)](https://leetcode.cn/problems/flood-fill/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/flood-fill/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flood-fill/description/) | 源码：[JavaScript](./733%20Flood%20Fill.js) · [Go](./733%20Flood%20Fill.go) · [Rust](./733%20Flood%20Fill.rs)

## 题目描述

<p>有一幅以&nbsp;<code>m x n</code>&nbsp;的二维整数数组表示的图画&nbsp;<code>image</code>&nbsp;，其中&nbsp;<code>image[i][j]</code>&nbsp;表示该图画的像素值大小。你也被给予三个整数 <code>sr</code> ,&nbsp; <code>sc</code> 和 <code>color</code> 。你应该从像素&nbsp;<code>image[sr][sc]</code>&nbsp;开始对图像进行上色&nbsp;<strong>填充</strong> 。</p>

<p>为了完成 <strong>上色工作</strong>：</p>

<ol>
	<li>从初始像素开始，将其颜色改为 <code>color</code>。</li>
	<li>对初始坐标的 <strong>上下左右四个方向上</strong> 相邻且与初始像素的原始颜色同色的像素点执行相同操作。</li>
	<li>通过检查与初始像素的原始颜色相同的相邻像素并修改其颜色来继续 <strong>重复</strong> 此过程。</li>
	<li>当 <strong>没有</strong> 其它原始颜色的相邻像素时 <strong>停止</strong> 操作。</li>
</ol>

<p>最后返回经过上色渲染&nbsp;<strong>修改</strong> 后的图像&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/flood1-grid.jpg" /></p>

<div class="example-block"><strong>输入：</strong>image = [[1,1,1],[1,1,0],[1,0,1]]，sr = 1, sc = 1, color = 2</div>

<div class="example-block"><strong>输出：</strong>[[2,2,2],[2,2,0],[2,0,1]]</div>

<div class="example-block"><b>解释：</b>在图像的正中间，坐标 <code>(sr,sc)=(1,1)</code>&nbsp;（即红色像素）,在路径上所有符合条件的像素点的颜色都被更改成相同的新颜色（即蓝色像素）。</div>

<div class="example-block">注意，右下角的像素 <strong>没有</strong> 更改为2，因为它不是在上下左右四个方向上与初始点相连的像素点。</div>

<div class="example-block">&nbsp;</div>

<p><strong>示例 2:</strong></p>

<div class="example-block"><strong>输入：</strong>image = [[0,0,0],[0,0,0]], sr = 0, sc = 0, color = 0</div>

<div class="example-block"><strong>输出：</strong>[[0,0,0],[0,0,0]]</div>

<div class="example-block"><strong>解释：</strong>初始像素已经用 0 着色，这与目标颜色相同。因此，不会对图像进行任何更改。</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == image.length</code></li>
	<li><code>n == image[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>0 &lt;= image[i][j], color &lt; 2<sup>16</sup></code></li>
	<li><code>0 &lt;= sr &lt;&nbsp;m</code></li>
	<li><code>0 &lt;= sc &lt;&nbsp;n</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 从起点把四连通的同色像素改成目标色。网格规模有限，一次遍历即可。起点颜色已是目标色时不应再走，否则会无限重入。
>
> 连通块是图上的四邻域，深度优先把每个仍为原色 $oc$ 的邻居改掉即可，改色本身兼作访问标记。
>
> 先记下 $oc$，仅当它与 $\textit{color}$ 不同时从 $(sr,sc)$ 递归。时间与连通块大小成正比。

我们记初始像素的颜色为 $oc$，如果 $oc$ 不等于目标颜色 $\textit{color}$，我们就从 $(sr, sc)$ 开始深度优先搜索，将所有符合条件的像素点的颜色都更改成目标颜色。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为二维数组 $\textit{image}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Recolor the 4-connected component of the start pixel. The grid is small. If the start already has the target color we must not recurse, or we loop.
>
> The component is a grid graph. DFS recolors every neighbor that still equals the original color $oc$; the new color is the visited mark.
>
> Record $oc$ and recurse from $(sr,sc)$ only when it differs from $\textit{color}$.

We denote the initial pixel's color as $oc$. If $oc$ is not equal to the target color $\textit{color}$, we start a depth-first search from $(sr, sc)$ to change the color of all eligible pixels to the target color.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the 2D array $\textit{image}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 image, sr, sc, color"]) --> A["记录起点原色 oc = image[sr][sc]"]
    A --> B{"oc 等于目标色 color?"}
    B -->|"是"| C(["无需染色直接返回 image"])
    B -->|"否"| D["从 (sr, sc) 启动四连通 DFS"]
    D --> E["将值为 oc 的邻格改为 color 并递归扩展"]
    E --> Z(["遍历结束返回 image"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[733 Flood Fill.js](./733%20Flood%20Fill.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flood-fill/description/
 */

/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
function floodFill(image, sr, sc, color) {
    const [m, n] = [
        image.length,
        image[0].length
    ];
    const oc = image[sr][sc];
    if (oc === color) {
        return image;
    }
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const dfs = (i, j)=>{
        image[i][j] = color;
        for(let k = 0; k < 4; k++){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x >= 0 && x < m && y >= 0 && y < n && image[x][y] === oc) {
                dfs(x, y);
            }
        }
    };
    dfs(sr, sc);
    return image;
}
```

### Go

> 源码：[733 Flood Fill.go](./733%20Flood%20Fill.go)

```go
// @desc see:https://leetcode.com/problems/flood-fill/description/

func floodFill(image [][]int, sr int, sc int, color int) [][]int {
	m, n := len(image), len(image[0])
	oc := image[sr][sc]
	if oc == color {
		return image
	}

	dirs := []int{-1, 0, 1, 0, -1}

	var dfs func(i, j int)
	dfs = func(i, j int) {
		image[i][j] = color
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && image[x][y] == oc {
				dfs(x, y)
			}
		}
	}

	dfs(sr, sc)
	return image
}
```

### Rust

> 源码：[733 Flood Fill.rs](./733%20Flood%20Fill.rs)

```rust
// @desc see:https://leetcode.com/problems/flood-fill/description/

impl Solution {
    pub fn flood_fill(mut image: Vec<Vec<i32>>, sr: i32, sc: i32, color: i32) -> Vec<Vec<i32>> {
        let m = image.len();
        let n = image[0].len();
        let sr = sr as usize;
        let sc = sc as usize;

        let oc = image[sr][sc];
        if oc == color {
            return image;
        }
        let dirs = [-1, 0, 1, 0, -1];
        fn dfs(
            image: &mut Vec<Vec<i32>>,
            i: usize,
            j: usize,
            oc: i32,
            color: i32,
            m: usize,
            n: usize,
            dirs: &[i32; 5],
        ) {
            image[i][j] = color;
            for k in 0..4 {
                let x = i as isize + dirs[k] as isize;
                let y = j as isize + dirs[k + 1] as isize;
                if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                    let x = x as usize;
                    let y = y as usize;
                    if image[x][y] == oc {
                        dfs(image, x, y, oc, color, m, n, dirs);
                    }
                }
            }
        }

        dfs(&mut image, sr, sc, oc, color, m, n, &dirs);
        image
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #733](https://leetcode.cn/problems/flood-fill/description/) · [LeetCode #733](https://leetcode.com/problems/flood-fill/description/)。
