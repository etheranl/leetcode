# [3809. 最好可到达的塔 (Best Reachable Tower)](https://leetcode.cn/problems/best-reachable-tower/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/best-reachable-tower/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-reachable-tower/description/) | 源码：[JavaScript](./3809%20Best%20Reachable%20Tower.js) · [Go](./3809%20Best%20Reachable%20Tower.go) · [Rust](./3809%20Best%20Reachable%20Tower.rs)

## 题目描述

<p>给你一个二维整数数组 <code>towers</code>，其中 <code>towers[i] = [x<sub>i</sub>, y<sub>i</sub>, q<sub>i</sub>]</code> 表示第 <code>i</code> 座塔的坐标 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> 和质量因子 <code>q<sub>i</sub></code>。</p>

<p>另外给你一个整数数组 <code>center = [cx, cy]</code> 表示你的位置，以及一个整数 <code>radius</code>。</p>

<p>如果一座塔与 <code>center</code> 之间的 <strong>曼哈顿距离</strong><strong>小于或等于</strong> <code>radius</code>，则称该塔是 <strong>可到达的</strong>。</p>

<p>在所有可到达的塔中：</p>

<ul>
	<li>返回质量因子 <strong>最大</strong> 的塔的坐标。</li>
	<li>如果存在并列的塔，返回坐标 <strong>字典序最小</strong> 的塔。如果没有塔是可到达的，返回 <code>[-1, -1]</code>。</li>
</ul>
两点 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> 和 <code>(x<sub>j</sub>, y<sub>j</sub>)</code> 之间的 <strong>曼哈顿距离</strong> 为 <code>|x<sub>i</sub> - x<sub>j</sub>| + |y<sub>i</sub> - y<sub>j</sub>|</code>。

<p>坐标 <code>[x<sub>i</sub>, y<sub>i</sub>]</code> <strong>字典序小于</strong> <code>[x<sub>j</sub>, y<sub>j</sub>]</code> 是指：<code>x<sub>i</sub> &lt; x<sub>j</sub></code>，或者 <code>x<sub>i</sub> == x<sub>j</sub></code> 且 <code>y<sub>i</sub> &lt; y<sub>j</sub></code>。</p>

<p><code>|x|</code> 表示 <code>x</code> 的 <strong>绝对值</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">towers = [[1,2,5], [2,1,7], [3,1,9]], center = [1,1], radius = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>塔 <code>[1, 2, 5]</code>：曼哈顿距离 = <code>|1 - 1| + |2 - 1| = 1</code>，可到达。</li>
	<li>塔 <code>[2, 1, 7]</code>：曼哈顿距离 = <code>|2 - 1| + |1 - 1| = 1</code>，可到达。</li>
	<li>塔 <code>[3, 1, 9]</code>：曼哈顿距离 = <code>|3 - 1| + |1 - 1| = 2</code>，可到达。</li>
</ul>

<p>所有塔都是可到达的。最大质量因子为 9，对应塔 <code>[3, 1]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">towers = [[1,3,4], [2,2,4], [4,4,7]], center = [0,0], radius = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>塔 <code>[1, 3, 4]</code>：曼哈顿距离 = <code>|1 - 0| + |3 - 0| = 4</code>，可到达。</li>
	<li>塔 <code>[2, 2, 4]</code>：曼哈顿距离 = <code>|2 - 0| + |2 - 0| = 4</code>，可到达。</li>
	<li>塔 <code>[4, 4, 7]</code>：曼哈顿距离 = <code>|4 - 0| + |4 - 0| = 8</code>，不可到达。</li>
</ul>

<p>在可到达的塔中，最大质量因子为 4。<code>[1, 3]</code> 和 <code>[2, 2]</code> 的质量因子相同，因此返回字典序较小的坐标 <code>[1, 3]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">towers = [[5,6,8], [0,3,5]], center = [1,2], radius = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,-1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>塔 <code>[5, 6, 8]</code>：曼哈顿距离 = <code>|5 - 1| + |6 - 2| = 8</code>，不可到达。</li>
	<li>塔 <code>[0, 3, 5]</code>：曼哈顿距离 = <code>|0 - 1| + |3 - 2| = 2</code>，不可到达。</li>
</ul>

<p>在给定半径内没有可到达的塔，故返回 <code>[-1, -1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= towers.length &lt;= 10<sup>5</sup></code></li>
	<li><code>towers[i] = [x<sub>i</sub>, y<sub>i</sub>, q<sub>i</sub>]</code></li>
	<li><code>center = [cx, cy]</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>, q<sub>i</sub>, cx, cy &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= radius &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 在曼哈顿距离不超过 $\textit{radius}$ 的塔中选质量最大者，并列取坐标字典序最小。 $n \le 10^5$，预处理空间索引并无必要。
>
> 每座塔与中心的距离独立，且只需与当前最优比较。
>
> 一次遍历即可：距离超限则跳过，否则按质量、再按坐标更新最优下标。
>
> 若从未选中任何塔则返回 $[-1,-1]$，否则输出该下标的坐标。

我们定义一个变量 $\textit{idx}$ 来记录当前最佳塔的下标，初始时 $\textit{idx} = -1$。然后我们遍历每一座塔，计算其与 $\textit{center}$ 之间的曼哈顿距离 $\textit{dist}$：

$$
\textit{dist} = |x_i - cx| + |y_i - cy|
$$

如果 $\textit{dist} > \textit{radius}$，则该塔不可到达，跳过该塔。否则，我们比较当前塔与最佳塔的质量因子 $q$：

- 如果 $\textit{idx} = -1$，说明当前还没有可到达的塔，我们将 $\textit{idx}$ 更新为当前塔的下标。
- 如果当前塔的质量因子 $q_i$ 大于最佳塔的质量因子 $q_{\textit{idx}}$，则将 $\textit{idx}$ 更新为当前塔的下标。
- 如果当前塔的质量因子 $q_i$ 等于最佳塔的质量因子 $q_{\textit{idx}}$，则比较两座塔的坐标，选择字典序较小的塔。

遍历结束后，如果 $\textit{idx} = -1$，说明没有可到达的塔，返回 $[-1, -1]$。否则，返回最佳塔的坐标。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是塔的数量。

## Solution Explanation (English)

### Solution 1: One-Pass Traversal

> **Thinking**
>
> Among towers within Manhattan distance $\textit{radius}$, pick the largest quality, breaking ties by lexicographically smallest coordinates. $n \le 10^5$ does not require a spatial index.
>
> Each tower's distance to the center is independent and only needs comparison with the current best.
>
> A single pass skips towers beyond the radius and otherwise updates the best index by quality, then by coordinates.
>
> If no tower was chosen, return $[-1,-1]$; otherwise return that tower's coordinates.

We define a variable $\textit{idx}$ to record the index of the current best tower, initially $\textit{idx} = -1$. Then, we traverse each tower and calculate the Manhattan distance $\textit{dist}$ between it and $\textit{center}$:

$$
\textit{dist} = |x_i - cx| + |y_i - cy|
$$

If $\textit{dist} > \textit{radius}$, the tower is unreachable, so we skip it. Otherwise, we compare the quality factor $q$ of the current tower with that of the best tower:

- If $\textit{idx} = -1$, it means no reachable tower has been found yet, so we update $\textit{idx}$ to the current tower's index.
- If the current tower's quality factor $q_i$ is greater than the best tower's quality factor $q_{\textit{idx}}$, we update $\textit{idx}$ to the current tower's index.
- If the current tower's quality factor $q_i$ is equal to the best tower's quality factor $q_{\textit{idx}}$, we compare the coordinates of the two towers and choose the one with the smaller lexicographical order.

After the traversal ends, if $\textit{idx} = -1$, it means there are no reachable towers, so we return $[-1, -1]$. Otherwise, we return the coordinates of the best tower.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of towers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入塔数组 towers、中心 center 与半径 radius"]) --> A["初始化最佳下标 idx = -1"]
    A --> B["遍历每座塔计算曼哈顿距离 dist"]
    B --> C{"dist ≤ radius?"}
    C -->|"否"| B
    C -->|"是"| D{"质量更大或同质量坐标字典序更小?"}
    D -->|"是"| E["更新最佳下标 idx = i"]
    D -->|"否"| B
    E --> B
    B -->|"遍历完成"| Z(["返回对应坐标或 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3809 Best Reachable Tower.js](./3809%20Best%20Reachable%20Tower.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-reachable-tower/description/
 */

/**
 * @param {number[][]} towers
 * @param {number[]} center
 * @param {number} radius
 * @return {number[]}
 */
function bestTower(towers, center, radius) {
    const [cx, cy] = center;
    let idx = -1;
    for(let i = 0; i < towers.length; i++){
        const [x, y, q] = towers[i];
        const dist = Math.abs(x - cx) + Math.abs(y - cy);
        if (dist > radius) {
            continue;
        }
        if (idx === -1 || towers[idx][2] < q || towers[idx][2] === q && (x < towers[idx][0] || x === towers[idx][0] && y < towers[idx][1])) {
            idx = i;
        }
    }
    return idx === -1 ? [
        -1,
        -1
    ] : [
        towers[idx][0],
        towers[idx][1]
    ];
}
```

### Go

> 源码：[3809 Best Reachable Tower.go](./3809%20Best%20Reachable%20Tower.go)

```go
// @desc see:https://leetcode.com/problems/best-reachable-tower/description/

func bestTower(towers [][]int, center []int, radius int) []int {
	cx, cy := center[0], center[1]
	idx := -1
	for i, a := range towers {
		x, y, q := a[0], a[1], a[2]
		dist := abs(x-cx) + abs(y-cy)
		if dist > radius {
			continue
		}
		if idx == -1 ||
			towers[idx][2] < q ||
			(towers[idx][2] == q &&
				(x < towers[idx][0] ||
					(x == towers[idx][0] && y < towers[idx][1]))) {
			idx = i
		}
	}
	if idx == -1 {
		return []int{-1, -1}
	}
	return []int{towers[idx][0], towers[idx][1]}
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3809 Best Reachable Tower.rs](./3809%20Best%20Reachable%20Tower.rs)

```rust
// @desc see:https://leetcode.com/problems/best-reachable-tower/description/

impl Solution {
    pub fn best_tower(towers: Vec<Vec<i32>>, center: Vec<i32>, radius: i32) -> Vec<i32> {
        let (cx, cy) = (center[0] as i64, center[1] as i64);
        let radius = radius as i64;
        let mut best: Option<(i32, i32, i32)> = None;

        for a in towers {
            let (x, y, q) = (a[0], a[1], a[2]);
            let dist = (x as i64 - cx).abs() + (y as i64 - cy).abs();
            if dist > radius {
                continue;
            }
            let cand = (-q, x, y);
            if best.is_none_or(|b| cand < b) {
                best = Some(cand);
            }
        }

        match best {
            Some((_, x, y)) => vec![x, y],
            None => vec![-1, -1],
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3809](https://leetcode.cn/problems/best-reachable-tower/description/) · [LeetCode #3809](https://leetcode.com/problems/best-reachable-tower/description/)。
