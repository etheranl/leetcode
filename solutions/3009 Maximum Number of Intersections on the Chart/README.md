# [3009. 折线图上的最大交点数量 (Maximum Number of Intersections on the Chart) 🔒](https://leetcode.cn/problems/maximum-number-of-intersections-on-the-chart/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`几何`、`数组`、`哈希表`、`数学`、`排序`、`扫描线`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-intersections-on-the-chart/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/description/) | 源码：[JavaScript](./3009%20Maximum%20Number%20of%20Intersections%20on%20the%20Chart.js) · [Go](./3009%20Maximum%20Number%20of%20Intersections%20on%20the%20Chart.go) · [Rust](./3009%20Maximum%20Number%20of%20Intersections%20on%20the%20Chart.rs)

## 题目描述

<p>有一条由 <code>n</code> 个点连接而成的折线图。给定一个 <strong>下标从 1 开始&nbsp;</strong>的整数数组 <code>y</code>，第&nbsp;<code>k</code>&nbsp;个点的坐标是 <code>(k, y[k])</code>。图中没有水平线，即没有两个相邻的点有相同的 y 坐标。</p>

<p>假设在图中任意画一条无限长的水平线。请返回这条水平线与折线相交的最多交点数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<strong><a href="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3000-3099/3009.Maximum%20Number%20of%20Intersections%20on%20the%20Chart/images/20231208-020549.jpeg"><img alt="" src="./images/20231208-020549.jpeg" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; height: 217px; width: 600px;" /></a></strong>

<pre>
<b>输入：</b>y = [1,2,1,2,1,3,2]
<b>输出：</b>5
<b>解释：</b>如上图所示，水平线 y = 1.5 与折线相交了 5 次（用红叉表示）。水平线 y = 2 与折线相交了 4 次（用红叉表示）。可以证明没有其他水平线可以与折线有超过 5 个点相交。因此，答案是 5。
</pre>

<p><strong class="example">示例 2：</strong></p>
<strong><img alt="" src="./images/20231208-020557.jpeg" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 400px; height: 404px;" /></strong>

<pre>
<b>输入：</b>y = [2,1,3,4,5]
<b>输出：</b>2
<b>解释：</b>如上图所示，水平线 y=1.5 与折线相交了 2 次（用红叉表示）。水平线 y=2 与折线相交了 2 次（用红叉表示）。可以证明没有其他水平线可以与折线有超过 2 个点相交。因此，答案是 2。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= y.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= y[i] &lt;= 10<sup>9</sup></code></li>
	<li>对于范围&nbsp;<code>[1, n - 1]</code> 内的所有&nbsp;<code>i</code>，都有 <code>y[i] != y[i + 1]</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 折线有 $n \le 10^5$ 段，枚举所有段对求交为平方级。需要的是水平线 $y=k+0.5$ 上最多穿过多少段。
>
> 将每段投影到竖直方向上的半开区间后，问题化为区间覆盖的最大重叠。坐标先乘 $2$，并把非端点的端点内缩 $1$，以避免整点处的重复计数。
>
> 用有序表对每个区间做差分数 $+1/-1$，再扫描前缀即得最大重叠。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There are $n \le 10^5$ segments, so pairing every two segments is too slow. We need the horizontal line $y=k+0.5$ that crosses the most segments.
>
> Projecting each segment onto a half-open vertical interval turns this into maximum interval overlap. Coordinates are doubled and non-terminal endpoints shrink by $1$ so integer $y$ values are not double-counted.
>
> A TreeMap difference array records $+1/-1$ at the endpoints; a prefix scan yields the maximum overlap.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入折线顶点纵坐标数组 y"]) --> A["将纵坐标乘 2，非末端折线段内缩 1 化为半开区间避免重复计数"]
    A --> B["在事件表对每个区间端点做 +1 与 -1 差分标记"]
    B --> C["按纵坐标升序扫描事件表累加前缀和"]
    C --> D["维护并更新最大重叠交点数 ans"]
    D --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3009 Maximum Number of Intersections on the Chart.js](./3009%20Maximum%20Number%20of%20Intersections%20on%20the%20Chart.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/description/
 */

/**
 * @param {number[]} y
 * @return {number}
 */
var maxIntersectionCount = function(y) {
  const n = y.length;
  const coordinateEvents = new Map();

  for (let segmentIndex = 1; segmentIndex < n; segmentIndex++) {
    const segmentStart = 2 * y[segmentIndex - 1];
    const segmentEnd = 2 * y[segmentIndex]
      + (segmentIndex === n - 1 ? 0 : y[segmentIndex] > y[segmentIndex - 1] ? -1 : 1);
    const intervalStart = Math.min(segmentStart, segmentEnd);
    const intervalEnd = Math.max(segmentStart, segmentEnd);

    coordinateEvents.set(intervalStart, (coordinateEvents.get(intervalStart) || 0) + 1);
    coordinateEvents.set(intervalEnd + 1, (coordinateEvents.get(intervalEnd + 1) || 0) - 1);
  }

  const sortedEvents = [...coordinateEvents.entries()].sort((a, b) => a[0] - b[0]);
  let activeSegments = 0;
  let result = 0;
  for (const [coordinate, segmentChange] of sortedEvents) {
    activeSegments += segmentChange;
    result = Math.max(result, activeSegments);
  }

  return result;
};
```

### Go

> 源码：[3009 Maximum Number of Intersections on the Chart.go](./3009%20Maximum%20Number%20of%20Intersections%20on%20the%20Chart.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/description/

func maxIntersectionCount(y []int) (ans int) {
	n := len(y)
	line := map[int]int{}
	for i := 1; i < n; i++ {
		start := 2 * y[i-1]
		end := 2 * y[i]
		if i != n-1 {
			if y[i] > y[i-1] {
				end--
			} else {
				end++
			}
		}
		a, b := min(start, end), max(start, end)
		line[a]++
		line[b+1]--
	}
	keys := make([]int, 0, len(line))
	for k := range line {
		keys = append(keys, k)
	}
	sort.Ints(keys)
	intersection := 0
	for _, k := range keys {
		intersection += line[k]
		if ans < intersection {
			ans = intersection
		}
	}
	return
}
```

### Rust

> 源码：[3009 Maximum Number of Intersections on the Chart.rs](./3009%20Maximum%20Number%20of%20Intersections%20on%20the%20Chart.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn max_intersection_count(y: Vec<i32>) -> i32 {
        let n = y.len();
        let mut line: BTreeMap<i64, i32> = BTreeMap::new();
        for i in 1..n {
            let start = 2 * y[i - 1] as i64;
            let mut end = 2 * y[i] as i64;
            if i != n - 1 {
                if y[i] > y[i - 1] {
                    end -= 1;
                } else {
                    end += 1;
                }
            }
            let a = start.min(end);
            let b = start.max(end);
            *line.entry(a).or_insert(0) += 1;
            *line.entry(b + 1).or_insert(0) -= 1;
        }
        let mut ans = 0;
        let mut intersection = 0;
        for &delta in line.values() {
            intersection += delta;
            ans = ans.max(intersection);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3009](https://leetcode.cn/problems/maximum-number-of-intersections-on-the-chart/description/) · [LeetCode #3009](https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/description/)。
