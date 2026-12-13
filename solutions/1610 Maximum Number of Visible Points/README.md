# [1610. 可见点的最大数目 (Maximum Number of Visible Points)](https://leetcode.cn/problems/maximum-number-of-visible-points/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-visible-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-visible-points/description/) | 源码：[JavaScript](./1610%20Maximum%20Number%20of%20Visible%20Points.js) · [Go](./1610%20Maximum%20Number%20of%20Visible%20Points.go) · [Rust](./1610%20Maximum%20Number%20of%20Visible%20Points.rs)

## 题目描述

<p>给你一个点数组 <code>points</code> 和一个表示角度的整数 <code>angle</code> ，你的位置是 <code>location</code> ，其中 <code>location = [pos<sub>x</sub>, pos<sub>y</sub>]</code> 且 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 都表示 X-Y 平面上的整数坐标。</p>

<p>最开始，你面向东方进行观测。你 <strong>不能</strong> 进行移动改变位置，但可以通过 <strong>自转</strong> 调整观测角度。换句话说，<code>pos<sub>x</sub></code> 和 <code>pos<sub>y</sub></code> 不能改变。你的视野范围的角度用 <code>angle</code> 表示， 这决定了你观测任意方向时可以多宽。设 <code>d</code> 为你逆时针自转旋转的度数，那么你的视野就是角度范围 <code>[d - angle/2, d + angle/2]</code> 所指示的那片区域。</p>

<video autoplay="" controls="" height="360" muted="" style="max-width:100%;height:auto;" width="750"><source src="./images/angle.mp4" type="video/mp4" />Your browser does not support the video tag or this video format.</video>

<p>对于每个点，如果由该点、你的位置以及从你的位置直接向东的方向形成的角度 <strong>位于你的视野中</strong> ，那么你就可以看到它。</p>

<p>同一个坐标上可以有多个点。你所在的位置也可能存在一些点，但不管你的怎么旋转，总是可以看到这些点。同时，点不会阻碍你看到其他点。</p>

<p>返回你能看到的点的最大数目。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/89a07e9b-00ab-4967-976a-c723b2aa8656.png" style="height: 300px; width: 400px;" /></p>

<pre>
<strong>输入：</strong>points = [[2,1],[2,2],[3,3]], angle = 90, location = [1,1]
<strong>输出：</strong>3
<strong>解释：</strong>阴影区域代表你的视野。在你的视野中，所有的点都清晰可见，尽管 [2,2] 和 [3,3]在同一条直线上，你仍然可以看到 [3,3] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[2,1],[2,2],[3,4],[1,1]], angle = 90, location = [1,1]
<strong>输出：</strong>4
<strong>解释：</strong>在你的视野中，所有的点都清晰可见，包括你所在位置的那个点。</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/5010bfd3-86e6-465f-ac64-e9df941d2e49.png" style="height: 348px; width: 690px;" /></p>

<pre>
<strong>输入：</strong>points = [[1,0],[2,1]], angle = 13, location = [1,1]
<strong>输出：</strong>1
<strong>解释：</strong>如图所示，你只能看到两点之一。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= points.length <= 10<sup>5</sup></code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>location.length == 2</code></li>
	<li><code>0 <= angle < 360</code></li>
	<li><code>0 <= pos<sub>x</sub>, pos<sub>y</sub>, x<sub>i</sub>, y<sub>i</sub> <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 视野是以自身为顶点、张角为 $\textit{angle}$ 的扇形，点数可达 $10^5$，枚举每一对极角边界会超时。与位置重合的点对任意朝向均可见，应单独计入。
>
> 将其余点换成相对极角并排序后，可见集合对应长度为 $\textit{angle}$ 的圆周窗口。将序列拼接一份加上 $2\pi$，即可把环形窗口化为线性区间。
>
> 对每个左端点 $v[i]$，用二分查找不超过 $v[i]+\theta$ 的最右位置，窗口点数取最大后再加上重合点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Visibility is a sector of angle $\textit{angle}$. With $10^5$ points, trying every pair of polar endpoints is too slow. Points that coincide with the location are visible for every orientation and should be counted separately.
>
> Convert the rest to polar angles, sort, and treat a visible set as a circular window of width $\textit{angle}$. Duplicating the sequence shifted by $2\pi$ turns the ring into a linear array.
>
> For each left endpoint $v[i]$, binary-search the rightmost angle $\le v[i]+\theta$, take the maximum window size, and add the coincident count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 points、视角 angle 与观测点 location"]) --> A["分离与 location 重合的点计入 originPoints"]
    A --> B["计算其余点相对极角 atan2 并升序排序"]
    B --> C["极角数组追加一份加 2π 展平环形区间"]
    C --> D["双指针/二分枚举左端，求张角 angle 窗口内最大点数 mx"]
    D --> Z(["返回 mx + originPoints"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1610 Maximum Number of Visible Points.js](./1610%20Maximum%20Number%20of%20Visible%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-visible-points/description/
 */

/**
 * @param {number[][]} points
 * @param {number} angle
 * @param {number[]} location
 * @return {number}
 */
var visiblePoints = function(points, angle, location) {
  const angles = [];
  let originPoints = 0;
  const [x0, y0] = location;

  for (const [x, y] of points) {
    if (x === x0 && y === y0) {
      originPoints++;
      continue;
    }
    const radian = Math.atan2(y - y0, x - x0);
    const degree = (radian * 180) / Math.PI;
    angles.push(degree);
    angles.push(degree + 360);
  }

  angles.sort((a, b) => a - b);
  const threshold = angle;
  let maxVisible = 0;
  let left = 0;

  for (let right = 0; right < angles.length; right++) {
    while (angles[right] - angles[left] > threshold) {
      left++;
    }
    maxVisible = Math.max(maxVisible, right - left + 1);
  }

  return maxVisible + originPoints;
};
```

### Go

> 源码：[1610 Maximum Number of Visible Points.go](./1610%20Maximum%20Number%20of%20Visible%20Points.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-visible-points/description/

func visiblePoints(points [][]int, angle int, location []int) int {
	same := 0
	v := []float64{}
	for _, p := range points {
		if p[0] == location[0] && p[1] == location[1] {
			same++
		} else {
			v = append(v, math.Atan2(float64(p[1]-location[1]), float64(p[0]-location[0])))
		}
	}
	sort.Float64s(v)
	for _, deg := range v {
		v = append(v, deg+2*math.Pi)
	}

	mx := 0
	t := float64(angle) * math.Pi / 180
	for i, j := 0, 0; j < len(v); j++ {
		for i < j && v[j]-v[i] > t {
			i++
		}
		mx = max(mx, j-i+1)
	}
	return same + mx
}
```

### Rust

> 源码：[1610 Maximum Number of Visible Points.rs](./1610%20Maximum%20Number%20of%20Visible%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-visible-points/description/

use std::f64::consts;

impl Solution {
    fn parse_point(point: Vec<i32>) -> [i32; 2] {
        point.as_slice().try_into().ok().unwrap()
    }

    fn to_angles(points: Vec<Vec<i32>>, location: Vec<i32>) -> (usize, Vec<f64>) {
        let [center_x, center_y]: [_; 2] = Self::parse_point(location);
        let mut extra = 0;
        let mut result = Vec::with_capacity(points.len() * 2);

        result.extend(points.into_iter().filter_map(|point| {
            let [x, y]: [_; 2] = Self::parse_point(point);

            if x == center_x && y == center_y {
                extra += 1;

                None
            } else {
                Some(f64::from(y - center_y).atan2(f64::from(x - center_x)))
            }
        }));

        result.sort_unstable_by(|lhs, rhs| lhs.partial_cmp(rhs).unwrap());

        result.extend_from_within(..);

        let middle = result.len() / 2;

        for angle in &mut result[middle..] {
            *angle += consts::TAU;
        }

        (extra, result)
    }

    pub fn visible_points(points: Vec<Vec<i32>>, angle: i32, location: Vec<i32>) -> i32 {
        let angle = f64::from(angle).to_radians();
        let (extra, angles) = Self::to_angles(points, location);
        let mut result = 0;
        let mut start = 0;
        let left_half = &angles[..angles.len() / 2];

        'outer: for (i, &x) in (1..).zip(&angles) {
            let min_angle = x - angle;

            loop {
                if let Some(&left_angle) = left_half.get(start) {
                    if left_angle < min_angle {
                        start += 1;
                    } else {
                        break;
                    }
                } else {
                    break 'outer;
                }
            }

            result = result.max(i - start);
        }

        (result + extra) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1610](https://leetcode.cn/problems/maximum-number-of-visible-points/description/) · [LeetCode #1610](https://leetcode.com/problems/maximum-number-of-visible-points/description/)。
