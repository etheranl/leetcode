# [746. 使用最小花费爬楼梯 (Min Cost Climbing Stairs)](https://leetcode.cn/problems/min-cost-climbing-stairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/min-cost-climbing-stairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/min-cost-climbing-stairs/description/) | 源码：[JavaScript](./746%20Min%20Cost%20Climbing%20Stairs.js) · [Go](./746%20Min%20Cost%20Climbing%20Stairs.go) · [Rust](./746%20Min%20Cost%20Climbing%20Stairs.rs)

## 题目描述

<p>给你一个整数数组 <code>cost</code> ，其中 <code>cost[i]</code> 是从楼梯第 <code>i</code> 个台阶向上爬需要支付的费用。</p>

<p>一旦你支付此费用，即可选择向上爬 <strong>一个</strong> 或者 <strong>两个</strong> 台阶。</p>

<p>你可以选择从下标为 <code>0</code> 或下标为 <code>1</code> 的台阶开始爬楼梯。</p>

<p>请你计算并返回达到楼梯顶部的 <strong>最低</strong> 花费，即最后一步之后的那个位置（下标 <code>cost.length</code>）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>cost = [10,<u>15</u>,20]
<strong>输出：</strong>15
<strong>解释：</strong>你将从下标为 1 的台阶开始。
- 支付 15 ，向上爬两个台阶，到达楼梯顶部。
总花费为 15 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>cost = [<u>1</u>,100,<u>1</u>,1,<u>1</u>,100,<u>1</u>,<u>1</u>,100,<u>1</u>]
<strong>输出：</strong>6
<strong>解释：</strong>你将从下标为 0 的台阶开始。
- 支付 1 ，向上爬两个台阶，到达下标为 2 的台阶。
- 支付 1 ，向上爬两个台阶，到达下标为 4 的台阶。
- 支付 1 ，向上爬两个台阶，到达下标为 6 的台阶。
- 支付 1 ，向上爬一个台阶，到达下标为 7 的台阶。
- 支付 1 ，向上爬两个台阶，到达下标为 9 的台阶。
- 支付 1 ，向上爬一个台阶，到达楼梯顶部。
总花费为 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= cost.length &lt;= 1000</code></li>
	<li><code>0 &lt;= cost[i] &lt;= 999</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 可从下标 $0$ 或 $1$ 出发，每步跨一或两级并支付当前阶费用。 $n\le 1000$，朴素递归会重复计算同一台阶。
>
> 从 $i$ 出发的最小花费只依赖 $i+1$ 与 $i+2$，越过顶端代价为 $0$。记忆化后每个下标算一次。
>
> 答案为 $\min(\textit{dfs}(0), \textit{dfs}(1))$。时间与空间 $O(n)$。

我们设计一个函数 $\textit{dfs}(i)$，表示从第 $i$ 个阶梯开始爬楼梯所需要的最小花费。那么答案为 $\min(\textit{dfs}(0), \textit{dfs}(1))$。

函数 $\textit{dfs}(i)$ 的执行过程如下：

- 如果 $i \ge \textit{len}(\textit{cost})$，表示当前位置已经超过了楼梯顶部，不需要再爬楼梯，返回 $0$；
- 否则，我们可以选择爬 $1$ 级楼梯，花费为 $\textit{cost}[i]$，然后递归调用 $\textit{dfs}(i + 1)$；也可以选择爬 $2$ 级楼梯，花费为 $\textit{cost}[i]$，然后递归调用 $\textit{dfs}(i + 2)$；
- 返回两种方案中的最小花费。

为了避免重复计算，我们使用记忆化搜索的方法，将已经计算过的结果保存在数组或哈希表中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{cost}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Start at index $0$ or $1$, pay the current stair, and climb one or two steps. $n\le 1000$; plain recursion repeats stairs.
>
> The cost from $i$ depends only on $i+1$ and $i+2$; past the top it is $0$. Memoization computes each index once.
>
> The answer is $\min(\textit{dfs}(0), \textit{dfs}(1))$. Time and space $O(n)$.

We design a function $\textit{dfs}(i)$, which represents the minimum cost required to climb the stairs starting from the $i$-th step. Therefore, the answer is $\min(\textit{dfs}(0), \textit{dfs}(1))$.

The execution process of the function $\textit{dfs}(i)$ is as follows:

- If $i \ge \textit{len}(\textit{cost})$, it means the current position has exceeded the top of the stairs, and there is no need to climb further, so return $0$;
- Otherwise, we can choose to climb $1$ step with a cost of $\textit{cost}[i]$, then recursively call $\textit{dfs}(i + 1)$; or we can choose to climb $2$ steps with a cost of $\textit{cost}[i]$, then recursively call $\textit{dfs}(i + 2)$;
- Return the minimum cost between these two options.

To avoid repeated calculations, we use memoization search, saving the results that have already been calculated in an array or hash table.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{cost}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入台阶花费数组 cost"]) --> A["定义记忆化 dfs(i) 与缓存 f"]
    A --> B{"i ≥ n 已越过顶层?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["若未缓存则算 cost[i] + min(dfs(i+1), dfs(i+2))"]
    D --> Z(["返回 min(dfs(0), dfs(1))"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[746 Min Cost Climbing Stairs.js](./746%20Min%20Cost%20Climbing%20Stairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/min-cost-climbing-stairs/description/
 */

/**
 * @param {number[]} cost
 * @return {number}
 */
function minCostClimbingStairs(cost) {
    const n = cost.length;
    const f = Array(n).fill(-1);
    const dfs = i => {
        if (i >= n) {
            return 0;
        }
        if (f[i] < 0) {
            f[i] = cost[i] + Math.min(dfs(i + 1), dfs(i + 2));
        }
        return f[i];
    };
    return Math.min(dfs(0), dfs(1));
}
```

### Go

> 源码：[746 Min Cost Climbing Stairs.go](./746%20Min%20Cost%20Climbing%20Stairs.go)

```go
// @desc see:https://leetcode.com/problems/min-cost-climbing-stairs/description/

func minCostClimbingStairs(cost []int) int {
	n := len(cost)
	f := make([]int, n)
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if f[i] < 0 {
			f[i] = cost[i] + min(dfs(i+1), dfs(i+2))
		}
		return f[i]
	}
	return min(dfs(0), dfs(1))
}
```

### Rust

> 源码：[746 Min Cost Climbing Stairs.rs](./746%20Min%20Cost%20Climbing%20Stairs.rs)

```rust
// @desc see:https://leetcode.com/problems/min-cost-climbing-stairs/description/

impl Solution {
    pub fn min_cost_climbing_stairs(cost: Vec<i32>) -> i32 {
        let n = cost.len();
        let mut f = vec![-1; n];

        fn dfs(i: usize, cost: &Vec<i32>, f: &mut Vec<i32>, n: usize) -> i32 {
            if i >= n {
                return 0;
            }
            if f[i] < 0 {
                let next1 = dfs(i + 1, cost, f, n);
                let next2 = dfs(i + 2, cost, f, n);
                f[i] = cost[i] + next1.min(next2);
            }
            f[i]
        }

        dfs(0, &cost, &mut f, n).min(dfs(1, &cost, &mut f, n))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #746](https://leetcode.cn/problems/min-cost-climbing-stairs/description/) · [LeetCode #746](https://leetcode.com/problems/min-cost-climbing-stairs/description/)。
