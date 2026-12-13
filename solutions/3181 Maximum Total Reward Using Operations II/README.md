# [3181. 执行操作可获得的最大总奖励 II (Maximum Total Reward Using Operations II)](https://leetcode.cn/problems/maximum-total-reward-using-operations-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-reward-using-operations-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-reward-using-operations-ii/description/) | 源码：[JavaScript](./3181%20Maximum%20Total%20Reward%20Using%20Operations%20II.js) · [Go](./3181%20Maximum%20Total%20Reward%20Using%20Operations%20II.go) · [Rust](./3181%20Maximum%20Total%20Reward%20Using%20Operations%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>rewardValues</code>，长度为 <code>n</code>，代表奖励的值。</p>

<p>最初，你的总奖励 <code>x</code> 为 0，所有下标都是<strong> 未标记 </strong>的。你可以执行以下操作 <strong>任意次 </strong>：</p>

<ul>
	<li>从区间 <code>[0, n - 1]</code> 中选择一个 <strong>未标记 </strong>的下标 <code>i</code>。</li>
	<li>如果 <code>rewardValues[i]</code> <strong>大于</strong> 你当前的总奖励 <code>x</code>，则将 <code>rewardValues[i]</code> 加到 <code>x</code> 上（即 <code>x = x + rewardValues[i]</code>），并<strong> 标记</strong> 下标 <code>i</code>。</li>
</ul>

<p>以整数形式返回执行最优操作能够获得的<strong> 最大</strong><em> </em>总奖励。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">rewardValues = [1,1,3,3]</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>依次标记下标 0 和 2，总奖励为 4，这是可获得的最大值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">rewardValues = [1,6,4,3,2]</span></p>

<p><strong>输出：</strong><span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<p>依次标记下标 0、2 和 1。总奖励为 11，这是可获得的最大值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rewardValues.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= rewardValues[i] &lt;= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 位运算

> **思考**
>
> 规则与 I 相同而值域更大，布尔数组 DP 的 $O(n \times M)$ 不能通过。
>
> 仍是「低 $v$ 位左移 $v$ 再或回 $f$」，位图一次处理一个字。
>
> 排序去重后 $f=1$，对每个 $v$ 做 $f\mathrel{|}=(f\&((1\ll v)-1))\ll v$，返回 $f.\textit{bit\_length}()-1$。

我们定义 $f[i][j]$ 表示用前 $i$ 个奖励值，能否得到总奖励 $j$。初始时 $f[0][0] = \textit{True}$，其余值均为 $\textit{False}$。

我们考虑第 $i$ 个奖励值 $v$，如果我们不选择它，那么 $f[i][j] = f[i - 1][j]$；如果我们选择它，那么 $f[i][j] = f[i - 1][j - v]$，其中 $0 \leq j - v \lt v$。即状态转移方程为：

$$
f[i][j] = f[i - 1][j] \vee f[i - 1][j - v]
$$

最终答案为 $\max\{j \mid f[n][j] = \textit{True}\}$。

由于 $f[i][j]$ 只与 $f[i - 1][j]$ 和 $f[i - 1][j - v]$ 有关，我们可以优化掉第一维，只使用一个一维数组进行状态转移。另外，由于本题数据范围较大，我们需要使用位运算来优化状态转移的效率。

我们定义一个二进制数 $f$ 保存当前的状态，其中 $f$ 的第 $i$ 位为 $1$ 表示当前总奖励为 $i$ 是可达的。

观察上述状态转移方程 $f[j] = f[j] \vee f[j - v]$，这相当于取 $f$ 的低 $v$ 位，再左移 $v$ 位，然后与原来的 $f$ 进行或运算。

那么答案为 $f$ 的最高位的位置。

时间复杂度 $O(n \times M / w)$，空间复杂度 $O(n + M / w)$。其中 $n$ 是数组 $\textit{rewardValues}$ 的长度，而 $M$ 是数组 $\textit{rewardValues}$ 中的最大值的两倍。整数 $w = 32$ 或 $64$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Bit Manipulation

> **Thinking**
>
> The rule matches part I with a larger domain, so a Boolean array in $O(n \times M)$ fails.
>
> The update remains “shift the low $v$ bits by $v$ and OR them back”, which a bitset performs a word at a time.
>
> After unique sort, start from $f=1$, apply $f\mathrel{|}=(f\&((1\ll v)-1))\ll v$, and return $f.\textit{bit\_length}()-1$.

We define $f[i][j]$ as whether it is possible to obtain a total reward of $j$ using the first $i$ reward values. Initially, $f[0][0] = \textit{True}$, and all other values are $\textit{False}$.

We consider the $i$-th reward value $v$. If we do not choose it, then $f[i][j] = f[i - 1][j]$; if we choose it, then $f[i][j] = f[i - 1][j - v]$, where $0 \leq j - v < v$. Thus, the state transition equation is:

$$
f[i][j] = f[i - 1][j] \vee f[i - 1][j - v]
$$

The final answer is $\max\{j \mid f[n][j] = \textit{True}\}$.

Since $f[i][j]$ only depends on $f[i - 1][j]$ and $f[i - 1][j - v]$, we can optimize away the first dimension and use only a one-dimensional array for state transitions. Additionally, due to the large data range of this problem, we need to use bit manipulation to optimize the efficiency of state transitions.

We define a binary number $f$ to save the current state, where the $i$-th bit of $f$ being $1$ indicates that a total reward of $i$ is reachable.

Observing the state transition equation $f[j] = f[j] \vee f[j - v]$, this is equivalent to taking the lower $v$ bits of $f$, shifting them left by $v$ bits, and then performing an OR operation with the original $f$.

Thus, the answer is the position of the highest bit in $f$.

The time complexity is $O(n \times M / w)$, and the space complexity is $O(n + M / w)$, where $n$ is the length of the $\textit{rewardValues}$ array, $M$ is twice the maximum value in the $\textit{rewardValues}$ array, and the integer $w = 32$ or $64$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 rewardValues"]) --> A["排序并去重得到有序奖励列表"]
    A --> B["初始化大整数位图 f = 1 (表示 0 可达)"]
    B --> C["遍历每个奖励值 x"]
    C --> D["构造低 x 位掩码 mask = (1 ≪ x) - 1"]
    D --> E["位转移 f |= (f & mask) ≪ x"]
    E --> C
    C --> Z(["返回 f 最高置位下标 bit_length - 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3181 Maximum Total Reward Using Operations II.js](./3181%20Maximum%20Total%20Reward%20Using%20Operations%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-ii/description/
 */

/**
 * @param {number[]} rewardValues
 * @return {number}
 */
function maxTotalReward(rewardValues) {
    rewardValues.sort((a, b)=>a - b);
    rewardValues = [
        ...new Set(rewardValues)
    ];
    let f = 1n;
    for (const x of rewardValues){
        const mask = (1n << BigInt(x)) - 1n;
        f = f | (f & mask) << BigInt(x);
    }
    return f.toString(2).length - 1;
}
```

### Go

> 源码：[3181 Maximum Total Reward Using Operations II.go](./3181%20Maximum%20Total%20Reward%20Using%20Operations%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-ii/description/

func maxTotalReward(rewardValues []int) int {
	slices.Sort(rewardValues)
	rewardValues = slices.Compact(rewardValues)
	one := big.NewInt(1)
	f := big.NewInt(1)
	p := new(big.Int)
	for _, v := range rewardValues {
		mask := p.Sub(p.Lsh(one, uint(v)), one)
		f.Or(f, p.Lsh(p.And(f, mask), uint(v)))
	}
	return f.BitLen() - 1
}
```

### Rust

> 源码：[3181 Maximum Total Reward Using Operations II.rs](./3181%20Maximum%20Total%20Reward%20Using%20Operations%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-ii/description/

impl Solution {
    pub fn max_total_reward(mut reward_values: Vec<i32>) -> i32 {
        reward_values.sort_unstable();
        reward_values.dedup();
        let m = *reward_values.last().unwrap() as usize;
        let words = (m + 63) / 64;
        let mut f = vec![0u64; words];
        f[0] = 1;

        for &val in &reward_values {
            let v = val as usize;
            if v == m {
                break;
            }
            let word_shift = v / 64;
            let bit_shift = v % 64;
            for i in (0..=word_shift).rev() {
                let src = if i < word_shift {
                    f[i]
                } else if bit_shift > 0 {
                    f[i] & ((1u64 << bit_shift) - 1)
                } else {
                    continue;
                };
                if src == 0 {
                    continue;
                }
                let dst = i + word_shift;
                if dst < words {
                    f[dst] |= src << bit_shift;
                }
                if bit_shift > 0 && dst + 1 < words {
                    f[dst + 1] |= src >> (64 - bit_shift);
                }
            }
        }

        let rem = m % 64;
        if rem > 0 {
            f[words - 1] &= (1u64 << rem) - 1;
        }
        for w in (0..words).rev() {
            if f[w] != 0 {
                let best = w * 64 + (63 - f[w].leading_zeros() as usize);
                return (m + best) as i32;
            }
        }
        m as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3181](https://leetcode.cn/problems/maximum-total-reward-using-operations-ii/description/) · [LeetCode #3181](https://leetcode.com/problems/maximum-total-reward-using-operations-ii/description/)。
