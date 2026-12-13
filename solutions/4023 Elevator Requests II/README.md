# [4023. 电梯请求 II (Elevator Requests II)](https://leetcode.cn/problems/elevator-requests-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/elevator-requests-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/elevator-requests-ii/description/) | 源码：[JavaScript](./4023%20Elevator%20Requests%20II.js) · [Go](./4023%20Elevator%20Requests%20II.go) · [Rust](./4023%20Elevator%20Requests%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 表示一栋建筑的楼层数，楼层编号从 0 到 <code>n - 1</code> 。</p>

<p>同时给你一个整数 <code>start</code> ，表示电梯的起始楼层，以及一个整数数组 <code>requests</code> ，其中 <code>requests[i]</code> 是电梯需要到达的楼层。<code>requests</code> 中的所有楼层都是 <strong>互不相同</strong> 的。</p>

<p>在时间 0 ，电梯在楼层 <code>start</code> ，所有请求都是 <strong>同时</strong> 发出的。</p>

<p>在所有请求被处理完之前的每一秒钟，电梯 <strong>恰好</strong> 移动一层，可以是 <strong>向上</strong> 也可以是 <strong>向下</strong> 。当电梯到达请求的楼层时，该请求会被 <strong>立即</strong> 处理。如果 <code>start</code> 出现在 <code>requests</code> 中，则该请求在时间 0 被处理。</p>

<p>对于每个未被处理的请求，每一秒钟你会受到 1 点惩罚。等价地说，在时间 <code>t</code> 处理一个请求，它对总惩罚的贡献是 <code>t</code> 。</p>

<p>返回处理所有请求所需的 <strong>最小</strong> 总惩罚。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 6, start = 4, requests = [1,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从楼层 4（<code>start</code>）移动到楼层 5 需要 1 秒。楼层 5 的惩罚是 1 。</li>
	<li>从楼层 5 移动到楼层 1 需要 4 秒。楼层 1 的惩罚是 5 。</li>
</ul>

<p>因此，总惩罚是 <code>1 + 5 = 6</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 8, start = 3, requests = [3,7,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>楼层 3（<code>start</code>）会被立即处理。楼层 3 的惩罚是 0 。</li>
	<li>从楼层 3 移动到楼层 1 需要 2 秒。楼层 1 的惩罚是 2 。</li>
	<li>从楼层 1 移动到楼层 7 需要 6 秒。楼层 7 的惩罚是 8 。</li>
</ul>

<p>因此，总惩罚是 <code>0 + 2 + 8 = 10</code> 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 10, start = 5, requests = [0,2,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">22</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从楼层 5（<code>start</code>）移动到楼层 2 需要 3 秒。楼层 2 的惩罚是 3 。</li>
	<li>从楼层 2 移动到楼层 0 需要 2 秒。楼层 0 的惩罚是 5 。</li>
	<li>从楼层 0 移动到楼层 9 需要 9 秒。楼层 9 的惩罚是 14 。</li>
</ul>

<p>因此，总惩罚是 <code>3 + 5 + 14 = 22</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= requests.length &lt;= 1500</code></li>
	<li><code>0 &lt;= start, requests[i] &lt;= n - 1</code></li>
	<li><code>requests</code> 中的所有值都是 <strong>互不相同</strong> 的。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 楼层编号达 $10^9$，但请求只有 $m\le 1500$ 个且互异，路径只需在这些楼层之间规划。电梯每秒必须移动一层，惩罚是各请求被访问时刻之和，访问次序决定全部完成时间。
>
> $m$ 已超出状压 TSP 的范围，然而点在数轴上，最优路线由若干段单向扫过构成。
>
> 将请求按楼层排序后，可用 $O(m^2)$ 的区间 DP 枚举下一段扫过的范围，避免在 $10^9$ 层上建图。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Floor indices reach $10^9$, but there are only $m\le 1500$ distinct requests, so the path lives on those floors. The elevator moves one floor per second and the penalty is the sum of visit times, which the visit order determines.
>
> $m$ is already too large for a subset TSP, yet the points lie on a line, so an optimal route is a sequence of one-way sweeps.
>
> After sorting requests by floor, an $O(m^2)$ interval DP enumerates the next swept segment and never builds a graph on $10^9$ floors.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 start 与请求 requests"]) --> A["合并起点与请求楼层去重并升序排序"]
    A --> B["定义区间 DP 状态 dp[l][r][左端或右端]"]
    B --> C["从起点位置 k 按区间长度从小到大转移"]
    C --> D["计算向 l-1 或 r+1 移动耗时乘以未完成请求数"]
    D --> E["取覆盖整个有序楼层区间的最小总代价"]
    E --> Z(["返回最小惩罚时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4023 Elevator Requests II.js](./4023%20Elevator%20Requests%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/elevator-requests-ii/description/
 */

/**
 * @param {number} n
 * @param {number} start
 * @param {number[]} requests
 * @return {number}
 */
var elevatorRequests = function(n, start, requests) {
    const arr = requests.slice();
    if (arr.indexOf(start) === -1) {
        arr.push(start);
    }
    arr.sort((a, b) => a - b);
    const m = arr.length;
    const k = arr.indexOf(start);

    let dp0 = new Float64Array(m);
    let dp1 = new Float64Array(m);
    let ndp0 = new Float64Array(m);
    let ndp1 = new Float64Array(m);
    dp0.fill(Infinity);
    dp1.fill(Infinity);
    dp0[k] = 0;
    dp1[k] = 0;

    for (let l = 1; l < m; l++) {
        ndp0.fill(Infinity);
        ndp1.fill(Infinity);
        const rem = m - l;
        const lo = k - l + 1 > 0 ? k - l + 1 : 0;
        const hi = m - l < k ? m - l : k;
        for (let i = lo; i <= hi; i++) {
            const j = i + l - 1;
            const c0 = dp0[i];
            const c1 = dp1[i];
            if (i - 1 >= 0) {
                const v0 = c0 + (arr[i] - arr[i - 1]) * rem;
                const v1 = c1 + (arr[j] - arr[i - 1]) * rem;
                const best = v0 < v1 ? v0 : v1;
                if (best < ndp0[i - 1]) ndp0[i - 1] = best;
            }
            if (j + 1 < m) {
                const v0 = c0 + (arr[j + 1] - arr[i]) * rem;
                const v1 = c1 + (arr[j + 1] - arr[j]) * rem;
                const best = v0 < v1 ? v0 : v1;
                if (best < ndp1[i]) ndp1[i] = best;
            }
        }
        let tmp = dp0; dp0 = ndp0; ndp0 = tmp;
        tmp = dp1; dp1 = ndp1; ndp1 = tmp;
    }
    return dp0[0] < dp1[0] ? dp0[0] : dp1[0];
};
```

### Go

> 源码：[4023 Elevator Requests II.go](./4023%20Elevator%20Requests%20II.go)

```go
// @desc see:https://leetcode.com/problems/elevator-requests-ii/description/

import (
	"math"
	"slices"
)

func elevatorRequests(n int, start int, requests []int) int64 {
	arr := slices.Clone(requests)
	if !slices.Contains(arr, start) {
		arr = append(arr, start)
	}
	slices.Sort(arr)
	m := len(arr)
	k := slices.Index(arr, start)

	const inf int64 = math.MaxInt64 / 4
	dp0 := make([]int64, m)
	dp1 := make([]int64, m)
	ndp0 := make([]int64, m)
	ndp1 := make([]int64, m)
	for i := range dp0 {
		dp0[i] = inf
		dp1[i] = inf
	}
	dp0[k] = 0
	dp1[k] = 0

	for l := 1; l < m; l++ {
		for i := range ndp0 {
			ndp0[i] = inf
			ndp1[i] = inf
		}
		rem := int64(m - l)
		lo := max(0, k-l+1)
		hi := min(m-l, k)
		for i := lo; i <= hi; i++ {
			j := i + l - 1
			c0, c1 := dp0[i], dp1[i]
			if i-1 >= 0 {
				v0 := c0 + int64(arr[i]-arr[i-1])*rem
				v1 := c1 + int64(arr[j]-arr[i-1])*rem
				if best := min(v0, v1); best < ndp0[i-1] {
					ndp0[i-1] = best
				}
			}
			if j+1 < m {
				v0 := c0 + int64(arr[j+1]-arr[i])*rem
				v1 := c1 + int64(arr[j+1]-arr[j])*rem
				if best := min(v0, v1); best < ndp1[i] {
					ndp1[i] = best
				}
			}
		}
		dp0, ndp0 = ndp0, dp0
		dp1, ndp1 = ndp1, dp1
	}
	return min(dp0[0], dp1[0])
}
```

### Rust

> 源码：[4023 Elevator Requests II.rs](./4023%20Elevator%20Requests%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/elevator-requests-ii/description/

impl Solution {
    pub fn elevator_requests(n: i32, start: i32, requests: Vec<i32>) -> i64 {
        let _ = n;
        let mut arr = requests;
        if !arr.contains(&start) {
            arr.push(start);
        }
        arr.sort_unstable();
        let m = arr.len();
        let k = arr.iter().position(|&x| x == start).unwrap();

        const INF: i64 = i64::MAX / 4;
        let mut dp0 = vec![INF; m];
        let mut dp1 = vec![INF; m];
        let mut ndp0 = vec![INF; m];
        let mut ndp1 = vec![INF; m];
        dp0[k] = 0;
        dp1[k] = 0;

        for l in 1..m {
            ndp0.fill(INF);
            ndp1.fill(INF);
            let rem = (m - l) as i64;
            let lo = (k + 1).saturating_sub(l);
            let hi = (m - l).min(k);
            for i in lo..=hi {
                let j = i + l - 1;
                let c0 = dp0[i];
                let c1 = dp1[i];
                if i > 0 {
                    let v0 = c0 + (arr[i] - arr[i - 1]) as i64 * rem;
                    let v1 = c1 + (arr[j] - arr[i - 1]) as i64 * rem;
                    let best = v0.min(v1);
                    if best < ndp0[i - 1] {
                        ndp0[i - 1] = best;
                    }
                }
                if j + 1 < m {
                    let v0 = c0 + (arr[j + 1] - arr[i]) as i64 * rem;
                    let v1 = c1 + (arr[j + 1] - arr[j]) as i64 * rem;
                    let best = v0.min(v1);
                    if best < ndp1[i] {
                        ndp1[i] = best;
                    }
                }
            }
            std::mem::swap(&mut dp0, &mut ndp0);
            std::mem::swap(&mut dp1, &mut ndp1);
        }

        dp0[0].min(dp1[0])
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4023](https://leetcode.cn/problems/elevator-requests-ii/description/) · [LeetCode #4023](https://leetcode.com/problems/elevator-requests-ii/description/)。
