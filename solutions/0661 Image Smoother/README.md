# [661. 图片平滑器 (Image Smoother)](https://leetcode.cn/problems/image-smoother/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/image-smoother/description/) · [LeetCode 英文题面](https://leetcode.com/problems/image-smoother/description/) | 源码：[JavaScript](./661%20Image%20Smoother.js) · [Go](./661%20Image%20Smoother.go) · [Rust](./661%20Image%20Smoother.rs)

## 题目描述

<p><strong>图像平滑器</strong> 是大小为&nbsp;<code>3 x 3</code> 的过滤器，用于对图像的每个单元格平滑处理，平滑处理后单元格的值为该单元格的平均灰度。</p>

<p>每个单元格的<strong>&nbsp; 平均灰度</strong> 定义为：该单元格自身及其周围的 8 个单元格的平均值，结果需向下取整。（即，需要计算蓝色平滑器中 9 个单元格的平均值）。</p>

<p>如果一个单元格周围存在单元格缺失的情况，则计算平均灰度时不考虑缺失的单元格（即，需要计算红色平滑器中 4 个单元格的平均值）。</p>

<p><img src="./images/smoother-grid.jpg" style="height: 493px; width: 493px;" /></p>

<p>给你一个表示图像灰度的 <code>m x n</code> 整数矩阵 <code>img</code> ，返回对图像的每个单元格平滑处理后的图像&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/smooth-grid.jpg" /></p>

<pre>
<strong>输入:</strong>img = [[1,1,1],[1,0,1],[1,1,1]]
<strong>输出:</strong>[[0, 0, 0],[0, 0, 0], [0, 0, 0]]
<strong>解释:</strong>
对于点 (0,0), (0,2), (2,0), (2,2): 平均(3/4) = 平均(0.75) = 0
对于点 (0,1), (1,0), (1,2), (2,1): 平均(5/6) = 平均(0.83333333) = 0
对于点 (1,1): 平均(8/9) = 平均(0.88888889) = 0
</pre>

<p><strong>示例 2:</strong></p>
<img alt="" src="./images/smooth2-grid.jpg" />
<pre>
<strong>输入:</strong> img = [[100,200,100],[200,50,200],[100,200,100]]
<strong>输出:</strong> [[137,141,137],[141,138,141],[137,141,137]]
<strong>解释:</strong>
对于点 (0,0), (0,2), (2,0), (2,2): floor((100+200+200+50)/4) = floor(137.5) = 137
对于点 (0,1), (1,0), (1,2), (2,1): floor((200+200+50+200+100+100)/6) = floor(141.666667) = 141
对于点 (1,1): floor((50+200+200+200+200+100+100+100+100)/9) = floor(138.888889) = 138
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == img.length</code></li>
	<li><code>n == img[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>0 &lt;= img[i][j] &lt;= 255</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> 每个格子变成自身与周围至多 $8$ 邻的平均值（向下取整）。图像最大 $200\times 200$，直接按格计算即可。
>
> 对 $(i,j)$ 枚举 $[i-1,i+1]\times[j-1,j+1]$ 中越界的跳过，累加和与个数后整除写入新图，避免原地覆盖影响邻居。

我们创建一个大小为 $m \times n$ 的二维数组 $\textit{ans}$，其中 $\textit{ans}[i][j]$ 表示图像中第 $i$ 行第 $j$ 列的单元格的平滑值。

对于 $\textit{ans}[i][j]$，我们遍历 $\textit{img}$ 中第 $i$ 行第 $j$ 列的单元格及其周围的 $8$ 个单元格，计算它们的和 $s$ 以及个数 $\textit{cnt}$，然后计算平均值 $s / \textit{cnt}$ 并将其存入 $\textit{ans}[i][j]$ 中。

遍历结束后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是 $\textit{img}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> Each cell becomes the floor-average of itself and its (up to eight) neighbors. A $200\times 200$ grid can be scanned directly.
>
> For $(i,j)$ sum the in-bound cells of $[i-1,i+1]\times[j-1,j+1]$ into a new matrix so in-place writes do not affect neighbors.

We create a 2D array $\textit{ans}$ of size $m \times n$, where $\textit{ans}[i][j]$ represents the smoothed value of the cell in the $i$-th row and $j$-th column of the image.

For $\textit{ans}[i][j]$, we traverse the cell in the $i$-th row and $j$-th column of $\textit{img}$ and its surrounding 8 cells, calculate their sum $s$ and count $\textit{cnt}$, then compute the average value $s / \textit{cnt}$ and store it in $\textit{ans}[i][j]$.

After the traversal, we return $\textit{ans}$.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of $\textit{img}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m × n 灰度矩阵 img"]) --> A["创建同尺寸空结果矩阵 ans"]
    A --> B{"遍历每个像素坐标 (i, j)?"}
    B -->|"遍历完成"| Z(["返回平滑后的矩阵 ans"])
    B -->|"取下一像素"| C["枚举周围 3×3 邻域，跳过越界位置"]
    C --> D["累加有效像素和 s 与计数 cnt"]
    D --> E["写入 ans[i][j] = floor(s / cnt)"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[661 Image Smoother.js](./661%20Image%20Smoother.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/image-smoother/description/
 */

/**
 * @param {number[][]} img
 * @return {number[][]}
 */
function imageSmoother(img) {
    const m = img.length;
    const n = img[0].length;
    const ans = Array.from({
        length: m
    }, ()=>Array(n).fill(0));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            let s = 0;
            let cnt = 0;
            for(let x = i - 1; x <= i + 1; ++x){
                for(let y = j - 1; y <= j + 1; ++y){
                    if (x >= 0 && x < m && y >= 0 && y < n) {
                        ++cnt;
                        s += img[x][y];
                    }
                }
            }
            ans[i][j] = Math.floor(s / cnt);
        }
    }
    return ans;
}
```

### Go

> 源码：[661 Image Smoother.go](./661%20Image%20Smoother.go)

```go
// @desc see:https://leetcode.com/problems/image-smoother/description/

func imageSmoother(img [][]int) [][]int {
	m, n := len(img), len(img[0])
	ans := make([][]int, m)
	for i, row := range img {
		ans[i] = make([]int, n)
		for j := range row {
			s, cnt := 0, 0
			for x := i - 1; x <= i+1; x++ {
				for y := j - 1; y <= j+1; y++ {
					if x >= 0 && x < m && y >= 0 && y < n {
						cnt++
						s += img[x][y]
					}
				}
			}
			ans[i][j] = s / cnt
		}
	}
	return ans
}
```

### Rust

> 源码：[661 Image Smoother.rs](./661%20Image%20Smoother.rs)

```rust
// @desc see:https://leetcode.com/problems/image-smoother/description/

impl Solution {
    pub fn image_smoother(img: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let m = img.len();
        let n = img[0].len();
        let mut ans = vec![vec![0; n]; m];
        for i in 0..m {
            for j in 0..n {
                let mut s = 0;
                let mut cnt = 0;
                for x in i.saturating_sub(1)..=(i + 1).min(m - 1) {
                    for y in j.saturating_sub(1)..=(j + 1).min(n - 1) {
                        s += img[x][y];
                        cnt += 1;
                    }
                }
                ans[i][j] = s / cnt;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #661](https://leetcode.cn/problems/image-smoother/description/) · [LeetCode #661](https://leetcode.com/problems/image-smoother/description/)。
