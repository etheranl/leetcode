# [1815. 得到新鲜甜甜圈的最多组数 (Maximum Number of Groups Getting Fresh Donuts)](https://leetcode.cn/problems/maximum-number-of-groups-getting-fresh-donuts/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`记忆化`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-groups-getting-fresh-donuts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/description/) | 源码：[JavaScript](./1815%20Maximum%20Number%20of%20Groups%20Getting%20Fresh%20Donuts.js) · [Go](./1815%20Maximum%20Number%20of%20Groups%20Getting%20Fresh%20Donuts.go) · [Rust](./1815%20Maximum%20Number%20of%20Groups%20Getting%20Fresh%20Donuts.rs)

## 题目描述

<p>有一个甜甜圈商店，每批次都烤 <code>batchSize</code> 个甜甜圈。这个店铺有个规则，就是在烤一批新的甜甜圈时，之前 <strong>所有</strong> 甜甜圈都必须已经全部销售完毕。给你一个整数 <code>batchSize</code> 和一个整数数组 <code>groups</code> ，数组中的每个整数都代表一批前来购买甜甜圈的顾客，其中 <code>groups[i]</code> 表示这一批顾客的人数。每一位顾客都恰好只要一个甜甜圈。</p>

<p>当有一批顾客来到商店时，他们所有人都必须在下一批顾客来之前购买完甜甜圈。如果一批顾客中第一位顾客得到的甜甜圈不是上一组剩下的，那么这一组人都会很开心。</p>

<p>你可以随意安排每批顾客到来的顺序。请你返回在此前提下，<strong>最多</strong> 有多少组人会感到开心。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>batchSize = 3, groups = [1,2,3,4,5,6]
<b>输出：</b>4
<b>解释：</b>你可以将这些批次的顾客顺序安排为 [6,2,4,5,1,3] 。那么第 1，2，4，6 组都会感到开心。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>batchSize = 4, groups = [1,3,2,5,2,2,1,6]
<b>输出：</b>4
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= batchSize <= 9</code></li>
	<li><code>1 <= groups.length <= 30</code></li>
	<li><code>1 <= groups[i] <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 状态压缩 + 记忆化搜索

> **思考**
>
> 一组开心当且仅当轮到它时余下甜甜圈恰为 $0$，即此前人数之和能被 $\textit{batchSize}$ 整除。组数不超过 $30$，穷举排列为 $30!$，不可行。
>
> 余数为 $0$ 的组不影响后续，可先全部计入答案。其余组只保留对 $\textit{batchSize}$ 的余数；每个余数至多出现 $30$ 次，可用 $5$ 位计数，全部余数装进一个整数 $\textit{state}$。记忆化 $\textit{dfs}(\textit{state},\textit{mod})$ 枚举再安排一个余数，并在 $\textit{mod}=0$ 时给当前组加一分。

题目实际上要我们找到一种安排顺序，使得前缀和（这里指的是“人数”）与 $\textit{batchSize}$ 取模后为 $0$ 的组数最多。因此，我们可以将所有顾客按组分成两类：

- 人数为 $\textit{batchSize}$ 的整数倍的顾客，这些顾客不会对下一组顾客的甜甜圈产生影响，我们可以贪心地优先安排这些组的顾客，那么这些组的顾客都会感到开心，“初始答案”为这些组的数量；
- 人数不为 $\textit{batchSize}$ 的整数倍的顾客，这些顾客的安排顺序会影响下一组顾客的甜甜圈。我们可以对这里每一组的人数 $v$ 模 $\textit{batchSize}$，得到的这些余数构成一个集合，集合中的元素值范围是 $[1,2...,\textit{batchSize}-1]$。数组 $\textit{groups}$ 的长度最大为 $30$，因此，每个余数的数量最大不超过 $30$。我们可以用 $5$ 个二进制位来表示一个余数的数量，而 $\textit{batchSize}$ 最大为 $9$，那么表示这些余数以及对应的数量总共需要的二进制位就是 $5\times (9-1)=40$。我们可以用一个 $64$ 位整数 $\textit{state}$ 来表示。

接下来，我们设计一个函数 $\textit{dfs}(\textit{state}, \textit{mod})$，表示安排状态为 $\textit{state}$，且当前前缀余数为 $\textit{mod}$ 时，能使得多少组感到开心。那么我们在“初始答案”加上 $\textit{dfs}(\textit{state}, 0)$，即为最终答案。

函数 $\textit{dfs}(\textit{state}, \textit{mod})$ 的实现逻辑如下：

我们枚举 $1$ 到 $\textit{batchSize}-1$ 的每一个余数 $i$，如果余数 $i$ 的数量不为 $0$，那么我们可以将余数 $i$ 的数量减去 $1$，将当前前缀余数加上 $i$ 并且对 $\textit{batchSize}$ 取模，然后递归调用函数 $\textit{dfs}$，求出子状态的最优解，取最大值即可。最后判断 $\textit{mod}$ 是否为 $0$，如果为 $0$，我们在最大值上加 $1$ 后返回，否则直接返回最大值。

过程中，我们可以使用记忆化搜索来避免状态的重复计算。

时间复杂度不超过 $O(10^7)$，空间复杂度不超过 $O(10^6)$。

## Solution Explanation (English)

### Solution 1: Greedy + State Compression + Memoization Search

> **Thinking**
>
> A group is happy iff the leftover donuts are $0$ when it is served, i.e. the prefix sum of people is a multiple of $\textit{batchSize}$. There are at most $30$ groups, so $30!$ permutations are impossible.
>
> Groups whose size is already a multiple of $\textit{batchSize}$ never affect later groups and can be counted immediately. The rest are reduced to residues; each residue appears at most $30$ times, so five bits suffice and all counts fit in one integer $\textit{state}$. Memoized $\textit{dfs}(\textit{state},\textit{mod})$ tries one more residue and awards a point when $\textit{mod}=0$.

The problem actually asks us to find an arrangement order that maximizes the number of groups whose prefix sum (referring to "number of people" here) modulo $\textit{batchSize}$ equals $0$. Therefore, we can divide all customers into two categories:

- Customers whose number is a multiple of $\textit{batchSize}$. These customers will not affect the donuts of the next group of customers. We can greedily arrange these groups of customers first, so these groups of customers will be happy. The "initial answer" is the number of these groups.
- Customers whose number is not a multiple of $\textit{batchSize}$. The arrangement order of these customers will affect the donuts of the next group of customers. We can take the modulo $\textit{batchSize}$ for the number of people $v$ in each group here, and the remainders form a set. The range of element values in the set is $[1,2...,\textit{batchSize}-1]$. The maximum length of the $\textit{groups}$ array is $30$, so the maximum number of each remainder does not exceed $30$. We can use $5$ binary bits to represent the quantity of a remainder, and the maximum $\textit{batchSize}$ is $9$, so the total number of binary bits required to represent these remainders and their quantities is $5\times (9-1)=40$. We can use a $64$-bit integer $\textit{state}$ to represent it.

Next, we design a function $\textit{dfs}(\textit{state}, \textit{mod})$, which represents the number of groups that can be happy when the arrangement state is $\textit{state}$ and the current prefix remainder is $\textit{mod}$. Then our "initial answer" plus $\textit{dfs}(\textit{state}, 0)$ is the final answer.

The implementation logic of the function $\textit{dfs}(\textit{state}, \textit{mod})$ is as follows:

We enumerate each remainder $i$ from $1$ to $\textit{batchSize}-1$. If the quantity of the remainder $i$ is not $0$, we can subtract $1$ from the quantity of the remainder $i$, add $i$ to the current prefix remainder and take modulo $\textit{batchSize}$, then recursively call the function $\textit{dfs}$ to find the optimal solution of the sub-state, and take the maximum value. Finally, check whether $\textit{mod}$ is $0$. If it is $0$, we return after adding $1$ to the maximum value, otherwise we directly return the maximum value.

During the process, we can use memoization search to avoid repeated calculation of states.

The time complexity does not exceed $O(10^7)$, and the space complexity does not exceed $O(10^6)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 batchSize 与数组 groups"]) --> A["统计各组人数对 batchSize 的余数计数数组 rem"]
    A --> B["余数为 0 的组必开心，累加至答案并清零 rem[0]"]
    B --> C["将非零余数每项占 5 位压缩为整数 state"]
    C --> D["记忆化 dfs(state, curRem): 枚举剩余可选余数 i"]
    D --> E["若 curRem == 0 则本次额外加 1，更新状态与余数"]
    E --> Z(["返回 rem[0] + dfs(初始state, 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1815 Maximum Number of Groups Getting Fresh Donuts.js](./1815%20Maximum%20Number%20of%20Groups%20Getting%20Fresh%20Donuts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/description/
 */

/**
 * @param {number} batchSize
 * @param {number[]} groups
 * @return {number}
 */
var maxHappyGroups = function(batchSize, groups) {
  const remainders = new Array(batchSize).fill(0);
  let result = 0;

  for (const size of groups) {
    remainders[size % batchSize]++;
  }

  result += remainders[0];
  remainders[0] = 0;

  return result + findMaxHappy(remainders, 0);

  function findMaxHappy(remainders, leftover, memo = new Map()) {
    const key = remainders.join(',') + ',' + leftover;
    if (memo.has(key)) return memo.get(key);

    let maxHappy = 0;
    for (let i = 1; i < batchSize; i++) {
      if (remainders[i] === 0) continue;
      remainders[i]--;

      let current = 0;
      if (leftover === 0) current = 1;
      maxHappy = Math.max(
        maxHappy, current + findMaxHappy(remainders, (leftover + i) % batchSize, memo)
      );

      remainders[i]++;
    }

    memo.set(key, maxHappy);
    return maxHappy;
  }
};
```

### Go

> 源码：[1815 Maximum Number of Groups Getting Fresh Donuts.go](./1815%20Maximum%20Number%20of%20Groups%20Getting%20Fresh%20Donuts.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/description/

func maxHappyGroups(batchSize int, groups []int) (ans int) {
	state := 0
	for _, v := range groups {
		i := v % batchSize
		if i == 0 {
			ans++
		} else {
			state += 1 << (i * 5)
		}
	}
	f := map[int]int{}
	var dfs func(int, int) int
	dfs = func(state, mod int) int {
		if v, ok := f[state]; ok {
			return v
		}
		res := 0
		x := 0
		if mod == 0 {
			x = 1
		}
		for i := 1; i < batchSize; i++ {
			if state>>(i*5)&31 != 0 {
				t := dfs(state-1<<(i*5), (mod+i)%batchSize)
				res = max(res, t+x)
			}
		}
		f[state] = res
		return res
	}
	ans += dfs(state, 0)
	return
}
```

### Rust

> 源码：[1815 Maximum Number of Groups Getting Fresh Donuts.rs](./1815%20Maximum%20Number%20of%20Groups%20Getting%20Fresh%20Donuts.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/description/

use std::num::{NonZeroU16, NonZeroU32};

impl Solution {
    pub fn max_happy_groups(batch_size: i32, groups: Vec<i32>) -> i32 {
        let batch_size = NonZeroU16::new(batch_size as _).unwrap();

        assert!(batch_size.get() <= 9);

        let (greedy_result, group_states) = {
            let mut greedy_result = 0;
            let mut group_states = [0_u8; 8];

            for group in groups {
                let group = group.cast_unsigned() % NonZeroU32::from(batch_size);

                if group == 0 {
                    greedy_result += 1;
                } else {
                    group_states[group as usize - 1] += 1;
                }
            }

            let mut iter = group_states[..usize::from(batch_size.get()) - 1].iter_mut();

            while let Some(left_count) = iter.next() {
                if let Some(right_count) = iter.next_back() {
                    let immediate_result = (*left_count).min(*right_count);

                    greedy_result += immediate_result;
                    *left_count -= immediate_result;
                    *right_count -= immediate_result;
                } else {
                    greedy_result += *left_count / 2;
                    *left_count %= 2;

                    break;
                }
            }

            (
                greedy_result,
                group_states.map(|count| NonZeroU16::new(u16::from(count) + 1).unwrap()),
            )
        };

        let (total_states, bases) = {
            let mut total_states = 1;

            let bases = group_states.map(|count| {
                let result = total_states;

                total_states *= count.get();

                NonZeroU16::new(result).unwrap()
            });

            (total_states, bases)
        };

        let mut cache = vec![0_u8; usize::from(total_states)].into_boxed_slice();

        for state in 1..total_states {
            let total_count = {
                let mut total_count = 0;
                let mut x = state;

                for (group_size, &count) in (1..).zip(&group_states[..usize::from(batch_size.get()) - 1]) {
                    total_count += group_size * (x % count);
                    x /= count;
                }

                (total_count % batch_size) as u8
            };

            let max_count = {
                let mut max_count = 0;
                let mut state_iter = state;

                for (last_group, (&count, &base)) in (1..batch_size.get() as u8).zip(group_states.iter().zip(&bases)) {
                    if state_iter % count != 0 {
                        max_count =
                            max_count.max(cache[usize::from(state - base.get())] + u8::from(last_group == total_count));
                    }

                    state_iter /= count;
                }

                max_count
            };

            cache[usize::from(state)] = max_count;
        }

        u32::from(greedy_result + *cache.last().unwrap()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1815](https://leetcode.cn/problems/maximum-number-of-groups-getting-fresh-donuts/description/) · [LeetCode #1815](https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/description/)。
