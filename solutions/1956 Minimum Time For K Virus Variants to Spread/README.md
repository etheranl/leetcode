# [1956. 感染 K 种病毒所需的最短时间 (Minimum Time For K Virus Variants to Spread) 🔒](https://leetcode.cn/problems/minimum-time-for-k-virus-variants-to-spread/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`、`二分查找`、`枚举`、`有序集合`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-for-k-virus-variants-to-spread/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/description/) | 源码：[JavaScript](./1956%20Minimum%20Time%20For%20K%20Virus%20Variants%20to%20Spread.js) · [Go](./1956%20Minimum%20Time%20For%20K%20Virus%20Variants%20to%20Spread.go) · [Rust](./1956%20Minimum%20Time%20For%20K%20Virus%20Variants%20to%20Spread.rs)

## 题目描述

<p>在无限大的二维平面上有&nbsp;<code>n</code>&nbsp;种 <strong>不同</strong> 的病毒。给定二维数组&nbsp;<code>points</code>&nbsp;，<span style="">第 </span><code>i</code><span style=""> 项&nbsp;</span><code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;说明第&nbsp;<code>0</code>&nbsp;天有一种病毒在点&nbsp;<code>(x<sub>i</sub>, y<sub>i</sub>)</code>&nbsp;。注意初始状态下，可能有 <strong>多种</strong> 病毒在 <strong>同一点</strong> 上。</p>

<p>每天，被感染的点会把它感染的病毒传播到上、下、左、右四个邻居点。</p>

<p>现给定一个整数 <code>k</code>&nbsp;，问 <strong>最少</strong> 需要多少天，方能找到一点感染 <strong>至少</strong> <code>k</code> 种病毒？</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/case-1.png" style="width: 421px; height: 256px;" /></strong></p>

<pre>
<strong>输入：</strong>points = [[1,1],[6,1]], k = 2
<b>输出：</b>3
<strong>解释：</strong>在第 3 天，点 (3,1) 与 (4,1) 将感染所有 2 种病毒。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/case-2.png" style="width: 416px; height: 257px;" /></strong></p>

<pre>
<strong>输入：</strong>points = [[3,3],[1,2],[9,2]], k = 2
<b>输出：</b>2
<b>解释：</b>在第 2 天, 点 (1,2), (1,3), (2,1), (2,2), (3,1) 和 (3,3) 将会感染前两种病毒。
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/case-2.png" style="width: 416px; height: 257px;" /></strong></p>

<pre>
<b>输入：</b>points = [[3,3],[1,2],[9,2]], k = 3
<b>输出：</b>4
<strong>解释：</strong>在第 4 天，点 (5,2) 会感染所有 3 种病毒。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == points.length</code></li>
	<li><code>2 &lt;= n &lt;= 50</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>2 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每种病毒按曼哈顿距离扩散，求首次有一点覆盖至少 $k$ 种的天数。 $n\le 50$，可对天数二分。
>
> 第 $t$ 天覆盖区域是以各源点为中心、半径 $t$ 的菱形。判定「是否存在点被至少 $k$ 个菱形覆盖」可在旋转坐标系 $(x+y,x-y)$ 上用扫描线或枚举候选交点完成。
>
> 二分最小 $t$，单次判定在 $n$ 较小时可行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each virus grows in Manhattan distance; we want the first day some cell meets $k$ of them. $n\le 50$ allows binary search on the day.
>
> Day $t$ yields diamonds of radius $t$. Whether a point lies in at least $k$ diamonds can be tested after rotating to $(x+y,x-y)$ via a sweep or by enumerating intersection candidates.
>
> Binary-search the least $t$; each check is affordable for this $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入病毒初始点 points 与目标种数 k"]) --> A["初始化二分天数范围 left=0, right=200"]
    A --> B{"left 小于 right?"}
    B -->|"否"| Z(["返回最短感染天数 left"])
    B -->|"是"| C["取 mid=(left+right)/2，判定是否存在点被 ≥ k 个半径 mid 菱形覆盖"]
    C --> D{"存在满足覆盖点?"}
    D -->|"是"| E["天数充足尝试更小: right=mid"]
    D -->|"否"| F["天数不足需增大: left=mid+1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1956 Minimum Time For K Virus Variants to Spread.js](./1956%20Minimum%20Time%20For%20K%20Virus%20Variants%20to%20Spread.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/description/
 */

/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number}
 */
var minDayskVariants = function(points, k) {
  let left = 0;
  let right = 200;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (check(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;

  function check(day) {
    for (let x = 1; x <= 100; x++) {
      for (let y = 1; y <= 100; y++) {
        let count = 0;
        for (const [px, py] of points) {
          if (Math.abs(x - px) + Math.abs(y - py) <= day) {
            count++;
          }
        }
        if (count >= k) {
          return true;
        }
      }
    }
    return false;
  }
};
```

### Go

> 源码：[1956 Minimum Time For K Virus Variants to Spread.go](./1956%20Minimum%20Time%20For%20K%20Virus%20Variants%20to%20Spread.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/description/

func minDayskVariants(points [][]int, k int) int {
	abs := func(v int) int {
		if v < 0 {
			return -v
		}
		return v
	}

	check := func(day int) bool {
		for x := 1; x <= 100; x++ {
			for y := 1; y <= 100; y++ {
				count := 0
				for _, p := range points {
					if abs(x-p[0])+abs(y-p[1]) <= day {
						count++
					}
				}
				if count >= k {
					return true
				}
			}
		}
		return false
	}

	left, right := 0, 200
	for left < right {
		mid := (left + right) / 2
		if check(mid) {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[1956 Minimum Time For K Virus Variants to Spread.rs](./1956%20Minimum%20Time%20For%20K%20Virus%20Variants%20to%20Spread.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/description/

impl Solution {
    pub fn min_daysk_variants(points: Vec<Vec<i32>>, k: i32) -> i32 {
        let (mut min_x, mut max_x) = (i32::MAX, i32::MIN);
        let (mut min_y, mut max_y) = (i32::MAX, i32::MIN);
        for p in &points {
            min_x = min_x.min(p[0]);
            max_x = max_x.max(p[0]);
            min_y = min_y.min(p[1]);
            max_y = max_y.max(p[1]);
        }

        let check = |day: i32| -> bool {
            for x in min_x..=max_x {
                for y in min_y..=max_y {
                    let mut count = 0;
                    for p in &points {
                        if (x - p[0]).abs() + (y - p[1]).abs() <= day {
                            count += 1;
                            if count >= k {
                                return true;
                            }
                        }
                    }
                }
            }
            false
        };

        let mut left = 0;
        let mut right = (max_x - min_x) + (max_y - min_y);
        while left < right {
            let mid = left + (right - left) / 2;
            if check(mid) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1956](https://leetcode.cn/problems/minimum-time-for-k-virus-variants-to-spread/description/) · [LeetCode #1956](https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/description/)。
