# [4029. 电梯请求 IV (Elevator Requests IV) 🔒](https://leetcode.cn/problems/elevator-requests-iv/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/elevator-requests-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/elevator-requests-iv/description/) | 源码：[JavaScript](./4029%20Elevator%20Requests%20IV.js) · [Go](./4029%20Elevator%20Requests%20IV.go) · [Rust](./4029%20Elevator%20Requests%20IV.rs)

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
	<li><code>1 &lt;= requests.length &lt;= 500</code></li>
	<li><code>requests[i] == [arrival<sub>i</sub>, floor<sub>i</sub>]</code></li>
	<li><code>0 &lt;= arrival<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= start, floor<sub>i</sub> &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 请求带到达时间，电梯可以停留， $m\le 500$ 已不能再做 $2^m$ 状压。完成一个请求的时刻是 $\max(\text{抵达该层的时刻},\textit{arrival})$，目标是最后一个完成时刻。
>
> 点仍然在数轴上，访问次序由若干段移动与必要的等待组成。将请求排序后，用 $O(m^2)$ 的 DP 记录已处理集合的端点信息（或已处理前缀与当前层），转移时计入移动与等待。
>
> 楼层编号本身不必进入状态，只需请求之间的距离。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Requests have arrival times and the elevator may wait. $m\le 500$ rules out a $2^m$ subset DP. A request is finished at $\max(\text{time of arrival at that floor},\textit{arrival})$, and we want the moment when the last request is done.
>
> The floors still lie on a line, so an order is a sequence of moves plus mandatory waits. After sorting the requests, an $O(m^2)$ DP that keeps the processed endpoints (or a processed prefix and the current floor) charges travel and waiting on each transition.
>
> The raw floor indices need not enter the state—only distances between requests.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 start 与请求序列 requests"]) --> A["同楼层保留最大到达时间并按楼层升序排序"]
    A --> B["设计区间 DP 状态记录已服务两端点与当前停靠端"]
    B --> C["按区间宽度递增枚举向左右相邻请求移动"]
    C --> D["新时刻为 max(前态时刻 + 移动距离, arrival)"]
    D --> E["在覆盖全部请求的状态中取最小完成时间"]
    E --> Z(["返回最终最小完成时刻"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4029 Elevator Requests IV.js](./4029%20Elevator%20Requests%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/elevator-requests-iv/description/
 */

var elevatorRequests = function(n, start, requests) {
    const lookup = new Map();
    for (let i = 0; i < requests.length; i++) {
        const a = requests[i][0];
        const f = requests[i][1];
        const prev = lookup.get(f);
        if (prev === undefined || a > prev) {
            lookup.set(f, a);
        }
    }
    const pairs = Array.from(lookup.entries()).sort((a, b) => a[0] - b[0]);
    const m = pairs.length;
    if (m === 1) {
        return Math.max(Math.abs(start - pairs[0][0]), pairs[0][1]);
    }

    let dp0 = new Float64Array(m);
    let dp1 = new Float64Array(m);
    let ndp0 = new Float64Array(m);
    let ndp1 = new Float64Array(m);
    dp0.fill(Infinity);
    dp1.fill(Infinity);
    dp0[1] = Math.max(Math.abs(start - pairs[0][0]), pairs[0][1]);
    dp1[0] = Math.max(Math.abs(start - pairs[m - 1][0]), pairs[m - 1][1]);

    let result = Infinity;
    for (let l = m - 1; l >= 1; l--) {
        ndp0.fill(Infinity);
        ndp1.fill(Infinity);
        const limit = m - l;
        for (let i = 0; i <= limit; i++) {
            const j = i + l - 1;
            for (let s = 0; s < 2; s++) {
                const cur = s === 0 ? dp0[i] : dp1[i];
                if (cur === Infinity) continue;
                const x = s === 0 ? pairs[i - 1][0] : pairs[j + 1][0];
                if (l === 1) {
                    const cand = Math.max(cur + Math.abs(x - pairs[i][0]), pairs[i][1]);
                    if (cand < result) result = cand;
                    continue;
                }
                const cLeft = Math.max(cur + Math.abs(x - pairs[i][0]), pairs[i][1]);
                if (cLeft < ndp0[i + 1]) ndp0[i + 1] = cLeft;
                const cRight = Math.max(cur + Math.abs(x - pairs[j][0]), pairs[j][1]);
                if (cRight < ndp1[i]) ndp1[i] = cRight;
            }
        }
        let tmp = dp0; dp0 = ndp0; ndp0 = tmp;
        tmp = dp1; dp1 = ndp1; ndp1 = tmp;
    }
    return result;
};
```

### Go

> 源码：[4029 Elevator Requests IV.go](./4029%20Elevator%20Requests%20IV.go)

```go
// @desc see:https://leetcode.com/problems/elevator-requests-iv/description/

import (
	"math"
	"slices"
)

func elevatorRequests(n int, start int, requests [][]int) int64 {
	abs := func(x int) int {
		if x < 0 {
			return -x
		}
		return x
	}

	lookup := make(map[int]int)
	for _, req := range requests {
		a, f := req[0], req[1]
		if prev, ok := lookup[f]; !ok || a > prev {
			lookup[f] = a
		}
	}
	pairs := make([][2]int, 0, len(lookup))
	for f, a := range lookup {
		pairs = append(pairs, [2]int{f, a})
	}
	slices.SortFunc(pairs, func(a, b [2]int) int {
		if a[0] < b[0] {
			return -1
		}
		if a[0] > b[0] {
			return 1
		}
		return 0
	})

	m := len(pairs)
	if m == 1 {
		return int64(max(abs(start-pairs[0][0]), pairs[0][1]))
	}

	const inf int64 = math.MaxInt64 / 4
	dp0 := make([]int64, m)
	dp1 := make([]int64, m)
	ndp0 := make([]int64, m)
	ndp1 := make([]int64, m)
	for i := range dp0 {
		dp0[i] = inf
		dp1[i] = inf
	}
	dp0[1] = int64(max(abs(start-pairs[0][0]), pairs[0][1]))
	dp1[0] = int64(max(abs(start-pairs[m-1][0]), pairs[m-1][1]))

	result := inf
	for l := m - 1; l >= 1; l-- {
		for i := range ndp0 {
			ndp0[i] = inf
			ndp1[i] = inf
		}
		limit := m - l
		for i := 0; i <= limit; i++ {
			j := i + l - 1
			for s := 0; s < 2; s++ {
				var cur int64
				if s == 0 {
					cur = dp0[i]
				} else {
					cur = dp1[i]
				}
				if cur == inf {
					continue
				}
				var x int
				if s == 0 {
					x = pairs[i-1][0]
				} else {
					x = pairs[j+1][0]
				}
				if l == 1 {
					cand := max(cur+int64(abs(x-pairs[i][0])), int64(pairs[i][1]))
					if cand < result {
						result = cand
					}
					continue
				}
				cLeft := max(cur+int64(abs(x-pairs[i][0])), int64(pairs[i][1]))
				if cLeft < ndp0[i+1] {
					ndp0[i+1] = cLeft
				}
				cRight := max(cur+int64(abs(x-pairs[j][0])), int64(pairs[j][1]))
				if cRight < ndp1[i] {
					ndp1[i] = cRight
				}
			}
		}
		dp0, ndp0 = ndp0, dp0
		dp1, ndp1 = ndp1, dp1
	}
	return result
}
```

### Rust

> 源码：[4029 Elevator Requests IV.rs](./4029%20Elevator%20Requests%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/elevator-requests-iv/description/

use std::collections::HashMap;

impl Solution {
    pub fn elevator_requests(n: i32, start: i32, requests: Vec<Vec<i32>>) -> i64 {
        let _ = n;
        let mut lookup: HashMap<i32, i32> = HashMap::new();
        for req in requests {
            let a = req[0];
            let f = req[1];
            lookup
                .entry(f)
                .and_modify(|prev| {
                    if a > *prev {
                        *prev = a;
                    }
                })
                .or_insert(a);
        }

        let mut pairs: Vec<(i64, i64)> = lookup
            .into_iter()
            .map(|(f, a)| (f as i64, a as i64))
            .collect();
        pairs.sort_unstable_by_key(|p| p.0);

        let m = pairs.len();
        let start = start as i64;
        if m == 1 {
            return (start - pairs[0].0).abs().max(pairs[0].1);
        }

        const INF: i64 = i64::MAX / 4;
        let mut dp0 = vec![INF; m];
        let mut dp1 = vec![INF; m];
        let mut ndp0 = vec![INF; m];
        let mut ndp1 = vec![INF; m];
        dp0[1] = (start - pairs[0].0).abs().max(pairs[0].1);
        dp1[0] = (start - pairs[m - 1].0).abs().max(pairs[m - 1].1);

        let mut result = INF;
        for l in (1..m).rev() {
            ndp0.fill(INF);
            ndp1.fill(INF);
            let limit = m - l;
            for i in 0..=limit {
                let j = i + l - 1;
                if dp0[i] < INF {
                    let cur = dp0[i];
                    let x = pairs[i - 1].0;
                    if l == 1 {
                        result = result.min((cur + (x - pairs[i].0).abs()).max(pairs[i].1));
                    } else {
                        let c_left = (cur + (x - pairs[i].0).abs()).max(pairs[i].1);
                        ndp0[i + 1] = ndp0[i + 1].min(c_left);
                        let c_right = (cur + (x - pairs[j].0).abs()).max(pairs[j].1);
                        ndp1[i] = ndp1[i].min(c_right);
                    }
                }
                if dp1[i] < INF {
                    let cur = dp1[i];
                    let x = pairs[j + 1].0;
                    if l == 1 {
                        result = result.min((cur + (x - pairs[i].0).abs()).max(pairs[i].1));
                    } else {
                        let c_left = (cur + (x - pairs[i].0).abs()).max(pairs[i].1);
                        ndp0[i + 1] = ndp0[i + 1].min(c_left);
                        let c_right = (cur + (x - pairs[j].0).abs()).max(pairs[j].1);
                        ndp1[i] = ndp1[i].min(c_right);
                    }
                }
            }
            std::mem::swap(&mut dp0, &mut ndp0);
            std::mem::swap(&mut dp1, &mut ndp1);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4029](https://leetcode.cn/problems/elevator-requests-iv/description/) · [LeetCode #4029](https://leetcode.com/problems/elevator-requests-iv/description/)。
