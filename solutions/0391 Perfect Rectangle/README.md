# [391. 完美矩形 (Perfect Rectangle)](https://leetcode.cn/problems/perfect-rectangle/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`哈希表`、`数学`、`扫描线`
>
> [力扣中文题面](https://leetcode.cn/problems/perfect-rectangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/perfect-rectangle/description/) | 源码：[JavaScript](./391%20Perfect%20Rectangle.js) · [Go](./391%20Perfect%20Rectangle.go) · [Rust](./391%20Perfect%20Rectangle.rs)

## 题目描述

<p>给你一个数组 <code>rectangles</code> ，其中 <code>rectangles[i] = [x<sub>i</sub>, y<sub>i</sub>, a<sub>i</sub>, b<sub>i</sub>]</code> 表示一个坐标轴平行的矩形。这个矩形的左下顶点是 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> ，右上顶点是 <code>(a<sub>i</sub>, b<sub>i</sub>)</code> 。</p>

<p>如果所有矩形一起精确覆盖了某个矩形区域，则返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>
&nbsp;

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/perectrec1-plane.jpg" style="height: 294px; width: 300px;" />
<pre>
<strong>输入：</strong>rectangles = [[1,1,3,3],[3,1,4,2],[3,2,4,4],[1,3,2,4],[2,3,3,4]]
<strong>输出：</strong>true
<strong>解释：</strong>5 个矩形一起可以精确地覆盖一个矩形区域。 
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/perfectrec2-plane.jpg" style="height: 294px; width: 300px;" />
<pre>
<strong>输入：</strong>rectangles = [[1,1,2,3],[1,3,2,4],[3,1,4,2],[3,2,4,4]]
<strong>输出：</strong>false
<strong>解释：</strong>两个矩形之间有间隔，无法覆盖成一个矩形。</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/perfecrrec4-plane.jpg" style="height: 294px; width: 300px;" />
<pre>
<strong>输入：</strong>rectangles = [[1,1,3,3],[3,1,4,2],[1,3,2,4],[2,2,4,4]]
<strong>输出：</strong>false
<strong>解释：</strong>因为中间有相交区域，虽然形成了矩形，但不是精确覆盖。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rectangles.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>rectangles[i].length == 4</code></li>
	<li><code>-10<sup>5</sup> &lt;= x<sub>i</sub> &lt; a<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= y<sub>i</sub> &lt; b<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 小矩形能否无重叠、无缝铺成一个大矩形。扫描线或暴力对齐复杂。完美覆盖当且仅当面积相等，且除大矩形四角外每个顶点出现偶数次（ $2$ 或 $4$）。
>
> 累加面积并统计顶点出现次数。大矩形四角须恰出现一次，其余顶点次数为 $2$ 或 $4$，面积等于包围盒。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Can the small rectangles tile a large one without gaps or overlaps? Sweep lines are heavy. A perfect cover has equal area, and every vertex except the four outer corners appears an even number of times ($2$ or $4$).
>
> Sum areas and count vertices. The bounding-box corners must appear once; every other vertex $2$ or $4$ times; area equals the bounding box.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小矩形集合 rectangles"]) --> A["初始化包围盒四极值、总面积 area 与顶点集合 corners"]
    A --> B["遍历矩形累加面积并对四个顶点做奇偶切换"]
    B --> C["若 corners 已有该顶点则删除，否则加入"]
    C --> D{"totalArea == 包围盒面积?"}
    D -->|"否"| E(["面积不符返回 false"])
    D -->|"是"| F{"corners 恰剩包围盒四顶点?"}
    F -->|"是"| G(["无缝无重叠返回 true"])
    F -->|"否"| E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[391 Perfect Rectangle.js](./391%20Perfect%20Rectangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/perfect-rectangle/description/
 */

/**
 * @param {number[][]} rectangles
 * @return {boolean}
 */
var isRectangleCover = function (rectangles) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, area = 0;
  const corners = new Set();
  const toggle = (x, y) => {
    const key = x + ',' + y;
    if (!corners.delete(key)) corners.add(key);
  };
  for (const [x1, y1, x2, y2] of rectangles) {
    minX = Math.min(minX, x1);
    minY = Math.min(minY, y1);
    maxX = Math.max(maxX, x2);
    maxY = Math.max(maxY, y2);
    area += (x2 - x1) * (y2 - y1);
    toggle(x1, y1);
    toggle(x1, y2);
    toggle(x2, y1);
    toggle(x2, y2);
  }
  if (area !== (maxX - minX) * (maxY - minY) || corners.size !== 4) return false;
  return [[minX, minY], [minX, maxY], [maxX, minY], [maxX, maxY]].every(([x, y]) => corners.has(x + ',' + y));
};
```

### Go

> 源码：[391 Perfect Rectangle.go](./391%20Perfect%20Rectangle.go)

```go
// @desc see:https://leetcode.com/problems/perfect-rectangle/description/

type pair struct {
	first  int
	second int
}

func isRectangleCover(rectangles [][]int) bool {
	area := 0
	minX, minY := rectangles[0][0], rectangles[0][1]
	maxX, maxY := rectangles[0][2], rectangles[0][3]

	cnt := make(map[pair]int)
	for _, r := range rectangles {
		area += (r[2] - r[0]) * (r[3] - r[1])

		minX = min(minX, r[0])
		minY = min(minY, r[1])
		maxX = max(maxX, r[2])
		maxY = max(maxY, r[3])

		cnt[pair{r[0], r[1]}]++
		cnt[pair{r[0], r[3]}]++
		cnt[pair{r[2], r[3]}]++
		cnt[pair{r[2], r[1]}]++
	}

	if area != (maxX-minX)*(maxY-minY) ||
		cnt[pair{minX, minY}] != 1 ||
		cnt[pair{minX, maxY}] != 1 ||
		cnt[pair{maxX, maxY}] != 1 ||
		cnt[pair{maxX, minY}] != 1 {
		return false
	}

	delete(cnt, pair{minX, minY})
	delete(cnt, pair{minX, maxY})
	delete(cnt, pair{maxX, maxY})
	delete(cnt, pair{maxX, minY})

	for _, c := range cnt {
		if c != 2 && c != 4 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[391 Perfect Rectangle.rs](./391%20Perfect%20Rectangle.rs)

```rust
// @desc see:https://leetcode.com/problems/perfect-rectangle/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn is_rectangle_cover(rectangles: Vec<Vec<i32>>) -> bool {
        const BOTTOM_LEFT_CORNER: u8 = 1;
        const BOTTOM_RIGHT_CORNER: u8 = 2;
        const TOP_LEFT_CORNER: u8 = 4;
        const TOP_RIGHT_CORNER: u8 = 8;
        const BOTTOM_SIDE: u8 = BOTTOM_LEFT_CORNER | BOTTOM_RIGHT_CORNER;
        const LEFT_SIDE: u8 = BOTTOM_LEFT_CORNER | TOP_LEFT_CORNER;
        const TOP_SIDE: u8 = TOP_LEFT_CORNER | TOP_RIGHT_CORNER;
        const RIGHT_SIDE: u8 = BOTTOM_RIGHT_CORNER | TOP_RIGHT_CORNER;
        const CROSS_CORNER: u8 = BOTTOM_SIDE | TOP_SIDE;

        let mut points = HashMap::new();

        for rectangle in rectangles {
            let [left, bottom, right, top] = rectangle.as_slice().try_into().unwrap();

            for (point, corner) in [
                ((left, bottom), (BOTTOM_LEFT_CORNER)),
                ((left, top), (TOP_LEFT_CORNER)),
                ((right, bottom), (BOTTOM_RIGHT_CORNER)),
                ((right, top), (TOP_RIGHT_CORNER)),
            ] {
                match points.entry(point) {
                    Entry::Occupied(entry) => {
                        if entry.get() & corner == 0 {
                            *entry.into_mut() |= corner;
                        } else {
                            return false;
                        }
                    }
                    Entry::Vacant(entry) => {
                        entry.insert(corner);
                    }
                }
            }
        }

        let mut corners = 0;

        for &corner in points.values() {
            match corner {
                BOTTOM_LEFT_CORNER | BOTTOM_RIGHT_CORNER | TOP_LEFT_CORNER | TOP_RIGHT_CORNER
                    if corners & corner == 0 =>
                {
                    corners |= corner;
                }
                BOTTOM_SIDE | LEFT_SIDE | TOP_SIDE | RIGHT_SIDE | CROSS_CORNER => {}
                _ => return false,
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #391](https://leetcode.cn/problems/perfect-rectangle/description/) · [LeetCode #391](https://leetcode.com/problems/perfect-rectangle/description/)。
