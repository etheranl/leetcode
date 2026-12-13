# [3923. 得到目标点的最少代数 (Minimum Generations to Target Point)](https://leetcode.cn/problems/minimum-generations-to-target-point/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-generations-to-target-point/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-generations-to-target-point/description/) | 源码：[JavaScript](./3923%20Minimum%20Generations%20to%20Target%20Point.js) · [Go](./3923%20Minimum%20Generations%20to%20Target%20Point.go) · [Rust](./3923%20Minimum%20Generations%20to%20Target%20Point.rs)

## 题目描述

<p>给你一个二维整数数组 <code>points</code> ，其中 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>, z<sub>i</sub>]</code> 表示三维空间中的一个点，以及一个表示目标点的整数数组 <code>target</code> 。</p>

<p>定义&nbsp;<strong>第 0 代&nbsp;</strong>为初始点列表。对于每个整数 <code>k &gt;= 1</code>，按如下方式形成第 <code>k</code> 代：</p>

<ul>
	<li>考虑从第 0 代到第 <code>k - 1</code> 代产生的所有点中提取的每一对两个&nbsp;<strong>不同的&nbsp;</strong>点 <code>a = [x<sub>1</sub>, y<sub>1</sub>, z<sub>1</sub>]</code> 和 <code>b = [x<sub>2</sub>, y<sub>2</sub>, z<sub>2</sub>]</code>。</li>
	<li>对于每一对这样的点，计算 <code>c = [floor((x<sub>1</sub> + x<sub>2</sub>) / 2), floor((y<sub>1</sub> + y<sub>2</sub>) / 2), floor((z<sub>1</sub> + z<sub>2</sub>) / 2)]</code> 并将每一个这样的 <code>c</code> 收集到第 <code>k</code> 代中。</li>
	<li>第 <code>k</code> 代中的所有点都是由第 0 代到第 <code>k - 1</code> 代中的点&nbsp;<strong>同时&nbsp;</strong>产生的。</li>
	<li>在第 <code>k</code> 代形成之后，第 <code>k</code> 代中的点将被视为可用于形成后代。</li>
</ul>

<p>返回使 <code>target</code> 出现在第 0 代到第 <code>k</code> 代之中的&nbsp;<strong>最小&nbsp;</strong>整数 <code>k</code>。如果 <code>target</code> 已经在初始点中，则返回 0。如果无法获得 <code>target</code>，则返回 -1。</p>

<p>注意：</p>

<ul>
	<li><strong>floor</strong> 表示向&nbsp;<strong>下&nbsp;</strong>取整到最接近的整数。</li>
	<li>“两个&nbsp;<strong>不同的&nbsp;</strong>点”意味着选择的两个点必须具有&nbsp;<strong>不同的</strong> <code>(x, y, z)</code> 坐标。一个点不能与自身配对，并且具有&nbsp;<strong>完全相同&nbsp;</strong>坐标的两个点也不可以配对。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[0,0,0],[6,6,6]], target = [3,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>第 0 代：</strong> 初始 <code>points = [[0, 0, 0], [6, 6, 6]]</code>。</li>
	<li><code>target = [3, 3, 3]</code> 不存在于第 0 代中。</li>
	<li><strong>第 1 代：</strong> 对于第 0 代中的每一对点，我们创建新的点。
	<ul>
		<li>使用 <code>[0, 0, 0]</code> 和 <code>[6, 6, 6]</code>，我们生成 <code>[3, 3, 3]</code>。</li>
	</ul>
	</li>
	<li>第 1 代之后，<code>points = [[0, 0, 0], [6, 6, 6], [3, 3, 3]]</code>。</li>
	<li><code>target = [3, 3, 3]</code> 在第 1 代中被找到，因此最小的 <code>k</code> 为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[0,0,0],[5,5,5]], target = [1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>第 0 代：</strong> 初始 <code>points = [[0, 0, 0], [5, 5, 5]]</code>。</li>
	<li><code>target = [1, 1, 1]</code> 不存在于第 0 代中。</li>
	<li><strong>第 1 代：</strong> 对于第 0 代中的每一对点，我们创建新的点。
	<ul>
		<li>使用 <code>[0, 0, 0]</code> 和 <code>[5, 5, 5]</code>，我们生成 <code>[2, 2, 2]</code>。</li>
	</ul>
	</li>
	<li>第 1 代之后，<code>points = [[0, 0, 0], [5, 5, 5], [2, 2, 2]]</code>。</li>
	<li><strong>第 2 代：</strong> 对于第 1 代之后可用的每一对点，我们创建新的点。
	<ul>
		<li>使用 <code>[0, 0, 0]</code> 和 <code>[5, 5, 5]</code>，我们生成 <code>[2, 2, 2]</code>。</li>
		<li>使用 <code>[0, 0, 0]</code> 和 <code>[2, 2, 2]</code>，我们生成 <code>[1, 1, 1]</code>。</li>
		<li>使用 <code>[5, 5, 5]</code> 和 <code>[2, 2, 2]</code>，我们生成 <code>[3, 3, 3]</code>。</li>
	</ul>
	</li>
	<li>第 2 代之后，<code>points = [[0, 0, 0], [5, 5, 5], [2, 2, 2], [1, 1, 1], [3, 3, 3]]</code>。</li>
	<li><code>target = [1, 1, 1]</code> 在第 2 代中被找到，因此最小的 <code>k</code> 为 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[0,0,0],[2,2,2],[3,3,3]], target = [2,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>第 0 代：</strong> 初始 <code>points = [[0, 0, 0], [2, 2, 2], [3, 3, 3]]</code>。</li>
	<li><code>target = [2, 2, 2]</code> 已经存在于第 0 代中，因此最小的 <code>k</code> 为 0。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">points = [[1,2,3]], target = [5,5,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>只有一个初始点可用，因此无法生成新点。</li>
	<li>因此，无法获得目标，答案为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 20</code></li>
	<li><code>points[i] = [x<sub>i</sub>, y<sub>i</sub>, z<sub>i</sub>]</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>, z<sub>i</sub> &lt;= 6</code></li>
	<li><code>target.length == 3</code></li>
	<li><code>​​​​​​​0 &lt;= target[i] &lt;= 6</code></li>
	<li>初始点集合不包含重复项。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 点数至多 $20$，坐标不超过 $6$，但代数扩张若按点对枚举中点，集合会迅速重复。中点运算 $\lfloor(a+b)/2\rfloor$ 在每个坐标上独立，且坐标很小。
>
> 一维上看， $x$ 能被生成当且仅当它落在已有点该维坐标的凸包内，并满足对 $2^k$ 的同余障碍（向下取整会丢失低位）。三维同时成立时的最小 $k$ 即答案。
>
> 仓库中该题尚无实现代码，思考止于「各维独立、由整除向下取整的可生成性分析 $k$」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There are at most $20$ points and coordinates are at most $6$, yet expanding generations by pairing midpoints repeats many points. The map $\lfloor(a+b)/2\rfloor$ acts independently on each coordinate.
>
> In one dimension, $x$ is generable only if it lies in the convex hull of existing coordinates and clears the congruence obstruction created by integer division (low bits are discarded). The answer is the smallest $k$ that works in all three dimensions at once.
>
> This directory has no implemented solution yet; the walkthrough stops at that per-axis analysis.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始点集 points 与 target"]) --> A["三维坐标压缩编码为 343 状态"]
    A --> B["初始点入队并标记 seen 数组"]
    B --> C{"当前代队列是否为空?"}
    C -->|"否"| D["枚举队内点与已有点求向下取整中点"]
    D --> E{"新中点等于 target?"}
    E -->|"是"| Z(["返回当前扩张代数 k"])
    E -->|"否"| F["未访问中点入下一代队列并继续"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3923 Minimum Generations to Target Point.js](./3923%20Minimum%20Generations%20to%20Target%20Point.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-generations-to-target-point/description/
 */

/**
 * @param {number[][]} points
 * @param {number[]} target
 * @return {number}
 */
var minGenerations = function(points, target) {
  const encode = (x, y, z) => x * 49 + y * 7 + z;
  const targetCode = encode(target[0], target[1], target[2]);
  const seen = new Uint8Array(343);
  const pts = [];
  for (const [x, y, z] of points) {
    const c = encode(x, y, z);
    if (c === targetCode) return 0;
    if (!seen[c]) {
      seen[c] = 1;
      pts.push([x, y, z]);
    }
  }
  let k = 0, total = 0;
  for (let i = 0; i < pts.length; i++) {
    if (i === total) {
      total = pts.length;
      k++;
    }
    const [x1, y1, z1] = pts[i];
    for (let j = 0; j < i; j++) {
      const [x2, y2, z2] = pts[j];
      const nx = (x1 + x2) >> 1;
      const ny = (y1 + y2) >> 1;
      const nz = (z1 + z2) >> 1;
      const c = encode(nx, ny, nz);
      if (seen[c]) continue;
      if (c === targetCode) return k;
      seen[c] = 1;
      pts.push([nx, ny, nz]);
    }
  }
  return -1;
};
```

### Go

> 源码：[3923 Minimum Generations to Target Point.go](./3923%20Minimum%20Generations%20to%20Target%20Point.go)

```go
// @desc see:https://leetcode.com/problems/minimum-generations-to-target-point/description/

import "maps"
func minGenerations(points [][]int, target []int) int {
	type point struct{ x, y, z int }
	tar := point{target[0], target[1], target[2]}

	cur := make(map[point]struct{}, len(points))
	for _, p := range points {
		cur[point{p[0], p[1], p[2]}] = struct{}{}
	}

	for ans := 0; ; ans++ {
		if _, ok := cur[tar]; ok {
			return ans
		}

		nxt := maps.Clone(cur)
		for p := range cur {
			for q := range cur {
				nxt[point{(p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2}] = struct{}{}
			}
		}

		if len(nxt) == len(cur) {
			return -1
		}

		cur = nxt
	}
}
```

### Rust

> 源码：[3923 Minimum Generations to Target Point.rs](./3923%20Minimum%20Generations%20to%20Target%20Point.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-generations-to-target-point/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_generations(points: Vec<Vec<i32>>, target: Vec<i32>) -> i32 {
        let tar = [target[0] as i64, target[1] as i64, target[2] as i64];
        let mut cur: HashSet<[i64; 3]> = points
            .into_iter()
            .map(|p| [p[0] as i64, p[1] as i64, p[2] as i64])
            .collect();

        let mut ans = 0;
        loop {
            if cur.contains(&tar) {
                return ans;
            }
            let mut nxt = cur.clone();
            for &p in &cur {
                for &q in &cur {
                    nxt.insert([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]);
                }
            }
            if nxt.len() == cur.len() {
                return -1;
            }
            cur = nxt;
            ans += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3923](https://leetcode.cn/problems/minimum-generations-to-target-point/description/) · [LeetCode #3923](https://leetcode.com/problems/minimum-generations-to-target-point/description/)。
