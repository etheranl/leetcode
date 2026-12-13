# [3273. 对 Bob 造成的最少伤害 (Minimum Amount of Damage Dealt to Bob)](https://leetcode.cn/problems/minimum-amount-of-damage-dealt-to-bob/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-amount-of-damage-dealt-to-bob/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/description/) | 源码：[JavaScript](./3273%20Minimum%20Amount%20of%20Damage%20Dealt%20to%20Bob.js) · [Go](./3273%20Minimum%20Amount%20of%20Damage%20Dealt%20to%20Bob.go) · [Rust](./3273%20Minimum%20Amount%20of%20Damage%20Dealt%20to%20Bob.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>power</code>&nbsp;和两个整数数组&nbsp;<code>damage</code> 和&nbsp;<code>health</code>&nbsp;，两个数组的长度都为&nbsp;<code>n</code>&nbsp;。</p>

<p>Bob 有&nbsp;<code>n</code>&nbsp;个敌人，如果第&nbsp;<code>i</code>&nbsp;个敌人还活着（也就是健康值&nbsp;<code>health[i] &gt; 0</code>&nbsp;的时候），每秒钟会对 Bob 造成&nbsp;<code>damage[i]</code>&nbsp;<strong>点</strong>&nbsp;伤害。</p>

<p>每一秒中，在敌人对 Bob 造成伤害 <strong>之后</strong>&nbsp;，Bob 会选择 <strong>一个</strong>&nbsp;还活着的敌人进行攻击，该敌人的健康值减少 <code>power</code>&nbsp;。</p>

<p>请你返回 Bob 将 <strong>所有</strong>&nbsp;<code>n</code>&nbsp;个敌人都消灭之前，<strong>最少</strong>&nbsp;会受到多少伤害。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>power = 4, damage = [1,2,3,4], health = [4,5,6,8]</span></p>

<p><span class="example-io"><b>输出：</b>39</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>最开始 2 秒内都攻击敌人 3 ，然后敌人 3 会被消灭，这段时间内对 Bob 的总伤害是&nbsp;<code>10 + 10 = 20</code>&nbsp;点。</li>
	<li>接下来 2 秒内都攻击敌人 2 ，然后敌人 2 会被消灭，这段时间内对 Bob 的总伤害是&nbsp;<code>6 + 6 = 12</code>&nbsp;点。</li>
	<li>接下来 1 秒内都攻击敌人 0 ，然后敌人 0 会被消灭，这段时间内对 Bob 的总伤害是&nbsp;<code>3</code>&nbsp;点。</li>
	<li>接下来 2 秒内都攻击敌人 1 ，然后敌人 1 会被消灭，这段时间内对 Bob 的总伤害是&nbsp;<code>2 + 2 = 4</code>&nbsp;点。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>power = 1, damage = [1,1,1,1], health = [1,2,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>20</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>最开始 1 秒内都攻击敌人 0 ，然后敌人 0 会被消灭，这段时间对 Bob 的总伤害是&nbsp;<code>4</code>&nbsp;点。</li>
	<li>接下来 2 秒内都攻击敌人 1 ，然后敌人 1 会被消灭，这段时间对 Bob 的总伤害是&nbsp;<code>3 + 3 = 6</code>&nbsp;点。</li>
	<li>接下来 3 秒内都攻击敌人 2 ，然后敌人 2 会被消灭，这段时间对 Bob 的总伤害是&nbsp;<code>2 + 2 + 2 = 6</code>&nbsp;点。</li>
	<li>接下来 4 秒内都攻击敌人 3 ，然后敌人 3 会被消灭，这段时间对 Bob 的总伤害是&nbsp;<code>1 + 1 + 1 + 1 = 4</code>&nbsp;点。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>power = 8, damage = [40], health = [59]</span></p>

<p><span class="example-io"><b>输出：</b>320</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= power &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= n == damage.length == health.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= damage[i], health[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每秒所有存活敌人先造成伤害，再打掉一名敌人 $\textit{power}$ 点生命。 $n\le 10^5$，搜索击杀顺序不可行。敌人 $i$ 的击杀时间 $t_i=\lceil \textit{health}_i/\textit{power}\rceil$ 固定，总伤害是各 $\textit{damage}_j$ 乘上「该敌人仍存活的秒数」。
>
> 交换相邻两人 $i,j$ 的顺序，比较 $\textit{damage}_i\cdot t_j$ 与 $\textit{damage}_j\cdot t_i$ 即可决定谁应先被消灭。按 $\textit{damage}/t$ 降序排列后，前缀累加剩余总伤害。题面暂无实现代码，思考依此比较器排序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each second all living enemies deal damage, then Bob hits one enemy for $\textit{power}$. $n\le 10^5$ forbids searching kill orders. Enemy $i$ dies in $t_i=\lceil \textit{health}_i/\textit{power}\rceil$ hits; total damage is each $\textit{damage}_j$ times the seconds that enemy stays alive.
>
> Swapping adjacent $i,j$ compares $\textit{damage}_i\cdot t_j$ with $\textit{damage}_j\cdot t_i$ and tells who should die first. Sort by $\textit{damage}/t$ descending, then prefix the remaining damage rate. There is no implementation in the tree yet; the reasoning is this comparator sort.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 power, damage 与 health"]) --> A["计算每个敌人所需攻击次数 hits[i] = ceil(health[i]/power)"]
    A --> B["按邻项交换结论降序排序：damage[i]/hits[i] 大者优先"]
    B --> C["初始化总伤害 ans = 0 与当前存活总秒伤 sumD"]
    C --> D["依排序后顺序依次击杀敌人 i"]
    D --> E["累计伤害 ans += hits[i] × 剩余存活总伤害"]
    E --> Z(["返回最少总伤害 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3273 Minimum Amount of Damage Dealt to Bob.js](./3273%20Minimum%20Amount%20of%20Damage%20Dealt%20to%20Bob.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/description/
 */

/**
 * @param {number} power
 * @param {number[]} damage
 * @param {number[]} health
 * @return {number}
 */
var minDamage = function(power, damage, health) {
  const n = health.length;
  const hits = new Int32Array(n);
  const idxs = new Array(n);
  for (let i = 0; i < n; i++) {
    hits[i] = Math.floor((health[i] + power - 1) / power);
    idxs[i] = i;
  }
  idxs.sort((a, b) => hits[a] * damage[b] - hits[b] * damage[a]);

  let res = 0n;
  let t = 0n;
  for (let i = 0; i < n; i++) {
    const idx = idxs[i];
    t += BigInt(hits[idx]);
    res += t * BigInt(damage[idx]);
  }
  return Number(res);
};
```

### Go

> 源码：[3273 Minimum Amount of Damage Dealt to Bob.go](./3273%20Minimum%20Amount%20of%20Damage%20Dealt%20to%20Bob.go)

```go
// @desc see:https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/description/

import "slices"
func minDamage(power int, damage, health []int) (ans int64) {
	type pair struct{ k, d int }
	a := make([]pair, len(health))
	for i, h := range health {
		a[i] = pair{(h-1)/power + 1, damage[i]}
	}
	slices.SortFunc(a, func(p, q pair) int { return p.k*q.d - q.k*p.d })

	s := 0
	for _, p := range a {
		s += p.k
		ans += int64(s) * int64(p.d)
	}
	return
}
```

### Rust

> 源码：[3273 Minimum Amount of Damage Dealt to Bob.rs](./3273%20Minimum%20Amount%20of%20Damage%20Dealt%20to%20Bob.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/description/

impl Solution {
    pub fn min_damage(power: i32, damage: Vec<i32>, health: Vec<i32>) -> i64 {
        let power = power as i64;
        let mut enemies: Vec<(i64, i64)> = health
            .into_iter()
            .zip(damage)
            .map(|(h, d)| (((h as i64) - 1) / power + 1, d as i64))
            .collect();
        enemies.sort_unstable_by(|p, q| (p.0 * q.1).cmp(&(q.0 * p.1)));

        let mut total_turns = 0i64;
        let mut ans = 0i64;
        for (k, d) in enemies {
            total_turns += k;
            ans += total_turns * d;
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
- 题目来源：[力扣中文 #3273](https://leetcode.cn/problems/minimum-amount-of-damage-dealt-to-bob/description/) · [LeetCode #3273](https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/description/)。
