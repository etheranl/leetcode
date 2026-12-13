# [3531. 统计被覆盖的建筑 (Count Covered Buildings)](https://leetcode.cn/problems/count-covered-buildings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-covered-buildings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-covered-buildings/description/) | 源码：[JavaScript](./3531%20Count%20Covered%20Buildings.js) · [Go](./3531%20Count%20Covered%20Buildings.go) · [Rust](./3531%20Count%20Covered%20Buildings.rs)

## 题目描述

<p>给你一个正整数 <code>n</code>，表示一个 <code>n x n</code> 的城市，同时给定一个二维数组 <code>buildings</code>，其中 <code>buildings[i] = [x, y]</code> 表示位于坐标 <code>[x, y]</code> 的一个&nbsp;<strong>唯一&nbsp;</strong>建筑。</p>

<p>如果一个建筑在四个方向（左、右、上、下）中每个方向上都至少存在一个建筑，则称该建筑&nbsp;<strong>被覆盖&nbsp;</strong>。</p>

<p>返回&nbsp;<strong>被覆盖&nbsp;</strong>的建筑数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img src="./images/1745660407-qtNUjI-telegram-cloud-photo-size-5-6212982906394101085-m.jpg" style="width: 200px; height: 204px;" /></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3, buildings = [[1,2],[2,2],[3,2],[2,1],[2,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>只有建筑 <code>[2,2]</code> 被覆盖，因为它在每个方向上都至少存在一个建筑：
    <ul>
    	<li>上方 (<code>[1,2]</code>)</li>
    	<li>下方 (<code>[3,2]</code>)</li>
    	<li>左方 (<code>[2,1]</code>)</li>
    	<li>右方 (<code>[2,3]</code>)</li>
    </ul>
    </li>
    <li>因此，被覆盖的建筑数量是 1。</li>

</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img src="./images/1745660407-tUMUKl-telegram-cloud-photo-size-5-6212982906394101086-m.jpg" style="width: 200px; height: 204px;" /></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3, buildings = [[1,1],[1,2],[2,1],[2,2]]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>没有任何一个建筑在每个方向上都有至少一个建筑。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><img src="./images/1745660407-bQIwBX-telegram-cloud-photo-size-5-6248862251436067566-x.jpg" style="width: 202px; height: 205px;" /></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 5, buildings = [[1,3],[3,2],[3,3],[3,5],[5,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>只有建筑 <code>[3,3]</code> 被覆盖，因为它在每个方向上至少存在一个建筑：
    <ul>
    	<li>上方 (<code>[1,3]</code>)</li>
    	<li>下方 (<code>[5,3]</code>)</li>
    	<li>左方 (<code>[3,2]</code>)</li>
    	<li>右方 (<code>[3,5]</code>)</li>
    </ul>
    </li>
    <li>因此，被覆盖的建筑数量是 1。</li>

</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= buildings.length &lt;= 10<sup>5</sup></code></li>
	<li><code>buildings[i] = [x, y]</code></li>
	<li><code>1 &lt;= x, y &lt;= n</code></li>
	<li><code>buildings</code> 中所有坐标均&nbsp;<strong>唯一&nbsp;</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 覆盖条件是同一行左右、同一列上下都有建筑。若对每个点扫描整行整列，在点数较大时偏慢。
>
> 按横坐标、纵坐标分组并排序，则 $(x,y)$ 被覆盖当且仅当 $y$ 严格夹在该列最值之间且 $x$ 严格夹在该行最值之间。一次分组加线性检查即可。

我们可以将建筑按照横坐标和纵坐标进行分组，分别记录在哈希表 $\textit{g1}$ 和 $\textit{g2}$ 中，其中 $\textit{g1}[x]$ 表示所有横坐标为 $x$ 的纵坐标，而 $\textit{g2}[y]$ 表示所有纵坐标为 $y$ 的横坐标，然后我们将其进行排序。

接下来，我们遍历所有建筑，对于当前建筑 $(x, y)$，我们通过哈希表获取对应的纵坐标列表 $l_1$ 和横坐标列表 $l_2$，并检查条件以确定建筑是否被覆盖。覆盖的条件是 $l_2[0] < x < l_2[-1]$ 且 $l_1[0] < y < l_1[-1]$，若是，我们将答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是建筑物的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> A building is covered when others stand to its left and right on the same row and above and below on the same column. Scanning a whole row and column per building is slow.
>
> Group by $x$ and by $y$ and sort each group. $(x,y)$ is covered iff $y$ lies strictly between the column extrema and $x$ lies strictly between the row extrema.

We can group the buildings by their x-coordinates and y-coordinates, storing them in hash tables $\textit{g1}$ and $\textit{g2}$, respectively. Here, $\textit{g1}[x]$ represents all y-coordinates for buildings with x-coordinate $x$, and $\textit{g2}[y]$ represents all x-coordinates for buildings with y-coordinate $y$. Then, we sort these lists.

Next, we iterate through all buildings. For the current building $(x, y)$, we retrieve the corresponding y-coordinate list $l_1$ from $\textit{g1}$ and the x-coordinate list $l_2$ from $\textit{g2}$. We check the conditions to determine whether the building is covered. A building is covered if $l_2[0] < x < l_2[-1]$ and $l_1[0] < y < l_1[-1]$. If so, we increment the answer by one.

After finishing the iteration, we return the final answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of buildings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入建筑坐标数组 buildings"]) --> A["分别按 x 坐标与 y 坐标分组并排序"]
    A --> B["遍历每栋建筑坐标 (x, y)"]
    B --> C["判断 y 严格夹在同列最小与最大之间"]
    C --> D["判断 x 严格夹在同行最小与最大之间"]
    D --> E{"上下左右皆有建筑?"}
    E -->|"是"| F["被覆盖计数 ans 加 1"]
    E -->|"否"| G["跳过继续检查下一栋"]
    F --> Z(["返回被覆盖建筑总数"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3531 Count Covered Buildings.js](./3531%20Count%20Covered%20Buildings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-covered-buildings/description/
 */

/**
 * @param {number} n
 * @param {number[][]} buildings
 * @return {number}
 */
function countCoveredBuildings(n, buildings) {
    const g1 = new Map();
    const g2 = new Map();
    for (const [x, y] of buildings){
        if (!g1.has(x)) g1.set(x, []);
        g1.get(x)?.push(y);
        if (!g2.has(y)) g2.set(y, []);
        g2.get(y)?.push(x);
    }
    for (const list of g1.values()){
        list.sort((a, b)=>a - b);
    }
    for (const list of g2.values()){
        list.sort((a, b)=>a - b);
    }
    let ans = 0;
    for (const [x, y] of buildings){
        const l1 = g1.get(x);
        const l2 = g2.get(y);
        if (l2[0] < x && x < l2[l2.length - 1] && l1[0] < y && y < l1[l1.length - 1]) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3531 Count Covered Buildings.go](./3531%20Count%20Covered%20Buildings.go)

```go
// @desc see:https://leetcode.com/problems/count-covered-buildings/description/

func countCoveredBuildings(n int, buildings [][]int) (ans int) {
	g1 := make(map[int][]int)
	g2 := make(map[int][]int)

	for _, building := range buildings {
		x, y := building[0], building[1]
		g1[x] = append(g1[x], y)
		g2[y] = append(g2[y], x)
	}

	for _, list := range g1 {
		sort.Ints(list)
	}
	for _, list := range g2 {
		sort.Ints(list)
	}

	for _, building := range buildings {
		x, y := building[0], building[1]
		l1 := g1[x]
		l2 := g2[y]

		if l2[0] < x && x < l2[len(l2)-1] && l1[0] < y && y < l1[len(l1)-1] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3531 Count Covered Buildings.rs](./3531%20Count%20Covered%20Buildings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-covered-buildings/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_covered_buildings(_n: i32, buildings: Vec<Vec<i32>>) -> i32 {
        let mut g1: HashMap<i32, Vec<i32>> = HashMap::new();
        let mut g2: HashMap<i32, Vec<i32>> = HashMap::new();

        for b in &buildings {
            let x = b[0];
            let y = b[1];
            g1.entry(x).or_insert(Vec::new()).push(y);
            g2.entry(y).or_insert(Vec::new()).push(x);
        }

        for v in g1.values_mut() {
            v.sort();
        }
        for v in g2.values_mut() {
            v.sort();
        }

        let mut ans: i32 = 0;

        for b in &buildings {
            let x = b[0];
            let y = b[1];

            let l1 = g1.get(&x).unwrap();
            let l2 = g2.get(&y).unwrap();

            if l2[0] < x && x < l2[l2.len() - 1] && l1[0] < y && y < l1[l1.len() - 1] {
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3531](https://leetcode.cn/problems/count-covered-buildings/description/) · [LeetCode #3531](https://leetcode.com/problems/count-covered-buildings/description/)。
