# [3207. 与敌人战斗后的最大分数 (Maximum Points After Enemy Battles)](https://leetcode.cn/problems/maximum-points-after-enemy-battles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-points-after-enemy-battles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-points-after-enemy-battles/description/) | 源码：[JavaScript](./3207%20Maximum%20Points%20After%20Enemy%20Battles.js) · [Go](./3207%20Maximum%20Points%20After%20Enemy%20Battles.go) · [Rust](./3207%20Maximum%20Points%20After%20Enemy%20Battles.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>enemyEnergies</code>&nbsp;，它表示一个下标从 <strong>0</strong>&nbsp;开始的敌人能量数组。</p>

<p>同时给你一个整数&nbsp;<code>currentEnergy</code>&nbsp;，它表示你一开始拥有的能量值总量。</p>

<p>你一开始的分数为&nbsp;<code>0</code>&nbsp;，且一开始所有的敌人都未标记。</p>

<p>你可以通过以下操作 <b>之一</b>&nbsp;<strong>任意次</strong>（也可以&nbsp;<strong>0</strong>&nbsp;次）来得分：</p>

<ul>
	<li>选择一个 <strong>未标记</strong>&nbsp;且满足&nbsp;<code>currentEnergy &gt;= enemyEnergies[i]</code>&nbsp;的敌人&nbsp;<code>i</code>&nbsp;。在这个操作中：
    <ul>
    	<li>你会获得 <code>1</code>&nbsp;分。</li>
    	<li>你的能量值减少&nbsp;<code>enemyEnergies[i]</code>&nbsp;，也就是说&nbsp;<code>currentEnergy = currentEnergy - enemyEnergies[i]</code>&nbsp;。</li>
    </ul>
    </li>
    <li>如果你目前&nbsp;<strong>至少</strong>&nbsp;有 <code>1</code>&nbsp;分，你可以选择一个&nbsp;<strong>未标记</strong>&nbsp;的敌人&nbsp;<code>i</code>&nbsp;。在这个操作中：
    <ul>
    	<li>你的能量值增加 <code>enemyEnergies[i]</code>&nbsp;，也就是说&nbsp;<code>currentEnergy = currentEnergy + enemyEnergies[i]</code>&nbsp;。</li>
    	<li>敌人&nbsp;<code>i</code> <strong>被标记</strong>&nbsp;。</li>
    </ul>
    </li>
</ul>

<p>请你返回通过以上操作，<strong>最多</strong>&nbsp;可以获得多少分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><b>输入：</b>enemyEnergies = [3,2,2], currentEnergy = 2</p>

<p><b>输出：</b>3</p>

<p><strong>解释：</strong></p>

<p>通过以下操作可以得到最大得分 3 分：</p>

<ul>
	<li>对敌人 1 使用第一种操作：<code>points</code>&nbsp;增加 1 ，<code>currentEnergy</code>&nbsp;减少 2 。所以&nbsp;<code>points = 1</code>&nbsp;且&nbsp;<code>currentEnergy = 0</code>&nbsp;。</li>
	<li>对敌人 0 使用第二种操作：<code>currentEnergy</code>&nbsp;增加 3 ，敌人 0 被标记。所以&nbsp;<code>points = 1</code>&nbsp;，<code>currentEnergy = 3</code>&nbsp;，被标记的敌人包括&nbsp;<code>[0]</code>&nbsp;。</li>
	<li>对敌人 2 使用第一种操作：<code>points</code>&nbsp;增加 1 ，<code>currentEnergy</code>&nbsp;减少 2 。所以&nbsp;<code>points = 2</code>&nbsp;且&nbsp;<code>currentEnergy = 1</code>&nbsp;，被标记的敌人包括<code>[0]</code>&nbsp;。</li>
	<li>对敌人 2 使用第二种操作：<code>currentEnergy</code>&nbsp;增加 2 ，敌人 2 被标记。所以&nbsp;<code>points = 2</code>&nbsp;，<code>currentEnergy = 3</code>&nbsp;且被标记的敌人包括&nbsp;<code>[0, 2]</code>&nbsp;。</li>
	<li>对敌人 1 使用第一种操作：<code>points</code>&nbsp;增加 1 ，<code>currentEnergy</code>&nbsp;减少 2 。所以&nbsp;<code>points = 3</code>&nbsp;，<code>currentEnergy = 1</code>&nbsp;，被标记的敌人包括&nbsp;<code>[0, 2]</code>&nbsp;。</li>
</ul>

<p><strong>示例 2：</strong></p>

<p><b>输入：</b>enemyEnergies =&nbsp;[2], currentEnergy = 10</p>

<p><b>输出：</b>5</p>

<p><strong>解释：</strong></p>

<p>通过对敌人 0 进行第一种操作 5 次，得到最大得分。</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= enemyEnergies.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= enemyEnergies[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= currentEnergy &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每次操作为「用当前能量整除某未标记敌人得分」或「消耗 $1$ 分换取其全部能量」。 $n\le 10^5$ 且能量可达 $10^9$，按回合逐步模拟次数过多。
>
> 得分操作应始终对准能量最小的敌人，能量补充则应取最大者。因此先排序，若当前能量已不足最小值则答案为 $0$；否则从大到小依次把最大敌人的能量并入，并在并入前用最小值尽量多地得分。排序后一遍扫描即可。

根据题目描述，我们每次需要通过具有最小能量值的敌人来获得分数，通过具有最大能量值的敌人来增加能量值并进行标记。

因此，我们可以对敌人的能量值进行排序，然后从能量值最大的敌人开始，每次都选择能量值最小的敌人来获得分数，并消耗能量值。然后，我们将能量值最大的敌人的能量值加到当前能量值上，并标记该敌人。重复上述操作，直到所有敌人都被标记。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是敌人的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Each operation either scores $\lfloor\textit{energy}/e\rfloor$ on an unmarked enemy or spends one point to absorb that enemy's energy. With $n\le 10^5$ and energies up to $10^9$, simulating one action at a time is too many rounds.
>
> Scoring should always target the cheapest enemy, while energy should come from the largest. Sort first; if the current energy is already below the minimum, the answer is $0$. Otherwise absorb enemies from large to small, scoring as many times as possible against the minimum before each absorb. One pass after sorting is enough.

According to the problem description, we need to score by defeating enemies with the lowest energy value and increase our energy value by defeating enemies with the highest energy value and marking them.

Therefore, we can sort the enemies by their energy values, then start from the enemy with the highest energy value, always choose the enemy with the lowest energy value to score and consume energy. Next, we add the energy value of the enemy with the highest energy to our current energy and mark that enemy. Repeat the above steps until all enemies are marked.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of enemies.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 enemyEnergies 与 currentEnergy"]) --> A["将敌人能量升序排序"]
    A --> B{"currentEnergy 小于最小敌人能量?"}
    B -->|"是"| C(["无法得分直接返回 0"])
    B -->|"否"| D["从最大敌人下标倒序遍历"]
    D --> E["用最小敌人尽量刷分 ans += floor(cur / minE)"]
    E --> F["取余后吸收当前最大敌人能量并标记"]
    F --> D
    D --> Z(["返回总得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3207 Maximum Points After Enemy Battles.js](./3207%20Maximum%20Points%20After%20Enemy%20Battles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-points-after-enemy-battles/description/
 */

/**
 * @param {number[]} enemyEnergies
 * @param {number} currentEnergy
 * @return {number}
 */
function maximumPoints(enemyEnergies, currentEnergy) {
    enemyEnergies.sort((a, b)=>a - b);
    if (currentEnergy < enemyEnergies[0]) {
        return 0;
    }
    let ans = 0;
    for(let i = enemyEnergies.length - 1; ~i; --i){
        ans += Math.floor(currentEnergy / enemyEnergies[0]);
        currentEnergy %= enemyEnergies[0];
        currentEnergy += enemyEnergies[i];
    }
    return ans;
}
```

### Go

> 源码：[3207 Maximum Points After Enemy Battles.go](./3207%20Maximum%20Points%20After%20Enemy%20Battles.go)

```go
// @desc see:https://leetcode.com/problems/maximum-points-after-enemy-battles/description/

func maximumPoints(enemyEnergies []int, currentEnergy int) (ans int64) {
	sort.Ints(enemyEnergies)
	if currentEnergy < enemyEnergies[0] {
		return 0
	}
	for i := len(enemyEnergies) - 1; i >= 0; i-- {
		ans += int64(currentEnergy / enemyEnergies[0])
		currentEnergy %= enemyEnergies[0]
		currentEnergy += enemyEnergies[i]
	}
	return
}
```

### Rust

> 源码：[3207 Maximum Points After Enemy Battles.rs](./3207%20Maximum%20Points%20After%20Enemy%20Battles.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-points-after-enemy-battles/description/

impl Solution {
    pub fn maximum_points(mut enemy_energies: Vec<i32>, current_energy: i32) -> i64 {
        enemy_energies.sort_unstable();
        let min_e = enemy_energies[0] as i64;
        let mut cur = current_energy as i64;
        if cur < min_e {
            return 0;
        }
        let mut ans = 0i64;
        for &e in enemy_energies.iter().rev() {
            ans += cur / min_e;
            cur = cur % min_e + e as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3207](https://leetcode.cn/problems/maximum-points-after-enemy-battles/description/) · [LeetCode #3207](https://leetcode.com/problems/maximum-points-after-enemy-battles/description/)。
