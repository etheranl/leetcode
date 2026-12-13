# [3147. 从魔法师身上吸取的最大能量 (Taking Maximum Energy From the Mystic Dungeon)](https://leetcode.cn/problems/taking-maximum-energy-from-the-mystic-dungeon/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/taking-maximum-energy-from-the-mystic-dungeon/description/) · [LeetCode 英文题面](https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/description/) | 源码：[JavaScript](./3147%20Taking%20Maximum%20Energy%20From%20the%20Mystic%20Dungeon.js) · [Go](./3147%20Taking%20Maximum%20Energy%20From%20the%20Mystic%20Dungeon.go) · [Rust](./3147%20Taking%20Maximum%20Energy%20From%20the%20Mystic%20Dungeon.rs)

## 题目描述

<p>在神秘的地牢中，<code>n</code> 个魔法师站成一排。每个魔法师都拥有一个属性，这个属性可以给你提供能量。有些魔法师可能会给你负能量，即从你身上吸取能量。</p>

<p>你被施加了一种诅咒，当你从魔法师 <code>i</code> 处吸收能量后，你将被立即传送到魔法师 <code>(i + k)</code> 处。这一过程将重复进行，直到你到达一个不存在 <code>(i + k)</code> 的魔法师为止。</p>

<p>换句话说，你将选择一个起点，然后以 <code>k</code> 为间隔跳跃，直到到达魔法师序列的末端，<strong>在过程中吸收所有的能量</strong>。</p>

<p>给定一个数组 <code>energy</code> 和一个整数<code>k</code>，返回你能获得的<strong> 最大 </strong>能量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="
    border-color: var(--border-tertiary);
    border-left-width: 2px;
    color: var(--text-secondary);
    font-size: .875rem;
    margin-bottom: 1rem;
    margin-top: 1rem;
    overflow: visible;
    padding-left: 1rem;
">
<p><strong>输入：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
"> energy = [5,2,-10,-5,1], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
"> 3</span></p>

<p><strong>解释：</strong>可以从魔法师 1 开始，吸收能量 2 + 1 = 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="
    border-color: var(--border-tertiary);
    border-left-width: 2px;
    color: var(--text-secondary);
    font-size: .875rem;
    margin-bottom: 1rem;
    margin-top: 1rem;
    overflow: visible;
    padding-left: 1rem;
">
<p><strong>输入：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
"> energy = [-2,-3,-1], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
"> -1</span></p>

<p><strong>解释：</strong>可以从魔法师 2 开始，吸收能量 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= energy.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-1000 &lt;= energy[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= energy.length - 1</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：枚举 + 逆序遍历

> **思考**
>
> 从某下标出发每次跳 $k$ 步，能量可正可负，求最大路径和。枚举起点再向前累加是 $O(n)$，但若从左往右需要先知道后面的最优后缀。
>
> 同一余系互不交叉。从每个余系的末端向前走，前缀和（逆序）的最大值即该起点的最优。
>
> 因此在 $[n-k,n)$ 枚举终点，沿 $j-=k$ 累加并更新全局最大。每个下标恰访问一次。

我们可以在 $[n - k, n)$ 的范围内枚举终点，然后从终点开始向前遍历，每次累加间隔为 $k$ 的魔法师的能量值，更新答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{energy}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Reverse Traversal

> **Thinking**
>
> A walk starts anywhere and jumps by $k$, summing possibly negative energies. Forward accumulation from every start is linear, but the best continuation is easier from the end.
>
> Residue classes never mix. Walking backward from the end of a class, the running sum's maximum is the best start in that class.
>
> Enumerate terminals in $[n-k,n)$ and step $j-=k$, updating the global maximum. Each index is visited once.

We can enumerate the endpoints within the range $[n - k, n)$, then traverse backwards from each endpoint, accumulating the energy values of wizards at intervals of $k$, and update the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of array $\textit{energy}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入能量数组 energy 与步长 k"]) --> A["初始化全局最大能量 ans = -Infinity"]
    A --> B["在末尾区间 [n-k, n-1] 枚举每条路径终点 i"]
    B --> C["初始化后缀和 s = 0, 从 j = i 步长 -k 逆序前跳"]
    C --> D["累加 s += energy[j] 并更新 ans = max(ans, s)"]
    D --> E{"j ≥ 0?"}
    E -->|"是"| C
    E -->|"否"| Z(["返回全局最大能量 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3147 Taking Maximum Energy From the Mystic Dungeon.js](./3147%20Taking%20Maximum%20Energy%20From%20the%20Mystic%20Dungeon.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/description/
 */

/**
 * @param {number[]} energy
 * @param {number} k
 * @return {number}
 */
function maximumEnergy(energy, k) {
    const n = energy.length;
    let ans = -Infinity;
    for(let i = n - k; i < n; ++i){
        for(let j = i, s = 0; j >= 0; j -= k){
            s += energy[j];
            ans = Math.max(ans, s);
        }
    }
    return ans;
}
```

### Go

> 源码：[3147 Taking Maximum Energy From the Mystic Dungeon.go](./3147%20Taking%20Maximum%20Energy%20From%20the%20Mystic%20Dungeon.go)

```go
// @desc see:https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/description/

func maximumEnergy(energy []int, k int) int {
	ans := -(1 << 30)
	n := len(energy)
	for i := n - k; i < n; i++ {
		for j, s := i, 0; j >= 0; j -= k {
			s += energy[j]
			ans = max(ans, s)
		}
	}
	return ans
}
```

### Rust

> 源码：[3147 Taking Maximum Energy From the Mystic Dungeon.rs](./3147%20Taking%20Maximum%20Energy%20From%20the%20Mystic%20Dungeon.rs)

```rust
// @desc see:https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/description/

impl Solution {
    pub fn maximum_energy(energy: Vec<i32>, k: i32) -> i32 {
        let n = energy.len();
        let mut ans = i32::MIN;
        for i in n - k as usize..n {
            let mut s = 0;
            let mut j = i as i32;
            while j >= 0 {
                s += energy[j as usize];
                ans = ans.max(s);
                j -= k;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3147](https://leetcode.cn/problems/taking-maximum-energy-from-the-mystic-dungeon/description/) · [LeetCode #3147](https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/description/)。
