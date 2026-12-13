# [3394. 判断网格图能否被切割成块 (Check if Grid can be Cut into Sections)](https://leetcode.cn/problems/check-if-grid-can-be-cut-into-sections/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-grid-can-be-cut-into-sections/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/description/) | 源码：[JavaScript](./3394%20Check%20if%20Grid%20can%20be%20Cut%20into%20Sections.js) · [Go](./3394%20Check%20if%20Grid%20can%20be%20Cut%20into%20Sections.go) · [Rust](./3394%20Check%20if%20Grid%20can%20be%20Cut%20into%20Sections.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;表示一个 <code>n x n</code>&nbsp;的网格图，坐标原点是这个网格图的左下角。同时给你一个二维坐标数组&nbsp;<code>rectangles</code>&nbsp;，其中&nbsp;<code>rectangles[i]</code>&nbsp;的格式为&nbsp;<code>[start<sub>x</sub>, start<sub>y</sub>, end<sub>x</sub>, end<sub>y</sub>]</code>&nbsp;，表示网格图中的一个矩形。每个矩形定义如下：</p>

<ul>
	<li><code>(start<sub>x</sub>, start<sub>y</sub>)</code>：矩形的左下角。</li>
	<li><code>(end<sub>x</sub>, end<sub>y</sub>)</code>：矩形的右上角。</li>
</ul>

<p><strong>注意</strong>&nbsp;，矩形相互之间不会重叠。你的任务是判断是否能找到两条 <strong>要么都垂直要么都水平</strong>&nbsp;的 <strong>两条切割线</strong>&nbsp;，满足：</p>

<ul>
	<li>切割得到的三个部分分别都 <strong>至少</strong>&nbsp;包含一个矩形。</li>
	<li>每个矩形都 <strong>恰好仅</strong>&nbsp;属于一个切割得到的部分。</li>
</ul>

<p>如果可以得到这样的切割，请你返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 5, rectangles = [[1,0,5,2],[0,2,2,4],[3,2,5,3],[0,4,4,5]]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/tt1drawio.png" style="width: 285px; height: 280px;" /></p>

<p>网格图如上所示，我们可以在&nbsp;<code>y = 2</code> 和&nbsp;<code>y = 4</code>&nbsp;处进行水平切割，所以返回&nbsp;true 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, rectangles = [[0,0,1,1],[2,0,3,4],[0,2,2,3],[3,0,4,3]]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/tc2drawio.png" style="width: 240px; height: 240px;" /></p>

<p>我们可以在&nbsp;<code>x = 2</code> 和&nbsp;<code>x = 3</code>&nbsp;处进行竖直切割，所以返回 true 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 4, rectangles = [[0,2,2,4],[1,0,3,2],[2,2,3,4],[3,0,4,2],[3,2,4,4]]</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><strong>解释：</strong></p>

<p>我们无法进行任何两条水平或者两条竖直切割并且满足题目要求，所以返回 false 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>3 &lt;= rectangles.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= rectangles[i][0] &lt; rectangles[i][2] &lt;= n</code></li>
	<li><code>0 &lt;= rectangles[i][1] &lt; rectangles[i][3] &lt;= n</code></li>
	<li>矩形之间两两不会有重叠。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 矩形互不重叠，问能否用两条平行于轴的直线把它们切成三块非空。 $n$ 可达 $10^9$，只能看投影。
>
> 把每个矩形的左右（或上下）端点做成扫描线：起点 $+1$、终点 $-1$，相同坐标时终点优先，以便贴边处断开。
>
> 覆盖数回到 $0$ 就形成一条完整缝。横竖任一方向的缝不少于 $3$（两刀形成三块）即合法。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rectangles do not overlap; we ask whether two axis-aligned cuts can split them into three nonempty parts. Coordinates reach $10^9$, so we work on projections.
>
> Each interval contributes a start $+1$ and an end $-1$. Equal coordinates process ends first so a touch creates a gap.
>
> Whenever coverage returns to $0$ we have a full seam. Either orientation with at least three seams (two cuts) is valid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入边长 n 与矩形列表 rectangles"]) --> A["提取 x 方向投影区间并按起点升序排列"]
    A --> B["扫描区间合并，无重叠时切缝计数加 1"]
    B --> C{"x 方向切缝数 ≥ 2?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E["对 y 方向投影区间执行相同扫描判断"]
    E --> Z(["缝数 ≥ 2 返回 true，否则 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3394 Check if Grid can be Cut into Sections.js](./3394%20Check%20if%20Grid%20can%20be%20Cut%20into%20Sections.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/description/
 */

/**
 * @param {number} n
 * @param {number[][]} rectangles
 * @return {boolean}
 */
function checkValidCuts(n, rectangles) {
    const check = (arr, getVals) => {
        let [c, longest] = [3, 0];

        for (const x of arr) {
            const [start, end] = getVals(x);

            if (start < longest) {
                longest = Math.max(longest, end);
            } else {
                longest = end;
                if (--c === 0) return true;
            }
        }

        return false;
    };

    const sortByX = ([a], [b]) => a - b;
    const sortByY = ([, a], [, b]) => a - b;
    const getX = ([x1, , x2]) => [x1, x2];
    const getY = ([, y1, , y2]) => [y1, y2];

    return check(rectangles.toSorted(sortByX), getX) || check(rectangles.toSorted(sortByY), getY);
}
```

### Go

> 源码：[3394 Check if Grid can be Cut into Sections.go](./3394%20Check%20if%20Grid%20can%20be%20Cut%20into%20Sections.go)

```go
// @desc see:https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/description/

type Pair struct {
	val int
	typ int // 1 = start, 0 = end
}

func countLineIntersections(coords []Pair) bool {
	lines := 0
	overlap := 0
	for _, p := range coords {
		if p.typ == 0 {
			overlap--
		} else {
			overlap++
		}
		if overlap == 0 {
			lines++
		}
	}
	return lines >= 3
}

func checkValidCuts(n int, rectangles [][]int) bool {
	var xCoords []Pair
	var yCoords []Pair

	for _, rect := range rectangles {
		x1, y1, x2, y2 := rect[0], rect[1], rect[2], rect[3]

		yCoords = append(yCoords, Pair{y1, 1}) // start
		yCoords = append(yCoords, Pair{y2, 0}) // end

		xCoords = append(xCoords, Pair{x1, 1})
		xCoords = append(xCoords, Pair{x2, 0})
	}

	sort.Slice(yCoords, func(i, j int) bool {
		if yCoords[i].val == yCoords[j].val {
			return yCoords[i].typ < yCoords[j].typ // end before start
		}
		return yCoords[i].val < yCoords[j].val
	})

	sort.Slice(xCoords, func(i, j int) bool {
		if xCoords[i].val == xCoords[j].val {
			return xCoords[i].typ < xCoords[j].typ
		}
		return xCoords[i].val < xCoords[j].val
	})

	return countLineIntersections(yCoords) || countLineIntersections(xCoords)
}
```

### Rust

> 源码：[3394 Check if Grid can be Cut into Sections.rs](./3394%20Check%20if%20Grid%20can%20be%20Cut%20into%20Sections.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/description/

impl Solution {
    fn check(rectangles: &[Vec<i32>], buffer: &mut Vec<u32>, mut key: impl FnMut(&[i32]) -> (i32, i32)) -> bool {
        buffer.extend(rectangles.iter().flat_map(|rectangle| {
            let (start, end) = key(rectangle);

            [start.cast_unsigned() * 2 + 1, end.cast_unsigned() * 2]
        }));

        buffer.sort_unstable();

        let mut count = 0;

        let mut iter_0 = buffer.iter();

        let mut iter_1 = iter_0.by_ref().filter(|&&state| {
            if state.is_multiple_of(2) {
                count -= 1;
            } else {
                count += 1;
            }

            count == 0
        });

        iter_1.next().is_some() && iter_1.next().is_some() && iter_0.next().is_some()
    }

    pub fn check_valid_cuts(n: i32, rectangles: Vec<Vec<i32>>) -> bool {
        _ = n;

        let mut buffer = Vec::new();

        Self::check(&rectangles, &mut buffer, |rectangle| {
            let [start_x, _, end_x, _] = rectangle.try_into().ok().unwrap();

            (start_x, end_x)
        }) || {
            buffer.clear();

            Self::check(&rectangles, &mut buffer, |rectangle| {
                let [_, start_y, _, end_y] = rectangle.try_into().ok().unwrap();

                (start_y, end_y)
            })
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3394](https://leetcode.cn/problems/check-if-grid-can-be-cut-into-sections/description/) · [LeetCode #3394](https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/description/)。
