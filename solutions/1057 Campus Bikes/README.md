# [1057. 校园自行车分配 (Campus Bikes) 🔒](https://leetcode.cn/problems/campus-bikes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/campus-bikes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/campus-bikes/description/) | 源码：[JavaScript](./1057%20Campus%20Bikes.js) · [Go](./1057%20Campus%20Bikes.go) · [Rust](./1057%20Campus%20Bikes.rs)

## 题目描述

<p>在 X-Y 平面上表示的校园中，有 <code>n</code> 名工人和 <code>m</code> 辆自行车，其中 <code>n &lt;= m</code>。</p>

<p>给定一个长度为 <code>n</code> 的数组&nbsp;<code>workers</code>&nbsp;，其中 <code>worker [i] = [xi, yi]</code>&nbsp;表示第 <code>i</code>&nbsp;个工人的位置。你也得到一个长度为 <code>m</code> 的自行车数组 <code>bikers</code> ，其中 <code>bikes[j] = [x<sub>j</sub>, y<sub>j</sub>]</code>&nbsp;是第 <code>j</code> 辆自行车的位置。所有给定的位置都是 <strong>唯一</strong> 的。</p>

<p>我们需要为每位工人分配一辆自行车。在所有可用的自行车和工人中，我们选取彼此之间 <strong>曼哈顿距离</strong> 最短的工人自行车对&nbsp;<code>(worker<sub>i</sub>, bike<sub>j</sub>)</code>&nbsp;，并将其中的自行车分配給工人。</p>

<p>如果有多个&nbsp;<code>(worker<sub>i</sub>, bike<sub>j</sub>)</code> 对之间的 <strong>曼哈顿距离</strong> 相同，那么我们选择 <strong>工人索引最小</strong> 的那对。类似地，如果有多种不同的分配方法，则选择 <strong>自行车索引最小</strong> 的一对。不断重复这一过程，直到所有工人都分配到自行车为止。</p>

<p>返回长度为 <code>n</code> 的向量 <code>answer</code>，其中 <code>answer[i]</code>&nbsp;是第 <code>i</code>&nbsp;位工人分配到的自行车的索引（<strong>从 0 开始</strong>）。</p>

<p>给定两点&nbsp;<code>p1</code>&nbsp;和&nbsp;<code>p2</code>&nbsp;之间的 <strong>曼哈顿距离</strong> 为&nbsp;<code>Manhattan(p1, p2) = |p1.x - p2.x| + |p1.y - p2.y|</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/1261_example_1_v2.png" /></p>

<pre>
<strong>输入：</strong>workers = [[0,0],[2,1]], bikes = [[1,2],[3,3]]
<strong>输出：</strong>[1,0]
<strong>解释：</strong>工人 1 分配到自行车 0，因为他们最接近且不存在冲突，工人 0 分配到自行车 1 。所以输出是 [1,0]。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/1261_example_2_v2.png" /></p>

<pre>
<strong>输入：</strong>workers = [[0,0],[1,1],[2,0]], bikes = [[1,0],[2,2],[2,1]]
<strong>输出：</strong>[0,2,1]
<strong>解释：</strong>工人 0 首先分配到自行车 0 。工人 1 和工人 2 与自行车 2 距离相同，因此工人 1 分配到自行车 2，工人 2 将分配到自行车 1 。因此输出为 [0,2,1]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == workers.length</code></li>
	<li><code>m == bikes.length</code></li>
	<li><code>1 &lt;= n &lt;= m &lt;= 1000</code></li>
	<li><code>workers[i].length == bikes[j].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt; 1000</code></li>
	<li><code>0 &lt;= x<sub>j</sub>, y<sub>j</sub>&nbsp;&lt; 1000</code></li>
	<li>所有工人和自行车的位置都<strong>不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每人分一辆最近的车，距离并列时工人编号小者优先，再并列则车编号小者优先。 $n,m\le 1000$，枚举全部 $nm$ 对后排序即可按规则依次分配。
>
> 三元组 $(\textit{dist},i,j)$ 排序后，遇到双方都尚未分配则配对。
>
> 访问数组保证每人每车只用一次。

先计算每个工人和每个自行车之间的曼哈顿距离，然后按照曼哈顿距离从小到大排序，遍历排序后的数组，如果当前工人和自行车都未被分配，则分配给当前工人和自行车。

时间复杂度 $O(nm \log (nm))$。其中 $n$ 和 $m$ 分别为工人和自行车的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each worker gets the closest unused bike, breaking ties by smaller worker index then smaller bike index. $n,m\le 1000$, so all $nm$ pairs can be sorted and assigned in that order.
>
> Triples $(\textit{dist},i,j)$ are sorted; the first time both sides are free they are matched.
>
> Two visited arrays ensure each worker and bike is used once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 workers 与 bikes"]) --> A["枚举所有工人 i 与车辆 j 生成 (dist, i, j)"]
    A --> B["按 dist、工人编号 i、车辆编号 j 升序排序"]
    B --> C["依次遍历三元组 (dist, i, j)"]
    C --> D{"工人 i 与车辆 j 均未分配?"}
    D -->|"是"| E["记录 ans[i] = j 并标记双方已使用"]
    D -->|"否"| C
    E -->|"继续"| C
    C -->|"全部分配完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1057 Campus Bikes.js](./1057%20Campus%20Bikes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/campus-bikes/description/
 */

/**
 * @param {number[][]} workers
 * @param {number[][]} bikes
 * @return {number[]}
 */
var assignBikes = function(workers, bikes) {
  const distances = [];

  for (let i = 0; i < workers.length; i++) {
    for (let j = 0; j < bikes.length; j++) {
      const distance = Math.abs(
        workers[i][0] - bikes[j][0]) + Math.abs(workers[i][1] - bikes[j][1]
      );
      distances.push([distance, i, j]);
    }
  }

  distances.sort((a, b) => {
    if (a[0] !== b[0]) return a[0] - b[0];
    if (a[1] !== b[1]) return a[1] - b[1];
    return a[2] - b[2];
  });

  const result = new Array(workers.length);
  const usedBikes = new Set();
  const assignedWorkers = new Set();

  for (const [distance, workerIndex, bikeIndex] of distances) {
    if (!assignedWorkers.has(workerIndex) && !usedBikes.has(bikeIndex)) {
      result[workerIndex] = bikeIndex;
      assignedWorkers.add(workerIndex);
      usedBikes.add(bikeIndex);
    }
  }

  return result;
};
```

### Go

> 源码：[1057 Campus Bikes.go](./1057%20Campus%20Bikes.go)

```go
// @desc see:https://leetcode.com/problems/campus-bikes/description/

func assignBikes(workers [][]int, bikes [][]int) []int {
	n, m := len(workers), len(bikes)
	type tuple struct{ d, i, j int }
	arr := make([]tuple, n*m)
	for i, k := 0, 0; i < n; i++ {
		for j := 0; j < m; j++ {
			d := abs(workers[i][0]-bikes[j][0]) + abs(workers[i][1]-bikes[j][1])
			arr[k] = tuple{d, i, j}
			k++
		}
	}
	sort.Slice(arr, func(i, j int) bool {
		if arr[i].d != arr[j].d {
			return arr[i].d < arr[j].d
		}
		if arr[i].i != arr[j].i {
			return arr[i].i < arr[j].i
		}
		return arr[i].j < arr[j].j
	})
	vis1, vis2 := make([]bool, n), make([]bool, m)
	ans := make([]int, n)
	for _, e := range arr {
		i, j := e.i, e.j
		if !vis1[i] && !vis2[j] {
			vis1[i], vis2[j] = true, true
			ans[i] = j
		}
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1057 Campus Bikes.rs](./1057%20Campus%20Bikes.rs)

```rust
// @desc see:https://leetcode.com/problems/campus-bikes/description/

use std::cmp::Ordering;
use std::collections::BTreeMap;

struct Point {
    x: i32,
    y: i32,
}

impl Point {
    fn new(v: &[i32]) -> Self {
        Point { x: v[0], y: v[1] }
    }
    fn manhattan(&self, other: &Point) -> i32 {
        (self.x - other.x).abs() + (self.y - other.y).abs()
    }
}

#[derive(PartialEq, Eq)]
struct Pair {
    i: usize,
    j: usize,
}

impl Ord for Pair {
    fn cmp(&self, other: &Pair) -> Ordering {
        let res = other.i.cmp(&self.i);
        if let Ordering::Equal = res {
            other.j.cmp(&self.j)
        } else {
            res
        }
    }
}

impl PartialOrd for Pair {
    fn partial_cmp(&self, other: &Pair) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Solution {
    pub fn assign_bikes(workers: Vec<Vec<i32>>, bikes: Vec<Vec<i32>>) -> Vec<i32> {
        let mut btm: BTreeMap<i32, Vec<Pair>> = BTreeMap::new();
        let n = workers.len();
        let mut res: Vec<i32> = vec![0; n];
        let m = bikes.len();
        for i in 0..n {
            for j in 0..m {
                let worker = Point::new(&workers[i]);
                let bike = Point::new(&bikes[j]);
                let distance = worker.manhattan(&bike);
                btm.entry(distance).or_default().push(Pair { i, j });
            }
        }
        let mut workers: Vec<bool> = vec![true; n];
        let mut bikes: Vec<bool> = vec![true; m];
        for (_, mut pairs) in btm.into_iter() {
            pairs.sort_unstable();
            while let Some(p) = pairs.pop() {
                if workers[p.i] && bikes[p.j] {
                    let i = p.i;
                    let j = p.j;
                    workers[i] = false;
                    bikes[j] = false;
                    res[i] = j as i32;
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1057](https://leetcode.cn/problems/campus-bikes/description/) · [LeetCode #1057](https://leetcode.com/problems/campus-bikes/description/)。
