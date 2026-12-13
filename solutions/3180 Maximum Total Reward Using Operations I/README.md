# [3180. 执行操作可获得的最大总奖励 I (Maximum Total Reward Using Operations I)](https://leetcode.cn/problems/maximum-total-reward-using-operations-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-reward-using-operations-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-reward-using-operations-i/description/) | 源码：[JavaScript](./3180%20Maximum%20Total%20Reward%20Using%20Operations%20I.js) · [Go](./3180%20Maximum%20Total%20Reward%20Using%20Operations%20I.go) · [Rust](./3180%20Maximum%20Total%20Reward%20Using%20Operations%20I.rs)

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
	<li><code>1 &lt;= rewardValues.length &lt;= 2000</code></li>
	<li><code>1 &lt;= rewardValues[i] &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 记忆化搜索 + 二分查找

> **思考**
>
> 每次只能选严格大于当前总分的奖励并加上它。子集枚举是指数的； $n$ 与最大值都允许按当前分数搜索。
>
> 可选取值随当前分数 $x$ 单调：不大于 $x$ 的奖励永远作废。排序后二分出第一项大于 $x$ 的位置。
>
> 记忆化 $\textit{dfs}(x)$ 枚举此后每个 $v$ 并转到 $x+v$。分数上界约为 $2\max(\textit{rewardValues})$，状态可接受。

我们可以对奖励值数组 $\textit{rewardValues}$ 进行排序，然后使用记忆化搜索的方法求解最大总奖励。

我们定义一个函数 $\textit{dfs}(x)$，表示当前总奖励为 $x$ 时，能够获得的最大总奖励。那么答案为 $\textit{dfs}(0)$。

函数 $\textit{dfs}(x)$ 的执行过程如下：

1. 二分查找数组 $\textit{rewardValues}$ 中第一个大于 $x$ 的元素的下标 $i$；
2. 遍历数组 $\textit{rewardValues}$ 中从下标 $i$ 开始的元素，对于每个元素 $v$，计算 $v + \textit{dfs}(x + v)$ 的最大值。
3. 将结果返回。

为了避免重复计算，我们使用记忆化数组 `f` 记录已经计算过的结果。

时间复杂度 $O(n(\log n + M))$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{rewardValues}$ 的长度，而 $M$ 是数组 $\textit{rewardValues}$ 中的最大值的两倍。

## Solution Explanation (English)

### Solution 1: Sorting + Memoization + Binary Search

> **Thinking**
>
> A reward may be taken only when it strictly exceeds the current total. Subset enumeration is exponential; searching by the current score fits the limits.
>
> Rewards $\le x$ are dead forever. After sorting, the first reward larger than $x$ is a binary search.
>
> Memoize $\textit{dfs}(x)$ over those $v$ and recurse to $x+v$. Scores stay below about twice the maximum reward.

We can sort the `rewardValues` array and then use memoization to solve for the maximum total reward.

We define a function $\textit{dfs}(x)$, representing the maximum total reward that can be obtained when the current total reward is $x$. Thus, the answer is $\textit{dfs}(0)$.

The execution process of the function $\textit{dfs}(x)$ is as follows:

1. Perform a binary search in the `rewardValues` array for the index $i$ of the first element greater than $x$;
2. Iterate over the elements in the `rewardValues` array starting from index $i$, and for each element $v$, calculate the maximum value of $v + \textit{dfs}(x + v)$.
3. Return the result.

To avoid repeated calculations, we use a memoization array `f` to record the results that have already been computed.

The time complexity is $O(n(\log n + M))$, and the space complexity is $O(M)$, where $n$ is the length of the $\textit{rewardValues}$ array, and $M$ is twice the maximum value in the $\textit{rewardValues}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 rewardValues"]) --> A["将数组升序排序"]
    A --> B["记忆化搜索 dfs(x) 表示当前总分 x"]
    B --> C["二分查找首个严格大于 x 的下标 idx"]
    C --> D["枚举 idx 之后每个奖励 v"]
    D --> E["状态转移取 v + dfs(x + v) 最大值"]
    E --> B
    B --> Z(["缓存结果并返回 dfs(0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3180 Maximum Total Reward Using Operations I.js](./3180%20Maximum%20Total%20Reward%20Using%20Operations%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-i/description/
 */

/**
 * @param {number[]} rewardValues
 * @return {number}
 */
function maxTotalReward(rewardValues) {
    rewardValues.sort((a, b)=>a - b);
    const search = (x)=>{
        let [l, r] = [
            0,
            rewardValues.length
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (rewardValues[mid] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const f = Array(rewardValues.at(-1) << 1).fill(-1);
    const dfs = (x)=>{
        if (f[x] !== -1) {
            return f[x];
        }
        let ans = 0;
        for(let i = search(x); i < rewardValues.length; ++i){
            ans = Math.max(ans, rewardValues[i] + dfs(x + rewardValues[i]));
        }
        return f[x] = ans;
    };
    return dfs(0);
}
```

### Go

> 源码：[3180 Maximum Total Reward Using Operations I.go](./3180%20Maximum%20Total%20Reward%20Using%20Operations%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-i/description/

func maxTotalReward(rewardValues []int) int {
	sort.Ints(rewardValues)
	n := len(rewardValues)
	f := make([]int, rewardValues[n-1]<<1)
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(x int) int {
		if f[x] != -1 {
			return f[x]
		}
		i := sort.SearchInts(rewardValues, x+1)
		f[x] = 0
		for _, v := range rewardValues[i:] {
			f[x] = max(f[x], v+dfs(x+v))
		}
		return f[x]
	}
	return dfs(0)
}
```

### Rust

> 源码：[3180 Maximum Total Reward Using Operations I.rs](./3180%20Maximum%20Total%20Reward%20Using%20Operations%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-i/description/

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
- 题目来源：[力扣中文 #3180](https://leetcode.cn/problems/maximum-total-reward-using-operations-i/description/) · [LeetCode #3180](https://leetcode.com/problems/maximum-total-reward-using-operations-i/description/)。
