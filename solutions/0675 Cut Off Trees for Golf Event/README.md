# [675. 为高尔夫比赛砍树 (Cut Off Trees for Golf Event)](https://leetcode.cn/problems/cut-off-trees-for-golf-event/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/cut-off-trees-for-golf-event/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cut-off-trees-for-golf-event/description/) | 源码：[JavaScript](./675%20Cut%20Off%20Trees%20for%20Golf%20Event.js) · [Go](./675%20Cut%20Off%20Trees%20for%20Golf%20Event.go) · [Rust](./675%20Cut%20Off%20Trees%20for%20Golf%20Event.rs)

## 题目描述

<p>你被请来给一个要举办高尔夫比赛的树林砍树。树林由一个 <code>m x n</code> 的矩阵表示， 在这个矩阵中：</p>

<ul>
	<li><code>0</code> 表示障碍，无法触碰</li>
	<li><code>1</code> 表示地面，可以行走</li>
	<li><code>比 1 大的数</code> 表示有树的单元格，可以行走，数值表示树的高度</li>
</ul>

<p>每一步，你都可以向上、下、左、右四个方向之一移动一个单位，如果你站的地方有一棵树，那么你可以决定是否要砍倒它。</p>

<p>你需要按照树的高度从低向高砍掉所有的树，每砍过一颗树，该单元格的值变为 <code>1</code>（即变为地面）。</p>

<p>你将从 <code>(0, 0)</code> 点开始工作，返回你砍完所有树需要走的最小步数。 如果你无法砍完所有的树，返回 <code>-1</code> 。</p>

<p>可以保证的是，没有两棵树的高度是相同的，并且你至少需要砍倒一棵树。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/trees1.jpg" style="width: 242px; height: 242px;" />
<pre>
<strong>输入：</strong>forest = [[1,2,3],[0,0,4],[7,6,5]]
<strong>输出：</strong>6
<strong>解释：</strong>沿着上面的路径，你可以用 6 步，按从最矮到最高的顺序砍掉这些树。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/trees2.jpg" style="width: 242px; height: 242px;" />
<pre>
<strong>输入：</strong>forest = [[1,2,3],[0,0,0],[7,6,5]]
<strong>输出：</strong>-1
<strong>解释：</strong>由于中间一行被障碍阻塞，无法访问最下面一行中的树。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>forest = [[2,3,4],[0,0,5],[8,7,6]]
<strong>输出：</strong>6
<strong>解释：</strong>可以按与示例 1 相同的路径来砍掉所有的树。
(0,0) 位置的树，可以直接砍去，不用算步数。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == forest.length</code></li>
	<li><code>n == forest[i].length</code></li>
	<li><code>1 <= m, n <= 50</code></li>
	<li><code>0 <= forest[i][j] <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 优先队列（A\* 算法）

> **思考**
>
> 必须按树高递增砍完，高度互异。总路程是相邻目标之间最短路之和。网格可达 $50\times 50$，朴素 BFS 多次尚可，障碍多时可用估价加速。
>
> 先收集并按高度排序，再对相邻两点做 A*：堆键为已走路程加曼哈顿估价。终点首次出堆即最短；不可达返回 $-1$。

题目的一个关键信息是“所有树的高度都不同”，要按照从小到大的顺序依次砍树，因此，我们先遍历树林，找出所有树及对应的坐标点。然后将树按照高度升序排列。

接下来就是找相邻两个点之间的最短距离。可以用 BFS，A\* 算法优化搜索。

A\* 算法主要思想如下：

1. 将 BFS 队列转换为优先队列（小根堆）；
1. 队列中的每个元素为 `(dist[state] + f(state), state)`，`dist[state]` 表示从起点到当前 state 的距离，`f(state)` 表示从当前 state 到终点的估计距离，这两个距离之和作为堆排序的依据；
1. 当终点第一次出队时，说明找到了从起点到终点的最短路径，直接返回对应的 step；
1. `f(state)` 是估价函数，并且估价函数要满足 `f(state) <= g(state)`，其中 `g(state)` 表示 state 到终点的真实距离；
1. A\* 算法只能保证终点第一次出队时，即找到了一条从起点到终点的最小路径，不能保证其他点出队时也是从起点到当前点的最短路径。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Trees must be cut in increasing unique height. The total walk is the sum of shortest paths between consecutive targets.
>
> Sort trees by height, then A* each pair: heap key is distance plus Manhattan estimate. The first time the target pops is optimal; unreachable yields $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维森林矩阵 forest"]) --> A["收集所有树 (高度 大于 1) 并按高度升序排序"]
    A --> B["设当前起点 cur = (0, 0)，总步数 total = 0"]
    B --> C{"还有下一棵目标树 target?"}
    C -->|"否"| Z(["返回总最短步数 total"])
    C -->|"是"| D["用 A* 优先队列（步数+曼哈顿估价）寻路至 target"]
    D --> E{"target 是否可达?"}
    E -->|"否"| F(["返回 -1"])
    E -->|"是"| G["total 累加步数并更新 cur = target"]
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[675 Cut Off Trees for Golf Event.js](./675%20Cut%20Off%20Trees%20for%20Golf%20Event.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cut-off-trees-for-golf-event/description/
 */

/**
 * @param {number[][]} forest
 * @return {number}
 */
const cutOffTree = (forest) => {
  const treeHeights = forest.flat().filter((height) => height > 1).sort((a, b) => a - b);
  let currentPosition = [0, 0];
  let totalDistance = 0;

  while (treeHeights.length) {
    const gridCopy = forest.map((row) => [...row]);
    const result = findDistance(currentPosition, treeHeights.shift(), gridCopy);
    if (result === null) return -1;
    const [nextPosition, distance] = result;
    currentPosition = nextPosition;
    totalDistance += distance;
  }
  return totalDistance;

  function findDistance(startPosition, targetHeight, grid) {
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let queue = [startPosition];
    let distance = 0;

    while (queue.length) {
      const nextLevel = [];

      for (const [row, col] of queue) {
        if (grid[row][col] === targetHeight) return [[row, col], distance];
        if (!grid[row][col]) continue;

        for (const [deltaRow, deltaCol] of directions) {
          const newRow = row + deltaRow;
          const newCol = col + deltaCol;
          if (
            newRow >= 0 && newRow < grid.length && newCol >= 0
            && newCol < grid[0].length && grid[newRow][newCol]
          ) {
            nextLevel.push([newRow, newCol]);
          }
        }
        grid[row][col] = 0;
      }
      distance += 1;
      queue = nextLevel;
    }
    return null;
  }
};
```

### Go

> 源码：[675 Cut Off Trees for Golf Event.go](./675%20Cut%20Off%20Trees%20for%20Golf%20Event.go)

```go
// @desc see:https://leetcode.com/problems/cut-off-trees-for-golf-event/description/

var dirs = [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

type tree struct {
	height int
	pos    int
}

func cutOffTree(forest [][]int) int {
	row, col := len(forest), len(forest[0])
	f := func(a, b int) int {
		return abs(a/col-b/col) + abs(a%col-b%col)
	}
	bfs := func(start, end int) int {
		q := hp{{f(start, end), start}}
		heap.Init(&q)
		dist := map[int]int{start: 0}
		for q.Len() > 0 {
			state := heap.Pop(&q).(pair).pos
			if state == end {
				return dist[state]
			}
			step := dist[state]
			for k := 0; k < 4; k++ {
				x, y := state/col+dirs[k][0], state%col+dirs[k][1]
				if x >= 0 && x < row && y >= 0 && y < col && forest[x][y] != 0 {
					nxt := x*col + y
					if d, ok := dist[nxt]; !ok || d > step+1 {
						dist[nxt] = step + 1
						heap.Push(&q, pair{dist[nxt] + f(nxt, end), nxt})
					}
				}
			}
		}
		return -1
	}

	var trees []tree
	for i := 0; i < row; i++ {
		for j := 0; j < col; j++ {
			if forest[i][j] > 1 {
				trees = append(trees, tree{forest[i][j], i*col + j})
			}
		}
	}
	sort.Slice(trees, func(i, j int) bool {
		return trees[i].height < trees[j].height
	})

	ans, start := 0, 0
	for _, t := range trees {
		step := bfs(start, t.pos)
		if step == -1 {
			return -1
		}
		ans += step
		start = t.pos
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

type pair struct{ prio, pos int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].prio < h[j].prio }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[675 Cut Off Trees for Golf Event.rs](./675%20Cut%20Off%20Trees%20for%20Golf%20Event.rs)

```rust
// @desc see:https://leetcode.com/problems/cut-off-trees-for-golf-event/description/

use std::collections::HashSet;
use std::collections::VecDeque;

const DIRS: [[i32; 2]; 4] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

impl Solution {
    pub fn cut_off_tree(forest: Vec<Vec<i32>>) -> i32 {
        let (row, col) = (forest.len() as i32, forest[0].len() as i32);

        let bfs = |start: i32, end: i32| -> i32 {
            let mut queue = VecDeque::new();
            let mut vis = HashSet::new();
            queue.push_back(start);
            vis.insert(start);
            let mut step = 0;
            while !queue.is_empty() {
                let n = queue.len();
                for _ in 0..n {
                    let state = queue.pop_front().unwrap();
                    if state == end {
                        return step;
                    }
                    for k in 0..4 {
                        let x = state / col + DIRS[k][0];
                        let y = (state % col) + DIRS[k][1];
                        let nxt = x * col + y;
                        if x >= 0
                            && x < row
                            && y >= 0
                            && y < col
                            && forest[x as usize][y as usize] != 0
                            && !vis.contains(&nxt)
                        {
                            queue.push_back(nxt);
                            vis.insert(nxt);
                        }
                    }
                }
                step += 1;
            }
            -1
        };

        let mut trees = Vec::new();
        for i in 0..row {
            for j in 0..col {
                let height = forest[i as usize][j as usize];
                if height > 1 {
                    trees.push((height, i * col + j));
                }
            }
        }
        trees.sort();

        let (mut ans, mut start) = (0, 0);
        for t in &trees {
            let end = t.1;
            let step = bfs(start, end);
            if step == -1 {
                return -1;
            }
            ans += step;
            start = end;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #675](https://leetcode.cn/problems/cut-off-trees-for-golf-event/description/) · [LeetCode #675](https://leetcode.com/problems/cut-off-trees-for-golf-event/description/)。
