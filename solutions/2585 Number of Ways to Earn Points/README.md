# [2585. 获得分数的方法数 (Number of Ways to Earn Points)](https://leetcode.cn/problems/number-of-ways-to-earn-points/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`多重背包`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-earn-points/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-earn-points/description/) | 源码：[JavaScript](./2585%20Number%20of%20Ways%20to%20Earn%20Points.js) · [Go](./2585%20Number%20of%20Ways%20to%20Earn%20Points.go) · [Rust](./2585%20Number%20of%20Ways%20to%20Earn%20Points.rs)

## 题目描述

<p>考试中有 <code>n</code> 种类型的题目。给你一个整数 <code>target</code> 和一个下标从 <strong>0</strong> 开始的二维整数数组 <code>types</code> ，其中 <code>types[i] = [count<sub>i</sub>, marks<sub>i</sub>] </code>表示第 <code>i</code> 种类型的题目有 <code>count<sub>i</sub></code> 道，每道题目对应 <code>marks<sub>i</sub></code> 分。</p>

<p>返回你在考试中恰好得到 <code>target</code> 分的方法数。由于答案可能很大，结果需要对 <code>10<sup>9</sup> +7</code> 取余。</p>

<p><strong>注意</strong>，同类型题目无法区分。</p>

<ul>
	<li>比如说，如果有 <code>3</code> 道同类型题目，那么解答第 <code>1</code> 和第 <code>2</code> 道题目与解答第 <code>1</code> 和第 <code>3</code> 道题目或者第 <code>2</code> 和第 <code>3</code> 道题目是相同的。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>target = 6, types = [[6,1],[3,2],[2,3]]
<strong>输出：</strong>7
<strong>解释：</strong>要获得 6 分，你可以选择以下七种方法之一：
- 解决 6 道第 0 种类型的题目：1 + 1 + 1 + 1 + 1 + 1 = 6
- 解决 4 道第 0 种类型的题目和 1 道第 1 种类型的题目：1 + 1 + 1 + 1 + 2 = 6
- 解决 2 道第 0 种类型的题目和 2 道第 1 种类型的题目：1 + 1 + 2 + 2 = 6
- 解决 3 道第 0 种类型的题目和 1 道第 2 种类型的题目：1 + 1 + 1 + 3 = 6
- 解决 1 道第 0 种类型的题目、1 道第 1 种类型的题目和 1 道第 2 种类型的题目：1 + 2 + 3 = 6
- 解决 3 道第 1 种类型的题目：2 + 2 + 2 = 6
- 解决 2 道第 2 种类型的题目：3 + 3 = 6
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>target = 5, types = [[50,1],[50,2],[50,5]]
<strong>输出：</strong>4
<strong>解释：</strong>要获得 5 分，你可以选择以下四种方法之一：
- 解决 5 道第 0 种类型的题目：1 + 1 + 1 + 1 + 1 = 5
- 解决 3 道第 0 种类型的题目和 1 道第 1 种类型的题目：1 + 1 + 1 + 2 = 5
- 解决 1 道第 0 种类型的题目和 2 道第 1 种类型的题目：1 + 2 + 2 = 5
- 解决 1 道第 2 种类型的题目：5
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>target = 18, types = [[6,1],[3,2],[2,3]]
<strong>输出：</strong>1
<strong>解释：</strong>只有回答所有题目才能获得 18 分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target &lt;= 1000</code></li>
	<li><code>n == types.length</code></li>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>types[i].length == 2</code></li>
	<li><code>1 &lt;= count<sub>i</sub>, marks<sub>i</sub> &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每种题有数量上限与固定分值，求恰好得到 $\textit{target}$ 分的方案数。完全背包若忽略数量上限会多算。
>
> 多重背包：令 $f[i][j]$ 为前 $i$ 种题得到 $j$ 分的方案。第 $i$ 种可做 $0..\textit{count}$ 道，从 $f[i-1][j-k\cdot\textit{marks}]$ 累加。 $f[0][0]=1$，答案为 $f[n][\textit{target}]$。

我们定义 $f[i][j]$ 表示前 $i$ 种类型的题目中，恰好得到 $j$ 分的方法数。初始时 $f[0][0] = 1$，其余 $f[i][j] = 0$。答案即为 $f[n][\textit{target}]$。

我们可以枚举第 $i$ 种类型的题目，假设该类型题目的数量为 $\textit{count}$，分数为 $\textit{marks}$，那么我们可以得到如下状态转移方程：

$$
f[i][j] = \sum_{k=0}^{\textit{count}} f[i-1][j-k \times \textit{marks}]
$$

其中 $k$ 表示第 $i$ 种类型的题目的数量。

最终的答案即为 $f[n][\textit{target}]$。注意答案可能很大，需要对 $10^9 + 7$ 取模。

时间复杂度 $O(n \textit{target} \textit{count})$，空间复杂度 $O(n \textit{target})$。其中 $n$ 为题目类型的数量；而 $\textit{target}$ 和 $\textit{count}$ 分别为题目的目标分数和每种类型题目的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each question type has a count cap and a fixed score; we want the number of ways to total exactly $\textit{target}$. An unbounded knapsack would overcount.
>
> This is a bounded knapsack: $f[i][j]$ is the number of ways to score $j$ with the first $i$ types. Type $i$ may be taken $0..\textit{count}$ times, adding $f[i-1][j-k\cdot\textit{marks}]$. Start from $f[0][0]=1$; the answer is $f[n][\textit{target}]$.

We define $f[i][j]$ to represent the number of methods to get $j$ points exactly from the first $i$ types of questions. Initially, $f[0][0] = 1$, and the rest $f[i][j] = 0$. The answer is $f[n][\textit{target}]$.

We can enumerate the $i$th type of questions, suppose the number of questions of this type is $\textit{count}$, and the score is $\textit{marks}$. Then we can get the following state transition equation:

$$
f[i][j] = \sum_{k=0}^{\textit{count}} f[i-1][j-k \times \textit{marks}]
$$

where $k$ represents the number of questions of the $i$th type.

The final answer is $f[n][\textit{target}]$. Note that the answer may be very large and needs to be modulo $10^9 + 7$.

The time complexity is $O(n \textit{target} \textit{count})$, and the space complexity is $O(n \textit{target})$, where $n$ is the number of types of questions, and $\textit{target}$ and $\textit{count}$ are the target score and the number of questions of each type, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标分 target 与题型数组 types"]) --> A["初始化多重背包表 f[0][0] = 1"]
    A --> B["外层枚举第 i 种题型 [上限 count, 分值 marks]"]
    B --> C["中层枚举总分 j 从 0 至 target"]
    C --> D["内层枚举第 i 种题做 k = 0 至 count 道"]
    D --> E{"总分 j ≥ k × marks?"}
    E -->|"是"| F["转移 f[i][j] += f[i-1][j - k × marks] 并取模"]
    E -->|"否"| C
    F --> Z(["返回方案总数 f[n][target]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2585 Number of Ways to Earn Points.js](./2585%20Number%20of%20Ways%20to%20Earn%20Points.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-earn-points/description/
 */

/**
 * @param {number} target
 * @param {number[][]} types
 * @return {number}
 */
function waysToReachTarget(target, types) {
    const n = types.length;
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(target + 1).fill(0));
    f[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        const [count, marks] = types[i - 1];
        for(let j = 0; j <= target; ++j){
            for(let k = 0; k <= count; ++k){
                if (j >= k * marks) {
                    f[i][j] = (f[i][j] + f[i - 1][j - k * marks]) % mod;
                }
            }
        }
    }
    return f[n][target];
}
```

### Go

> 源码：[2585 Number of Ways to Earn Points.go](./2585%20Number%20of%20Ways%20to%20Earn%20Points.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-earn-points/description/

func waysToReachTarget(target int, types [][]int) int {
	n := len(types)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, target+1)
	}
	f[0][0] = 1
	const mod = 1e9 + 7
	for i := 1; i <= n; i++ {
		count, marks := types[i-1][0], types[i-1][1]
		for j := 0; j <= target; j++ {
			for k := 0; k <= count; k++ {
				if j >= k*marks {
					f[i][j] = (f[i][j] + f[i-1][j-k*marks]) % mod
				}
			}
		}
	}
	return f[n][target]
}
```

### Rust

> 源码：[2585 Number of Ways to Earn Points.rs](./2585%20Number%20of%20Ways%20to%20Earn%20Points.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-earn-points/description/

use std::mem;

impl Solution {
    const MODULUS: u32 = 1_000_000_007;

    fn add(mut lhs: u32, rhs: u32) -> u32 {
        lhs += rhs;

        if lhs < Self::MODULUS { lhs } else { lhs - Self::MODULUS }
    }

    fn sub(lhs: u32, rhs: u32) -> u32 {
        (if lhs < rhs { lhs + Self::MODULUS } else { lhs }) - rhs
    }

    pub fn ways_to_reach_target(target: i32, types: Vec<Vec<i32>>) -> i32 {
        let target = target.cast_unsigned() as usize;
        let mut cache = vec![0_u32; target + 1].into_boxed_slice();

        cache[0] = 1;

        for question in types {
            let [count, marks] = question.try_into().ok().unwrap();
            let count = count.cast_unsigned() as usize;
            let marks = marks.cast_unsigned() as usize;

            if target < marks {
                continue;
            }

            let offset = marks * count;
            let groups = marks.min(target + 1 - marks);

            (target + 1 - groups..=target).rev().for_each(|last_target| {
                let mut window = cache[..=last_target]
                    .iter()
                    .rev()
                    .step_by(marks)
                    .take(count)
                    .copied()
                    .fold(0, Self::add);

                (marks..=last_target).rev().step_by(marks).for_each(|target| {
                    if let Some(&new_value) = cache.get(target.wrapping_sub(offset)) {
                        window = Self::add(window, new_value);
                    }

                    let old_value = mem::replace(&mut cache[target], window);

                    window = Self::sub(window, old_value);
                });
            });
        }

        cache.last().unwrap().cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2585](https://leetcode.cn/problems/number-of-ways-to-earn-points/description/) · [LeetCode #2585](https://leetcode.com/problems/number-of-ways-to-earn-points/description/)。
