# [3382. 用点构造面积最大的矩形 II (Maximum Area Rectangle With Point Constraints II)](https://leetcode.cn/problems/maximum-area-rectangle-with-point-constraints-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`几何`、`数组`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-area-rectangle-with-point-constraints-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/description/) | 源码：[JavaScript](./3382%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20II.js) · [Go](./3382%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20II.go) · [Rust](./3382%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20II.rs)

## 题目描述

<p>在无限平面上有 n 个点。给定两个整数数组 <code>xCoord</code> 和 <code>yCoord</code>，其中 <code>(xCoord[i], yCoord[i])</code> 表示第 <code>i</code> 个点的坐标。</p>

<p>你的任务是找出满足以下条件的矩形可能的&nbsp;<strong>最大&nbsp;</strong>面积：</p>

<ul>
	<li>矩形的四个顶点必须是数组中的&nbsp;<strong>四个&nbsp;</strong>点。</li>
	<li>矩形的内部或边界上&nbsp;<strong>不能&nbsp;</strong>包含任何其他点。</li>
	<li>矩形的边与坐标轴&nbsp;<strong>平行&nbsp;</strong>。</li>
</ul>

<p>返回可以获得的&nbsp;<strong>最大面积&nbsp;</strong>，如果无法形成这样的矩形，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">xCoord = [1,1,3,3], yCoord = [1,3,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><strong class="example"><img alt="示例 1 图示" src="./images/example1.png" style="width: 229px; height: 228px;" /></strong></p>

<p>我们可以用这 4 个点作为顶点构成一个矩形，并且矩形内部或边界上没有其他点。因此，最大面积为 4 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">xCoord = [1,1,3,3,2], yCoord = [1,3,1,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p><strong class="example"><img alt="示例 2 图示" src="./images/example2.png" style="width: 229px; height: 228px;" /></strong></p>

<p>唯一一组可能构成矩形的点为 <code>[1,1], [1,3], [3,1]</code> 和 <code>[3,3]</code>，但点 <code>[2,2]</code> 总是位于矩形内部。因此，返回 -1 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">xCoord = [1,1,3,3,1,3], yCoord = [1,3,1,3,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><strong class="example"><img alt="示例 3 图示" src="./images/example3.png" style="width: 229px; height: 228px;" /></strong></p>

<p>点 <code>[1,3], [1,2], [3,2], [3,3]</code>&nbsp;可以构成面积最大的矩形，面积为 2。此外，点 <code>[1,1], [1,2], [3,1], [3,2]</code> 也可以构成一个符合题目要求的矩形，面积相同。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= xCoord.length == yCoord.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>0 &lt;= xCoord[i], yCoord[i]&nbsp;&lt;= 8 * 10<sup>7</sup></code></li>
	<li>给定的所有点都是 <strong>唯一</strong> 的。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 题意与 I 相同，但 $n \le 2 \times 10^5$，不能再枚举对角。合法矩形的上下两边上必须各有且仅有一对左右端点，内部无点。
>
> 按 $x$ 扫描，用有序结构维护同一 $y$ 上最近的左邻，并查询矩形内部是否为空（树状数组 / 线段树）。
>
> 对每个候选底边更新最大面积；若没有任何空矩形则返回 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The rule matches part I, but $n \le 2 \times 10^5$, so opposite corners cannot be enumerated. A valid rectangle has exactly one left and right point on each horizontal side and nothing inside.
>
> Sweep by $x$, keep the previous point of each $y$, and query emptiness of the candidate box with a Fenwick tree or segment tree.
>
> Each empty candidate updates the maximum area; if none exist, return $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入坐标点 xCoord, yCoord"]) --> A["离散化 y 坐标并将点按 (x, y) 升序排列"]
    A --> B["建树状数组统计扫描线左侧已出现点数"]
    B --> C["同 x 下取纵向相邻点对 (y1, y2) 为右边"]
    C --> D{"两 y 此前横坐标相同且内部点数为 0?"}
    D -->|"是"| E["计算矩形面积并更新最大答案"]
    D -->|"否"| F["更新各 y 最近横坐标与树状数组计数"]
    E --> F
    F --> Z(["返回最大面积或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3382 Maximum Area Rectangle With Point Constraints II.js](./3382%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/description/
 */

/**
 * @param {number[]} xCoord
 * @param {number[]} yCoord
 * @return {number}
 */
var maxRectangleArea = function(xCoord, yCoord) {
  const n = xCoord.length;
  const order = new Array(n);
  for (let i = 0; i < n; i++) order[i] = i;
  order.sort((a, b) => (xCoord[a] !== xCoord[b] ? xCoord[a] - xCoord[b] : yCoord[a] - yCoord[b]));

  const sortedY = yCoord.slice().sort((a, b) => a - b);
  const yToIdx = new Map();
  let m = 0;
  for (let i = 0; i < n; i++) {
    if (i === 0 || sortedY[i] !== sortedY[i - 1]) {
      yToIdx.set(sortedY[i], ++m);
    }
  }

  const bit = new Int32Array(m + 1);
  function bitAdd(i, val) {
    while (i <= m) {
      bit[i] += val;
      i += i & -i;
    }
  }
  function bitQuery(i) {
    let s = 0;
    while (i > 0) {
      s += bit[i];
      i -= i & -i;
    }
    return s;
  }

  const stride = m + 1;
  const lastCnt = new Map();
  const lastX = new Map();

  let res = -1;
  let prevX = -1;
  let prevY = -1;
  let prevYIdx = 0;

  for (let k = 0; k < n; k++) {
    const idx = order[k];
    const x = xCoord[idx];
    const y = yCoord[idx];
    const yIdx = yToIdx.get(y);
    bitAdd(yIdx, 1);

    if (k > 0 && x === prevX) {
      const curr = bitQuery(yIdx) - bitQuery(prevYIdx - 1);
      const key = prevYIdx * stride + yIdx;
      const pc = lastCnt.get(key);
      if (pc !== undefined && pc === curr - 2) {
        const area = (x - lastX.get(key)) * (y - prevY);
        if (area > res) res = area;
      }
      lastCnt.set(key, curr);
      lastX.set(key, x);
    }
    prevX = x;
    prevY = y;
    prevYIdx = yIdx;
  }
  return res;
};
```

### Go

> 源码：[3382 Maximum Area Rectangle With Point Constraints II.go](./3382%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/description/

import "sort"

func maxRectangleArea(xCoord []int, yCoord []int) int64 {
	n := len(xCoord)
	order := make([]int, n)
	for i := 0; i < n; i++ {
		order[i] = i
	}
	sort.Slice(order, func(i, j int) bool {
		a, b := order[i], order[j]
		if xCoord[a] != xCoord[b] {
			return xCoord[a] < xCoord[b]
		}
		return yCoord[a] < yCoord[b]
	})

	sortedY := make([]int, n)
	copy(sortedY, yCoord)
	sort.Ints(sortedY)
	yToIdx := make(map[int]int)
	m := 0
	for i := 0; i < n; i++ {
		if i == 0 || sortedY[i] != sortedY[i-1] {
			m++
			yToIdx[sortedY[i]] = m
		}
	}

	bit := make([]int, m+1)
	bitAdd := func(i, val int) {
		for i <= m {
			bit[i] += val
			i += i & -i
		}
	}
	bitQuery := func(i int) int {
		s := 0
		for i > 0 {
			s += bit[i]
			i -= i & -i
		}
		return s
	}

	type yPair struct {
		y1, y2 int
	}
	lastCnt := make(map[yPair]int)
	lastX := make(map[yPair]int)

	var res int64 = -1
	prevX := -1
	prevY := -1
	prevYIdx := 0

	for k := 0; k < n; k++ {
		idx := order[k]
		x := xCoord[idx]
		y := yCoord[idx]
		yIdx := yToIdx[y]
		bitAdd(yIdx, 1)

		if k > 0 && x == prevX {
			curr := bitQuery(yIdx) - bitQuery(prevYIdx-1)
			key := yPair{prevYIdx, yIdx}
			if pc, ok := lastCnt[key]; ok && pc == curr-2 {
				area := int64(x-lastX[key]) * int64(y-prevY)
				if area > res {
					res = area
				}
			}
			lastCnt[key] = curr
			lastX[key] = x
		}
		prevX = x
		prevY = y
		prevYIdx = yIdx
	}
	return res
}
```

### Rust

> 源码：[3382 Maximum Area Rectangle With Point Constraints II.rs](./3382%20Maximum%20Area%20Rectangle%20With%20Point%20Constraints%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_rectangle_area(x_coord: Vec<i32>, y_coord: Vec<i32>) -> i64 {
        let n = x_coord.len();
        let mut order: Vec<usize> = (0..n).collect();
        order.sort_unstable_by(|&a, &b| {
            x_coord[a].cmp(&x_coord[b]).then_with(|| y_coord[a].cmp(&y_coord[b]))
        });

        let mut sorted_y = y_coord.clone();
        sorted_y.sort_unstable();
        sorted_y.dedup();
        let m = sorted_y.len();

        let mut bit = vec![0i32; m + 1];
        let bit_add = |bit: &mut [i32], mut i: usize, val: i32| {
            while i <= m {
                bit[i] += val;
                i += i & i.wrapping_neg();
            }
        };
        let bit_query = |bit: &[i32], mut i: usize| -> i32 {
            let mut s = 0;
            while i > 0 {
                s += bit[i];
                i -= i & i.wrapping_neg();
            }
            s
        };

        let mut last: HashMap<(usize, usize), (i32, i32)> = HashMap::new();
        let mut res = -1i64;
        let mut prev_x = 0;
        let mut prev_y = 0;
        let mut prev_y_idx = 0usize;

        for (k, &idx) in order.iter().enumerate() {
            let x = x_coord[idx];
            let y = y_coord[idx];
            let y_idx = sorted_y.binary_search(&y).unwrap() + 1;
            bit_add(&mut bit, y_idx, 1);

            if k > 0 && x == prev_x {
                let curr = bit_query(&bit, y_idx) - bit_query(&bit, prev_y_idx - 1);
                if let Some(&(pc, lx)) = last.get(&(prev_y_idx, y_idx)) {
                    if pc == curr - 2 {
                        let area = (x - lx) as i64 * (y - prev_y) as i64;
                        res = res.max(area);
                    }
                }
                last.insert((prev_y_idx, y_idx), (curr, x));
            }
            prev_x = x;
            prev_y = y;
            prev_y_idx = y_idx;
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3382](https://leetcode.cn/problems/maximum-area-rectangle-with-point-constraints-ii/description/) · [LeetCode #3382](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/description/)。
