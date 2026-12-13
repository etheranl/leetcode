# [3629. 通过质数传送到达终点的最少跳跃次数 (Minimum Jumps to Reach End via Prime Teleportation)](https://leetcode.cn/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`哈希表`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/) | 源码：[JavaScript](./3629%20Minimum%20Jumps%20to%20Reach%20End%20via%20Prime%20Teleportation.js) · [Go](./3629%20Minimum%20Jumps%20to%20Reach%20End%20via%20Prime%20Teleportation.go) · [Rust](./3629%20Minimum%20Jumps%20to%20Reach%20End%20via%20Prime%20Teleportation.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>你从下标&nbsp;0 开始，目标是到达下标&nbsp;<code>n - 1</code>。</p>

<p>在任何下标&nbsp;<code>i</code>&nbsp;处，你可以执行以下操作之一：</p>

<ul>
	<li><strong>移动到相邻格子</strong>：跳到下标&nbsp;<code>i + 1</code> 或 <code>i - 1</code>，如果该下标在边界内。</li>
	<li><strong>质数传送</strong>：如果 <code>nums[i]</code> 是一个<strong>质数</strong> <code>p</code>，你可以立即跳到任何满足&nbsp;<code>nums[j] % p == 0</code>&nbsp;的下标&nbsp;<code>j</code>&nbsp;处，且下标&nbsp;<code>j != i</code>&nbsp;。</li>
</ul>

<p>返回到达下标&nbsp;<code>n - 1</code> 所需的&nbsp;<strong>最少&nbsp;</strong>跳跃次数。</p>

<p><strong>质数&nbsp;</strong>是一个大于 1 的自然数，只有两个因子，1 和它本身。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,4,6]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>一个最优的跳跃序列是：</p>

<ul>
	<li>从下标&nbsp;<code>i = 0</code> 开始。向相邻下标&nbsp;1 跳一步。</li>
	<li>在下标&nbsp;<code>i = 1</code>，<code>nums[1] = 2</code> 是一个质数。因此，我们传送到索引 <code>i = 3</code>，因为 <code>nums[3] = 6</code> 可以被 2 整除。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,3,4,7,9]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>一个最优的跳跃序列是：</p>

<ul>
	<li>从下标&nbsp;<code>i = 0</code> 开始。向相邻下标&nbsp;<code>i = 1</code> 跳一步。</li>
	<li>在下标&nbsp;<code>i = 1</code>，<code>nums[1] = 3</code> 是一个质数。因此，我们传送到下标&nbsp;<code>i = 4</code>，因为 <code>nums[4] = 9</code> 可以被 3 整除。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,6,5,8]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>由于无法进行传送，我们通过 <code>0 → 1 → 2 → 3</code> 移动。因此，答案是 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + BFS

> **思考**
>
> 从 $i$ 可走到相邻下标，或传送到所有满足 $p\mid \textit{nums}[j]$ 的 $j$（ $p$ 为 $\textit{nums}[i]$ 的质因子且 $p$ 为质数）。最短步数是无权图 BFS。
>
> 若每次按值扫描全数组， $n$ 与值域都会使边数爆炸。预处理每个数的质因子，按质数 $p$ 收集可被传送到的下标列表 $g[p]$。
>
> BFS 扩展 $i\pm 1$ 以及 $g[\textit{nums}[i]]$，并在首次使用后清空该列表，同一质数只扩展一次。到达 $n-1$ 的层数即为答案。

我们首先预处理出 $10^6$ 内的每个数的质因数列表，记录在 $\textit{factors}$ 中。

然后我们构建一个图 $g$，对于每个下标 $i$ 和 $p \in \textit{factors}[\textit{nums}[i]]$，我们将 $i$ 加入 $g[p]$ 中。这样我们就得到了每个质数 $p$ 可以传送到的下标列表。

接下来我们使用广度优先搜索来求解最少跳跃次数。我们维护一个队列 $q$ 来存储当前可以跳跃到的下标，初始时 $q$ 中只有下标 $0$。每次从 $q$ 中取出一个下标 $i$，如果 $i$ 是目标下标 $n - 1$，则返回当前跳跃次数；否则，我们将 $g[\textit{nums}[i]]$ 中的所有下标加入 $q$ 中，并将它们从 $g[\textit{nums}[i]]$ 中移除，以避免重复访问；同时，我们还将相邻的下标 $i + 1$ 和 $i - 1$（如果在边界内）加入 $q$ 中。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n \log M)$。其中 $n$ 是数组的长度，而 $M$ 是数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Preprocessing + BFS

> **Thinking**
>
> From $i$ we may step to a neighbor or teleport to every $j$ whose value is divisible by a prime factor of $\textit{nums}[i]$. The shortest path is an unweighted BFS.
>
> Scanning the whole array on every teleport would explode. Precompute prime factors and, for each prime $p$, the list $g[p]$ of indices whose value is a multiple of $p$.
>
> BFS expands $i\pm 1$ and $g[\textit{nums}[i]]$, then clears that list so each prime is used once. The BFS layer that first reaches $n-1$ is the answer.

First, we preprocess the list of prime factors for every number up to $10^6$ and store them in $\textit{factors}$.

Then we build a graph $g$. For each index $i$ and each $p \in \textit{factors}[\textit{nums}[i]]$, we add $i$ to $g[p]$. In this way, we obtain the list of indices that can be reached by teleportation through each prime number $p$.

Next, we use breadth-first search to find the minimum number of jumps. We maintain a queue $q$ to store the indices that can currently be reached, with only index $0$ in $q$ initially. Each time we pop an index $i$ from $q$, if $i$ is the target index $n - 1$, we return the current number of jumps. Otherwise, we add all indices in $g[\textit{nums}[i]]$ to $q$ and remove them from $g[\textit{nums}[i]]$ to avoid repeated visits. At the same time, we also add the adjacent indices $i + 1$ and $i - 1$ to $q$ if they are within bounds.

The time complexity is $O(n \log M)$, and the space complexity is $O(n \log M)$, where $n$ is the length of the array, and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["筛法预处理质因子并映射每个质数对应的下标列表 g[p]"]
    A --> B["初始化队列与 visited 从下标 0 开始 BFS"]
    B --> C{"队头下标是否为 n - 1?"}
    C -->|"是"| Z(["返回当前最少跳跃步数"])
    C -->|"否"| D["向相邻下标 i ± 1 扩展未访问位置"]
    D --> E["遍历 nums[i] 的质因子列表 g[p] 扩展并清空 g[p]"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3629 Minimum Jumps to Reach End via Prime Teleportation.js](./3629%20Minimum%20Jumps%20to%20Reach%20End%20via%20Prime%20Teleportation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/
 */

const mx = 1000001;
const factors = Array(mx);
for(let i = 0; i < mx; i++){
    factors[i] = [];
}
for(let i = 2; i < mx; i++){
    if (factors[i].length === 0) {
        for(let j = i; j < mx; j += i){
            factors[j].push(i);
        }
    }
}
/**
 * @param {number[]} nums
 * @return {number}
 */
function minJumps(nums) {
    const n = nums.length;
    const g = new Map();
    for(let i = 0; i < n; i++){
        const x = nums[i];
        for (const p of factors[x]){
            if (!g.has(p)) {
                g.set(p, []);
            }
            g.get(p).push(i);
        }
    }
    let ans = 0;
    const vis = new Array(n).fill(false);
    vis[0] = true;
    let q = [
        0
    ];
    while(true){
        const nq = [];
        for (const i of q){
            if (i === n - 1) {
                return ans;
            }
            const idx = [
                ...g.get(nums[i]) || []
            ];
            idx.push(i + 1);
            if (i > 0) {
                idx.push(i - 1);
            }
            for (const j of idx){
                if (!vis[j]) {
                    vis[j] = true;
                    nq.push(j);
                }
            }
            if (g.has(nums[i])) {
                g.get(nums[i]).length = 0;
            }
        }
        q = nq;
        ans++;
    }
}
```

### Go

> 源码：[3629 Minimum Jumps to Reach End via Prime Teleportation.go](./3629%20Minimum%20Jumps%20to%20Reach%20End%20via%20Prime%20Teleportation.go)

```go
// @desc see:https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/

const mx = 1000001

var factors [mx][]int

func init() {
	for i := 2; i < mx; i++ {
		if len(factors[i]) == 0 {
			for j := i; j < mx; j += i {
				factors[j] = append(factors[j], i)
			}
		}
	}
}

func minJumps(nums []int) int {
	n := len(nums)
	g := make(map[int][]int)
	for i, x := range nums {
		for _, p := range factors[x] {
			g[p] = append(g[p], i)
		}
	}
	ans := 0
	vis := make([]bool, n)
	vis[0] = true
	q := []int{0}
	for {
		nq := []int{}
		for _, i := range q {
			if i == n-1 {
				return ans
			}
			idx := append([]int{}, g[nums[i]]...)
			idx = append(idx, i+1)
			if i > 0 {
				idx = append(idx, i-1)
			}
			for _, j := range idx {
				if !vis[j] {
					vis[j] = true
					nq = append(nq, j)
				}
			}
			g[nums[i]] = []int{}
		}
		q = nq
		ans++
	}
}
```

### Rust

> 源码：[3629 Minimum Jumps to Reach End via Prime Teleportation.rs](./3629%20Minimum%20Jumps%20to%20Reach%20End%20via%20Prime%20Teleportation.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/

use std::collections::HashMap;
use std::sync::OnceLock;

impl Solution {
    pub fn min_jumps(nums: Vec<i32>) -> i32 {
        static SPF: OnceLock<Vec<u32>> = OnceLock::new();
        let spf = SPF.get_or_init(|| {
            const MX: usize = 1_000_001;
            let mut spf = vec![0u32; MX];
            for i in 2..MX {
                if spf[i] == 0 {
                    spf[i] = i as u32;
                    if i * i < MX {
                        let mut j = i * i;
                        while j < MX {
                            if spf[j] == 0 {
                                spf[j] = i as u32;
                            }
                            j += i;
                        }
                    }
                }
            }
            spf
        });

        let n = nums.len();
        if n <= 1 {
            return 0;
        }

        let mut g: HashMap<usize, Vec<usize>> = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            let mut t = x as usize;
            while t > 1 {
                let p = spf[t] as usize;
                g.entry(p).or_default().push(i);
                while t % p == 0 {
                    t /= p;
                }
            }
        }

        let mut vis = vec![false; n];
        vis[0] = true;
        let mut q = vec![0usize];
        let mut ans = 0;

        while !q.is_empty() {
            let mut nq = Vec::new();
            for i in q {
                if i == n - 1 {
                    return ans;
                }
                if let Some(indices) = g.remove(&(nums[i] as usize)) {
                    for j in indices {
                        if !vis[j] {
                            vis[j] = true;
                            nq.push(j);
                        }
                    }
                }
                if i + 1 < n && !vis[i + 1] {
                    vis[i + 1] = true;
                    nq.push(i + 1);
                }
                if i > 0 && !vis[i - 1] {
                    vis[i - 1] = true;
                    nq.push(i - 1);
                }
            }
            q = nq;
            ans += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3629](https://leetcode.cn/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/) · [LeetCode #3629](https://leetcode.com/problems/minimum-jumps-to-reach-end-via-prime-teleportation/description/)。
