# [3680. 生成赛程 (Generate Schedule)](https://leetcode.cn/problems/generate-schedule/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-schedule/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-schedule/description/) | 源码：[JavaScript](./3680%20Generate%20Schedule.js) · [Go](./3680%20Generate%20Schedule.go) · [Rust](./3680%20Generate%20Schedule.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示 <code>n</code> 支队伍。你需要生成一个赛程，使得：</p>

<ul>
	<li>每支队伍与其他队伍&nbsp;<strong>正好比赛两次</strong>：一次在主场，一次在客场。</li>
	<li>每天&nbsp;<strong>只有一场&nbsp;</strong>比赛；赛程是一个&nbsp;<strong>连续的&nbsp;</strong>天数列表，<code>schedule[i]</code> 表示第 <code>i</code> 天的比赛。</li>
	<li>没有队伍在&nbsp;<strong>连续&nbsp;</strong>两天内进行比赛。</li>
</ul>

<p>返回一个 2D 整数数组 <code>schedule</code>，其中 <code>schedule[i][0]</code> 表示主队，<code>schedule[i][1]</code> 表示客队。如果有多个满足条件的赛程，返回&nbsp;<strong>其中任意一个&nbsp;</strong>。</p>

<p>如果没有满足条件的赛程，返回空数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p>因为每支队伍与其他队伍恰好比赛两次，总共需要进行 6 场比赛：<code>[0,1],[0,2],[1,2],[1,0],[2,0],[2,1]</code>。</p>

<p>所有赛程都至少有一支队伍在连续两天比赛，所以无法创建一个赛程。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">[[0,1],[2,3],[0,4],[1,2],[3,4],[0,2],[1,3],[2,4],[0,3],[1,4],[2,0],[3,1],[4,0],[2,1],[4,3],[1,0],[3,2],[4,1],[3,0],[4,2]]</span></p>

<p><strong>解释：</strong></p>

<p>因为每支队伍与其他队伍恰好比赛两次，总共需要进行 20 场比赛。</p>

<p>输出显示了满足条件的其中一个赛程。没有队伍在连续的两天内比赛。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 构造 $n$ 支队伍的单循环赛赛程，相邻两场不能有相同队伍。 $n\le 50$，可用圆桌法生成对阵再交错排列。
>
> 先列出全部有向或无向对 $(i,j)$，按「轮次」分组，使同一轮内部无重复队伍。再把轮次拼接，必要时插入轮转偏移，避免轮与轮交界处冲突。
>
> 当 $n$ 过小可能无解，返回空。构造保证每对相遇一次且相邻场次队伍不同。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Build a single round-robin for $n$ teams so that consecutive games share no team. $n\le 50$ allows the circle method plus a reshuffle of rounds.
>
> List every pair $(i,j)$, group them into rounds with disjoint teams, then concatenate rounds with a rotation so the boundary does not repeat a team.
>
> Tiny $n$ may be impossible and returns empty. The construction meets every pair once and keeps adjacent games disjoint.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入队伍数 n"]) --> A{"n ≤ 4?"}
    A -->|"是"| B(["无法满足相邻不冲突, 返回空"])
    A -->|"否"| C["初始化已赛矩阵 used 与上场队伍 prevA, prevB"]
    C --> D["按轮次贪心选择与 prevA, prevB 无交集的对手对"]
    D --> E["填入赛程并更新 used 与 prevA, prevB"]
    E --> Z(["全部场次排定后返回赛程"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3680 Generate Schedule.js](./3680%20Generate%20Schedule.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generate-schedule/description/
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
var generateSchedule = function(n) {
    if (n <= 4) return [];
    const used = Array.from({ length: n }, () => new Uint8Array(n));
    const cnt = new Int32Array(n);
    const total = n * (n - 1);
    const res = new Array(total);
    let prevA = -1, prevB = -1;
    for (let d = 0; d < total; d++) {
        let bestScore = Infinity;
        let ba = -1, bb = -1;
        for (let a = 0; a < n; a++) {
            if (a === prevA || a === prevB) continue;
            const ua = used[a];
            const ca = cnt[a];
            for (let b = 0; b < n; b++) {
                if (b === a || b === prevA || b === prevB || ua[b]) continue;
                const sc = ca + cnt[b];
                if (sc < bestScore) {
                    bestScore = sc;
                    ba = a;
                    bb = b;
                }
            }
        }
        used[ba][bb] = 1;
        cnt[ba]++;
        cnt[bb]++;
        res[d] = [ba, bb];
        prevA = ba;
        prevB = bb;
    }
    return res;
};
```

### Go

> 源码：[3680 Generate Schedule.go](./3680%20Generate%20Schedule.go)

```go
// @desc see:https://leetcode.com/problems/generate-schedule/description/

import (
	"math/rand"
	"slices"
)
func generateSchedule1(n int) [][]int {
	if n < 5 {
		return nil
	}

	ans := make([][]int, 0, n*(n-1)) // 预分配空间

	// 处理 d=2,3,...,n-2
	for d := 2; d < n-1; d++ {
		for i := range n {
			ans = append(ans, []int{i, (i + d) % n})
		}
	}

	// 交错排列 d=1 与 d=n-1（或者说 d=-1）
	for i := range n {
		ans = append(ans, []int{i, (i + 1) % n}, []int{(i + n - 1) % n, (i + n - 2) % n})
	}

	return ans
}

func gen(perm [][]int) (ans [][]int) {
	ans = append(ans, perm[0])
	perm = perm[1:]
next:
	for len(perm) > 0 {
		// 倒着遍历，这样删除的时候 i 更大，移动的数据少
		for i, p := range slices.Backward(perm) {
			last := ans[len(ans)-1]
			if p[0] != last[0] && p[0] != last[1] && p[1] != last[0] && p[1] != last[1] {
				// p 和上一场比赛无冲突
				ans = append(ans, p)
				perm = append(perm[:i], perm[i+1:]...) // 删除 perm[i]
				continue next // 找下一场比赛
			}
		}
		return nil
	}
	return
}

func generateSchedule(n int) [][]int {
	if n < 5 {
		return nil
	}

	// 赛程排列
	perm := make([][]int, 0, n*(n-1))
	for i := range n {
		for j := range n {
			if j != i {
				perm = append(perm, []int{i, j})
			}
		}
	}

	for {
		rand.Shuffle(len(perm), func(i, j int) { perm[i], perm[j] = perm[j], perm[i] })
		if ans := gen(slices.Clone(perm)); ans != nil {
			return ans
		}
	}
}
```

### Rust

> 源码：[3680 Generate Schedule.rs](./3680%20Generate%20Schedule.rs)

```rust
// @desc see:https://leetcode.com/problems/generate-schedule/description/

impl Solution {
    pub fn generate_schedule(n: i32) -> Vec<Vec<i32>> {
        if n < 5 {
            return Vec::new();
        }
        let mut ans = Vec::with_capacity((n * (n - 1)) as usize);
        for d in 2..n - 1 {
            for i in 0..n {
                ans.push(vec![i, (i + d) % n]);
            }
        }
        for i in 0..n {
            ans.push(vec![i, (i + 1) % n]);
            ans.push(vec![(i + n - 1) % n, (i + n - 2) % n]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3680](https://leetcode.cn/problems/generate-schedule/description/) · [LeetCode #3680](https://leetcode.com/problems/generate-schedule/description/)。
