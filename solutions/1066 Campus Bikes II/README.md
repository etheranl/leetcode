# [1066. 校园自行车分配 II (Campus Bikes II) 🔒](https://leetcode.cn/problems/campus-bikes-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`、`匈牙利算法`、`二分图`、`图的匹配`、`最小费用流`、`SSP 算法`、`网络流`
>
> [力扣中文题面](https://leetcode.cn/problems/campus-bikes-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/campus-bikes-ii/description/) | 源码：[JavaScript](./1066%20Campus%20Bikes%20II.js) · [Go](./1066%20Campus%20Bikes%20II.go) · [Rust](./1066%20Campus%20Bikes%20II.rs)

## 题目描述

<p>在由 2D 网格表示的校园里有&nbsp;<code>n</code>&nbsp;位工人（<code>worker</code>）和 <code>m</code>&nbsp;辆自行车（<code>bike</code>），<code>n &lt;= m</code>。所有工人和自行车的位置都用网格上的 2D 坐标表示。</p>

<p>我们为每一位工人分配一辆专属自行车，使每个工人与其分配到的自行车之间的 <strong>曼哈顿距离</strong> 最小化。</p>

<p>返回 <code>每个工人与分配到的自行车之间的曼哈顿距离的最小可能总和</code> 。</p>

<p><code>p1</code> 和&nbsp;<code>p2</code>&nbsp;之间的 <strong>曼哈顿距离</strong> 为&nbsp;<code>Manhattan(p1, p2) = |p1.x - p2.x| + |p1.y - p2.y|</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1261_example_1_v2.png" /></p>

<pre>
<strong>输入：</strong>workers = [[0,0],[2,1]], bikes = [[1,2],[3,3]]
<strong>输出：</strong>6
<strong>解释：</strong>
自行车 0 分配给工人 0，自行车 1 分配给工人 1 。分配得到的曼哈顿距离都是 3, 所以输出为 6 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/1261_example_2_v2.png" /></p>

<pre>
<strong>输入：</strong>workers = [[0,0],[1,1],[2,0]], bikes = [[1,0],[2,2],[2,1]]
<strong>输出：</strong>4
<strong>解释：</strong>
先将自行车 0 分配给工人 0，再将自行车 1 分配给工人 1（或工人 2），自行车 2 给工人 2（或工人 1）。如此分配使得曼哈顿距离的总和为 4。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入：</strong>workers = [[0,0],[1,0],[2,0],[3,0],[4,0]], bikes = [[0,999],[1,999],[2,999],[3,999],[4,999]]
<strong>输出：</strong>4995
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == workers.length</code></li>
	<li><code>m == bikes.length</code></li>
	<li><code>1 &lt;= n &lt;= m &lt;= 10</code></li>
	<li><code>workers[i].length == 2</code></li>
	<li><code>bikes[i].length == 2</code></li>
	<li><code>0 &lt;= workers[i][0], workers[i][1], bikes[i][0], bikes[i][1] &lt; 1000</code></li>
	<li>所有的工人和自行车的位置都是 <strong>不同</strong>&nbsp;的。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 工人与自行车至多 $10$ 个，全排列分配为 $m!\,P(m,n)$，偏大。已分配的自行车集合可用 $m$ 位掩码表示，状态数 $n\cdot 2^m$ 可接受。
>
> $f[i][j]$ 为前 $i$ 个工人使用集合 $j$ 的最小总距离。枚举 $j$ 中为 $1$ 的第 $k$ 辆车，从 $f[i-1][j\oplus 2^k]$ 加上这对曼哈顿距离转移。
>
> 答案为第 $n$ 行的最小值。

我们定义 $f[i][j]$ 表示前 $i$ 个工人分配到自行车的状态为 $j$ 时的最小曼哈顿距离总和，其中 $j$ 是一个二进制数，表示自行车的分配情况。初始时 $f[0][0]=0$，其余 $f[0][j]=+\infty$。

考虑 $f[i][j]$，我们枚举第 $i$ 个工人分配到的自行车的编号 $k$，那么 $f[i][j]$ 可以从 $f[i-1][j\oplus 2^k]$ 转移而来，其中 $\oplus$ 表示异或运算。这是因为 $f[i-1][j\oplus 2^k]$ 表示前 $i-1$ 个工人分配到自行车的状态为 $j\oplus 2^k$ 时的最小曼哈顿距离总和，而第 $i$ 个工人分配到自行车 $k$ 时，其曼哈顿距离为 $|\textit{worker}[i]-\textit{bike}[k]|$，其中 $|x|$ 表示 $x$ 的绝对值。因此我们可以列出状态转移方程：

$$
f[i][j]=\min_{k=0}^{m-1}\{f[i-1][j\oplus 2^k]+|\textit{worker}[i]-\textit{bike}[k]|\}
$$

最终的答案为 $\min_{j=0}^{2^m-1}\{f[n][j]\}$。

时间复杂度 $O(nm 2^m)$，空间复杂度 $O(n 2^m)$。其中 $n$ 和 $m$ 分别是工人和自行车的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> At most ten workers and bikes; listing assignments is $P(m,n)$. The set of used bikes is an $m$-bit mask, so $n\cdot 2^m$ states fit.
>
> $f[i][j]$ is the least total distance after $i$ workers using mask $j$. For each bit $k$ set in $j$ we come from $f[i-1][j\oplus 2^k]$ plus that pair’s Manhattan distance.
>
> The answer is the minimum of row $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 workers 与 bikes"]) --> A["初始化 f[n + 1][2^m] = INF，f[0][0] = 0"]
    A --> B["枚举工人 i = 1..n 与车辆掩码 j = 0..2^m - 1"]
    B --> C["枚举 j 中第 k 位为 1 的车辆"]
    C --> D["计算曼哈顿距离 d = dist(workers[i - 1], bikes[k])"]
    D --> E["更新 f[i][j] = min(f[i][j], f[i - 1][j ^ 2^k] + d)"]
    E -->|"继续枚举"| B
    B -->|"转移完成"| Z(["返回第 n 行 f[n] 的最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1066 Campus Bikes II.js](./1066%20Campus%20Bikes%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/campus-bikes-ii/description/
 */

function assignBikes(workers, bikes) {
    const n = workers.length;
    const m = bikes.length;
    const inf = 1 << 30;
    const f = new Array(n + 1).fill(0).map(()=>new Array(1 << m).fill(inf));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j < 1 << m; ++j){
            for(let k = 0; k < m; ++k){
                if ((j >> k & 1) === 1) {
                    const d = Math.abs(workers[i - 1][0] - bikes[k][0]) + Math.abs(workers[i - 1][1] - bikes[k][1]);
                    f[i][j] = Math.min(f[i][j], f[i - 1][j ^ 1 << k] + d);
                }
            }
        }
    }
    return Math.min(...f[n]);
}
```

### Go

> 源码：[1066 Campus Bikes II.go](./1066%20Campus%20Bikes%20II.go)

```go
// @desc see:https://leetcode.com/problems/campus-bikes-ii/description/

func assignBikes(workers [][]int, bikes [][]int) int {
	n, m := len(workers), len(bikes)
	f := make([][]int, n+1)
	const inf = 1 << 30
	for i := range f {
		f[i] = make([]int, 1<<m)
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	f[0][0] = 0
	for i := 1; i <= n; i++ {
		for j := 0; j < 1<<m; j++ {
			for k := 0; k < m; k++ {
				if j>>k&1 == 1 {
					d := abs(workers[i-1][0]-bikes[k][0]) + abs(workers[i-1][1]-bikes[k][1])
					f[i][j] = min(f[i][j], f[i-1][j^(1<<k)]+d)
				}
			}
		}
	}
	return slices.Min(f[n])
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1066 Campus Bikes II.rs](./1066%20Campus%20Bikes%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/campus-bikes-ii/description/

impl Solution {
    pub fn assign_bikes(workers: Vec<Vec<i32>>, bikes: Vec<Vec<i32>>) -> i32 {
        let n = workers.len();
        let m = bikes.len();
        let mut cur = (0..m).collect();
        let mut res = std::i32::MAX;
        Self::dfs(0, 0, &mut cur, &mut res, &workers, &bikes, n, m);
        res
    }

    fn dfs(
        start: usize,
        sum: i32,
        cur: &mut Vec<usize>,
        min: &mut i32,
        workers: &[Vec<i32>],
        bikes: &[Vec<i32>],
        n: usize,
        m: usize,
    ) {
        if start == n {
            *min = (*min).min(sum);
        } else {
            for i in start..m {
                cur.swap(start, i);
                let dist = Self::dist(&workers[start], &bikes[cur[start]]);
                if sum + dist < *min {
                    Self::dfs(start + 1, sum + dist, cur, min, workers, bikes, n, m);
                }
                cur.swap(start, i);
            }
        }
    }

    fn dist(worker: &[i32], bike: &[i32]) -> i32 {
        (worker[0] - bike[0]).abs() + (worker[1] - bike[1]).abs()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1066](https://leetcode.cn/problems/campus-bikes-ii/description/) · [LeetCode #1066](https://leetcode.com/problems/campus-bikes-ii/description/)。
