# [3000. 对角线最长的矩形的面积 (Maximum Area of Longest Diagonal Rectangle)](https://leetcode.cn/problems/maximum-area-of-longest-diagonal-rectangle/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-area-of-longest-diagonal-rectangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-area-of-longest-diagonal-rectangle/description/) | 源码：[JavaScript](./3000%20Maximum%20Area%20of%20Longest%20Diagonal%20Rectangle.js) · [Go](./3000%20Maximum%20Area%20of%20Longest%20Diagonal%20Rectangle.go) · [Rust](./3000%20Maximum%20Area%20of%20Longest%20Diagonal%20Rectangle.rs)

## 题目描述

<p>给你一个下标从<strong> 0</strong> 开始的二维整数数组 <code>dimensions</code>。</p>

<p>对于所有下标 <code>i</code>（<code>0 &lt;= i &lt; dimensions.length</code>），<code>dimensions[i][0]</code> 表示矩形 <span style="font-size: 13.3333px;"> <code>i</code></span> 的长度，而 <code>dimensions[i][1]</code> 表示矩形 <span style="font-size: 13.3333px;"> <code>i</code></span> 的宽度。</p>

<p>返回对角线最 <strong>长 </strong>的矩形的<strong> 面积 </strong>。如果存在多个对角线长度相同的矩形，返回其中面积最<strong> 大 </strong>的矩形的面积。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>dimensions = [[9,3],[8,6]]
<strong>输出：</strong>48
<strong>解释：</strong>
下标 = 0，长度 = 9，宽度 = 3。对角线长度 = sqrt(9 * 9 + 3 * 3) = sqrt(90) ≈<!-- notionvc: 882cf44c-3b17-428e-9c65-9940810216f1 --> 9.487。
下标 = 1，长度 = 8，宽度 = 6。对角线长度 = sqrt(8 * 8 + 6 * 6) = sqrt(100) = 10。
因此，下标为 1 的矩形对角线更长，所以返回面积 = 8 * 6 = 48。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>dimensions = [[3,4],[4,3]]
<strong>输出：</strong>12
<strong>解释：</strong>两个矩形的对角线长度相同，为 5，所以最大面积 = 12。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= dimensions.length &lt;= 100</code></li>
	<li><code>dimensions[i].length == 2</code></li>
	<li><code>1 &lt;= dimensions[i][0], dimensions[i][1] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 矩形数量不超过 $100$，枚举所有矩形并比较对角线与面积均可在线性时间内完成。直接对对角线开方再比较，会引入浮点误差。
>
> 对角线长短只取决于 $l^2+w^2$，面积则是 $l \times w$。若某矩形的平方和更大，则它独占最长对角线；若平方和相同，则应在这些矩形中取面积最大者。
>
> 为此只需一遍扫描，维护当前最大平方和 $mx$ 以及对应面积 $\textit{ans}$。平方和更新时改写面积，相等时对面积取最大值。

根据勾股定理，矩形的对角线的平方为 $l^2 + w^2$，其中 $l$ 和 $w$ 分别是矩形的长度和宽度。

我们可以遍历所有矩形，计算它们的对角线长度的平方，并记录下最大的对角线长度和对应的面积。

遍历结束后，我们返回记录的最大面积。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是矩形的数量。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> There are at most $100$ rectangles, so a linear scan of diagonals and areas is enough. Comparing square roots of the diagonals would introduce floating-point error.
>
> The diagonal length is determined by $l^2+w^2$, and the area is $l \times w$. A strictly larger squared sum uniquely owns the longest diagonal; equal sums compete on area.
>
> We therefore keep the best squared sum $mx$ and its area $\textit{ans}$. When the squared sum grows we replace the area; when it ties we take the larger area.

According to the Pythagorean theorem, the square of the diagonal of a rectangle is $l^2 + w^2$, where $l$ and $w$ are the length and width of the rectangle, respectively.

We can iterate through all the rectangles, calculate the square of their diagonal lengths, and keep track of the maximum diagonal length and the corresponding area.

After the iteration, we return the recorded maximum area.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of rectangles.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩形列表 dimensions"]) --> A["初始化最大平方 mx=0、ans=0，遍历 [l, w]"]
    A --> B["计算对角线平方 t = l² + w²"]
    B --> C{"t 与 mx 比较?"}
    C -->|"t 大于 mx"| D["更新 mx=t 与 ans=l×w"]
    C -->|"t 等于 mx"| E["更新 ans=max(ans, l×w)"]
    C -->|"t 小于 mx"| F["跳过当前矩形"]
    D --> G{"遍历结束?"}
    E --> G
    F --> G
    G -->|"否"| A
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3000 Maximum Area of Longest Diagonal Rectangle.js](./3000%20Maximum%20Area%20of%20Longest%20Diagonal%20Rectangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-area-of-longest-diagonal-rectangle/description/
 */

/**
 * @param {number[][]} dimensions
 * @return {number}
 */
function areaOfMaxDiagonal(dimensions) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const [l, w] of dimensions){
        const t = l * l + w * w;
        if (mx < t) {
            mx = t;
            ans = l * w;
        } else if (mx === t) {
            ans = Math.max(ans, l * w);
        }
    }
    return ans;
}
```

### Go

> 源码：[3000 Maximum Area of Longest Diagonal Rectangle.go](./3000%20Maximum%20Area%20of%20Longest%20Diagonal%20Rectangle.go)

```go
// @desc see:https://leetcode.com/problems/maximum-area-of-longest-diagonal-rectangle/description/

func areaOfMaxDiagonal(dimensions [][]int) (ans int) {
	mx := 0
	for _, d := range dimensions {
		l, w := d[0], d[1]
		t := l*l + w*w
		if mx < t {
			mx = t
			ans = l * w
		} else if mx == t {
			ans = max(ans, l*w)
		}
	}
	return
}
```

### Rust

> 源码：[3000 Maximum Area of Longest Diagonal Rectangle.rs](./3000%20Maximum%20Area%20of%20Longest%20Diagonal%20Rectangle.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-area-of-longest-diagonal-rectangle/description/

impl Solution {
    pub fn area_of_max_diagonal(dimensions: Vec<Vec<i32>>) -> i32 {
        let mut ans = 0;
        let mut mx = 0;
        for d in dimensions {
            let l = d[0];
            let w = d[1];
            let t = l * l + w * w;
            if mx < t {
                mx = t;
                ans = l * w;
            } else if mx == t {
                ans = ans.max(l * w);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3000](https://leetcode.cn/problems/maximum-area-of-longest-diagonal-rectangle/description/) · [LeetCode #3000](https://leetcode.com/problems/maximum-area-of-longest-diagonal-rectangle/description/)。
