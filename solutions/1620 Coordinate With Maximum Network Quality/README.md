# [1620. 网络信号最好的坐标 (Coordinate With Maximum Network Quality)](https://leetcode.cn/problems/coordinate-with-maximum-network-quality/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/coordinate-with-maximum-network-quality/description/) · [LeetCode 英文题面](https://leetcode.com/problems/coordinate-with-maximum-network-quality/description/) | 源码：[JavaScript](./1620%20Coordinate%20With%20Maximum%20Network%20Quality.js) · [Go](./1620%20Coordinate%20With%20Maximum%20Network%20Quality.go) · [Rust](./1620%20Coordinate%20With%20Maximum%20Network%20Quality.rs)

## 题目描述

<p>给你一个数组 <code>towers</code>&nbsp;和一个整数 <code>radius</code> 。</p>

<p>数组&nbsp; <code>towers</code>&nbsp; 中包含一些网络信号塔，其中&nbsp;<code>towers[i] = [x<sub>i</sub>, y<sub>i</sub>, q<sub>i</sub>]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个网络信号塔的坐标是&nbsp;<code>(x<sub>i</sub>, y<sub>i</sub>)</code>&nbsp;且信号强度参数为&nbsp;<code>q<sub>i</sub></code><sub>&nbsp;</sub>。所有坐标都是在&nbsp; X-Y 坐标系内的&nbsp;<strong>整数</strong>&nbsp;坐标。两个坐标之间的距离用 <strong>欧几里得距离</strong>&nbsp;计算。</p>

<p>整数&nbsp;<code>radius</code>&nbsp;表示一个塔 <strong>能到达&nbsp;</strong>的 <strong>最远距离</strong>&nbsp;。如果一个坐标跟塔的距离在 <code>radius</code>&nbsp;以内，那么该塔的信号可以到达该坐标。在这个范围以外信号会很微弱，所以 <code>radius</code>&nbsp;以外的距离该塔是 <strong>不能到达的</strong>&nbsp;。</p>

<p>如果第 <code>i</code>&nbsp;个塔能到达 <code>(x, y)</code>&nbsp;，那么该塔在此处的信号为&nbsp;<code>⌊q<sub>i</sub> / (1 + d)⌋</code>&nbsp;，其中&nbsp;<code>d</code>&nbsp;是塔跟此坐标的距离。一个坐标的 <b>信号强度</b> 是所有 <strong>能到达&nbsp;</strong>该坐标的塔的信号强度之和。</p>

<p>请你返回数组 <code>[c<sub>x</sub>, c<sub>y</sub>]</code> ，表示 <strong>信号强度</strong> 最大的 <strong>整数</strong> 坐标点&nbsp;<code>(c<sub>x</sub>, c<sub>y</sub>)</code> 。如果有多个坐标网络信号一样大，请你返回字典序最小的 <strong>非负</strong> 坐标。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>坐标&nbsp;<code>(x1, y1)</code>&nbsp;字典序比另一个坐标&nbsp;<code>(x2, y2)</code> 小，需满足以下条件之一：
    <ul>
    	<li>要么&nbsp;<code>x1 &lt; x2</code>&nbsp;，</li>
    	<li>要么&nbsp;<code>x1 == x2</code> 且&nbsp;<code>y1 &lt; y2</code>&nbsp;。</li>
    </ul>
    </li>
    <li><code>⌊val⌋</code>&nbsp;表示小于等于&nbsp;<code>val</code>&nbsp;的最大整数（向下取整函数）。</li>

</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/untitled-diagram.png" style="width: 176px; height: 176px;" />
<pre>
<b>输入：</b>towers = [[1,2,5],[2,1,7],[3,1,9]], radius = 2
<b>输出：</b>[2,1]
<strong>解释：</strong>
坐标 (2, 1) 信号强度之和为 13
- 塔 (2, 1) 强度参数为 7 ，在该点强度为 ⌊7 / (1 + sqrt(0)⌋ = ⌊7⌋ = 7
- 塔 (1, 2) 强度参数为 5 ，在该点强度为 ⌊5 / (1 + sqrt(2)⌋ = ⌊2.07⌋ = 2
- 塔 (3, 1) 强度参数为 9 ，在该点强度为 ⌊9 / (1 + sqrt(1)⌋ = ⌊4.5⌋ = 4
没有别的坐标有更大的信号强度。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>towers = [[23,11,21]], radius = 9
<b>输出：</b>[23,11]
<strong>解释：</strong>由于仅存在一座信号塔，所以塔的位置信号强度最大。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>towers = [[1,2,13],[2,1,7],[0,1,9]], radius = 2
<b>输出：</b>[1,2]
<strong>解释：</strong>坐标 (1, 2) 的信号强度最大。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= towers.length &lt;= 50</code></li>
	<li><code>towers[i].length == 3</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>, q<sub>i</sub> &lt;= 50</code></li>
	<li><code>1 &lt;= radius &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 塔数不超过 $50$，坐标与半径均在 $[0,50]$，候选接收点只有 $51 \times 51$ 个，三重循环计算信号强度完全可行。
>
> 信号公式对距离超出半径的塔贡献为零，否则为 $\lfloor q/(1+d) \rfloor$。
>
> 枚举每个整点累加各塔贡献，记录强度最大且字典序最小的坐标；初值 $(0,0)$ 保证全零时的题定答案。

由于坐标点的范围是 $[0,.. 50]$，因此我们可以直接暴力枚举所有的坐标点 $(i, j)$，计算每个坐标点的信号强度，然后找出信号强度最大的坐标点。

时间复杂度 $O(n \times C^2)$。其中 $n$ 是信号塔的数量，而 $C$ 是坐标点的范围大小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> At most $50$ towers and coordinates in $[0,50]$ leave only $51 \times 51$ candidate points, so a triple loop over quality is fine.
>
> A tower contributes $0$ beyond $\textit{radius}$ and otherwise $\lfloor q/(1+d) \rfloor$.
>
> Sum every tower at each integer point and keep the highest quality, breaking ties by lexicographic order. Starting from $(0,0)$ matches the required answer when every quality is zero.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入信号塔 towers 与半径 radius"]) --> A["遍历平面整点 x, y ∈ [0, 50]"]
    A --> B["计算该点到各塔距离 d"]
    B --> C{"d ≤ radius?"}
    C -->|"是"| D["累加信号强度 floor(q / (1 + d))"]
    C -->|"否"| E["该塔贡献为 0"]
    D --> F["若总强度严格大于 maxQ 则更新最佳坐标"]
    E --> F
    F --> Z(["遍历结束返回字典序最小最佳坐标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1620 Coordinate With Maximum Network Quality.js](./1620%20Coordinate%20With%20Maximum%20Network%20Quality.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/coordinate-with-maximum-network-quality/description/
 */

/**
 * @param {number[][]} towers
 * @param {number} radius
 * @return {number[]}
 */
var bestCoordinate = function(towers, radius) {
  let maxQuality = 0;
  let optimalCoord = [0, 0];

  for (let x = 0; x <= 50; x++) {
    for (let y = 0; y <= 50; y++) {
      let currentQuality = 0;

      for (const [towerX, towerY, quality] of towers) {
        const distance = calculateDistance(x, y, towerX, towerY);
        if (distance <= radius) {
          currentQuality += Math.floor(quality / (1 + distance));
        }
      }

      if (currentQuality > maxQuality) {
        maxQuality = currentQuality;
        optimalCoord = [x, y];
      } else if (currentQuality === maxQuality && currentQuality > 0) {
        if (x < optimalCoord[0] || (x === optimalCoord[0] && y < optimalCoord[1])) {
          optimalCoord = [x, y];
        }
      }
    }
  }

  return optimalCoord;

  function calculateDistance(x1, y1, x2, y2) {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
  }
};
```

### Go

> 源码：[1620 Coordinate With Maximum Network Quality.go](./1620%20Coordinate%20With%20Maximum%20Network%20Quality.go)

```go
// @desc see:https://leetcode.com/problems/coordinate-with-maximum-network-quality/description/

func bestCoordinate(towers [][]int, radius int) []int {
	ans := []int{0, 0}
	mx := 0
	for i := 0; i < 51; i++ {
		for j := 0; j < 51; j++ {
			t := 0
			for _, e := range towers {
				d := math.Sqrt(float64((i-e[0])*(i-e[0]) + (j-e[1])*(j-e[1])))
				if d <= float64(radius) {
					t += int(float64(e[2]) / (1 + d))
				}
			}
			if mx < t {
				mx = t
				ans = []int{i, j}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1620 Coordinate With Maximum Network Quality.rs](./1620%20Coordinate%20With%20Maximum%20Network%20Quality.rs)

```rust
// @desc see:https://leetcode.com/problems/coordinate-with-maximum-network-quality/description/

impl Solution {
    pub fn best_coordinate(towers: Vec<Vec<i32>>, radius: i32) -> Vec<i32> {
        const N: usize = 51;

        let radius = radius as u16;
        let radius_squared = radius * radius;

        #[expect(clippy::large_stack_arrays, reason = "by-design")]
        let mut multipliers = [0_f64; N * N];

        let radius_plus_1 = radius + 1;

        for x in 0..radius_plus_1 {
            let x_squared = x * x;

            for y in x..radius_plus_1 {
                if x_squared + y * y <= radius_squared {
                    multipliers[usize::from(radius_plus_1) * usize::from(x) + usize::from(y)] =
                        1.0 / (1.0 + f64::from(x).hypot(f64::from(y)));
                }
            }
        }

        let mut quality_map = [0_u8; N * N];
        let mut min_x = u16::MAX;
        let mut max_x = 0;
        let mut min_y = u16::MAX;
        let mut max_y = 0;

        for tower in towers {
            let [x, y, q] = tower.try_into().ok().unwrap();
            let x = x as u16;
            let y = y as u16;
            let q = f64::from(q);

            min_x = min_x.min(x);
            max_x = max_x.max(x);
            min_y = min_y.min(y);
            max_y = max_y.max(y);

            for x_2 in x.saturating_sub(radius)..(x + radius_plus_1).min(N as _) {
                let dx = x_2.abs_diff(x);

                for y_2 in y.saturating_sub(radius)..(y + radius_plus_1).min(N as _) {
                    let dy = y_2.abs_diff(y);
                    let (dx, dy) = if dy < dx { (dy, dx) } else { (dx, dy) };

                    quality_map[N * usize::from(x_2) + usize::from(y_2)] +=
                        (q * multipliers[usize::from(radius_plus_1) * usize::from(dx) + usize::from(dy)]) as u8;
                }
            }
        }

        let mut max_quality = 0;
        let mut result = [0, 0];

        for (x, row) in quality_map
            .as_chunks::<N>()
            .0
            .iter()
            .enumerate()
            .take(usize::from(max_x) + 1)
            .skip(usize::from(min_x))
        {
            for (y, &quality) in row
                .iter()
                .enumerate()
                .take(usize::from(max_y) + 1)
                .skip(usize::from(min_y))
            {
                if quality > max_quality {
                    max_quality = quality;

                    result = [x as _, y as _];
                }
            }
        }

        Vec::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1620](https://leetcode.cn/problems/coordinate-with-maximum-network-quality/description/) · [LeetCode #1620](https://leetcode.com/problems/coordinate-with-maximum-network-quality/description/)。
