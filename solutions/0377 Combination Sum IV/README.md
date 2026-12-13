# [377. 组合总和 Ⅳ (Combination Sum IV)](https://leetcode.cn/problems/combination-sum-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/combination-sum-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/combination-sum-iv/description/) | 源码：[JavaScript](./377%20Combination%20Sum%20IV.js) · [Go](./377%20Combination%20Sum%20IV.go) · [Rust](./377%20Combination%20Sum%20IV.rs)

## 题目描述

<p>给你一个由 <strong>不同</strong> 整数组成的数组 <code>nums</code> ，和一个目标整数 <code>target</code> 。请你从 <code>nums</code> 中找出并返回总和为 <code>target</code> 的元素组合的个数。</p>

<p>题目数据保证答案符合 32 位整数范围。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], target = 4
<strong>输出：</strong>7
<strong>解释：</strong>
所有可能的组合为：
(1, 1, 1, 1)
(1, 1, 2)
(1, 2, 1)
(1, 3)
(2, 1, 1)
(2, 2)
(3, 1)
请注意，顺序不同的序列被视作不同的组合。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [9], target = 3
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 200</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>nums</code> 中的所有元素 <strong>互不相同</strong></li>
	<li><code>1 &lt;= target &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果给定的数组中含有负数会发生什么？问题会产生何种变化？如果允许负数出现，需要向题目中添加哪些限制条件？</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 排列（顺序不同算不同）凑出 $\textit{target}$ 的方案数。若按组合背包外层物品，会漏掉不同顺序。须先枚举和、再枚举末项。
>
> $f[i]$ 为和为 $i$ 的排列数， $f[0]=1$。对每个 $i$ 枚举 $x$，若 $i\ge x$ 则加上 $f[i-x]$。与 322 同形，目标从最少枚数改为计数。

我们定义 $f[i]$ 表示总和为 $i$ 的元素组合的个数，初始时 $f[0] = 1$，其余 $f[i] = 0$。最终答案即为 $f[\textit{target}]$。

对于 $f[i]$，我们可以枚举数组中的每个元素 $x$，如果 $i \ge x$，则 $f[i] = f[i] + f[i - x]$。

最后返回 $f[\textit{target}]$ 即可。

时间复杂度 $O(n \textit{target})$，空间复杂度 $O(\textit{target})$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Count ordered ways to sum to $\textit{target}$. An outer loop over items (combinations) misses permutations. Enumerate the sum first, then the last addend.
>
> $f[i]$ is the number of permutations summing to $i$, $f[0]=1$. For each $i$ and each $x\le i$, add $f[i-x]$. Same shape as 322, counting instead of minimizing coins.

We define $f[i]$ as the number of combinations that sum up to $i$. Initially, $f[0] = 1$, and the rest $f[i] = 0$. The final answer is $f[\textit{target}]$.

For $f[i]$, we can enumerate each element $x$ in the array. If $i \ge x$, then $f[i] = f[i] + f[i - x]$.

Finally, return $f[\textit{target}]$.

The time complexity is $O(n \textit{target})$, and the space complexity is $O(\textit{target})$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums 与目标 target"]) --> A["初始化 dp[0] = 1，其余 dp[1..target] = 0"]
    A --> B["外层从 1 遍历目标和 i 至 target"]
    B --> C["内层遍历数组元素 num"]
    C --> D{"num ≤ i?"}
    D -->|"是"| E["累加排列方案数 dp[i] += dp[i - num]"]
    D -->|"否"| C
    E --> C
    B --> Z(["返回 dp[target]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[377 Combination Sum IV.js](./377%20Combination%20Sum%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/combination-sum-iv/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var combinationSum4 = function (nums, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= target; i++) {
    for (const num of nums) if (num <= i) dp[i] += dp[i - num];
  }
  return dp[target];
};
```

### Go

> 源码：[377 Combination Sum IV.go](./377%20Combination%20Sum%20IV.go)

```go
// @desc see:https://leetcode.com/problems/combination-sum-iv/description/

func combinationSum4(nums []int, target int) int {
	f := make([]int, target+1)
	f[0] = 1
	for i := 1; i <= target; i++ {
		for _, x := range nums {
			if i >= x {
				f[i] += f[i-x]
			}
		}
	}
	return f[target]
}
```

### Rust

> 源码：[377 Combination Sum IV.rs](./377%20Combination%20Sum%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/combination-sum-iv/description/

impl Solution {
    pub fn combination_sum4(nums: Vec<i32>, target: i32) -> i32 {
        let mut nums = nums;
        let mut cache = Vec::with_capacity((target + 1) as _);

        nums.sort_unstable();
        cache.push(1);

        for i in 1..=target {
            let mut result = 0;

            for num in &nums {
                if let Some(value) = cache.get((i - num) as usize) {
                    result += value;
                } else {
                    break;
                }
            }

            cache.push(result);
        }

        *cache.last().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #377](https://leetcode.cn/problems/combination-sum-iv/description/) · [LeetCode #377](https://leetcode.com/problems/combination-sum-iv/description/)。
