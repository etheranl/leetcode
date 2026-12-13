# [149. 直线上最多的点数 (Max Points on a Line)](https://leetcode.cn/problems/max-points-on-a-line/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`哈希表`、`数学`、`最大公约数`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/max-points-on-a-line/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-points-on-a-line/description/) | 源码：[JavaScript](./149%20Max%20Points%20on%20a%20Line.js) · [Go](./149%20Max%20Points%20on%20a%20Line.go) · [Rust](./149%20Max%20Points%20on%20a%20Line.rs)

## 题目描述

<p>给你一个数组 <code>points</code> ，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示 <strong>X-Y</strong> 平面上的一个点。求最多有多少个点在同一条直线上。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/plane1.jpg" style="width: 300px; height: 294px;" />
<pre>
<strong>输入：</strong>points = [[1,1],[2,2],[3,3]]
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/plane2.jpg" style="width: 300px; height: 294px;" />
<pre>
<strong>输入：</strong>points = [[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]
<strong>输出：</strong>4
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= points.length <= 300</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-10<sup>4</sup> <= x<sub>i</sub>, y<sub>i</sub> <= 10<sup>4</sup></code></li>
	<li><code>points</code> 中的所有点 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 求共线点的最大个数。点互不相同， $n$ 较小，枚举两点确定直线再扫其余点是否共线，用叉积避免除法，时间 $O(n^3)$ 可以过。

我们可以枚举任意两个点 $(x_1, y_1), (x_2, y_2)$，把这两个点连成一条直线，那么此时这条直线上的点的个数就是 2，接下来我们再枚举其他点 $(x_3, y_3)$，判断它们是否在同一条直线上，如果在，那么直线上的点的个数就加 1，如果不在，那么直线上的点的个数不变。找出所有直线上的点的个数的最大值，即为答案。

时间复杂度 $O(n^3)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Maximum number of collinear points. Points are distinct and $n$ is small. Enumerate two points to fix a line, then test the rest with a cross product so we never divide. $O(n^3)$ is acceptable.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维点集 points"]) --> A["固定基准点 i, 初始化斜率哈希表 slopes"]
    A --> B["枚举后续点 j, 计算 dx, dy"]
    B --> C["求 gcd 约分并将斜率键存入 slopes"]
    C --> D["统计同斜率最大点数加 1 更新 best"]
    D --> E{"是否枚举完所有基准点?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回共线最多点数 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[149 Max Points on a Line.js](./149%20Max%20Points%20on%20a%20Line.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-points-on-a-line/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPoints = function (points) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  let best = 1;
  for (let i = 0; i < points.length; i++) {
    const slopes = new Map();
    for (let j = i + 1; j < points.length; j++) {
      let dx = points[j][0] - points[i][0], dy = points[j][1] - points[i][1];
      const g = gcd(Math.abs(dx), Math.abs(dy));
      dx /= g;
      dy /= g;
      if (dx < 0 || (dx === 0 && dy < 0)) {
        dx = -dx;
        dy = -dy;
      }
      const key = dx + ',' + dy;
      const count = (slopes.get(key) || 1) + 1;
      slopes.set(key, count);
      best = Math.max(best, count);
    }
  }
  return best;
};
```

### Go

> 源码：[149 Max Points on a Line.go](./149%20Max%20Points%20on%20a%20Line.go)

```go
// @desc see:https://leetcode.com/problems/max-points-on-a-line/description/

func maxPoints(points [][]int) int {
	n := len(points)
	ans := 1
	for i := 0; i < n; i++ {
		x1, y1 := points[i][0], points[i][1]
		for j := i + 1; j < n; j++ {
			x2, y2 := points[j][0], points[j][1]
			cnt := 2
			for k := j + 1; k < n; k++ {
				x3, y3 := points[k][0], points[k][1]
				a := (y2 - y1) * (x3 - x1)
				b := (y3 - y1) * (x2 - x1)
				if a == b {
					cnt++
				}
			}
			if ans < cnt {
				ans = cnt
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[149 Max Points on a Line.rs](./149%20Max%20Points%20on%20a%20Line.rs)

```rust
// @desc see:https://leetcode.com/problems/max-points-on-a-line/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    fn gcd(mut x: i32, mut y: i32) -> i32 {
        while y != 0 {
            let next_y = x % y;

            x = y;
            y = next_y;
        }

        x
    }

    fn get_line_key([x_1, y_1]: [i32; 2], [x_2, y_2]: [i32; 2]) -> (i32, i32) {
        let d_x = x_2 - x_1;
        let d_y = y_2 - y_1;
        let g = Self::gcd(d_x, d_y);
        let r_x = d_x / g;
        let r_y = d_y / g;

        if r_x < 0 { (-r_x, -r_y) } else { (r_x, r_y) }
    }

    pub fn max_points(points: Vec<Vec<i32>>) -> i32 {
        let mut result = 0;
        let mut counts = HashMap::new();

        for (i, point_1) in points.iter().map(|p| p.as_slice().try_into().unwrap()).enumerate() {
            for point_2 in points[i + 1..].iter().map(|p| p.as_slice().try_into().unwrap()) {
                match counts.entry(Self::get_line_key(point_1, point_2)) {
                    Entry::Occupied(entry) => *entry.into_mut() += 1,
                    Entry::Vacant(entry) => {
                        entry.insert(1);
                    }
                }
            }

            result = result.max(1 + counts.drain().map(|(_, v)| v).max().unwrap_or(0));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #149](https://leetcode.cn/problems/max-points-on-a-line/description/) · [LeetCode #149](https://leetcode.com/problems/max-points-on-a-line/description/)。
