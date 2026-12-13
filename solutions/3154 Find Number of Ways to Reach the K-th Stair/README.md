# [3154. 到达第 K 级台阶的方案数 (Find Number of Ways to Reach the K-th Stair)](https://leetcode.cn/problems/find-number-of-ways-to-reach-the-k-th-stair/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`记忆化`、`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-number-of-ways-to-reach-the-k-th-stair/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-number-of-ways-to-reach-the-k-th-stair/description/) | 源码：[JavaScript](./3154%20Find%20Number%20of%20Ways%20to%20Reach%20the%20K-th%20Stair.js) · [Go](./3154%20Find%20Number%20of%20Ways%20to%20Reach%20the%20K-th%20Stair.go) · [Rust](./3154%20Find%20Number%20of%20Ways%20to%20Reach%20the%20K-th%20Stair.rs)

## 题目描述

<p>给你有一个 <strong>非负</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。有一个无限长度的台阶，<strong>最低</strong>&nbsp;一层编号为 0 。</p>

<p>Alice&nbsp;有一个整数&nbsp;<code>jump</code>&nbsp;，一开始值为 0 。Alice 从台阶 1 开始，可以使用 <strong>任意</strong>&nbsp;次操作，目标是到达第&nbsp;<code>k</code> 级台阶。假设 Alice 位于台阶 <code>i</code> ，一次 <strong>操作</strong> 中，Alice 可以：</p>

<ul>
	<li>向下走一级到&nbsp;<code>i - 1</code>&nbsp;，但该操作&nbsp;<strong>不能</strong>&nbsp;连续使用，如果在台阶第 0 级也不能使用。</li>
	<li>向上走到台阶&nbsp;<code>i + 2<sup>jump</sup></code>&nbsp;处，然后&nbsp;<code>jump</code>&nbsp;变为&nbsp;<code>jump + 1</code>&nbsp;。</li>
</ul>

<p>请你返回 Alice 到达台阶 <code>k</code>&nbsp;处的总方案数。</p>

<p><b>注意</b>，Alice 可能到达台阶 <code>k</code>&nbsp;处后，通过一些操作重新回到台阶 <code>k</code>&nbsp;处，这视为不同的方案。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>k = 0</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>2 种到达台阶 0 的方案为：</p>

<ul>
	<li>Alice&nbsp;从台阶&nbsp;1 开始。
	<ul>
		<li>执行第一种操作，从台阶 1 向下走到台阶 0 。</li>
	</ul>
	</li>
	<li>Alice&nbsp;从台阶 1 开始。
	<ul>
		<li>执行第一种操作，从台阶 1 向下走到台阶 0 。</li>
		<li>执行第二种操作，向上走 2<sup>0</sup>&nbsp;级台阶到台阶 1 。</li>
		<li>执行第一种操作，从台阶 1 向下走到台阶 0 。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>k = 1</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>4 种到达台阶 1 的方案为：</p>

<ul>
	<li>Alice&nbsp;从台阶 1 开始，已经到达台阶 1 。</li>
	<li>Alice&nbsp;从台阶 1 开始。
	<ul>
		<li>执行第一种操作，从台阶 1 向下走到台阶 0 。</li>
		<li>执行第二种操作，向上走 2<sup>0</sup>&nbsp;级台阶到台阶 1 。</li>
	</ul>
	</li>
	<li>Alice&nbsp;从台阶 1 开始。
	<ul>
		<li>执行第二种操作，向上走 2<sup>0</sup>&nbsp;级台阶到台阶 2 。</li>
		<li>执行第一种操作，向下走 1 级台阶到台阶 1 。</li>
	</ul>
	</li>
	<li>Alice&nbsp;从台阶 1 开始。
	<ul>
		<li>执行第一种操作，从台阶 1 向下走到台阶 0 。</li>
		<li>执行第二种操作，向上走&nbsp;2<sup>0</sup>&nbsp;级台阶到台阶 1 。</li>
		<li>执行第一种操作，向下走 1 级台阶到台阶 0 。</li>
		<li>执行第二种操作，向上走 2<sup>1</sup>&nbsp;级台阶到台阶 2 。</li>
		<li>执行第一种操作，向下走&nbsp;1 级台阶到台阶 1 。</li>
	</ul>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 两种操作：向下走一格（不能连续），或向上跳 $2^{\textit{jump}}$ 并令 $\textit{jump}$ 加一。从 $1$ 出发到达 $k$ 的方案数。盲目搜索分支随跳次指数增长。
>
> 位置一旦超过 $k+1$ 便无法再下来回到 $k$。跳的次数约为 $O(\log k)$，状态 $(i,j,\textit{jump})$ 很少，其中 $j$ 标记上次是否刚向下。
>
> 记忆化 $\textit{dfs}(i,j,\textit{jump})$：到达 $k$ 先计 $1$，允许时向下，并始终尝试上跳。越界返回 $0$。

我们设计一个函数 $\textit{dfs}(i, j, \textit{jump})$，表示当前位于第 $i$ 级台阶，且进行了 $j$ 次操作 $1$ 和 $\textit{jump}$ 次操作 $2$，到达第 $k$ 级台阶的方案数。那么答案就是 $\textit{dfs}(1, 0, 0)$。

函数 $\textit{dfs}(i, j, \textit{jump})$ 的计算过程如下：

- 如果 $i > k + 1$，由于无法连续两次向下走，所以无法再到达第 $k$ 级台阶，返回 $0$；
- 如果 $i = k$，表示已经到达第 $k$ 级台阶，答案初始化为 $1$，然后继续计算；
- 如果 $i > 0$ 且 $j = 0$，表示可以向下走，递归计算 $\textit{dfs}(i - 1, 1, \textit{jump})$；
- 递归计算 $\textit{dfs}(i + 2^{\textit{jump}}, 0, \textit{jump} + 1)$，累加到答案中。

为了避免重复计算，我们使用记忆化搜索，将已经计算过的状态保存起来。

时间复杂度 $O(\log ^2 k)$，空间复杂度 $O(\log ^2 k)$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> One may step down once (not twice in a row) or jump up by $2^{\textit{jump}}$ and increment $\textit{jump}$. Unbounded search grows with the jump count.
>
> Positions beyond $k+1$ can never return. Jumps are $O(\log k)$, so the triple $(i,j,\textit{jump})$ is small, with $j$ recording a recent down step.
>
> Memoize $\textit{dfs}(i,j,\textit{jump})$: count $1$ when $i=k$, optionally step down, and always try the next jump. Overshoot returns $0$.

We design a function `dfs(i, j, jump)`, which represents the number of ways to reach the $k$th step when currently at the $i$th step, having performed $j$ operation 1's and $\textit{jump}$ operation 2's. The answer is `dfs(1, 0, 0)`.

The calculation process of the function `dfs(i, j, jump)` is as follows:

- If $i > k + 1$, since we cannot go down twice in a row, we cannot reach the $k$th step again, so return $0$;
- If $i = k$, it means that we have reached the $k$th step. The answer is initialized to $1$, and then continue to calculate;
- If $i > 0$ and $j = 0$, it means that we can go down, recursively calculate `dfs(i - 1, 1, jump)`;
- Recursively calculate `dfs(i + 2^{jump}, 0, jump + 1)`, and add it to the answer.

To avoid repeated calculations, we use memoization search to save the calculated states.

The time complexity is $O(\log^2 k)$, and the space complexity is $O(\log^2 k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标台阶 k"]) --> A["记忆化 dfs(i, j, jump)"]
    A --> B{"i 大于 k + 1?"}
    B -->|"是"| C(["返回 0 剪枝"])
    B -->|"否"| D{"i = k?"}
    D -->|"是"| E["方案数 ans + 1"]
    D -->|"否"| F["尝试向下 i-1 (需 j=0 且 i 大于 0)"]
    E --> F
    F --> G["累加向上跳 dfs(i + 2^jump, 0, jump + 1)"]
    G --> Z(["缓存并返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3154 Find Number of Ways to Reach the K-th Stair.js](./3154%20Find%20Number%20of%20Ways%20to%20Reach%20the%20K-th%20Stair.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-number-of-ways-to-reach-the-k-th-stair/description/
 */

/**
 * @param {number} k
 * @return {number}
 */
function waysToReachStair(k) {
    const f = new Map();
    const dfs = (i, j, jump)=>{
        if (i > k + 1) {
            return 0;
        }
        const key = BigInt(i) << BigInt(32) | BigInt(jump << 1) | BigInt(j);
        if (f.has(key)) {
            return f.get(key);
        }
        let ans = 0;
        if (i === k) {
            ans++;
        }
        if (i > 0 && j === 0) {
            ans += dfs(i - 1, 1, jump);
        }
        ans += dfs(i + (1 << jump), 0, jump + 1);
        f.set(key, ans);
        return ans;
    };
    return dfs(1, 0, 0);
}
```

### Go

> 源码：[3154 Find Number of Ways to Reach the K-th Stair.go](./3154%20Find%20Number%20of%20Ways%20to%20Reach%20the%20K-th%20Stair.go)

```go
// @desc see:https://leetcode.com/problems/find-number-of-ways-to-reach-the-k-th-stair/description/

func waysToReachStair(k int) int {
	f := map[int]int{}
	var dfs func(i, j, jump int) int
	dfs = func(i, j, jump int) int {
		if i > k+1 {
			return 0
		}
		key := (i << 32) | jump<<1 | j
		if v, has := f[key]; has {
			return v
		}
		ans := 0
		if i == k {
			ans++
		}
		if i > 0 && j == 0 {
			ans += dfs(i-1, 1, jump)
		}
		ans += dfs(i+(1<<jump), 0, jump+1)
		f[key] = ans
		return ans
	}
	return dfs(1, 0, 0)
}
```

### Rust

> 源码：[3154 Find Number of Ways to Reach the K-th Stair.rs](./3154%20Find%20Number%20of%20Ways%20to%20Reach%20the%20K-th%20Stair.rs)

```rust
// @desc see:https://leetcode.com/problems/find-number-of-ways-to-reach-the-k-th-stair/description/

use std::collections::HashMap;

impl Solution {
    pub fn ways_to_reach_stair(k: i32) -> i32 {
        let mut memo: HashMap<(i64, bool, u32), i32> = HashMap::new();

        fn dfs(
            i: i64,
            j: bool,
            jump: u32,
            k: i64,
            memo: &mut HashMap<(i64, bool, u32), i32>,
        ) -> i32 {
            if i > k + 1 {
                return 0;
            }
            let key = (i, j, jump);
            if let Some(&v) = memo.get(&key) {
                return v;
            }
            let mut ans = i32::from(i == k);
            if i > 0 && !j {
                ans += dfs(i - 1, true, jump, k, memo);
            }
            ans += dfs(i + (1i64 << jump), false, jump + 1, k, memo);
            memo.insert(key, ans);
            ans
        }

        dfs(1, false, 0, k as i64, &mut memo)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3154](https://leetcode.cn/problems/find-number-of-ways-to-reach-the-k-th-stair/description/) · [LeetCode #3154](https://leetcode.com/problems/find-number-of-ways-to-reach-the-k-th-stair/description/)。
