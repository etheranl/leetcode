# [2152. 穿过所有点的所需最少直线数量 (Minimum Number of Lines to Cover Points) 🔒](https://leetcode.cn/problems/minimum-number-of-lines-to-cover-points/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`几何`、`数组`、`哈希表`、`数学`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-lines-to-cover-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/description/) | 源码：[JavaScript](./2152%20Minimum%20Number%20of%20Lines%20to%20Cover%20Points.js) · [Go](./2152%20Minimum%20Number%20of%20Lines%20to%20Cover%20Points.go) · [Rust](./2152%20Minimum%20Number%20of%20Lines%20to%20Cover%20Points.rs)

## 题目描述

<p>给定一个 <code>points</code>&nbsp;数组，<code>points[i] = [xi, yi]</code>&nbsp;表示直角坐标系 <strong>X-Y</strong> 的一个点。</p>

<p>现在考虑向 X-Y 坐标系中添加 <strong>直线</strong>，使得每个点 <strong>至少</strong> 在一条直线上。</p>

<p>返回能够穿过所有点的所需&nbsp;<strong>最少直线&nbsp;</strong>数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img src="./images/image-20220123200023-1.png" style="width: 350px; height: 402px;" />
<pre>
<strong>输入:</strong> points = [[0,1],[2,3],[4,5],[4,3]]
<strong>输出:</strong> 2
<strong>解释:</strong> 所需最少直线数量为 2 ，一种可能的答案是添加:
- 一条穿过点 (0, 1) 和 点(4, 5) 的直线
- 另一条穿过点 (2, 3) 和点 (4, 3) 的直线
</pre>

<p><strong>示例 2:</strong></p>
<img src="./images/image-20220123200057-3.png" style="width: 350px; height: 480px;" />
<pre>
<strong>输入:</strong> points = [[0,2],[-2,-2],[1,4]]
<strong>输出:</strong> 1
<strong>解释:</strong> 所需最少直线数量为 1 ，唯一的答案是:
- 一条穿过点 (-2, -2) 和点 (1, 4) 的直线
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= points.length &lt;= 10</code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-100 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 100</code></li>
	<li><code>points</code>&nbsp;中元素都是唯一的</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 记忆化搜索

> **思考**
>
> 用最少直线覆盖至多 $10$ 个点。枚举直线划分是集合划分问题，点数很小，适合对子集做搜索。
>
> 状态 $\textit{state}$ 表示已覆盖的点集。每次从未覆盖点 $i$ 出发，与 $j$ 确定一条直线，并把共线的其余点一并盖上，递归剩余子集。单点也可单独用一条直线。
>
> 记忆化 $\textit{dfs}(\textit{state})$，终点为全集，转移代价加一。共线用叉积判定。

我们可以用一个整数 $\textit{state}$ 来表示当前已经添加的直线，其中 $\textit{state}$ 的第 $i$ 位表示第 $i$ 条直线是否已经添加。如果 $\textit{state}$ 的第 $i$ 位为 $1$，则表示第 $i$ 条直线已经添加，否则表示第 $i$ 条直线还未添加。

接下来，我们设计一个函数 $\textit{dfs}(\textit{state})$，表示当前已经添加的直线为 $\textit{state}$ 时，至少需要添加多少条直线才能使得每个点至少在一条直线上。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(\textit{state})$ 的计算过程如下：

- 如果 $\textit{state}$ 的所有位都为 $1$，则说明所有直线都已经添加，返回 $0$。
- 否则，我们枚举当前还未添加的点 $i$，接下来枚举 $j$，我们将 $i$ 和 $j$ 的点连成一条直线，此时的状态为 $\textit{nxt} = \textit{state} | 1 << i | 1 << j$，其中 $1 << i$ 表示将第 $i$ 位设置为 $1$， $1 << j$ 表示将第 $j$ 位设置为 $1$。接下来，我们枚举所有 $k$，如果 $i$、 $j$ 和 $k$ 三个点共线，则将 $k$ 的状态设置为 $1$，即 $\textit{nxt} = \textit{nxt} | 1 << k$。此时，我们可以将 $i$ 和 $j$ 以及 $k$ 这三个点连成一条直线，此时的状态为 $\textit{nxt}$，此时至少需要添加 $\textit{dfs}(\textit{nxt})$ 条直线，我们取所有情况的最小值，即为 $\textit{dfs}(\textit{state})$ 的值。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(2^n n^3)$，空间复杂度 $O(2^n)$。其中 $n$ 为点的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Cover at most $10$ points with as few lines as possible. Partition search is exponential, but the point count is tiny enough for a subset DP.
>
> $\textit{state}$ is the set of covered points. From an uncovered $i$, pair it with $j$, include every other colinear point, and recurse. A leftover singleton uses a line by itself.
>
> Memoized $\textit{dfs}(\textit{state})$ adds one line per transition; colinearity is a cross-product test.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维点集 points (n ≤ 10)"]) --> A{"dfs(state) 已覆盖全集?"}
    A -->|"是"| Z1(["返回 0"])
    A -->|"否"| B["取首个未覆盖点 i, 初始化单点覆线 1 + dfs(state | bit(i))"]
    B --> C["枚举另一未覆盖点 j, 叉积求出共线全部点掩码 lineMask"]
    C --> D["递归转移取小 min(ans, 1 + dfs(state | lineMask))"]
    D --> Z(["记忆化并返回 dfs(0) 所需最少直线数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2152 Minimum Number of Lines to Cover Points.js](./2152%20Minimum%20Number%20of%20Lines%20to%20Cover%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
var minimumLines = function(points) {
  const n = points.length;
  const linePoints = new Map();

  for (let i = 0; i < n; i++) {
    const [x1, y1] = points[i];
    for (let j = i + 1; j < n; j++) {
      const [x2, y2] = points[j];
      let a;
      let b;

      if (x1 === x2) {
        a = x1;
        b = Number.MAX_SAFE_INTEGER;
      } else {
        a = (y2 - y1) / (x2 - x1);
        b = y1 - a * x1;
      }

      const key = `${a},${b}`;
      if (!linePoints.has(key)) {
        linePoints.set(key, new Set());
      }
      linePoints.get(key).add(`${x1},${y1}`);
      linePoints.get(key).add(`${x2},${y2}`);
    }
  }

  const lines = [];
  for (const [line, pointSet] of linePoints) {
    if (pointSet.size > 2) {
      lines.push(line);
    }
  }

  let answer = Math.ceil(n / 2);
  const m = lines.length;

  for (let mask = 1; mask < (1 << m); mask++) {
    let j = 0;
    const lineCount = mask.toString(2).split('1').length - 1;
    const currentPoints = new Set();
    let tempMask = mask;

    while (tempMask > 0) {
      if (tempMask % 2) {
        const line = lines[m - 1 - j];
        for (const point of linePoints.get(line)) {
          currentPoints.add(point);
        }
      }
      tempMask >>= 1;
      j++;
    }

    answer = Math.min(answer, lineCount + Math.ceil((n - currentPoints.size) / 2));
  }

  return answer;
};
```

### Go

> 源码：[2152 Minimum Number of Lines to Cover Points.go](./2152%20Minimum%20Number%20of%20Lines%20to%20Cover%20Points.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/description/

func minimumLines(points [][]int) int {
	check := func(i, j, k int) bool {
		x1, y1 := points[i][0], points[i][1]
		x2, y2 := points[j][0], points[j][1]
		x3, y3 := points[k][0], points[k][1]
		return (x2-x1)*(y3-y1) == (x3-x1)*(y2-y1)
	}
	n := len(points)
	f := make([]int, 1<<n)
	var dfs func(int) int
	dfs = func(state int) int {
		if state == (1<<n)-1 {
			return 0
		}
		if f[state] > 0 {
			return f[state]
		}
		ans := 1 << 30
		for i := 0; i < n; i++ {
			if (state >> i & 1) == 0 {
				for j := i + 1; j < n; j++ {
					nxt := state | 1<<i | 1<<j
					for k := j + 1; k < n; k++ {
						if (nxt>>k&1) == 0 && check(i, j, k) {
							nxt |= 1 << k
						}
					}
					ans = min(ans, dfs(nxt)+1)
				}
				if i == n-1 {
					ans = min(ans, dfs(state|1<<i)+1)
				}
			}
		}
		f[state] = ans
		return ans
	}
	return dfs(0)
}
```

### Rust

> 源码：[2152 Minimum Number of Lines to Cover Points.rs](./2152%20Minimum%20Number%20of%20Lines%20to%20Cover%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/description/

impl Solution {
    pub fn minimum_lines(points: Vec<Vec<i32>>) -> i32 {
        let n = points.len();
        let mut f = vec![0i32; 1 << n];

        fn dfs(state: usize, n: usize, points: &[Vec<i32>], f: &mut [i32]) -> i32 {
            if state == (1 << n) - 1 {
                return 0;
            }
            if f[state] > 0 {
                return f[state];
            }
            let mut ans = i32::MAX / 2;
            for i in 0..n {
                if (state >> i) & 1 == 0 {
                    for j in (i + 1)..n {
                        let mut nxt = state | (1 << i) | (1 << j);
                        let (x1, y1) = (points[i][0], points[i][1]);
                        let (x2, y2) = (points[j][0], points[j][1]);
                        for k in (j + 1)..n {
                            if (nxt >> k) & 1 == 0 {
                                let (x3, y3) = (points[k][0], points[k][1]);
                                if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1) {
                                    nxt |= 1 << k;
                                }
                            }
                        }
                        ans = ans.min(dfs(nxt, n, points, f) + 1);
                    }
                    if i == n - 1 {
                        ans = ans.min(dfs(state | (1 << i), n, points, f) + 1);
                    }
                }
            }
            f[state] = ans;
            ans
        }

        dfs(0, n, &points, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2152](https://leetcode.cn/problems/minimum-number-of-lines-to-cover-points/description/) · [LeetCode #2152](https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/description/)。
