# [3607. 电网维护 (Power Grid Maintenance)](https://leetcode.cn/problems/power-grid-maintenance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`数组`、`哈希表`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/power-grid-maintenance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/power-grid-maintenance/description/) | 源码：[JavaScript](./3607%20Power%20Grid%20Maintenance.js) · [Go](./3607%20Power%20Grid%20Maintenance.go) · [Rust](./3607%20Power%20Grid%20Maintenance.rs)

## 题目描述

<p data-end="401" data-start="120">给你一个整数 <code data-end="194" data-start="191">c</code>，表示 <code data-end="211" data-start="208">c</code> 个电站，每个电站有一个唯一标识符 <code>id</code>，从 1 到 <code>c</code>&nbsp;编号。</p>

<p data-end="401" data-start="120">这些电站通过 <code data-end="295" data-start="292">n</code> 条&nbsp;<strong>双向&nbsp;</strong>电缆互相连接，表示为一个二维数组 <code data-end="357" data-start="344">connections</code>，其中每个元素 <code data-end="430" data-start="405">connections[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示电站 <code>u<sub>i</sub></code> 和电站 <code>v<sub>i</sub></code> 之间的连接。直接或间接连接的电站组成了一个&nbsp;<strong>电网&nbsp;</strong>。</p>

<p data-end="626" data-start="586">最初，<strong>所有&nbsp;</strong>电站均处于在线（正常运行）状态。</p>

<p data-end="720" data-start="628">另给你一个二维数组 <code data-end="667" data-start="658">queries</code>，其中每个查询属于以下&nbsp;<strong>两种类型之一&nbsp;</strong>：</p>

<ul data-end="995" data-start="722">
	<li data-end="921" data-start="722">
	<p data-end="921" data-start="724"><code data-end="732" data-start="724">[1, x]</code>：请求对电站 <code data-end="782" data-start="779">x</code> 进行维护检查。如果电站 <code>x</code> 在线，则它自行解决检查。如果电站 <code>x</code> 已离线，则检查由与 <code>x</code> 同一&nbsp;<strong>电网&nbsp;</strong>中&nbsp;<strong>编号最小&nbsp;</strong>的在线电站解决。如果该电网中&nbsp;<strong>不存在&nbsp;</strong>任何&nbsp;<strong>在线&nbsp;</strong>电站，则返回 -1。</p>
	</li>
	<li data-end="995" data-start="923">
	<p data-end="995" data-start="925"><code data-end="933" data-start="925">[2, x]</code>：电站 <code data-end="946" data-start="943">x</code> 离线（即变为非运行状态）。</p>
	</li>
</ul>

<p data-end="1106" data-start="997">返回一个整数数组，表示按照查询中出现的顺序，所有类型为 <code data-end="1080" data-start="1072">[1, x]</code> 的查询结果。</p>

<p data-end="1106" data-start="997"><strong>注意：</strong>电网的结构是固定的；离线（非运行）的节点仍然属于其所在的电网，且离线操作不会改变电网的连接性。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">c = 5, connections = [[1,2],[2,3],[3,4],[4,5]], queries = [[1,3],[2,1],[1,1],[2,2],[1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,2,3]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/powergrid.jpg" style="width: 361px; height: 42px;" /></p>

<ul>
	<li data-end="223" data-start="143">最初，所有电站 <code>{1, 2, 3, 4, 5}</code> 都在线，并组成一个电网。</li>
	<li data-end="322" data-start="226">查询 <code>[1,3]</code>：电站 3 在线，因此维护检查由电站 3 自行解决。</li>
	<li data-end="402" data-start="325">查询 <code>[2,1]</code>：电站 1 离线。剩余在线电站为 <code>{2, 3, 4, 5}</code>。</li>
	<li data-end="557" data-start="405">查询 <code>[1,1]</code>：电站 1 离线，因此检查由电网中编号最小的在线电站解决，即电站 2。</li>
	<li data-end="641" data-start="560">查询 <code>[2,2]</code>：电站 2 离线。剩余在线电站为 <code>{3, 4, 5}</code>。</li>
	<li data-end="800" data-start="644">查询 <code>[1,2]</code>：电站 2 离线，因此检查由电网中编号最小的在线电站解决，即电站 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">c = 3, connections = [], queries = [[1,1],[2,1],[1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,-1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li data-end="976" data-start="909">没有连接，因此每个电站是一个独立的电网。</li>
	<li data-end="1096" data-start="979">查询 <code>[1,1]</code>：电站 1 在线，且属于其独立电网，因此维护检查由电站 1 自行解决。</li>
	<li data-end="1135" data-start="1099">查询 <code>[2,1]</code>：电站 1 离线。</li>
	<li data-end="1237" data-start="1138">查询 <code>[1,1]</code>：电站 1 离线，且其电网中没有其他电站，因此结果为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="155" data-start="139"><code>1 &lt;= c &lt;= 10<sup>5</sup></code></li>
	<li data-end="213" data-start="158"><code>0 &lt;= n == connections.length &lt;= min(10<sup>5</sup>, c * (c - 1) / 2)</code></li>
	<li data-end="244" data-start="216"><code>connections[i].length == 2</code></li>
	<li data-end="295" data-start="247"><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= c</code></li>
	<li data-end="338" data-start="298"><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li data-end="374" data-start="341"><code>1 &lt;= queries.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li data-end="401" data-start="377"><code>queries[i].length == 2</code></li>
	<li data-end="436" data-start="404"><code>queries[i][0]</code> 为 1 或 2。</li>
	<li data-end="462" data-start="439"><code>1 &lt;= queries[i][1] &lt;= c</code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集 + 有序集合

> **思考**
>
> 连接关系在查询前已经固定，之后只会离线、不会加边。查询达 $2\times 10^5$，每次在电网内线性寻找最小在线编号不可行。
>
> 并查集预处理每个电站所属连通块。块内在线编号需要支持删除与查最小，有序集合恰好提供这两种操作。
>
> 初始将 $1\ldots c$ 插入各自根的有序集合。查询 $[1,x]$ 时若 $x$ 仍在集合中则返回 $x$，否则返回集合最小元（空则 $-1$）；查询 $[2,x]$ 将其从根集合中删除。

我们可以使用并查集（Union-Find）来维护电站之间的连接关系，从而确定每个电站所属的电网。对于每个电网，我们使用有序集合（如 Python 中的 `SortedList`、Java 中的 `TreeSet` 或 C++ 中的 `std::set`）来存储该电网中所有在线的电站编号，以便能够高效地查询和删除电站。

具体步骤如下：

1. 初始化并查集，处理所有连接关系，将连接的电站合并到同一个集合中。
2. 为每个电网创建一个有序集合，初始时将所有电站编号加入对应电网的集合中。
3. 遍历查询列表：
    - 对于查询 $[1, x]$，首先找到电站 $x$ 所属的电网根节点，然后检查该电网的有序集合：
        - 如果电站 $x$ 在线（存在于集合中），则返回 $x$。
        - 否则，返回集合中的最小编号电站（如果集合非空），否则返回 -1。
    - 对于查询 $[2, x]$，找到电站 $x$ 所属的电网根节点，并将电站 $x$ 从该电网的有序集合中删除，表示该电站离线。
4. 最后，返回所有类型为 $[1, x]$ 的查询结果。

时间复杂度 $O((c + n + q) \log c)$，空间复杂度 $O(c)$。其中 $c$ 是电站数量，而 $n$ 和 $q$ 分别是连接数量和查询数量。

## Solution Explanation (English)

### Solution 1: Union-Find + Sorted Set

> **Thinking**
>
> Connections are fixed before queries; later operations only take stations offline. With $2\times 10^5$ queries, a linear scan for the smallest online id in a grid is too slow.
>
> Union-find assigns each station to its component. Online ids in a component must support deletion and minimum queries, which an ordered set provides.
>
> Insert $1\ldots c$ into the ordered set of their roots. A $[1,x]$ query returns $x$ if it is still present, otherwise the set minimum (or $-1$). A $[2,x]$ query discards $x$ from its root set.

We can use Union-Find to maintain the connection relationships between power stations, thereby determining which grid each station belongs to. For each grid, we use a sorted set (such as `SortedList` in Python, `TreeSet` in Java, or `std::set` in C++) to store all online station IDs in that grid, allowing efficient querying and deletion of stations.

The specific steps are as follows:

1. Initialize the Union-Find structure and process all connection relationships, merging connected stations into the same set.
2. Create a sorted set for each grid, initially adding all station IDs to their corresponding grid's set.
3. Iterate through the query list:
    - For query $[1, x]$, first find the root node of the grid that station $x$ belongs to, then check that grid's sorted set:
        - If station $x$ is online (exists in the set), return $x$.
        - Otherwise, return the station with the smallest ID in the set (if the set is non-empty), otherwise return -1.
    - For query $[2, x]$, find the root node of the grid that station $x$ belongs to, and remove station $x$ from that grid's sorted set, indicating that the station is offline.
4. Finally, return all query results of type $[1, x]$.

The time complexity is $O((c + n + q) \log c)$, and the space complexity is $O(c)$, where $c$ is the number of stations, and $n$ and $q$ are the number of connections and queries, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入电站数 c、连接边与查询"]) --> A["用并查集预处理各电站所属连通块"]
    A --> B["为每个连通块根建立有序集合存入 1..c"]
    B --> C["依次读取查询 [op, x]"]
    C --> D{"op 等于 1 查询维护站?"}
    D -->|"是"| E["若 x 在线返回 x 否则取所在根集合最小元"]
    D -->|"否"| F["将 x 从其根的在线集合中移除"]
    E --> Z(["返回全部查询结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3607 Power Grid Maintenance.js](./3607%20Power%20Grid%20Maintenance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/power-grid-maintenance/description/
 */

/**
 * @param {number} c
 * @param {number[][]} connections
 * @param {number[][]} queries
 * @return {number[]}
 */
var processQueries = function(c, connections, queries) {
  const parent = new Int32Array(c + 1);
  const size = new Int32Array(c + 1);
  for (let i = 1; i <= c; i++) {
    parent[i] = i;
    size[i] = 1;
  }

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  for (const [u, v] of connections) {
    let pu = find(u);
    let pv = find(v);
    if (pu === pv) continue;
    if (size[pu] < size[pv]) {
      const tmp = pu;
      pu = pv;
      pv = tmp;
    }
    parent[pv] = pu;
    size[pu] += size[pv];
  }

  const comp = new Array(c + 1);
  for (let i = 1; i <= c; i++) {
    const root = find(i);
    if (!comp[root]) comp[root] = [];
    comp[root].push(i);
  }

  const ptr = new Int32Array(c + 1);
  const offline = new Uint8Array(c + 1);
  const ans = [];

  for (const [type, x] of queries) {
    if (type === 2) {
      offline[x] = 1;
    } else {
      if (!offline[x]) {
        ans.push(x);
      } else {
        const root = find(x);
        const list = comp[root];
        let p = ptr[root];
        while (p < list.length && offline[list[p]]) p++;
        ptr[root] = p;
        ans.push(p < list.length ? list[p] : -1);
      }
    }
  }
  return ans;
};
```

### Go

> 源码：[3607 Power Grid Maintenance.go](./3607%20Power%20Grid%20Maintenance.go)

```go
// @desc see:https://leetcode.com/problems/power-grid-maintenance/description/

func processQueries(c int, connections [][]int, queries [][]int) []int {
	parent := make([]int, c+1)
	size := make([]int, c+1)
	for i := 1; i <= c; i++ {
		parent[i] = i
		size[i] = 1
	}

	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}

	for _, conn := range connections {
		pu, pv := find(conn[0]), find(conn[1])
		if pu == pv {
			continue
		}
		if size[pu] < size[pv] {
			pu, pv = pv, pu
		}
		parent[pv] = pu
		size[pu] += size[pv]
	}

	comp := make([][]int, c+1)
	for i := 1; i <= c; i++ {
		root := find(i)
		comp[root] = append(comp[root], i)
	}

	ptr := make([]int, c+1)
	offline := make([]bool, c+1)
	var ans []int

	for _, q := range queries {
		typ, x := q[0], q[1]
		if typ == 2 {
			offline[x] = true
		} else {
			if !offline[x] {
				ans = append(ans, x)
			} else {
				root := find(x)
				list := comp[root]
				p := ptr[root]
				for p < len(list) && offline[list[p]] {
					p++
				}
				ptr[root] = p
				if p < len(list) {
					ans = append(ans, list[p])
				} else {
					ans = append(ans, -1)
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3607 Power Grid Maintenance.rs](./3607%20Power%20Grid%20Maintenance.rs)

```rust
// @desc see:https://leetcode.com/problems/power-grid-maintenance/description/

impl Solution {
    pub fn process_queries(c: i32, connections: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let c = c as usize;
        let mut parent: Vec<usize> = (0..=c).collect();
        let mut size = vec![1usize; c + 1];

        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        for conn in &connections {
            let mut pu = find(&mut parent, conn[0] as usize);
            let mut pv = find(&mut parent, conn[1] as usize);
            if pu == pv {
                continue;
            }
            if size[pu] < size[pv] {
                std::mem::swap(&mut pu, &mut pv);
            }
            parent[pv] = pu;
            size[pu] += size[pv];
        }

        let mut comp = vec![Vec::new(); c + 1];
        for i in 1..=c {
            let root = find(&mut parent, i);
            comp[root].push(i);
        }

        let mut ptr = vec![0usize; c + 1];
        let mut offline = vec![false; c + 1];
        let mut ans = Vec::new();

        for q in queries {
            let t = q[0];
            let x = q[1] as usize;
            if t == 2 {
                offline[x] = true;
            } else if !offline[x] {
                ans.push(x as i32);
            } else {
                let root = find(&mut parent, x);
                let list = &comp[root];
                let mut p = ptr[root];
                while p < list.len() && offline[list[p]] {
                    p += 1;
                }
                ptr[root] = p;
                ans.push(if p < list.len() { list[p] as i32 } else { -1 });
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3607](https://leetcode.cn/problems/power-grid-maintenance/description/) · [LeetCode #3607](https://leetcode.com/problems/power-grid-maintenance/description/)。
