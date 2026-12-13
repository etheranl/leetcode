# [447. 回旋镖的数量 (Number of Boomerangs)](https://leetcode.cn/problems/number-of-boomerangs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-boomerangs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-boomerangs/description/) | 源码：[JavaScript](./447%20Number%20of%20Boomerangs.js) · [Go](./447%20Number%20of%20Boomerangs.go) · [Rust](./447%20Number%20of%20Boomerangs.rs)

## 题目描述

<p>给定平面上<em>&nbsp;</em><code>n</code><em> </em>对 <strong>互不相同</strong> 的点&nbsp;<code>points</code> ，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 。<strong>回旋镖</strong> 是由点&nbsp;<code>(i, j, k)</code> 表示的元组 ，其中&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code>&nbsp;之间的欧式距离和&nbsp;<code>i</code>&nbsp;和&nbsp;<code>k</code>&nbsp;之间的欧式距离相等（<strong>需要考虑元组的顺序</strong>）。</p>

<p>返回平面上所有回旋镖的数量。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>points = [[0,0],[1,0],[2,0]]
<strong>输出：</strong>2
<strong>解释：</strong>两个回旋镖为 <strong>[[1,0],[0,0],[2,0]]</strong> 和 <strong>[[1,0],[2,0],[0,0]]</strong>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,1],[2,2],[3,3]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,1]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n ==&nbsp;points.length</code></li>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-10<sup>4</sup> &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li>所有点都 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 计数

> **思考**
>
> 回旋镖是有序三元组，枚举三点是 $O(n^3)$。 $i$ 固定后，到 $i$ 距离相同的点可以任意排列成 $j,k$。
>
> 枚举中心 $p_1$，用哈希表统计到其余点的距离。每遇到一个已出现 $x$ 次的距离，可与这 $x$ 个点组成 $x$ 个有序对，再乘 $2$ 得到两个方向。
>
> 边插入边累加，避免对每个距离再扫一遍哈希表。

我们可以枚举 `points` 中的每个点作为回旋镖的点 $i$，然后用一个哈希表 $\textit{cnt}$ 记录其他点到 $i$ 的距离出现的次数。

如果有 $x$ 个点到 $i$ 的距离相等，那么我们可以任选其中 $2$ 个点作为回旋镖的 $j$ 和 $k$，方案数为 $A_x^2 = x \times (x - 1)$。因此，我们对哈希表中的每个值 $x$，都计算并累加 $A_x^2$，就可以得到满足题目要求的回旋镖数量之和。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Counting

> **Thinking**
>
> A boomerang is an ordered triple; enumerating three points is $O(n^3)$. After fixing $i$, points at the same distance from $i$ may be paired as $(j,k)$ in any order.
>
> For each center $p_1$, count distances to the others. Seeing a distance already stored $x$ times creates $x$ ordered pairs; doubling accounts for both directions.
>
> Accumulate while inserting so the hash map is not scanned again.

We can enumerate each point in `points` as the boomerang's point $i$, and then use a hash table $\textit{cnt}$ to record the number of times the distance from other points to $i$ appears.

If there are $x$ points with equal distance to $i$, then we can arbitrarily select two of them as the boomerang's $j$ and $k$. The number of schemes is $A_x^2 = x \times (x - 1)$. Therefore, for each value $x$ in the hash table, we calculate and accumulate $A_x^2$, which gives us the total number of boomerangs that meet the problem's requirements.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{points}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入平面点集 points"]) --> A["外层枚举中心点 p1 并新建距离表 count"]
    A --> B["内层遍历其余点 p2 计算平方距离 d"]
    B --> C["读取已出现次数 seen = count[d]"]
    C --> D["将双向排列数 2 * seen 累加进 total"]
    D --> E["更新 count[d] = seen + 1"]
    E --> B
    B -->|"外层遍历结束"| Z(["返回回旋镖总数 total"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[447 Number of Boomerangs.js](./447%20Number%20of%20Boomerangs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-boomerangs/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var numberOfBoomerangs = function (points) {
  let total = 0;
  for (const [x1, y1] of points) {
    const count = new Map();
    for (const [x2, y2] of points) {
      const d = (x1 - x2) ** 2 + (y1 - y2) ** 2, seen = count.get(d) || 0;
      total += 2 * seen;
      count.set(d, seen + 1);
    }
  }
  return total;
};
```

### Go

> 源码：[447 Number of Boomerangs.go](./447%20Number%20of%20Boomerangs.go)

```go
// @desc see:https://leetcode.com/problems/number-of-boomerangs/description/

func numberOfBoomerangs(points [][]int) (ans int) {
	for _, p1 := range points {
		cnt := map[int]int{}
		for _, p2 := range points {
			d := (p1[0]-p2[0])*(p1[0]-p2[0]) + (p1[1]-p2[1])*(p1[1]-p2[1])
			ans += cnt[d]
			cnt[d]++
		}
	}
	ans <<= 1
	return
}
```

### Rust

> 源码：[447 Number of Boomerangs.rs](./447%20Number%20of%20Boomerangs.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-boomerangs/description/

use std::collections::HashMap;

impl Solution {
    pub fn number_of_boomerangs(points: Vec<Vec<i32>>) -> i32 {
        let mut distance_map = vec![HashMap::new(); points.len()];

        for (i, p1) in points[..points.len() - 1].iter().enumerate() {
            let [x1, y1] = p1.as_slice().try_into().unwrap();

            for (j, p2) in points.iter().enumerate().skip(i + 1) {
                let [x2, y2] = p2.as_slice().try_into().unwrap();
                let dx = x2 - x1;
                let dy = y2 - y1;
                let distance = dx * dx + dy * dy;

                distance_map[i].entry(distance).and_modify(|c| *c += 1).or_insert(1);
                distance_map[j].entry(distance).and_modify(|c| *c += 1).or_insert(1);
            }
        }

        let mut result = 0;

        for distances in distance_map {
            for count in distances.values() {
                result += count * (count - 1);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #447](https://leetcode.cn/problems/number-of-boomerangs/description/) · [LeetCode #447](https://leetcode.com/problems/number-of-boomerangs/description/)。
