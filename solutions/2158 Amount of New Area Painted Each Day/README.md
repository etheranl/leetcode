# [2158. 每天绘制新区域的数量 (Amount of New Area Painted Each Day) 🔒](https://leetcode.cn/problems/amount-of-new-area-painted-each-day/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/amount-of-new-area-painted-each-day/description/) · [LeetCode 英文题面](https://leetcode.com/problems/amount-of-new-area-painted-each-day/description/) | 源码：[JavaScript](./2158%20Amount%20of%20New%20Area%20Painted%20Each%20Day.js) · [Go](./2158%20Amount%20of%20New%20Area%20Painted%20Each%20Day.go) · [Rust](./2158%20Amount%20of%20New%20Area%20Painted%20Each%20Day.rs)

## 题目描述

<p>有一幅细长的画，可以用数轴来表示。 给你一个长度为 <code>n</code> 、下标从 <strong>0</strong> 开始的二维整数数组 <code>paint</code> ，其中 <code>paint[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示在第 <code>i</code> 天你需要绘制 <code>start<sub>i</sub></code>&nbsp;和 <code>end<sub>i</sub></code>&nbsp;之间的区域。</p>

<p>多次绘制同一区域会导致不均匀，因此每个区域最多只能绘制 <strong>一次 </strong>。</p>

<p>返回一个长度为 <code>n</code> 的整数数组 <code>worklog</code>，其中 <code>worklog[i]</code> 是你在第 <code>i</code> 天绘制的<strong> 新 </strong>区域的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img src="./images/screenshot-2022-02-01-at-17-16-16-diagram-drawio-diagrams-net.png" style="height: 300px; width: 620px;" />
<pre>
<strong>输入：</strong>paint = [[1,4],[4,7],[5,8]]
<strong>输出：</strong>[3,3,1]
<strong>解释：
</strong>在第 0 天，绘制 1 到 4 之间的所有内容。
第 0 天绘制的新区域数量为 4 - 1 = 3 。
在第 1 天，绘制 4 到 7 之间的所有内容。
第 1 天绘制的新区域数量为 7 - 4 = 3 。
在第 2 天，绘制 7 到 8 之间的所有内容。
5 到 7 之间的所有内容都已在第 1 天绘制完毕。
第 2 天绘制的新区域数量为 8 - 7 = 1 。
</pre>

<p><strong>示例&nbsp;2：</strong></p>
<img src="./images/screenshot-2022-02-01-at-17-17-45-diagram-drawio-diagrams-net.png" style="width: 604px; height: 300px;" />
<pre>
<strong>输入：</strong>paint = [[1,4],[5,8],[4,7]]
<strong>输出：</strong>[3,3,1]
<strong>解释：</strong>
在第 0 天，绘制 1 到 4 之间的所有内容。
第 0 天绘制的新区域数量为 4 - 1 = 3 。
第 1 天，绘制 5 到 8 之间的所有内容。
第 1 天绘制的新区域数量为 8 - 5 = 3 。
在第 2 天，绘制 4 到 5 之间的所有内容。
5 到 7 之间的所有内容都已在第 1 天绘制完毕。
第 2 天绘制的新区域数量为 5 - 4 = 1 。
</pre>

<p><strong>示例&nbsp;3：</strong></p>
<img src="./images/screenshot-2022-02-01-at-17-19-49-diagram-drawio-diagrams-net.png" style="width: 423px; height: 275px;" />
<pre>
<strong>输入：</strong>paint = [[1,5],[2,4]]
<strong>输出：</strong>[4,0]
<strong>解释：</strong>
在第 0 天，绘制 1 到 5 之间的所有内容。
第 0 天绘制的新区域数量为 5 - 1 = 4 。
在第 1 天，什么都不画，因为第 0 天已经画了 2 到 4 之间的所有内容。
第 1 天绘制的新区域数量为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= paint.length &lt;= 10<sup>5</sup></code></li>
	<li><code>paint[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt; end<sub>i</sub> &lt;= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 每天涂一个区间，求当天新涂到的长度。区间端点到 $10^5$，天数到 $10^5$，若每天扫描格子则为二次。需要能对区间做覆盖并查询已涂长度。
>
> 线段树维护「区间内已涂格子数」，修改时把整段标记为已涂并下推懒标记。当天答案为区间长度减去查询到的已涂数，再把该区间置为已涂。
>
> 坐标平移到从 $1$ 开始，对每天先 $\texttt{query}$ 再 $\texttt{modify}$。

线段树将整个区间分割为多个不连续的子区间，子区间的数量不超过 `log(width)`。更新某个元素的值，只需要更新 `log(width)` 个区间，并且这些区间都包含在一个包含该元素的大区间内。区间修改时，需要使用**懒标记**保证效率。

- 线段树的每个节点代表一个区间；
- 线段树具有唯一的根节点，代表的区间是整个统计范围，如 `[1, N]`；
- 线段树的每个叶子节点代表一个长度为 1 的元区间 `[x, x]`；
- 对于每个内部节点 `[l, r]`，它的左儿子是 `[l, mid]`，右儿子是 `[mid + 1, r]`, 其中 `mid = ⌊(l + r) / 2⌋` (即向下取整)。

对于本题，线段树节点维护的信息有：

1. 区间中元素大于 0 的个数 v
1. 懒标记 add

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each day paints an interval; we need the newly painted length. Endpoints and days both reach $10^5$, so painting cell by cell is quadratic. We need range coverage and a covered-length query.
>
> A segment tree stores how many cells in a range are painted, with a lazy “paint all” tag. The day’s answer is the interval length minus the queried covered count, after which the interval is marked painted.
>
> Shift coordinates to start at $1$, and $\texttt{query}$ then $\texttt{modify}$ for each day.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入每日涂色区间 paint, 初始化支持懒标记线段树"]) --> A["遍历当天区间 [start, end]"]
    A --> B["线段树查询 [start, end - 1] 内已涂色长度 painted"]
    B --> C["计算今日新增面积 (end - start) - painted 记入结果"]
    C --> D["在线段树中将该区间覆写为全已涂色并下推懒标记"]
    D --> E{"所有天数处理完成?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回每日新增涂色面积数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2158 Amount of New Area Painted Each Day.js](./2158%20Amount%20of%20New%20Area%20Painted%20Each%20Day.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/amount-of-new-area-painted-each-day/description/
 */

/**
 * @param {number[][]} paint
 * @return {number[]}
 */
var amountPainted = function(paint) {
  const intervals = new Map();
  const result = [];

  for (const [start, end] of paint) {
    let left = start;
    let right = end;
    let paintAmount = right - left;

    const keys = Array.from(intervals.keys()).sort((a, b) => a - b);
    const toRemove = [];
    let merged = false;

    for (const key of keys) {
      const value = intervals.get(key);

      if (key > right || value < left) continue;

      if (!merged && key <= left && value >= left) {
        left = Math.min(left, key);
        right = Math.max(right, value);
        paintAmount = Math.max(0, end - Math.max(start, value));
        toRemove.push(key);
        merged = true;
      } else if (key >= left && key < right) {
        paintAmount -= Math.min(right, value) - key;
        right = Math.max(right, value);
        toRemove.push(key);
      } else if (value > left && value <= right) {
        paintAmount -= value - Math.max(left, key);
        left = Math.min(left, key);
        toRemove.push(key);
      }
    }

    for (const key of toRemove) {
      intervals.delete(key);
    }

    intervals.set(left, right);
    result.push(Math.max(0, paintAmount));
  }

  return result;
};
```

### Go

> 源码：[2158 Amount of New Area Painted Each Day.go](./2158%20Amount%20of%20New%20Area%20Painted%20Each%20Day.go)

```go
// @desc see:https://leetcode.com/problems/amount-of-new-area-painted-each-day/description/

import "sort"

func amountPainted(paint [][]int) []int {
	var intervals [][2]int
	res := make([]int, 0, len(paint))

	for _, p := range paint {
		start, end := p[0], p[1]
		lo := sort.Search(len(intervals), func(i int) bool {
			return intervals[i][1] >= start
		})
		hi := lo
		newLeft, newRight := start, end
		paintAmount := end - start

		for hi < len(intervals) && intervals[hi][0] <= end {
			l, r := intervals[hi][0], intervals[hi][1]
			ovStart := start
			if l > ovStart {
				ovStart = l
			}
			ovEnd := end
			if r < ovEnd {
				ovEnd = r
			}
			if ovEnd > ovStart {
				paintAmount -= ovEnd - ovStart
			}
			if l < newLeft {
				newLeft = l
			}
			if r > newRight {
				newRight = r
			}
			hi++
		}

		if lo == hi {
			intervals = append(intervals, [2]int{})
			copy(intervals[lo+1:], intervals[lo:])
			intervals[lo] = [2]int{newLeft, newRight}
		} else {
			intervals[lo] = [2]int{newLeft, newRight}
			if hi > lo+1 {
				intervals = append(intervals[:lo+1], intervals[hi:]...)
			}
		}

		res = append(res, paintAmount)
	}

	return res
}
```

### Rust

> 源码：[2158 Amount of New Area Painted Each Day.rs](./2158%20Amount%20of%20New%20Area%20Painted%20Each%20Day.rs)

```rust
// @desc see:https://leetcode.com/problems/amount-of-new-area-painted-each-day/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn amount_painted(paint: Vec<Vec<i32>>) -> Vec<i32> {
        let mut intervals: BTreeMap<i32, i32> = BTreeMap::new();
        let mut ans = Vec::with_capacity(paint.len());
        for p in paint {
            let start = p[0];
            let end = p[1];
            let mut left = start;
            let mut right = end;
            let mut pos = start;
            let mut painted = 0;

            if let Some((&l, &r)) = intervals.range(..=start).next_back() {
                if r >= start {
                    left = l;
                    right = right.max(r);
                    pos = r;
                    intervals.remove(&l);
                }
            }

            if pos < end {
                let overlapping: Vec<(i32, i32)> =
                    intervals.range(pos..end).map(|(&l, &r)| (l, r)).collect();
                for (l, r) in overlapping {
                    if l > pos {
                        painted += l - pos;
                    }
                    pos = pos.max(r);
                    right = right.max(r);
                    intervals.remove(&l);
                }
                if end > pos {
                    painted += end - pos;
                }
            }

            intervals.insert(left, right);
            ans.push(painted);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2158](https://leetcode.cn/problems/amount-of-new-area-painted-each-day/description/) · [LeetCode #2158](https://leetcode.com/problems/amount-of-new-area-painted-each-day/description/)。
