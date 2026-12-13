# [4027. 电梯请求 III (Elevator Requests III)](https://leetcode.cn/problems/elevator-requests-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/elevator-requests-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/elevator-requests-iii/description/) | 源码：[JavaScript](./4027%20Elevator%20Requests%20III.js) · [Go](./4027%20Elevator%20Requests%20III.go) · [Rust](./4027%20Elevator%20Requests%20III.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 表示一栋建筑的楼层数，楼层编号从 0 到 <code>n - 1</code> 。</p>

<p>同时给你一个整数 <code>start</code> ，表示电梯的起始楼层，以及一个二维整数数组 <code>requests</code> ，其中 <code>requests[i] = [arrival<sub>i</sub>, floor<sub>i</sub>]</code> 表示在时间 <code>arrival<sub>i</sub></code> 发出了一个前往楼层 <code>floor<sub>i</sub></code> 的请求。</p>

<p>在时间 0 ，电梯在楼层 <code>start</code> 。</p>

<p>每一秒钟，电梯可以 <strong>向上</strong> 移动一层、<strong>向下</strong> 移动一层，或者 <strong>停留</strong> 在当前楼层。</p>

<p>一个请求 <strong>只能</strong> 在其到达时间或之后被处理；从请求到达时起，只要电梯在任意时刻位于该请求对应的楼层，该请求就会被 <strong>立即</strong> 处理。</p>

<p>返回处理所有请求所需的 <strong>最短</strong> 时间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 9, start = 0, requests = [[0,8],[6,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从楼层 0（<code>start</code>）移动到楼层 5（<code>requests[1][1]</code>）需要 5 秒，在时间 5 到达。由于 <code>requests[1][0] = 6</code>，等待到时间 6 再处理该请求。</li>
	<li>从楼层 5 移动到楼层 8（<code>requests[0][1]</code>）需要 3 秒，在时间 9 处理该请求。</li>
</ul>

<p>因此，所有请求都在时间 9 被处理完。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 8, start = 5, requests = [[1,7],[7,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从楼层 5（<code>start</code>）移动到楼层 7（<code>requests[0][1]</code>）需要 2 秒，在时间 2 到达。由于 <code>requests[0][0] = 1</code> 已经过去，因此楼层 7 的请求在时间 2 被处理。</li>
	<li>从楼层 7 移动到楼层 3（<code>requests[1][1]</code>）需要 4 秒，在时间 6 到达。由于 <code>requests[1][0] = 7</code>，等待到时间 7 。</li>
</ul>

<p>因此，所有请求都在时间 7 被处理完。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 7, start = 3, requests = [[0,5],[0,1],[6,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从楼层 3（<code>start</code>）移动到楼层 5（<code>requests[0][1]</code>）需要 2 秒，在时间 2 处理该请求。</li>
	<li>从楼层 5 移动到楼层 1（<code>requests[1][1]</code>）需要 4 秒，在时间 6 处理该请求。</li>
	<li>从楼层 1 移动到楼层 3（<code>requests[2][1]</code>）需要 2 秒，在时间 8 到达。该请求在 <code>requests[2][0] = 6</code> 时到达，因此楼层 3 的请求在时间 8 被处理。</li>
</ul>

<p>因此，所有请求都在时间 8 被处理完。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= requests.length &lt;= 16</code></li>
	<li><code>requests[i] == [arrival<sub>i</sub>, floor<sub>i</sub>]</code></li>
	<li><code>0 &lt;= arrival<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= start, floor<sub>i</sub> &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 DP

> **思考**
>
> 楼层编号可达 $10^9$，请求却只有 $m\le 16$ 个，旅行商规模刚好允许状压。到达时间是下界：早到必须等待。
>
> 定义 $f[S][j]$ 为已处理集合 $S$、最后处理请求 $j$ 的最早时刻。从空集出发时，耗时为 $\max(|\textit{start}-\textit{floor}_j|,\textit{arrival}_j)$；否则枚举上一个请求 $j_0$，用 $\max(f[S\setminus\{j\}][j_0]+\text{距离},\textit{arrival}_j)$ 转移。
>
> 全集上最后一维的最小值即处理完全部请求的最短时间。

楼层数 $n$ 可达 $10^9$，但请求数 $m \le 16$，因此只需在至多 $m$ 个目标楼层之间规划路径。

这是带到达时间约束的旅行商问题。定义 $f[i][j]$ 表示已经处理完状态 $i$（二进制位表示请求集合）且最后一个处理的是请求 $j$ 时的最短时间。

对于状态 $i$ 中包含的请求 $j$，令 $i_0 = i \oplus 2^j$：

- 若 $i_0 = 0$，则从起始楼层出发，耗时为 $\max(|\textit{start} - \textit{floor}_j|, \textit{arrival}_j)$；
- 否则枚举上一个请求 $j_0$，耗时为 $\max(f[i_0][j_0] + |\textit{floor}_{j_0} - \textit{floor}_j|, \textit{arrival}_j)$。

答案为 $f[2^m-1][j]$ 对所有 $j$ 的最小值。

时间复杂度 $O(m^2 2^m)$，空间复杂度 $O(m 2^m)$。其中 $m$ 是请求的数量。

## Solution Explanation (English)

### Solution 1: State Compression DP

> **Thinking**
>
> Floor indices reach $10^9$, but there are only $m\le 16$ requests, which is exactly the size of a subset TSP. Arrival times are lower bounds: arriving early forces a wait.
>
> $f[S][j]$ is the earliest time to have processed set $S$ and ended on request $j$. From the empty set the cost is $\max(|\textit{start}-\textit{floor}_j|,\textit{arrival}_j)$; otherwise we enumerate the previous request $j_0$ and take $\max(f[S\setminus\{j\}][j_0]+\textit{distance},\textit{arrival}_j)$.
>
> The minimum over the last index on the full set is the time to finish every request.

The number of floors $n$ can be as large as $10^9$, but there are at most $m \le 16$ requests, so we only need to plan a path among at most $m$ target floors.

This is a traveling salesman problem with arrival-time constraints. Let $f[i][j]$ be the minimum time to fulfill the set of requests represented by bitmask $i$, with request $j$ fulfilled last.

For each state $i$ that contains request $j$, let $i_0 = i \oplus 2^j$:

- If $i_0 = 0$, we start from $\textit{start}$, and the time is $\max(|\textit{start} - \textit{floor}_j|, \textit{arrival}_j)$;
- Otherwise, we enumerate the previous request $j_0$, and the time is $\max(f[i_0][j_0] + |\textit{floor}_{j_0} - \textit{floor}_j|, \textit{arrival}_j)$.

The answer is the minimum of $f[2^m-1][j]$ over all $j$.

The time complexity is $O(m^2 2^m)$, and the space complexity is $O(m 2^m)$, where $m$ is the number of requests.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 start 与请求 [floor, arrival]"]) --> A["定义状压 DP: f[S][j] 为集合 S 末访 j 最早时刻"]
    A --> B["初始化单请求集合 max(|start - floor|, arrival)"]
    B --> C["按掩码 S 从小到大枚举已访问集合"]
    C --> D["枚举上一请求 j0, 取 max(f[S去掉j][j0]+距离, arrival)"]
    D --> E["在全集状态 f[(1左移m)-1][j] 中取最小值"]
    E --> Z(["返回完成所有请求的最早时刻"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4027 Elevator Requests III.js](./4027%20Elevator%20Requests%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/elevator-requests-iii/description/
 */

/**
 * @param {number} n
 * @param {number} start
 * @param {number[][]} requests
 * @return {number}
 */
function elevatorRequests(n, start, requests) {
    const m = requests.length;
    const f = Array.from({
        length: 1 << m
    }, ()=>Array(m).fill(0));
    for(let i = 0; i < 1 << m; i++){
        for(let j = 0; j < m; j++){
            if ((i >> j & 1) === 1) {
                f[i][j] = Infinity;
                const i0 = i ^ 1 << j;
                if (i0 === 0) {
                    const d = Math.abs(start - requests[j][1]);
                    f[i][j] = Math.min(f[i][j], Math.max(d, requests[j][0]));
                } else {
                    for(let j0 = 0; j0 < m; j0++){
                        if (j0 !== j && (i >> j0 & 1) === 1) {
                            const d = Math.abs(requests[j0][1] - requests[j][1]);
                            f[i][j] = Math.min(f[i][j], Math.max(f[i0][j0] + d, requests[j][0]));
                        }
                    }
                }
            }
        }
    }
    const full = (1 << m) - 1;
    let ans = Infinity;
    for(let j = 0; j < m; j++){
        ans = Math.min(ans, f[full][j]);
    }
    return ans;
}
```

### Go

> 源码：[4027 Elevator Requests III.go](./4027%20Elevator%20Requests%20III.go)

```go
// @desc see:https://leetcode.com/problems/elevator-requests-iii/description/

func elevatorRequests(n int, start int, requests [][]int) int64 {
	m := len(requests)
	f := make([][]int64, 1<<m)

	for i := range f {
		f[i] = make([]int64, m)
	}

	const INF int64 = 1 << 60

	for i := 0; i < 1<<m; i++ {
		for j := 0; j < m; j++ {
			if (i>>j)&1 == 1 {
				f[i][j] = INF
				i0 := i ^ (1 << j)

				if i0 == 0 {
					d := int64(abs(start - requests[j][1]))
					f[i][j] = min(
						f[i][j],
						max(d, int64(requests[j][0])),
					)
				} else {
					for j0 := 0; j0 < m; j0++ {
						if j0 != j && (i>>j0)&1 == 1 {
							d := int64(abs(
								requests[j0][1] - requests[j][1],
							))

							f[i][j] = min(
								f[i][j],
								max(
									f[i0][j0]+d,
									int64(requests[j][0]),
								),
							)
						}
					}
				}
			}
		}
	}

	full := (1 << m) - 1
	ans := INF

	for j := 0; j < m; j++ {
		ans = min(ans, f[full][j])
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

> 源码：[4027 Elevator Requests III.rs](./4027%20Elevator%20Requests%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/elevator-requests-iii/description/

impl Solution {
    pub fn elevator_requests(n: i32, start: i32, requests: Vec<Vec<i32>>) -> i64 {
        let _ = n;
        let m = requests.len();
        const INF: i64 = 1_i64 << 60;
        let mut f = vec![vec![INF; m]; 1 << m];

        for mask in 1usize..(1 << m) {
            for j in 0..m {
                if (mask >> j) & 1 == 1 {
                    let i0 = mask ^ (1 << j);
                    if i0 == 0 {
                        let d = (start as i64 - requests[j][1] as i64).abs();
                        f[mask][j] = f[mask][j].min(d.max(requests[j][0] as i64));
                    } else {
                        for j0 in 0..m {
                            if j0 != j && (i0 >> j0) & 1 == 1 {
                                let d = (requests[j0][1] as i64 - requests[j][1] as i64).abs();
                                f[mask][j] = f[mask][j]
                                    .min((f[i0][j0] + d).max(requests[j][0] as i64));
                            }
                        }
                    }
                }
            }
        }

        let full = (1 << m) - 1;
        (0..m).map(|j| f[full][j]).min().unwrap_or(0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4027](https://leetcode.cn/problems/elevator-requests-iii/description/) · [LeetCode #4027](https://leetcode.com/problems/elevator-requests-iii/description/)。
