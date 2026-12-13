# [1453. 圆形靶内的最大飞镖数量 (Maximum Number of Darts Inside of a Circular Dartboard)](https://leetcode.cn/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/description/) | 源码：[JavaScript](./1453%20Maximum%20Number%20of%20Darts%20Inside%20of%20a%20Circular%20Dartboard.js) · [Go](./1453%20Maximum%20Number%20of%20Darts%20Inside%20of%20a%20Circular%20Dartboard.go) · [Rust](./1453%20Maximum%20Number%20of%20Darts%20Inside%20of%20a%20Circular%20Dartboard.rs)

## 题目描述

<p>Alice 向一面非常大的墙上掷出 <code>n</code> 支飞镖。给你一个数组 <code>darts</code> ，其中 <code>darts[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示 Alice 掷出的第 <code>i</code> 支飞镖落在墙上的位置。</p>

<p>Bob 知道墙上所有 <code>n</code> 支飞镖的位置。他想要往墙上放置一个半径为 <code>r</code> 的圆形靶。使 Alice 掷出的飞镖尽可能多地落在靶上。</p>

<p>给你整数 <code>r</code> ，请返回能够落在 <strong>任意</strong> 半径为 <code>r</code> 的圆形靶内或靶上的最大飞镖数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>
<img alt="" src="./images/sample_1_1806.png" style="width: 248px; height: 211px;" />
<pre>
<strong>输入：</strong>darts = [[-2,0],[2,0],[0,2],[0,-2]], r = 2
<strong>输出：</strong>4
<strong>解释：</strong>如果圆形靶的圆心为 (0,0) ，半径为 2 ，所有的飞镖都落在靶上，此时落在靶上的飞镖数最大，值为 4 。
</pre>

<p><strong class="example">示例 2 ：</strong></p>
<img alt="" src="./images/sample_2_1806.png" style="width: 306px; height: 244px;" />
<pre>
<strong>输入：</strong>darts = [[-3,0],[3,0],[2,6],[5,4],[0,9],[7,8]], r = 5
<strong>输出：</strong>5
<strong>解释：</strong>如果圆形靶的圆心为 (0,4) ，半径为 5 ，则除了 (7,8) 之外的飞镖都落在靶上，此时落在靶上的飞镖数最大，值为 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= darts.length &lt;= 100</code></li>
	<li><code>darts[i].length == 2</code></li>
	<li><code>-10<sup>4</sup> &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li><code>darts</code> 中的元素互不相同</li>
	<li><code>1 &lt;= r &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n\le 100$，覆盖最多点的半径为 $r$ 的圆，其最优位置往往使至少两点落在圆周上。枚举点对，若距离不超过 $2r$，可求出两个候选圆心，再数有多少点落入圆内。
>
> 单点答案至少为 $1$。浮点比较时对半径加微小误差以免边界漏计。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 100$. A maximum covering disk of radius $r$ can be assumed to pass through two points. For each pair at distance $\le 2r$, compute the two candidate centers and count covered darts.
>
> A single dart already gives $1$. Compare distances against $r$ with a small epsilon so boundary points are kept.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入飞镖坐标 darts 与半径 r"]) --> A["初始化最大飞镖数 ans = 1"]
    A --> B["双重循环枚举任意两点对 (i, j)"]
    B --> C{"两点距离 ≤ 2r?"}
    C -->|"否"| D["无法同圆覆盖，跳过该点对"]
    C -->|"是"| E["几何计算经过两点的至多两个候选圆心"]
    E --> F["统计落入圆内（d² ≤ r² + eps）点数并更新 ans"]
    D --> G{"是否枚举完所有点对?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1453 Maximum Number of Darts Inside of a Circular Dartboard.js](./1453%20Maximum%20Number%20of%20Darts%20Inside%20of%20a%20Circular%20Dartboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/description/
 */

/**
 * @param {number[][]} darts
 * @param {number} r
 * @return {number}
 */
var numPoints = function(darts, r) {
  let maxDarts = 1;
  const n = darts.length;
  const radiusSquared = r * r;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const dx = darts[j][0] - darts[i][0];
      const dy = darts[j][1] - darts[i][1];
      const distSquared = dx * dx + dy * dy;

      if (distSquared > 4 * radiusSquared + 1e-8) continue;

      const midX = (darts[i][0] + darts[j][0]) / 2;
      const midY = (darts[i][1] + darts[j][1]) / 2;

      if (distSquared < 1e-8) continue;

      const dist = Math.sqrt(distSquared) / 2;
      const height = Math.sqrt(radiusSquared - dist * dist);

      let perpX = -dy;
      let perpY = dx;
      const norm = Math.sqrt(perpX * perpX + perpY * perpY);
      perpX /= norm;
      perpY /= norm;

      const count1 = countDartsInCircle(darts, midX + height * perpX, midY + height * perpY, r);
      const count2 = countDartsInCircle(darts, midX - height * perpX, midY - height * perpY, r);

      maxDarts = Math.max(maxDarts, count1, count2);
    }
  }

  return maxDarts;

  function countDartsInCircle(darts, centerX, centerY, r) {
    let count = 0;
    const radiusSquared = r * r;

    for (const dart of darts) {
      const dx = dart[0] - centerX;
      const dy = dart[1] - centerY;
      if (dx * dx + dy * dy <= radiusSquared + 1e-8) {
        count++;
      }
    }

    return count;
  }
};
```

### Go

> 源码：[1453 Maximum Number of Darts Inside of a Circular Dartboard.go](./1453%20Maximum%20Number%20of%20Darts%20Inside%20of%20a%20Circular%20Dartboard.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/description/

func numPoints(darts [][]int, r int) int {
	n := len(darts)
	maxDarts := 1
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			for _, c := range possibleCenters(darts[i][0], darts[i][1], darts[j][0], darts[j][1], r) {
				maxDarts = max(maxDarts, countDarts(c[0], c[1], darts, r))
			}
		}
	}
	return maxDarts
}

func possibleCenters(x1, y1, x2, y2, r int) [][2]float64 {
	dx := float64(x2 - x1)
	dy := float64(y2 - y1)
	d := math.Sqrt(dx*dx + dy*dy)
	if d > 2*float64(r) {
		return nil
	}
	midX := float64(x1+x2) / 2
	midY := float64(y1+y2) / 2
	distToCenter := math.Sqrt(float64(r*r) - (d/2)*(d/2))
	offsetX := distToCenter * dy / d
	offsetY := distToCenter * -dx / d
	return [][2]float64{{midX + offsetX, midY + offsetY}, {midX - offsetX, midY - offsetY}}
}

func countDarts(x, y float64, darts [][]int, r int) (count int) {
	for _, dart := range darts {
		if math.Hypot(float64(dart[0])-x, float64(dart[1])-y) <= float64(r)+1e-7 {
			count++
		}
	}
	return
}
```

### Rust

> 源码：[1453 Maximum Number of Darts Inside of a Circular Dartboard.rs](./1453%20Maximum%20Number%20of%20Darts%20Inside%20of%20a%20Circular%20Dartboard.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/description/

impl Solution {
    pub fn num_points(darts: Vec<Vec<i32>>, r: i32) -> i32 {
        let darts = darts
            .into_iter()
            .map(|dart| <(_, _)>::from(<[_; 2]>::try_from(dart).ok().unwrap()))
            .collect::<Box<_>>();

        let darts = darts.as_ref();
        let max_distance_squared = r * r * 4;
        let mut angles = Vec::new();
        let mut result = 0;

        for center in darts {
            let mut count = 0;

            // Collect points that is reachable from `center`.

            for point in darts {
                let x_diff = point.0 - center.0;
                let y_diff = point.1 - center.1;
                let distance_squared = x_diff * x_diff + y_diff * y_diff;

                if distance_squared == 0 {
                    count += 1;
                } else if distance_squared <= max_distance_squared {
                    let base = f64::from(y_diff).atan2(f64::from(x_diff));

                    let delta = (f64::from(distance_squared) / f64::from(max_distance_squared))
                        .sqrt()
                        .acos();

                    angles.push((base - delta, false));
                    angles.push((base + delta, true));
                }
            }

            // Angular sweep.

            angles.sort_unstable_by(|lhs, rhs| lhs.0.partial_cmp(&rhs.0).unwrap().then_with(|| lhs.1.cmp(&rhs.1)));

            result = result.max(count);

            for &(_, is_exit) in &angles {
                count += 1 - i32::from(is_exit) * 2;
                result = result.max(count);
            }

            angles.clear();
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1453](https://leetcode.cn/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/description/) · [LeetCode #1453](https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/description/)。
