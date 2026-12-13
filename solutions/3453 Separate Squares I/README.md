# [3453. 分割正方形 I (Separate Squares I)](https://leetcode.cn/problems/separate-squares-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/separate-squares-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/separate-squares-i/description/) | 源码：[JavaScript](./3453%20Separate%20Squares%20I.js) · [Go](./3453%20Separate%20Squares%20I.go) · [Rust](./3453%20Separate%20Squares%20I.rs)

## 题目描述

<p>给你一个二维整数数组 <code>squares</code>&nbsp;，其中&nbsp;<code>squares[i] = [x<sub>i</sub>, y<sub>i</sub>, l<sub>i</sub>]</code> 表示一个与 x 轴平行的正方形的左下角坐标和正方形的边长。</p>

<p>找到一个<strong>最小的</strong> y 坐标，它对应一条水平线，该线需要满足它以上正方形的总面积 <strong>等于</strong> 该线以下正方形的总面积。</p>

<p>答案如果与实际答案的误差在 <code>10<sup>-5</sup></code> 以内，将视为正确答案。</p>

<p><strong>注意</strong>：正方形&nbsp;<strong>可能会&nbsp;</strong>重叠。重叠区域应该被&nbsp;<strong>多次计数&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">squares = [[0,0,1],[2,2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1.00000</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1739609465-UaFzhk-4062example1drawio.png" style="width: 378px; height: 352px;" /></p>

<p>任何在 <code>y = 1</code> 和 <code>y = 2</code> 之间的水平线都会有 1 平方单位的面积在其上方，1 平方单位的面积在其下方。最小的 y 坐标是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">squares = [[0,0,2],[1,1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">1.16667</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1739609527-TWqefZ-4062example2drawio.png" style="width: 378px; height: 352px;" /></p>

<p>面积如下：</p>

<ul>
	<li>线下的面积：<code>7/6 * 2 (红色) + 1/6 (蓝色) = 15/6 = 2.5</code>。</li>
	<li>线上的面积：<code>5/6 * 2 (红色) + 5/6 (蓝色) = 15/6 = 2.5</code>。</li>
</ul>

<p>由于线以上和线以下的面积相等，输出为 <code>7/6 = 1.16667</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= squares.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>squares[i] = [x<sub>i</sub>, y<sub>i</sub>, l<sub>i</sub>]</code></li>
	<li><code>squares[i].length == 3</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= l<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li>所有正方形的总面积不超过 <code>10<sup>12</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 要用水平线把正方形总面积二等分。面积随切割线高度单调增加，总面积 $\le 10^{12}$，坐标很大，离散枚举高度不可行。
>
> 实数域上的单调性适合二分。判定函数计算直线 $y=y_1$ 以下被切到的面积是否已达一半。
>
> 对每个正方形，若底边低于 $y_1$，贡献边长乘以切入深度（不超过边长）。二分至误差 $10^{-5}$，返回右端。

根据题意，我们需要找到一个水平线，使得该线以上正方形的总面积等于该线以下正方形的总面积。由于随着 $y$ 坐标的增加，线以下的面积会增加，线以上的面积会减少，因此我们可以使用二分查找来找到这个水平线的 $y$ 坐标。

我们定义二分查找的左边界 $l = 0$，右边界 $r = \max(y_i + l_i)$，即所有正方形的最高点。然后我们计算中间点 $\textit{mid} = (l + r) / 2$，并计算该水平线以下的面积。如果该面积大于等于总面积的一半，则说明我们需要向下移动右边界 $r$，否则向上移动左边界 $l$。我们重复这个过程，直到左右边界的差小于一个很小的值（例如 $10^{-5}$）。

时间复杂度 $O(n \log(M \times U))$，空间复杂度 $O(1)$。其中 $n$ 是正方形的数量，而 $M = 10^5$, $U = \max(y_i + l_i)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> A horizontal line must bisect the total area of the squares. Area below the line grows monotonically; the total area is up to $10^{12}$ and coordinates are large, so heights cannot be enumerated.
>
> Monotonicity on the reals suggests binary search. The predicate asks whether the area strictly below $y=y_1$ already reaches half.
>
> A square whose bottom is under $y_1$ contributes side length times the clipped depth. We search until the gap is $10^{-5}$ and return the right end.

According to the problem, we need to find a horizontal line such that the total area of squares above the line equals the total area of squares below the line. Since as the $y$ coordinate increases, the area below the line increases and the area above the line decreases, we can use binary search to find the $y$ coordinate of this horizontal line.

We define the left boundary of the binary search as $l = 0$, and the right boundary as $r = \max(y_i + l_i)$, which is the highest point of all squares. Then we calculate the midpoint $\textit{mid} = (l + r) / 2$ and calculate the area below this horizontal line. If this area is greater than or equal to half of the total area, it means we need to move the right boundary $r$ downward; otherwise, we move the left boundary $l$ upward. We repeat this process until the difference between the left and right boundaries is less than a very small value (e.g., $10^{-5}$).

The time complexity is $O(n \log(M \times U))$, and the space complexity is $O(1)$, where $n$ is the number of squares, $M = 10^5$, and $U = \max(y_i + l_i)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正方形列表 squares"]) --> A["计算总面积 s 与 y 坐标上下界 [l, r]"]
    A --> B["在实数域上二分切割高度 mid"]
    B --> C["累加所有 y 小于 mid 的正方形下方切入面积"]
    C --> D{"下方面积 ≥ s/2?"}
    D -->|"是"| E["收缩右界 r = mid"]
    D -->|"否"| F["收缩左界 l = mid"]
    E --> B
    F --> B
    B -->|"满足精度"| Z(["返回分割线高度 r"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3453 Separate Squares I.js](./3453%20Separate%20Squares%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/separate-squares-i/description/
 */

/**
 * @param {number[][]} squares
 * @return {number}
 */
function separateSquares(squares) {
    const check = (y1)=>{
        let t = 0;
        for (const [_, y, l] of squares){
            if (y < y1) {
                t += l * Math.min(y1 - y, l);
            }
        }
        return t >= s / 2;
    };
    let s = 0;
    let l = 0;
    let r = 0;
    for (const a of squares){
        s += a[2] * a[2];
        r = Math.max(r, a[1] + a[2]);
    }
    const eps = 1e-5;
    while(r - l > eps){
        const mid = (l + r) / 2;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid;
        }
    }
    return r;
}
```

### Go

> 源码：[3453 Separate Squares I.go](./3453%20Separate%20Squares%20I.go)

```go
// @desc see:https://leetcode.com/problems/separate-squares-i/description/

func separateSquares(squares [][]int) float64 {
	s := 0.0
	check := func(y1 float64) bool {
		t := 0.0
		for _, a := range squares {
			y := a[1]
			l := a[2]
			if float64(y) < y1 {
				h := min(float64(l), y1-float64(y))
				t += float64(l) * h
			}
		}
		return t >= s/2.0
	}
	l, r := 0.0, 0.0
	for _, a := range squares {
		s += float64(a[2] * a[2])
		r = max(r, float64(a[1]+a[2]))
	}

	const eps = 1e-5
	for r-l > eps {
		mid := (l + r) / 2.0
		if check(mid) {
			r = mid
		} else {
			l = mid
		}
	}
	return r
}
```

### Rust

> 源码：[3453 Separate Squares I.rs](./3453%20Separate%20Squares%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/separate-squares-i/description/

impl Solution {
    pub fn separate_squares(squares: Vec<Vec<i32>>) -> f64 {
        let mut s: f64 = 0.0;

        let mut l: f64 = 0.0;
        let mut r: f64 = 0.0;

        for a in squares.iter() {
            let len = a[2] as f64;
            s += len * len;
            r = r.max((a[1] + a[2]) as f64);
        }

        let check = |y1: f64| -> bool {
            let mut t: f64 = 0.0;
            for a in squares.iter() {
                let y = a[1] as f64;
                let l = a[2] as f64;
                if y < y1 {
                    let h = l.min(y1 - y);
                    t += l * h;
                }
            }
            t >= s / 2.0
        };

        const EPS: f64 = 1e-5;
        while r - l > EPS {
            let mid = (l + r) / 2.0;
            if check(mid) {
                r = mid;
            } else {
                l = mid;
            }
        }
        r
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3453](https://leetcode.cn/problems/separate-squares-i/description/) · [LeetCode #3453](https://leetcode.com/problems/separate-squares-i/description/)。
