# [4047. 使所有元素的异或为零所需的最小操作次数 (Minimum Operations to Make XOR of All Elements Zero) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/) | 源码：[JavaScript](./4047%20Minimum%20Operations%20to%20Make%20XOR%20of%20All%20Elements%20Zero.js) · [Go](./4047%20Minimum%20Operations%20to%20Make%20XOR%20of%20All%20Elements%20Zero.go) · [Rust](./4047%20Minimum%20Operations%20to%20Make%20XOR%20of%20All%20Elements%20Zero.rs)

## 题目描述

<p>给你一个由&nbsp;<strong>正整数&nbsp;</strong>组成的整数数组 <code>nums</code>。</p>

<p>你可以执行以下&nbsp;<strong>操作&nbsp;</strong>任意次：</p>

<ul>
	<li>选择两个&nbsp;<strong>不同的&nbsp;</strong>下标 <code>i</code> 和 <code>j</code>，满足 <code>nums[i] != nums[j]</code>，并将 <code>nums[i]</code> 或 <code>nums[j]</code> 中的一个替换为 <code>nums[i] ^ nums[j]</code>，其中 <code>^</code> 表示&nbsp;<strong>按位异或</strong>。</li>
</ul>

<p>返回使 <code>nums</code> 中所有元素的&nbsp;<strong>按位异或&nbsp;</strong>结果等于 0 所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。如果无法做到，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [8,1,4,8,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的操作序列如下：</p>

<ul>
	<li>选择下标 0 和 1，并将 <code>nums[0]</code> 替换为 <code>8 ^ 1 = 9</code>。数组变为 <code>[9, 1, 4, 8, 2]</code>。</li>
	<li>选择下标 2 和 3，并将 <code>nums[3]</code> 替换为 <code>4 ^ 8 = 12</code>。数组变为 <code>[9, 1, 4, 12, 2]</code>。</li>
	<li>选择下标 0 和 4，并将 <code>nums[0]</code> 替换为 <code>9 ^ 2 = 11</code>。数组变为 <code>[11, 1, 4, 12, 2]</code>。</li>
</ul>

<p><code>nums</code> 中所有元素的异或结果为 <code>11 ^ 1 ^ 4 ^ 12 ^ 2 = 0</code>，因此答案为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中所有元素的异或结果为 <code>1 ^ 2 ^ 3 = 0</code>，因此不需要执行任何操作。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>无法使 <code>nums</code> 中所有元素的异或结果等于 0，因此答案为 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：双向广度优先搜索

> **思考**
>
> 每次操作把 $\textit{nums}[i]$ 替换为 $\textit{nums}[i] \oplus \textit{nums}[j]$，表面上数组元素会不断产生新值，似乎状态空间极大。但把数组视为 $\mathbb{F}_2$ 上的行向量，每次操作实质是一次可逆的初等行变换 $M \leftarrow E_{i,j} M$。最终所有元素的异或为 $0$，等价于向量 $u_0 = \mathbf{1}^T M$ 满足 $u_0 \cdot \textit{nums} = 0$。
>
> 从终态 $u_k = \mathbf{1}$ 倒推，每右乘一次初等矩阵 $E_{i,j}$ 至多翻转 $u$ 的一个分量；同时由于 $M$ 可逆，$u_0$ 不能是全零向量 $\mathbf{0}$。令 $d = \mathbf{1} \oplus u_0$，则 $d$ 的汉明重量满足 $1 \le |d| \le k$ 且 $|d| < n$，且 $d \cdot \textit{nums} = \textit{total}$。因此至少需要选出少于 $n$ 个原数组元素使其异或和等于 $\textit{total}$。
>
> 反过来，若能从去重后的值集合 $\textit{vals}$ 中选出最少 $k$ 个元素异或得到 $\textit{total}$，由于最短路径不会重复选取同一个值（$x \oplus x = 0$ 会得到更短路径），这 $k$ 个值两两不同，对应原数组中 $k$ 个不同下标。只要 $k < n$ 且数组中至少有两种不同值，就能留出一个额外下标 $r$，通过 $k$ 次合法操作依次异或这 $k$ 个值达成目标；若最短步数恰好等于 $n$，说明不存在少于 $n$ 个元素的子集异或和为 $\textit{total}$，必然无解。值域不超过 $2048$，用双向 BFS 求 $0$ 到 $\textit{total}$ 的最短路即可。

记所有元素的异或和为 $\textit{total}$，不同元素的集合为 $\textit{numsSet}$：

1. 若 $\textit{total} = 0$，无需任何操作，直接返回 $0$。
2. 若 $\textit{numsSet}$ 的大小为 $1$，则所有元素相等，无法选出满足 $\textit{nums}[i] \ne \textit{nums}[j]$ 的下标对，直接返回 $-1$。

否则，将 $\textit{numsSet}$ 转为数组 $\textit{vals}$。设 $\textit{maxVal}$ 为数组最大值，令 $U = 2^{\lfloor \log_2(\textit{maxVal}) \rfloor + 1}$（即代码中的 $\textit{limit}$），任意若干元素异或的结果都落在 $[0, U)$ 内。

我们在状态空间 $[0, U)$ 上执行双向广度优先搜索，求从起点 $0$ 到终点 $\textit{total}$ 的最短步数（每条边表示异或 $\textit{vals}$ 中的一个值）：

- 维护两个集合 $\textit{left} = \{0\}$、$\textit{right} = \{\textit{total}\}$，以及访问标记数组 $\textit{lookup}$ 和步数 $\textit{steps} = 0$。
- 每轮优先扩展规模更小的集合（若 $\textit{left}.\text{size} > \textit{right}.\text{size}$ 则交换两者）。
- 先检查 $\textit{left}$ 中是否存在元素已出现在 $\textit{right}$ 中：若存在，说明找到最短步数 $\textit{steps}$；根据前述结论，当且仅当 $\textit{steps} \ne n$ 时可行，返回 $\textit{steps}$，否则返回 $-1$。
- 否则将 $\textit{left}$ 中状态标记为已访问，枚举 $x \in \textit{left}$ 与 $v \in \textit{vals}$，将未访问的 $x \oplus v$ 加入下一层集合 $\textit{nextLeft}$，并令 $\textit{steps}$ 加 $1$。

若搜索结束仍未相遇，返回 $-1$。

时间复杂度 $O(n + U \cdot m)$，空间复杂度 $O(U)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，$m \le \min(n, U)$ 是 $\textit{nums}$ 中不同元素的个数，$U = 2^{\lfloor \log_2(\max \textit{nums}) \rfloor + 1} \le 2048$ 是异或值域大小。

## Solution Explanation (English)

### Solution 1: Bidirectional BFS

> **Thinking**
>
> Each operation replaces $\textit{nums}[i]$ with $\textit{nums}[i] \oplus \textit{nums}[j]$, which superficially seems to generate new values and create a huge state space. However, if we view the array as a row vector over $\mathbb{F}_2$, each operation is essentially an invertible elementary row operation $M \leftarrow E_{i,j} M$. Having the XOR of all elements equal $0$ is equivalent to the vector $u_0 = \mathbf{1}^T M$ satisfying $u_0 \cdot \textit{nums} = 0$.
>
> Working backward from the final state $u_k = \mathbf{1}$, each right-multiplication by an elementary matrix $E_{i,j}$ flips at most one component of $u$; meanwhile, since $M$ is invertible, $u_0$ cannot be the zero vector $\mathbf{0}$. Let $d = \mathbf{1} \oplus u_0$; then the Hamming weight of $d$ satisfies $1 \le |d| \le k$ and $|d| < n$, and $d \cdot \textit{nums} = \textit{total}$. Therefore, we must select fewer than $n$ elements from the original array whose XOR sum equals $\textit{total}$.
>
> Conversely, if we can select a minimum of $k$ elements from the deduplicated value set $\textit{vals}$ whose XOR sum is $\textit{total}$, a shortest path will never pick the same value twice (since $x \oplus x = 0$ would yield a shorter path). Hence these $k$ values are pairwise distinct and correspond to $k$ distinct indices in the original array. As long as $k < n$ and the array contains at least two distinct values, we can reserve an extra index $r$ and XOR those $k$ values into it using $k$ valid operations to reach the target. If the minimum number of steps is exactly $n$, then no subset of fewer than $n$ elements has XOR sum $\textit{total}$, so no solution exists. Since the value range does not exceed $2048$, we can simply use bidirectional BFS to find the shortest path from $0$ to $\textit{total}$.

Let $\textit{total}$ be the XOR sum of all elements, and let $\textit{numsSet}$ be the set of distinct elements:

1. If $\textit{total} = 0$, no operations are needed; return $0$ directly.
2. If the size of $\textit{numsSet}$ is $1$, all elements are equal, so we cannot pick a pair of indices with $\textit{nums}[i] \ne \textit{nums}[j]$; return $-1$ directly.

Otherwise, convert $\textit{numsSet}$ into an array $\textit{vals}$. Let $\textit{maxVal}$ be the maximum element in the array, and let $U = 2^{\lfloor \log_2(\textit{maxVal}) \rfloor + 1}$ (denoted as $\textit{limit}$ in the code). The XOR result of any subset of elements lies in $[0, U)$.

We perform bidirectional breadth-first search over the state space $[0, U)$ to find the shortest number of steps from $0$ to $\textit{total}$ (where each edge corresponds to XORing with a value in $\textit{vals}$):

- Maintain two sets $\textit{left} = \{0\}$ and $\textit{right} = \{\textit{total}\}$, a visited array $\textit{lookup}$, and a step counter $\textit{steps} = 0$.
- In each round, expand the smaller set (if $\textit{left}.\text{size} > \textit{right}.\text{size}$, swap the two sets).
- First check whether any element in $\textit{left}$ also appears in $\textit{right}$: if so, we have found the shortest step count $\textit{steps}$. By the analysis above, it is achievable if and only if $\textit{steps} \ne n$, so return $\textit{steps}$ if $\textit{steps} \ne n$, or $-1$ otherwise.
- Otherwise, mark all states in $\textit{left}$ as visited, iterate over $x \in \textit{left}$ and $v \in \textit{vals}$, add each unvisited $x \oplus v$ to the next-level set $\textit{nextLeft}$, and increment $\textit{steps}$ by $1$.

If the search finishes without the two frontiers meeting, return $-1$.

The time complexity is $O(n + U \cdot m)$, and the space complexity is $O(U)$, where $n$ is the length of $\textit{nums}$, $m \le \min(n, U)$ is the number of distinct elements in $\textit{nums}$, and $U = 2^{\lfloor \log_2(\max \textit{nums}) \rfloor + 1} \le 2048$ is the XOR value range.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A{"总异或为 0 或全为同非零值?"}
    A -->|"总异或为 0"| Z1(["返回 0 次操作"])
    A -->|"仅单值且非 0"| Z2(["返回 -1 无解"])
    A -->|"否则"| B["去重得可选值集合, 启动双向 BFS 搜索"]
    B --> C["从初始态与目标总异或态轮流扩展较小队列"]
    C --> D{"两侧搜索状态是否交汇?"}
    D -->|"否"| C
    D -->|"是"| Z3(["返回两侧累计最小步数之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4047 Minimum Operations to Make XOR of All Elements Zero.js](./4047%20Minimum%20Operations%20to%20Make%20XOR%20of%20All%20Elements%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/
 */

var minOperations = function(nums) {
    let total = 0;
    let maxVal = 0;
    const numsSet = new Set();
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        total ^= x;
        if (x > maxVal) maxVal = x;
        numsSet.add(x);
    }
    if (total === 0) return 0;
    if (numsSet.size === 1) return -1;

    const vals = Array.from(numsSet);
    const limit = 1 << (32 - Math.clz32(maxVal));
    const lookup = new Uint8Array(limit);
    let left = new Set([0]);
    let right = new Set([total]);
    let steps = 0;

    while (left.size > 0) {
        if (left.size > right.size) {
            const tmp = left;
            left = right;
            right = tmp;
        }
        for (const x of left) {
            if (right.has(x)) {
                return steps !== nums.length ? steps : -1;
            }
            lookup[x] = 1;
        }
        const nextLeft = new Set();
        for (const x of left) {
            for (let i = 0; i < vals.length; i++) {
                const nx = x ^ vals[i];
                if (!lookup[nx]) {
                    nextLeft.add(nx);
                }
            }
        }
        left = nextLeft;
        steps++;
    }
    return -1;
};
```

### Go

> 源码：[4047 Minimum Operations to Make XOR of All Elements Zero.go](./4047%20Minimum%20Operations%20to%20Make%20XOR%20of%20All%20Elements%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/

import "math/bits"

func minOperations(nums []int) int {
	total := 0
	maxVal := 0
	numsSet := make(map[int]struct{})
	for _, x := range nums {
		total ^= x
		if x > maxVal {
			maxVal = x
		}
		numsSet[x] = struct{}{}
	}
	if total == 0 {
		return 0
	}
	if len(numsSet) == 1 {
		return -1
	}

	vals := make([]int, 0, len(numsSet))
	for x := range numsSet {
		vals = append(vals, x)
	}
	limit := 1 << bits.Len(uint(maxVal))
	lookup := make([]bool, limit)
	left := map[int]struct{}{0: {}}
	right := map[int]struct{}{total: {}}
	steps := 0

	for len(left) > 0 {
		if len(left) > len(right) {
			left, right = right, left
		}
		for x := range left {
			if _, ok := right[x]; ok {
				if steps != len(nums) {
					return steps
				}
				return -1
			}
			lookup[x] = true
		}
		nextLeft := make(map[int]struct{})
		for x := range left {
			for _, v := range vals {
				nx := x ^ v
				if !lookup[nx] {
					nextLeft[nx] = struct{}{}
				}
			}
		}
		left = nextLeft
		steps++
	}
	return -1
}
```

### Rust

> 源码：[4047 Minimum Operations to Make XOR of All Elements Zero.rs](./4047%20Minimum%20Operations%20to%20Make%20XOR%20of%20All%20Elements%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut total = 0;
        let mut max_val = 0;
        let mut nums_set = HashSet::new();
        for &x in &nums {
            total ^= x;
            if x > max_val {
                max_val = x;
            }
            nums_set.insert(x);
        }
        if total == 0 {
            return 0;
        }
        if nums_set.len() == 1 {
            return -1;
        }

        let vals: Vec<i32> = nums_set.into_iter().collect();
        let bits = 32 - (max_val as u32).leading_zeros();
        let limit = 1usize << bits;
        let mut lookup = vec![false; limit];
        let mut left = HashSet::from([0]);
        let mut right = HashSet::from([total]);
        let mut steps = 0usize;

        while !left.is_empty() {
            if left.len() > right.len() {
                std::mem::swap(&mut left, &mut right);
            }
            for &x in &left {
                if right.contains(&x) {
                    return if steps != nums.len() {
                        steps as i32
                    } else {
                        -1
                    };
                }
                lookup[x as usize] = true;
            }
            let mut next_left = HashSet::new();
            for &x in &left {
                for &v in &vals {
                    let nx = x ^ v;
                    if !lookup[nx as usize] {
                        next_left.insert(nx);
                    }
                }
            }
            left = next_left;
            steps += 1;
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4047](https://leetcode.cn/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/) · [LeetCode #4047](https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/)。
