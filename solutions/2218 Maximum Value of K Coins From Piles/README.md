# [2218. 从栈中取出 K 个硬币的最大面值和 (Maximum Value of K Coins From Piles)](https://leetcode.cn/problems/maximum-value-of-k-coins-from-piles/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-of-k-coins-from-piles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/description/) | 源码：[JavaScript](./2218%20Maximum%20Value%20of%20K%20Coins%20From%20Piles.js) · [Go](./2218%20Maximum%20Value%20of%20K%20Coins%20From%20Piles.go) · [Rust](./2218%20Maximum%20Value%20of%20K%20Coins%20From%20Piles.rs)

## 题目描述

<p>一张桌子上总共有 <code>n</code>&nbsp;个硬币 <b>栈</b>&nbsp;。每个栈有 <strong>正整数</strong>&nbsp;个带面值的硬币。</p>

<p>每一次操作中，你可以从任意一个栈的 <strong>顶部</strong>&nbsp;取出 1 个硬币，从栈中移除它，并放入你的钱包里。</p>

<p>给你一个列表&nbsp;<code>piles</code>&nbsp;，其中&nbsp;<code>piles[i]</code>&nbsp;是一个整数数组，分别表示第 <code>i</code>&nbsp;个栈里 <strong>从顶到底</strong>&nbsp;的硬币面值。同时给你一个正整数&nbsp;<code>k</code>&nbsp;，请你返回在&nbsp;<strong>恰好</strong>&nbsp;进行&nbsp;<code>k</code>&nbsp;次操作的前提下，你钱包里硬币面值之和&nbsp;<strong>最大为多少</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1.png" style="width: 600px; height: 243px;" /></p>

<pre>
<b>输入：</b>piles = [[1,100,3],[7,8,9]], k = 2
<b>输出：</b>101
<strong>解释：</strong>
上图展示了几种选择 k 个硬币的不同方法。
我们可以得到的最大面值为 101 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>piles = [[100],[100],[100],[100],[100],[100],[1,1,1,1,1,1,700]], k = 7
<b>输出：</b>706
<strong>解释：
</strong>如果我们所有硬币都从最后一个栈中取，可以得到最大面值和。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == piles.length</code></li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= piles[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= sum(piles[i].length) &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（分组背包）

> **思考**
>
> 每堆只能从顶部连续取，总共取 $k$ 枚，价值和尽量大。若对取法做搜索，堆数与 $k$ 均可达千、总硬币数 $2000$，会重复计算同一前缀。各堆之间互相独立，属于分组背包：一堆是一组物品，取前 $h$ 枚对应一件体积为 $h$ 的物品。
>
> 令 $f[i][j]$ 为前 $i$ 堆取 $j$ 枚的最大价值。对第 $i$ 堆先做前缀和 $s[h]$，再枚举 $j$ 与 $h$，用 $f[i-1][j-h]+s[h]$ 更新。总转移量与「堆大小之和乘 $k$」同阶，可以通过。

我们定义 $f[i][j]$ 表示从前 $i$ 组中取出 $j$ 个硬币的最大面值和，那么答案为 $f[n][k]$，其中 $n$ 为栈的数量。

对于第 $i$ 组，我们可以选择取前 $0$, $1$, $2$, $\cdots$, $k$ 个硬币。我们可以通过前缀和数组 $s$ 来快速计算出取前 $h$ 个硬币的面值和。

状态转移方程为：

$$
f[i][j] = \max(f[i][j], f[i - 1][j - h] + s[h])
$$

其中 $0 \leq h \leq j$，而 $s[h]$ 表示第 $i$ 组中取前 $h$ 个硬币的面值和。

时间复杂度 $O(k \times L)$，空间复杂度 $O(nk)$。其中 $L$ 为所有硬币的数量，而 $n$ 为栈的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Grouped Knapsack)

> **Thinking**
>
> Coins must be taken as a prefix of each pile, at most $k$ in total. Searching allocations would recompute the same prefixes; $n$ and $k$ are up to a thousand and there are $2000$ coins. Piles are independent groups: taking the first $h$ coins of a pile is one item of size $h$.
>
> Let $f[i][j]$ be the best value from the first $i$ piles using $j$ coins. Prefix-sum pile $i$ into $s[h]$ and relax $f[i][j]$ by $f[i-1][j-h]+s[h]$. The work is proportional to $k$ times the total number of coins.

We define $f[i][j]$ as the maximum value sum of taking $j$ coins from the first $i$ piles. The answer is $f[n][k]$, where $n$ is the number of piles.

For the $i$-th pile, we can choose to take the first $0$, $1$, $2$, $\cdots$, $k$ coins. We can use a prefix sum array $s$ to quickly calculate the value sum of taking the first $h$ coins.

The state transition equation is:

$$
f[i][j] = \max(f[i][j], f[i - 1][j - h] + s[h])
$$

where $0 \leq h \leq j$, and $s[h]$ represents the value sum of taking the first $h$ coins from the $i$-th pile.

The time complexity is $O(k \times L)$, and the space complexity is $O(nk)$, where $L$ is the total number of coins, and $n$ is the number of piles.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入硬币栈 piles 与总数 k"]) --> A["初始化分组背包 DP 数组 f[n+1][k+1]"]
    A --> B["遍历第 i 个硬币栈，计算其前缀和数组 s"]
    B --> C["枚举总取币数 j = 0 至 k"]
    C --> D["枚举本栈取币数 h = 0 至 min(j, 栈长)"]
    D --> E["状态转移 f[i][j] = max(f[i][j], f[i-1][j-h] + s[h])"]
    E --> B
    B -->|"遍历结束"| Z(["返回 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2218 Maximum Value of K Coins From Piles.js](./2218%20Maximum%20Value%20of%20K%20Coins%20From%20Piles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/description/
 */

/**
 * @param {number[][]} piles
 * @param {number} k
 * @return {number}
 */
function maxValueOfCoins(piles, k) {
    const n = piles.length;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(k + 1).fill(0));
    for(let i = 1; i <= n; i++){
        const nums = piles[i - 1];
        const s = Array(nums.length + 1).fill(0);
        for(let j = 1; j <= nums.length; j++){
            s[j] = s[j - 1] + nums[j - 1];
        }
        for(let j = 0; j <= k; j++){
            for(let h = 0; h < s.length && h <= j; h++){
                f[i][j] = Math.max(f[i][j], f[i - 1][j - h] + s[h]);
            }
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[2218 Maximum Value of K Coins From Piles.go](./2218%20Maximum%20Value%20of%20K%20Coins%20From%20Piles.go)

```go
// @desc see:https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/description/

func maxValueOfCoins(piles [][]int, k int) int {
	n := len(piles)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
	}
	for i := 1; i <= n; i++ {
		nums := piles[i-1]
		s := make([]int, len(nums)+1)
		for j := 1; j <= len(nums); j++ {
			s[j] = s[j-1] + nums[j-1]
		}

		for j := 0; j <= k; j++ {
			for h, w := range s {
				if j < h {
					break
				}
				f[i][j] = max(f[i][j], f[i-1][j-h]+w)
			}
		}
	}
	return f[n][k]
}
```

### Rust

> 源码：[2218 Maximum Value of K Coins From Piles.rs](./2218%20Maximum%20Value%20of%20K%20Coins%20From%20Piles.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/description/

use std::mem;

impl Solution {
    pub fn max_value_of_coins(piles: Vec<Vec<i32>>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut buffer = vec![0_u32; (k + 1) * 2].into_boxed_slice();
        let (mut cache, mut temp) = buffer.split_at_mut(k + 1);

        for mut pile in piles {
            let mut sum = 0;

            pile.iter_mut().take(k + 1).for_each(|value| {
                sum += *value;
                *value = sum;
            });

            (1_usize..).zip(&mut temp[1..]).for_each(|(max_count, target)| {
                *target = cache[..max_count]
                    .iter()
                    .rev()
                    .zip(&pile)
                    .fold(cache[max_count], |max, (&prev_max, &value)| {
                        max.max(prev_max + value.cast_unsigned())
                    });
            });

            mem::swap(&mut cache, &mut temp);
        }

        *cache.last().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2218](https://leetcode.cn/problems/maximum-value-of-k-coins-from-piles/description/) · [LeetCode #2218](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/description/)。
