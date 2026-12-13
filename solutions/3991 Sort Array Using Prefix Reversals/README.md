# [3991. 使用前缀反转对数组进行排序 (Sort Array Using Prefix Reversals) 🔒](https://leetcode.cn/problems/sort-array-using-prefix-reversals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`哈希表`、`双指针`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-array-using-prefix-reversals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-array-using-prefix-reversals/description/) | 源码：[JavaScript](./3991%20Sort%20Array%20Using%20Prefix%20Reversals.js) · [Go](./3991%20Sort%20Array%20Using%20Prefix%20Reversals.go) · [Rust](./3991%20Sort%20Array%20Using%20Prefix%20Reversals.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums</code> 是区间 <code>[0, n - 1]</code> 内整数的一个&nbsp;<span data-keyword="permutation-array">排列</span>。</p>

<p>另给你一个整数数组 <code>pre</code>，其中每个 <code>pre[i]</code> 都是一个合法的&nbsp;<span data-keyword="array-prefix">前缀&nbsp;</span>长度。</p>

<p>一次操作中，你可以从 <code>pre</code> 中选择任意一个长度 <code>x</code>，并将 <code>nums</code> 的前 <code>x</code> 个元素翻转。</p>

<p>例如，对数组 <code>[4, 1, 2, 3]</code> 执行一次长度为 <code>3</code> 的前缀翻转后，结果为 <code>[2, 1, 4, 3]</code>。</p>

<p>返回将 <code>nums</code> 按升序排序所需的最少操作次数。如果无法完成排序，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,0,1], pre = [2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>先翻转前 <code>pre[1] = 3</code> 个元素，得到 <code>nums = [1, 0, 2]</code>。</li>
	<li>然后翻转前 <code>pre[0] = 2</code> 个元素，得到 <code>nums = [0, 1, 2]</code>。</li>
	<li>因此，将数组排序所需的最少前缀翻转次数为 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,2], pre = [1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>无法仅使用给定的前缀长度对数组进行排序，因此答案为 <code>-1</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1], pre = [2]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>由于 <code>nums</code> 已经按升序排列，因此无需进行任何前缀翻转操作，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>约束条件：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 8</code></li>
	<li><code>0 &lt;= nums[i] &lt;= n - 1</code></li>
	<li><code>1 &lt;= pre.length &lt;= n</code></li>
	<li><code>1 &lt;= pre[i] &lt;= n</code></li>
	<li><code>nums</code> 是由 <code>0</code> 到 <code>n - 1</code> 所有整数组成的一个排列。</li>
	<li><code>pre</code> 中的所有整数&nbsp;<strong>互不相同</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> $n\le 8$，排列至多 $8! = 40320$ 个，允许的前缀翻转集合又小，适合把排列当状态做 BFS 求最少步。
>
> 目标为 $(0,1,\ldots,n-1)$。从初始元组出发，枚举 $\textit{pre}$ 中的长度翻转前缀，未访问则入队。到达目标即最短，队列空则无解。
>
> 状态用元组或 $8$ 进制整数去重。

由于 $n \le 8$，排列的状态总数不超过 $8! = 40320$，可以用广度优先搜索求最少操作次数。

将当前数组视为一个状态，目标状态为 $[0, 1, \ldots, n - 1]$。若初始状态已是目标状态，直接返回 $0$。否则从初始状态出发进行 BFS：每次取出一个状态，枚举 $\textit{pre}$ 中的每个前缀长度 $x$，翻转该状态的前 $x$ 个元素得到新状态。若新状态等于目标状态，返回当前步数；否则若尚未访问过，则加入队列继续搜索。若搜索结束仍未到达目标状态，返回 $-1$。

为方便判重，可将排列编码为以 $8$ 为进制的整数（每个元素均落在 $[0, 7]$ 内）。

时间复杂度 $O(n!mn)$，空间复杂度 $O(n!n)$。其中 $n$ 是数组长度， $m$ 是 $\textit{pre}$ 的长度。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> $n\le 8$ gives at most $8! = 40320$ permutations, and the allowed prefix flips are few, so BFS on the permutation is the minimum step count.
>
> The target is $(0,1,\ldots,n-1)$. From the start tuple, reverse each prefix in $\textit{pre}$; unvisited states are enqueued. Hitting the target is optimal; an empty queue is impossible.
>
> Dedup with tuples or a base-$8$ integer.

Since $n \le 8$, the number of permutations is at most $8! = 40320$, so we can use BFS to find the minimum number of operations.

Treat the current array as a state, and the target state is $[0, 1, \ldots, n - 1]$. If the initial state is already the target, return $0$. Otherwise, start BFS from the initial state: each time take a state from the queue, enumerate every prefix length $x$ in $\textit{pre}$, and reverse the first $x$ elements to obtain a new state. If the new state equals the target, return the current number of steps; otherwise, if it has not been visited, enqueue it. If the search finishes without reaching the target, return $-1$.

For convenience of deduplication, encode each permutation as an integer in base $8$ (every element lies in $[0, 7]$).

The time complexity is $O(n!mn)$, and the space complexity is $O(n!n)$, where $n$ is the length of the array, and $m$ is the length of $\textit{pre}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 pre"]) --> A["编码 start 与 target, 相同则返回 0"]
    A --> B["初始化队列 q 与去重集合 vis"]
    B --> C{"队列 q 非空?"}
    C -->|"否"| Z(["返回 -1"])
    C -->|"是"| D["出队当前状态, 枚举 pre 长度翻转前缀"]
    D --> E{"新状态 = target?"}
    E -->|"是"| F(["返回当前步数 + 1"])
    E -->|"否"| G["若新状态未访问则加入 vis 并入队"]
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3991 Sort Array Using Prefix Reversals.js](./3991%20Sort%20Array%20Using%20Prefix%20Reversals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals/description/
 */

function sortArray(nums, pre) {
    const n = nums.length;
    let target = 0;
    for(let i = 0; i < n; i++){
        target = target * 8 + i;
    }
    let start = 0;
    for (const x of nums){
        start = start * 8 + x;
    }
    if (start === target) {
        return 0;
    }
    const vis = new Set();
    vis.add(start);
    const q = [
        [
            nums.slice(),
            0
        ]
    ];
    while(q.length){
        const [state, dist] = q.shift();
        const nd = dist + 1;
        for (const x of pre){
            const nxt = state.slice();
            for(let l = 0, r = x - 1; l < r; l++, r--){
                [nxt[l], nxt[r]] = [
                    nxt[r],
                    nxt[l]
                ];
            }
            let key = 0;
            for (const v of nxt){
                key = key * 8 + v;
            }
            if (key === target) {
                return nd;
            }
            if (!vis.has(key)) {
                vis.add(key);
                q.push([
                    nxt,
                    nd
                ]);
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[3991 Sort Array Using Prefix Reversals.go](./3991%20Sort%20Array%20Using%20Prefix%20Reversals.go)

```go
// @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals/description/

func sortArray(nums []int, pre []int) int {
	n := len(nums)

	target := 0
	for i := 0; i < n; i++ {
		target = target*8 + i
	}

	start := 0
	for _, x := range nums {
		start = start*8 + x
	}

	if start == target {
		return 0
	}

	vis := map[int]bool{start: true}

	type pair struct {
		state []int
		dist  int
	}
	q := []pair{{append([]int(nil), nums...), 0}}

	for len(q) > 0 {
		p := q[0]
		q = q[1:]

		state := p.state
		dist := p.dist
		nd := dist + 1

		for _, x := range pre {
			nxt := append([]int(nil), state...)

			for l, r := 0, x-1; l < r; l, r = l+1, r-1 {
				nxt[l], nxt[r] = nxt[r], nxt[l]
			}

			key := 0
			for _, v := range nxt {
				key = key*8 + v
			}

			if key == target {
				return nd
			}

			if !vis[key] {
				vis[key] = true
				q = append(q, pair{nxt, nd})
			}
		}
	}

	return -1
}
```

### Rust

> 源码：[3991 Sort Array Using Prefix Reversals.rs](./3991%20Sort%20Array%20Using%20Prefix%20Reversals.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn sort_array(nums: Vec<i32>, pre: Vec<i32>) -> i32 {
        let n = nums.len();
        let encode = |arr: &[i32]| -> u32 {
            arr.iter().fold(0u32, |acc, &x| acc * 8 + x as u32)
        };

        let target: u32 = (0..n).fold(0u32, |acc, i| acc * 8 + i as u32);
        let start = encode(&nums);
        if start == target {
            return 0;
        }

        let mut vis = HashSet::new();
        vis.insert(start);
        let mut q = VecDeque::new();
        q.push_back((nums, 0));

        while let Some((state, dist)) = q.pop_front() {
            let nd = dist + 1;
            for &x in &pre {
                let mut nxt = state.clone();
                nxt[..x as usize].reverse();
                let key = encode(&nxt);
                if key == target {
                    return nd;
                }
                if vis.insert(key) {
                    q.push_back((nxt, nd));
                }
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3991](https://leetcode.cn/problems/sort-array-using-prefix-reversals/description/) · [LeetCode #3991](https://leetcode.com/problems/sort-array-using-prefix-reversals/description/)。
