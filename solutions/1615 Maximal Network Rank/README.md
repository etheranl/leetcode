# [1615. 最大网络秩 (Maximal Network Rank)](https://leetcode.cn/problems/maximal-network-rank/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`
>
> [力扣中文题面](https://leetcode.cn/problems/maximal-network-rank/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximal-network-rank/description/) | 源码：[JavaScript](./1615%20Maximal%20Network%20Rank.js) · [Go](./1615%20Maximal%20Network%20Rank.go) · [Rust](./1615%20Maximal%20Network%20Rank.rs)

## 题目描述

<p><code>n</code> 座城市和一些连接这些城市的道路 <code>roads</code> 共同组成一个基础设施网络。每个 <code>roads[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 都表示在城市 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间有一条双向道路。</p>

<p>两座不同城市构成的 <strong>城市对</strong> 的 <strong>网络秩</strong> 定义为：与这两座城市 <strong>直接</strong> 相连的道路总数。如果存在一条道路直接连接这两座城市，则这条道路只计算 <strong>一次</strong> 。</p>

<p>整个基础设施网络的 <strong>最大网络秩</strong> 是所有不同城市对中的 <strong>最大网络秩</strong> 。</p>

<p>给你整数 <code>n</code> 和数组 <code>roads</code>，返回整个基础设施网络的 <strong>最大网络秩</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/ex1.png" style="width: 292px; height: 172px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 4, roads = [[0,1],[0,3],[1,2],[1,3]]
<strong>输出：</strong>4
<strong>解释：</strong>城市 0 和 1 的网络秩是 4，因为共有 4 条道路与城市 0 或 1 相连。位于 0 和 1 之间的道路只计算一次。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/ex2.png" style="width: 292px; height: 172px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 5, roads = [[0,1],[0,3],[1,2],[1,3],[2,3],[2,4]]
<strong>输出：</strong>5
<strong>解释：</strong>共有 5 条道路与城市 1 或 2 相连。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 8, roads = [[0,1],[1,2],[2,3],[2,4],[5,6],[5,7]]
<strong>输出：</strong>5
<strong>解释：</strong>2 和 5 的网络秩为 5，注意并非所有的城市都需要连接起来。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 100</code></li>
	<li><code>0 <= roads.length <= n * (n - 1) / 2</code></li>
	<li><code>roads[i].length == 2</code></li>
	<li><code>0 <= a<sub>i</sub>, b<sub>i</sub> <= n-1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>每对城市之间 <strong>最多只有一条</strong> 道路相连</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 网络秩是两座城市的度数之和，若它们之间有边则再减一以免重复计算。城市数量通常不大，枚举所有无序对即可。
>
> 若每对城市都回头扫描道路列表，判断相邻的代价会乘上道路条数。
>
> 建边时用一维数组 $\textit{cnt}$ 累加度数，用二维数组 $g$ 以 $0/1$ 记下是否相邻。枚举 $a \lt b$ 时秩为 $\textit{cnt}[a] + \textit{cnt}[b] - g[a][b]$，二重循环取最大值。

我们可以用一维数组 $\textit{cnt}$ 记录每个城市的度，用二维数组 $g$ 记录每对城市之间是否有道路相连，如果城市 $a$ 和城市 $b$ 之间有道路相连，则 $g[a][b] = g[b][a] = 1$，否则 $g[a][b] = g[b][a] = 0$。

接下来，我们枚举每对城市 $(a, b)$，其中 $a \lt b$，计算它们的网络秩，即 $\textit{cnt}[a] + \textit{cnt}[b] - g[a][b]$，取其中的最大值即为答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是城市的数量。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Network rank is the sum of two cities' degrees, minus one if they share a road. The number of cities is small enough to try every unordered pair.
>
> Scanning the road list for every pair multiplies the adjacency test by the number of roads.
>
> While the edges are inserted, a degree array $\textit{cnt}$ and a $0/1$ matrix $g$ record both quantities. For each $a \lt b$ the rank is $\textit{cnt}[a] + \textit{cnt}[b] - g[a][b]$, and the double loop keeps the maximum.

We can use a one-dimensional array $\textit{cnt}$ to record the degree of each city and a two-dimensional array $g$ to record whether there is a road between each pair of cities. If there is a road between city $a$ and city $b$, then $g[a][b] = g[b][a] = 1$; otherwise, $g[a][b] = g[b][a] = 0$.

Next, we enumerate each pair of cities $(a, b)$, where $a \lt b$, and calculate their network rank, which is $\textit{cnt}[a] + \textit{cnt}[b] - g[a][b]$. The maximum value among these is the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of cities.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城市数 n 与道路 roads"]) --> A["建邻接矩阵 g 标记连边并统计度数 cnt"]
    A --> B["枚举所有无序城市对 a 小于 b"]
    B --> C["计算秩 rank = cnt[a] + cnt[b] - g[a][b]"]
    C --> D["用 rank 更新最大网络秩 ans"]
    D --> E{"所有城市对枚举完成?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1615 Maximal Network Rank.js](./1615%20Maximal%20Network%20Rank.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximal-network-rank/description/
 */

/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
function maximalNetworkRank(n, roads) {
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    const cnt = Array(n).fill(0);
    for (const [a, b] of roads){
        g[a][b] = 1;
        g[b][a] = 1;
        ++cnt[a];
        ++cnt[b];
    }
    let ans = 0;
    for(let a = 0; a < n; ++a){
        for(let b = a + 1; b < n; ++b){
            ans = Math.max(ans, cnt[a] + cnt[b] - g[a][b]);
        }
    }
    return ans;
}
```

### Go

> 源码：[1615 Maximal Network Rank.go](./1615%20Maximal%20Network%20Rank.go)

```go
// @desc see:https://leetcode.com/problems/maximal-network-rank/description/

func maximalNetworkRank(n int, roads [][]int) (ans int) {
	g := make([][]int, n)
	cnt := make([]int, n)
	for i := range g {
		g[i] = make([]int, n)
	}
	for _, r := range roads {
		a, b := r[0], r[1]
		g[a][b], g[b][a] = 1, 1
		cnt[a]++
		cnt[b]++
	}
	for a := 0; a < n; a++ {
		for b := a + 1; b < n; b++ {
			ans = max(ans, cnt[a]+cnt[b]-g[a][b])
		}
	}
	return
}
```

### Rust

> 源码：[1615 Maximal Network Rank.rs](./1615%20Maximal%20Network%20Rank.rs)

```rust
// @desc see:https://leetcode.com/problems/maximal-network-rank/description/

struct BitSet(Box<[u8]>);

impl BitSet {
    fn new(n: usize) -> Self {
        Self(vec![0; n.div_ceil(8)].into_boxed_slice())
    }

    fn get(&self, index: usize) -> bool {
        self.0[index / 8] & (1 << (index % 8)) != 0
    }

    fn set(&mut self, index: usize) {
        self.0[index / 8] |= 1 << (index % 8);
    }
}

impl Solution {
    pub fn maximal_network_rank(n: i32, roads: Vec<Vec<i32>>) -> i32 {
        let n = n.cast_unsigned() as usize;
        let mut degrees = vec![0_u8; n].into_boxed_slice();
        let mut connected = BitSet::new(n * n);

        for road in roads {
            let [from, to] = road.try_into().ok().unwrap();
            let from = from.cast_unsigned() as usize;
            let to = to.cast_unsigned() as usize;

            degrees[from] += 1;
            degrees[to] += 1;

            let (from, to) = if to < from { (to, from) } else { (from, to) };

            connected.set(n * from + to);
        }

        let mut result = 0;

        for (from, &from_degree) in degrees.iter().enumerate() {
            let base_index = n * from;
            let mut to = from;

            loop {
                to += 1;

                if let Some(&to_degree) = degrees.get(to) {
                    result = result.max(from_degree + to_degree - u8::from(connected.get(base_index + to)));
                } else {
                    break;
                }
            }
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1615](https://leetcode.cn/problems/maximal-network-rank/description/) · [LeetCode #1615](https://leetcode.com/problems/maximal-network-rank/description/)。
