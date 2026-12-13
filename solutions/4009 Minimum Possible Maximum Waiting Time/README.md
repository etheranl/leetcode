# [4009. 最小化最大可能等待时间 (Minimum Possible Maximum Waiting Time)](https://leetcode.cn/problems/minimum-possible-maximum-waiting-time/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-possible-maximum-waiting-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-possible-maximum-waiting-time/description/) | 源码：[JavaScript](./4009%20Minimum%20Possible%20Maximum%20Waiting%20Time.js) · [Go](./4009%20Minimum%20Possible%20Maximum%20Waiting%20Time.go) · [Rust](./4009%20Minimum%20Possible%20Maximum%20Waiting%20Time.rs)

## 题目描述

<p>给你一个整数数组 <code>demand</code>，其中 <code>demand[i]</code> 是第 <code>i</code>&nbsp;辆车需要的燃料量。</p>

<p>同时给你一个长度为 2 的整数数组 <code>fuel</code>。有 <strong>恰好</strong> 两个加油机，编号为 0 和 1，其中 <code>fuel[j]</code> 是加油机 <code>j</code> 中可用的初始燃料量。</p>

<p>允许车辆按 <strong>递增</strong> 的下标顺序开始加油。第 0 辆车在时间 0 被允许加油，对于每个 <code>i &gt; 0</code>，第 <code>i</code> 辆车 <strong>恰好</strong> 在第 <code>i - 1</code> 辆车开始加油时被允许加油。</p>

<p>加油过程遵循以下规则：</p>

<ul>
	<li>每个加油机一次 <strong>最多</strong> 只能服务一辆车。</li>
	<li>只有当加油机空闲且剩余燃料 <strong>至少</strong> 为 <code>demand[i]</code> 时，车辆才能在该加油机开始加油。</li>
	<li>汽车等待所选加油机空闲后 <strong>立即</strong> 开始加油。它不能切换加油机或在所选加油机空闲后故意等待。</li>
	<li>给一辆车加油需要 <code>demand[i]</code> 秒，并将该加油机的剩余燃料减少 <code>demand[i]</code>。</li>
	<li>一旦开始，加油过程不能被中断。</li>
	<li>当两个加油机都空闲时，如果没有任何一个加油机的剩余燃料 <strong>至少</strong> 为 <code>demand[i]</code>，则过程终止，且无法再服务更多车辆。</li>
</ul>

<p>车辆的 <strong>等待时间</strong> 是从它被允许开始加油到实际开始加油之间的时间。</p>

<p>在 <strong>最大化</strong> 被服务车辆数量的所有分配方案中，返回所有被服务车辆中 <strong>最大</strong> 等待时间的 <strong>最小</strong> 可能值。如果没有车辆可以被服务，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">demand = [6,8,4,6,5], fuel = [16,13]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse; text-align:center;">
	<tbody>
		<tr>
			<th>车辆</th>
			<th>被允许的时间</th>
			<th>开始加油的时间</th>
			<th>使用的加油机</th>
			<th>开始前的剩余燃料<br />
			（加油机 0，加油机 1）</th>
			<th>等待时间</th>
		</tr>
		<tr>
			<td>0</td>
			<td>0</td>
			<td>0</td>
			<td>0</td>
			<td>(16, 13)</td>
			<td>0</td>
		</tr>
		<tr>
			<td>1</td>
			<td>0</td>
			<td>0</td>
			<td>1</td>
			<td>(10, 13)</td>
			<td>0</td>
		</tr>
		<tr>
			<td>2</td>
			<td>0</td>
			<td>6</td>
			<td>0</td>
			<td>(10, 5)</td>
			<td>6</td>
		</tr>
		<tr>
			<td>3</td>
			<td>6</td>
			<td>10</td>
			<td>0</td>
			<td>(6, 5)</td>
			<td>4</td>
		</tr>
		<tr>
			<td>4</td>
			<td>10</td>
			<td>10</td>
			<td>1</td>
			<td>(0, 5)</td>
			<td>0</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<p>因此，所有 5 辆车都得到了服务，最大等待时间为 6。</p>

<p>为了服务所有 5 辆车，加油机 0 必须服务&nbsp;<code>demand</code>&nbsp;为 6、4 和 6 的车辆，而加油机 1 必须服务&nbsp;<code>demand</code> 为 8 和 5 的车辆。因此，车辆 2 必须等到时间 6 才能让加油机 0 空闲，所以任何服务所有 5 辆车的分配方案，其最大等待时间都不可能小于 6。</p>

<p>&nbsp;</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">demand = [10,15], fuel = [12,17]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在时间 0，车辆 0 被允许，并开始使用加油机 0 加油。</li>
	<li>车辆 1 在时间 0（当车辆 0 开始时）被允许，并立即开始使用加油机 1 加油。</li>
	<li>两辆车都无需等待就开始加油，所以最大等待时间是 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">demand = [10,5], fuel = [8,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在时间 0，车辆 0 被允许。然而，没有任何一个加油机有足够的燃料来服务它，所以过程立即终止。</li>
	<li>没有车辆被服务，所以答案是 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= demand.length &lt;= 50</code></li>
	<li><code>1 &lt;= demand[i] &lt;= 20</code></li>
	<li><code>fuel.length == 2</code></li>
	<li><code>1 &lt;= fuel[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 车辆必须按下标顺序获准加油，且只有两台油量有限的加油机。若枚举每辆车分给哪一台，方案数为 $2^n$， $n\le 50$ 时不能展开。
>
> 目标是先最大化被服务的前缀长度，再在这些方案中最小化最大等待。状态因此需要同时记住两台机器的剩余油量与下一次空闲时刻。
>
> $\textit{demand}[i]\le 20$、 $\textit{fuel}[j]\le 50$，油量维度很小，可在「已服务前缀 + 两机状态」上做记忆化转移。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Cars are released in index order and only two pumps have limited fuel. Assigning each car to a pump is a $2^n$ search, which $n\le 50$ forbids.
>
> We first maximize the served prefix, then minimize the maximum waiting time among those assignments. The state must therefore keep both pumps' remaining fuel and their next free times.
>
> Demands are at most $20$ and capacities at most $50$, so the fuel dimensions stay small enough for memoized search over the served prefix and the two pump states.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入需求 demand 与两台油量 fuel"]) --> A["设计记忆化状态: 服务前缀与两机余油时间"]
    A --> B{"当前车辆选哪台加油机?"}
    B -->|"分配给机器 0"| C["校验余油并更新机器 0 空闲时刻与最大等待"]
    B -->|"分配给机器 1"| D["校验余油并更新机器 1 空闲时刻与最大等待"]
    C --> E["比较最长服务前缀下的最小最大等待时间"]
    D --> E
    E --> Z(["返回最优解的最大等待时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4009 Minimum Possible Maximum Waiting Time.js](./4009%20Minimum%20Possible%20Maximum%20Waiting%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-possible-maximum-waiting-time/description/
 */

/**
 * @param {number[]} demand
 * @param {number[]} fuel
 * @return {number}
 */
var minMaxWaitingTime = function(demand, fuel) {
    const n = demand.length;
    const f0 = fuel[0];
    const f1 = fuel[1];
    const FULL = (1n << BigInt(f0 + 1)) - 1n;

    const highMask = (x) => {
        if (x <= 0) return FULL;
        if (x > f0) return 0n;
        return FULL ^ ((1n << BigInt(x)) - 1n);
    };

    const findMaxServed = () => {
        let mask = 1n;
        let total = 0;
        for (let i = 0; i < n; i++) {
            const d = demand[i];
            mask = ((mask << BigInt(d)) & FULL) | (mask & highMask(total + d - f1));
            if (mask === 0n) return i;
            total += d;
        }
        return n;
    };

    const l = findMaxServed();
    if (l === 0) return -1;

    let mx = 0;
    for (let i = 0; i < n; i++) {
        if (demand[i] > mx) mx = demand[i];
    }

    const check = (w) => {
        let dp = [new BigUint64Array(mx + 1), new BigUint64Array(mx + 1)];
        let ndp = [new BigUint64Array(mx + 1), new BigUint64Array(mx + 1)];
        dp[0][0] = 1n;
        let total = 0;
        for (let i = 0; i < l; i++) {
            ndp[0].fill(0n);
            ndp[1].fill(0n);
            const curD = demand[i];
            const prevD = i > 0 ? demand[i - 1] : 0;
            const shiftD = BigInt(curD);
            const hMask = highMask(total + curD - f1);
            for (let last = 0; last < 2; last++) {
                const row = dp[last];
                for (let gap = 0; gap <= mx; gap++) {
                    const mask = row[gap];
                    if (mask === 0n) continue;
                    if (prevD <= w) {
                        const ng = gap > prevD ? gap - prevD : 0;
                        if (last === 0) {
                            ndp[0][ng] |= (mask << shiftD) & FULL;
                        } else {
                            ndp[1][ng] |= mask & hMask;
                        }
                    }
                    if (gap <= w) {
                        const nl = last ^ 1;
                        const ng = prevD > gap ? prevD - gap : 0;
                        if (nl === 0) {
                            ndp[0][ng] |= (mask << shiftD) & FULL;
                        } else {
                            ndp[1][ng] |= mask & hMask;
                        }
                    }
                }
            }
            const tmp = dp;
            dp = ndp;
            ndp = tmp;
            total += curD;
        }
        for (let last = 0; last < 2; last++) {
            for (let gap = 0; gap <= mx; gap++) {
                if (dp[last][gap] !== 0n) return true;
            }
        }
        return false;
    };

    let left = 0;
    let right = mx;
    while (left <= right) {
        const mid = (left + right) >> 1;
        if (check(mid)) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return left;
};
```

### Go

> 源码：[4009 Minimum Possible Maximum Waiting Time.go](./4009%20Minimum%20Possible%20Maximum%20Waiting%20Time.go)

```go
// @desc see:https://leetcode.com/problems/minimum-possible-maximum-waiting-time/description/

import (
	"slices"
	"sort"
)
func minMaxWaitingTime11(demand []int, fuel []int) int {
	type pair struct{ maxNum, bestWaitTime int }
	type args struct{ i, wait0, wait1, fuel0, fuel1 int }
	memo := map[args]pair{}

	// 加油机 0 在 wait0 秒后空闲，剩余燃料量 fuel0
	// 加油机 1 在 wait1 秒后空闲，剩余燃料量 fuel1
	var dfs func(int, int, int, int, int) pair
	dfs = func(i, wait0, wait1, fuel0, fuel1 int) pair {
		if i == len(demand) {
			return pair{}
		}

		key := args{i, wait0, wait1, fuel0, fuel1}
		if p, ok := memo[key]; ok {
			return p
		}

		maxNum, bestWaitTime := 0, 0
		d := demand[i]

		// 选择加油机 0，等 wait0 秒开始加油，加油机 1 的等待时间减少 wait0 秒
		if d <= fuel0 {
			p := dfs(i+1, d, max(wait1-wait0, 0), fuel0-d, fuel1)
			maxNum = p.maxNum + 1
			bestWaitTime = max(p.bestWaitTime, wait0)
		}

		// 选择加油机 1，等 wait1 秒开始加油，加油机 0 的等待时间减少 wait1 秒
		if d <= fuel1 {
			p := dfs(i+1, max(wait0-wait1, 0), d, fuel0, fuel1-d)
			num := p.maxNum + 1
			time := max(p.bestWaitTime, wait1)
			if num > maxNum || num == maxNum && time < bestWaitTime {
				maxNum, bestWaitTime = num, time
			}
		}

		res := pair{maxNum, bestWaitTime}
		memo[key] = res
		return res
	}

	ans := dfs(0, 0, 0, fuel[0], fuel[1])
	if ans.maxNum == 0 {
		return -1
	}
	return ans.bestWaitTime
}

func minMaxWaitingTime(demand []int, fuel []int) int {
	type pair struct{ maxNum, bestWaitTime int }
	type args struct{ i, wait1, fuel0, fuel1 int }
	memo := map[args]pair{}

	var dfs func(int, int, int, int) pair
	dfs = func(i, wait1, fuel0, fuel1 int) pair {
		if i == len(demand) {
			return pair{}
		}

		key := args{i, wait1, fuel0, fuel1}
		if p, ok := memo[key]; ok {
			return p
		}

		maxNum, bestWaitTime := 0, 0
		wait0 := 0
		if i > 0 {
			wait0 = demand[i-1]
		}
		d := demand[i]

		// 跟在车 i-1 后面加油
		if d <= fuel0 {
			p := dfs(i+1, max(wait1-wait0, 0), fuel0-d, fuel1)
			maxNum = p.maxNum + 1
			bestWaitTime = max(p.bestWaitTime, wait0)
		}

		// 不跟在车 i-1 后面加油
		if d <= fuel1 {
			p := dfs(i+1, max(wait0-wait1, 0), fuel1-d, fuel0) // 注意这里交换了 fuel0 和 fuel1
			num := p.maxNum + 1
			time := max(p.bestWaitTime, wait1)
			if num > maxNum || num == maxNum && time < bestWaitTime {
				maxNum, bestWaitTime = num, time
			}
		}

		res := pair{maxNum, bestWaitTime}
		memo[key] = res
		return res
	}

	ans := dfs(0, 0, fuel[0], fuel[1])
	if ans.maxNum == 0 {
		return -1
	}
	return ans.bestWaitTime
}

func minMaxWaitingTime21(demand []int, fuel []int) int {
	// 1. 求出最多能服务的车辆数 maxCars
	type fuelArgs struct{ i, fuel0, fuel1 int }
	memo := map[fuelArgs]int{}

	var calcMaxCars func(int, int, int) int
	calcMaxCars = func(i, fuel0, fuel1 int) (res int) {
		if i == len(demand) {
			return 0
		}

		args := fuelArgs{i, fuel0, fuel1}
		if v, ok := memo[args]; ok {
			return v
		}

		d := demand[i]
		if d <= fuel0 {
			res = calcMaxCars(i+1, fuel0-d, fuel1) + 1
		}
		if d <= fuel1 {
			res = max(res, calcMaxCars(i+1, fuel0, fuel1-d)+1)
		}

		memo[args] = res
		return
	}

	maxCars := calcMaxCars(0, fuel[0], fuel[1])
	if maxCars == 0 {
		return -1
	}

	// 2. 二分最大等待时间
	ans := sort.Search(slices.Max(demand), func(maxWaitingTime int) bool {
		// 3. 判断在最大等待时间 <= maxWaitingTime 的约束下，能否服务 maxCars 辆车
		type state struct{ i, wait0, wait1, fuel0, fuel1 int }
		vis := map[state]bool{}

		// 加油机 0 在 wait0 秒后空闲，剩余燃料量 fuel0
		// 加油机 1 在 wait1 秒后空闲，剩余燃料量 fuel1
		var dfs func(int, int, int, int, int) bool
		dfs = func(i, wait0, wait1, fuel0, fuel1 int) bool {
			if i == maxCars {
				return true
			}

			st := state{i, wait0, wait1, fuel0, fuel1}
			if vis[st] {
				return false
			}
			vis[st] = true

			d := demand[i]

			// 选择加油机 0，等 wait0 秒开始加油，加油机 1 的等待时间减少 wait0 秒
			if wait0 <= maxWaitingTime && d <= fuel0 &&
				dfs(i+1, d, max(wait1-wait0, 0), fuel0-d, fuel1) {
				return true
			}

			// 选择加油机 1，等 wait1 秒开始加油，加油机 0 的等待时间减少 wait1 秒
			if wait1 <= maxWaitingTime && d <= fuel1 &&
				dfs(i+1, max(wait0-wait1, 0), d, fuel0, fuel1-d) {
				return true
			}

			return false
		}

		return dfs(0, 0, 0, fuel[0], fuel[1])
	})
	return ans
}

func minMaxWaitingTime22(demand []int, fuel []int) int {
	// 1. 求出最多能服务的车辆数 maxCars
	type fuelArgs struct{ i, fuel0, fuel1 int }
	memo := map[fuelArgs]int{}

	var calcMaxCars func(int, int, int) int
	calcMaxCars = func(i, fuel0, fuel1 int) (res int) {
		if i == len(demand) {
			return 0
		}

		args := fuelArgs{i, fuel0, fuel1}
		if v, ok := memo[args]; ok {
			return v
		}

		d := demand[i]
		if d <= fuel0 {
			res = calcMaxCars(i+1, fuel0-d, fuel1) + 1
		}
		if d <= fuel1 {
			res = max(res, calcMaxCars(i+1, fuel0, fuel1-d)+1)
		}

		memo[args] = res
		return
	}

	maxCars := calcMaxCars(0, fuel[0], fuel[1])
	if maxCars == 0 {
		return -1
	}

	// 2. 二分最大等待时间
	ans := sort.Search(slices.Max(demand), func(maxWaitingTime int) bool {
		// 3. 判断在最大等待时间 <= maxWaitingTime 的约束下，能否服务 maxCars 辆车
		type state struct{ i, wait1, fuel0, fuel1 int }
		vis := map[state]bool{}

		var dfs func(int, int, int, int) bool
		dfs = func(i, wait1, fuel0, fuel1 int) bool {
			if i == maxCars {
				return true
			}

			st := state{i, wait1, fuel0, fuel1}
			if vis[st] {
				return false
			}
			vis[st] = true

			wait0 := 0
			if i > 0 {
				wait0 = demand[i-1]
			}
			d := demand[i]

			// 跟在车 i-1 后面加油
			if wait0 <= maxWaitingTime && d <= fuel0 &&
				dfs(i+1, max(wait1-wait0, 0), fuel0-d, fuel1) {
				return true
			}

			// 不跟在车 i-1 后面加油
			if wait1 <= maxWaitingTime && d <= fuel1 &&
				dfs(i+1, max(wait0-wait1, 0), fuel1-d, fuel0) { // 注意这里交换了 fuel0 和 fuel1
				return true
			}

			return false
		}

		return dfs(0, 0, fuel[0], fuel[1])
	})
	return ans
}
```

### Rust

> 源码：[4009 Minimum Possible Maximum Waiting Time.rs](./4009%20Minimum%20Possible%20Maximum%20Waiting%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-possible-maximum-waiting-time/description/

use std::collections::HashMap;

impl Solution {
    fn dfs(
        i: usize,
        wait1: i32,
        fuel0: i32,
        fuel1: i32,
        demand: &[i32],
        memo: &mut HashMap<(usize, i32, i32, i32), (i32, i32)>,
    ) -> (i32, i32) {
        if i == demand.len() {
            return (0, 0);
        }

        let key = (i, wait1, fuel0, fuel1);
        if let Some(&res) = memo.get(&key) {
            return res;
        }

        let (mut max_num, mut best_wait_time) = (0, 0);
        let wait0 = if i > 0 { demand[i - 1] } else { 0 };
        let d = demand[i];

        if d <= fuel0 {
            let (p_num, p_wait) = Self::dfs(i + 1, (wait1 - wait0).max(0), fuel0 - d, fuel1, demand, memo);
            max_num = p_num + 1;
            best_wait_time = p_wait.max(wait0);
        }

        if d <= fuel1 {
            let (p_num, p_wait) = Self::dfs(i + 1, (wait0 - wait1).max(0), fuel1 - d, fuel0, demand, memo);
            let num = p_num + 1;
            let time = p_wait.max(wait1);
            if num > max_num || (num == max_num && time < best_wait_time) {
                max_num = num;
                best_wait_time = time;
            }
        }

        let res = (max_num, best_wait_time);
        memo.insert(key, res);
        res
    }

    pub fn min_max_waiting_time(demand: Vec<i32>, fuel: Vec<i32>) -> i32 {
        let mut memo = HashMap::new();
        let (max_num, best_wait_time) = Self::dfs(0, 0, fuel[0], fuel[1], &demand, &mut memo);
        if max_num == 0 {
            -1
        } else {
            best_wait_time
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4009](https://leetcode.cn/problems/minimum-possible-maximum-waiting-time/description/) · [LeetCode #4009](https://leetcode.com/problems/minimum-possible-maximum-waiting-time/description/)。
