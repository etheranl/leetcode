# [4008. 击败所有怪物的最小初始强度 (Minimum Initial Strength to Defeat All Monsters)](https://leetcode.cn/problems/minimum-initial-strength-to-defeat-all-monsters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-initial-strength-to-defeat-all-monsters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/description/) | 源码：[JavaScript](./4008%20Minimum%20Initial%20Strength%20to%20Defeat%20All%20Monsters.js) · [Go](./4008%20Minimum%20Initial%20Strength%20to%20Defeat%20All%20Monsters.go) · [Rust](./4008%20Minimum%20Initial%20Strength%20to%20Defeat%20All%20Monsters.rs)

## 题目描述

<p>给你一个整数数组 <code>monsters</code>，其中 <code>monsters[i]</code> 表示第 <code>i</code>&nbsp;个怪物的强度。</p>

<p>同时给你一个二维整数数组 <code>boosts</code>，其中 <code>boosts[i] = [l<sub>i</sub>, r<sub>i</sub>, v<sub>i</sub>]</code> 表示与下标在 <code>[l<sub>i</sub>, r<sub>i</sub>]</code> 范围内的任意怪物战斗时，你的 <strong>临时加成</strong> 会增加 <code>v<sub>i</sub></code>。加成范围可能会重叠，所有适用的加成值将被相加。</p>

<p>你以一个 <strong>非负</strong> 初始强度开始，并从左到右依次与怪物战斗。</p>

<p>对于下标为 <code>i</code> 的每个怪物：</p>

<ul>
	<li>令 <code>bonus</code> 为适用于怪物 <code>i</code> 的所有加成值之 <strong>和</strong>。</li>
	<li>只有你的当前强度加上 <code>bonus</code> <strong>至少</strong> 为 <code>monsters[i]</code> 时，你才能击败该怪物。</li>
	<li>击败怪物后，你的当前强度会减少 <code>monsters[i]</code>。如果强度变为 <strong>负数</strong>，则将其设置为 0。</li>
</ul>

<p>返回击败所有怪物所需的 <strong>最小</strong> 初始强度。</p>

<p>注意：临时加成仅用于确定是否可以击败当前怪物。它不会以其他方式改变你的当前强度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">monsters = [5,10,15], boosts = [[1,1,10]]</span></p>

<p><strong>输出：</strong> <span class="example-io">30</span></p>

<p><strong>解释：</strong></p>

<p>让我们以 30 的初始强度开始。</p>

<ul>
	<li><code>monsters[0] = 5</code>：在下标 0 处，加成为 0。由于 <code>30 + 0 &gt;= 5</code>，该怪物可以被击败。强度变为 <code>30 - 5 = 25</code>。</li>
	<li><code>monsters[1] = 10</code>：在下标 1 处，加成为 10。由于 <code>25 + 10 &gt;= 10</code>，该怪物可以被击败。强度变为 <code>25 - 10 = 15</code>。</li>
	<li><code>monsters[2] = 15</code>：在下标 2 处，加成为 0。由于 <code>15 + 0 &gt;= 15</code>，该怪物可以被击败。强度变为 <code>15 - 15 = 0</code>。</li>
</ul>

<p>因此，所需的最小初始强度是 30。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">monsters = [5,10,15], boosts = [[1,2,10],[1,2,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>让我们以 5 的初始强度开始。</p>

<ul>
	<li><code>monsters[0] = 5</code>：加成为 0。由于 <code>5 + 0 &gt;= 5</code>，该怪物可以被击败。强度变为 <code>5 - 5 = 0</code>。</li>
	<li><code>monsters[1] = 10</code>：两个重叠的加成提供 <code>bonus = 10 + 5 = 15</code>。由于 <code>0 + 15 &gt;= 10</code>，该怪物可以被击败。强度保持为 0。</li>
	<li><code>monsters[2] = 15</code>：两个重叠的加成再次提供 <code>bonus = 15</code>。由于 <code>0 + 15 &gt;= 15</code>，该怪物可以被击败。强度保持为 0。</li>
</ul>

<p>因此，所需的最小初始强度是 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= monsters.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= monsters[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= boosts.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>boosts[i] == [l<sub>i</sub>, r<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; monsters.length</code></li>
	<li><code>1 &lt;= v<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组 + 二分查找

> **思考**
>
> 初始力量越大越容易打完所有怪物，判定函数具有单调性，适合二分答案。
>
> 区间加成若在每次判定里逐段加到数组上，复杂度会乘上加成条数。差分数组把每段加成变成两端修改，再与怪物顺序一起扫描，即可在 $O(n)$ 内判断某个初始值是否可行。
>
> 上界取 $10^{15}$ 已覆盖全部怪物力量之和，二分即可得到最小可行初值。

每个加成都是对下标区间 $[l, r]$ 的整体加法，因此我们先用差分数组 $d$ 处理所有加成。这样，与第 $i$ 个怪物战斗时的 $\textit{bonus}$ 就是差分数组的前缀和 $\sum_{j=0}^{i} d[j]$。

接下来二分初始强度 $v$。对于给定的 $v$，我们从左到右模拟战斗过程：维护当前加成 $\textit{bonus}$（即差分数组的前缀和），如果 $v + \textit{bonus} < \textit{monsters}[i]$，则无法击败该怪物， $v$ 不可行；否则击败该怪物，将 $v$ 减去 $\textit{monsters}[i]$，若变为负数则置为 $0$。若所有怪物都能被击败，则 $v$ 可行。

初始强度越大越容易击败所有怪物，即可行性关于 $v$ 具有单调性，因此可以二分查找最小的可行初始强度。二分上界取 $10^{15}$ 即可（所有怪物强度之和不超过 $5 \times 10^4 \times 10^9 = 5 \times 10^{13}$）。

时间复杂度 $O((n + m) \log M)$，空间复杂度 $O(n)$。其中 $n$ 为怪物数量， $m$ 为加成数量，而 $M = 10^{15}$ 为二分上界。

## Solution Explanation (English)

### Solution 1: Difference Array + Binary Search

> **Thinking**
>
> A larger initial strength always makes it easier to defeat every monster, so the feasibility predicate is monotone and admits binary search.
>
> Applying every boost as a range add inside each check would multiply the cost by the number of boosts. A difference array turns each boost into two endpoint updates; a single scan with the monsters then tests a candidate in $O(n)$.
>
> An upper bound of $10^{15}$ already covers the sum of all monster strengths, so binary search yields the minimum feasible start.

Each boost adds a value to an entire index range $[l, r]$, so we first apply all boosts using a difference array $d$. The $\textit{bonus}$ when fighting the $i$-th monster is then the prefix sum $\sum_{j=0}^{i} d[j]$.

Next, we binary search the initial strength $v$. For a given $v$, we simulate the fights from left to right: maintain the current $\textit{bonus}$ (the prefix sum of the difference array); if $v + \textit{bonus} < \textit{monsters}[i]$, the monster cannot be defeated and $v$ is infeasible; otherwise, we defeat it, decrease $v$ by $\textit{monsters}[i]$, and reset $v$ to $0$ if it becomes negative. If all monsters can be defeated, $v$ is feasible.

A larger initial strength never makes it harder to defeat all monsters, so feasibility is monotonic in $v$, and we can binary search the minimum feasible initial strength. The upper bound of the search is set to $10^{15}$ (the total strength of all monsters is at most $5 \times 10^4 \times 10^9 = 5 \times 10^{13}$).

The time complexity is $O((n + m) \log M)$, and the space complexity is $O(n)$, where $n$ is the number of monsters, $m$ is the number of boosts, and $M = 10^{15}$ is the upper bound of the binary search.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 monsters 与区间加成 boosts"]) --> A["利用差分数组 d 合并所有区间加成"]
    A --> B["在 [0, 10^15] 二分查找初始强度 mid"]
    B --> C["顺序扫描怪物并累加差分得当前加成"]
    C --> D{"途中能否击败全部怪物?"}
    D -->|"是"| E["收缩右界以寻找更小初始强度"]
    D -->|"否"| F["提高左界增大初始强度"]
    E --> G{"二分边界是否收敛?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回最小可行初始强度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4008 Minimum Initial Strength to Defeat All Monsters.js](./4008%20Minimum%20Initial%20Strength%20to%20Defeat%20All%20Monsters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/description/
 */

/**
 * @param {number[]} monsters
 * @param {number[][]} boosts
 * @return {number}
 */
function minInitialStrength(monsters, boosts) {
    const n = monsters.length;
    const d = new Array(n + 1).fill(0);
    for (const [l, r, v] of boosts){
        d[l] += v;
        d[r + 1] -= v;
    }
    const check = (v)=>{
        let bonus = 0;
        for(let i = 0; i < n; i++){
            bonus += d[i];
            if (v + bonus < monsters[i]) {
                return false;
            }
            v -= monsters[i];
            if (v < 0) {
                v = 0;
            }
        }
        return true;
    };
    let left = 0;
    let right = 1e15;
    while(left < right){
        const mid = Math.floor((left + right) / 2);
        if (check(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
```

### Go

> 源码：[4008 Minimum Initial Strength to Defeat All Monsters.go](./4008%20Minimum%20Initial%20Strength%20to%20Defeat%20All%20Monsters.go)

```go
// @desc see:https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/description/

func minInitialStrength(monsters []int, boosts [][]int) int64 {
	n := len(monsters)
	d := make([]int64, n+1)
	for _, b := range boosts {
		d[b[0]] += int64(b[2])
		d[b[1]+1] -= int64(b[2])
	}

	check := func(v int64) bool {
		var bonus int64
		for i, a := range monsters {
			bonus += d[i]
			if v+bonus < int64(a) {
				return false
			}
			v -= int64(a)
			if v < 0 {
				v = 0
			}
		}
		return true
	}

	var left, right int64 = 0, 1000000000000000
	for left < right {
		mid := (left + right) / 2
		if check(mid) {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[4008 Minimum Initial Strength to Defeat All Monsters.rs](./4008%20Minimum%20Initial%20Strength%20to%20Defeat%20All%20Monsters.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/description/

impl Solution {
    pub fn min_initial_strength(monsters: Vec<i32>, boosts: Vec<Vec<i32>>) -> i64 {
        let n = monsters.len();
        let mut d = vec![0i64; n + 1];
        for b in &boosts {
            d[b[0] as usize] += b[2] as i64;
            d[b[1] as usize + 1] -= b[2] as i64;
        }

        let check = |mut v: i64| -> bool {
            let mut bonus = 0i64;
            for (i, &a) in monsters.iter().enumerate() {
                bonus += d[i];
                if v + bonus < a as i64 {
                    return false;
                }
                v = (v - a as i64).max(0);
            }
            true
        };

        let (mut left, mut right) = (0i64, 1_000_000_000_000_000i64);
        while left < right {
            let mid = left + (right - left) / 2;
            if check(mid) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4008](https://leetcode.cn/problems/minimum-initial-strength-to-defeat-all-monsters/description/) · [LeetCode #4008](https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/description/)。
