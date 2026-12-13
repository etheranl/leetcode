# [3715. 完全平方数的祖先个数总和 (Sum of Perfect Square Ancestors)](https://leetcode.cn/problems/sum-of-perfect-square-ancestors/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`哈希表`、`数学`、`计数`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-perfect-square-ancestors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-perfect-square-ancestors/description/) | 源码：[JavaScript](./3715%20Sum%20of%20Perfect%20Square%20Ancestors.js) · [Go](./3715%20Sum%20of%20Perfect%20Square%20Ancestors.go) · [Rust](./3715%20Sum%20of%20Perfect%20Square%20Ancestors.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，以及一棵以节点 0 为根、包含 <code>n</code> 个节点（编号从 0 到 <code>n - 1</code>）的无向树。该树由一个长度为 <code>n - 1</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示在节点 <code>u<sub>i</sub></code> 与节点 <code>v<sub>i</sub></code> 之间有一条无向边。</p>

<p>同时给你一个整数数组 <code>nums</code>，其中 <code>nums[i]</code> 是分配给节点 <code>i</code> 的正整数。</p>

<p>定义值 <code>t<sub>i</sub></code> 为：节点 <code>i</code> 的&nbsp;<strong>祖先&nbsp;</strong>节点中，满足乘积 <code>nums[i] * nums[ancestor]</code> 为&nbsp;<strong>完全平方数&nbsp;</strong>的祖先个数。</p>

<p>请返回所有节点 <code>i</code>（范围为 <code>[1, n - 1]</code>）的 <code>t<sub>i</sub></code> 之和。</p>

<p><strong>说明</strong>：</p>

<ul>
	<li>在有根树中，节点 <code>i</code> 的<strong>祖先</strong>是指从节点 <code>i</code> 到根节点 0 的路径上、<strong>不包括</strong> <code>i</code> 本身的所有节点。</li>
	<li><strong>完全平方数</strong>是可以表示为某个整数与其自身乘积的数，例如 <code>1、4、9、16</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], nums = [2,8,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th style="border: 1px solid black;"><strong>祖先</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">平方数检查</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 8 * 2 = 16</code></td>
			<td style="border: 1px solid black;">16 是完全平方数</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1, 0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[1] = 2 * 8 = 16</code><br />
			<code>nums[2] * nums[0] = 2 * 2 = 4</code></td>
			<td style="border: 1px solid black;">4 和 16 都是完全平方数</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>因此，所有非根节点的有效祖先配对总数为 <code>1 + 2 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[0,2]], nums = [1,2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th style="border: 1px solid black;"><strong>祖先</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">平方数检查</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 2 * 1 = 2</code></td>
			<td style="border: 1px solid black;">2 <strong>不是</strong> 完全平方数</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[0] = 4 * 1 = 4</code></td>
			<td style="border: 1px solid black;">4 是完全平方数</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p data-end="996" data-start="929">因此，所有非根节点的有效祖先配对总数为 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1],[0,2],[1,3]], nums = [1,2,9,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><strong>祖先</strong></th>
			<th style="border: 1px solid black;"><code><strong>nums[i] * nums[ancestor]</strong></code></th>
			<th style="border: 1px solid black;">平方数检查</th>
			<th style="border: 1px solid black;"><code><strong>t<sub>i</sub></strong></code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[1] * nums[0] = 2 * 1 = 2</code></td>
			<td style="border: 1px solid black;">2 <strong>不是</strong> 完全平方数</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;"><code>nums[2] * nums[0] = 9 * 1 = 9</code></td>
			<td style="border: 1px solid black;">9 是完全平方数</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[1, 0]</td>
			<td style="border: 1px solid black;"><code>nums[3] * nums[1] = 4 * 2 = 8</code><br />
			<code>nums[3] * nums[0] = 4 * 1 = 4</code></td>
			<td style="border: 1px solid black;">只有 4 是完全平方数</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，所有非根节点的有效祖先配对总数为 <code>0 + 1 + 1 = 2</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>nums.length == n</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li>输入保证 <code>edges</code> 表示一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一：无平方核 + 深度优先搜索

> **思考**
>
> $n\le 10^5$，不能对每个点向上暴力跳祖先。 $\textit{nums}[i]\cdot \textit{nums}[\textit{anc}]$ 为完全平方，当且仅当二者去掉平方因子后的核相同。树上 DFS 时用哈希表维护根到当前点的核出现次数，进入子树时累加、回溯时撤销。

两个正整数的乘积是完全平方数，当且仅当它们去掉平方因子之后的无平方核相同。对 $x$ 做质因数分解，只保留指数为奇数的质因子并求积，就得到 $x$ 的核；完全平方数的核为 $1$。

先用埃拉托斯特尼筛求出 $[1, M]$ 上每个整数的最小质因子，其中 $M = 10^5$。再顺着最小质因子拆开 $\textit{nums}[i]$，把指数为奇数的质因子乘进核，并把结果写回 $\textit{nums}[i]$。

$\textit{edges}$ 是无向边，邻接表需要双向连边。从根 $0$ 做深度优先搜索，用哈希表 $\textit{freq}$ 记录根到当前结点路径上每个核出现的次数。进入结点 $i$ 时，路径上已有 $\textit{freq}[\textit{nums}[i]]$ 个祖先与它的乘积为完全平方数，把这个次数加入答案，再把当前核的计数加一；整棵子树访问结束后将计数减一。树的深度可以达到 $n$，递归栈放不下这条链，因此用显式栈模拟进入和回溯。

时间复杂度 $O(M \log \log M + n \log M)$，空间复杂度 $O(M + n)$。其中 $n$ 是节点个数， $M$ 是 $\textit{nums}[i]$ 的上界。

## Solution Explanation (English)

### Solution 1: Square-Free Kernel and DFS

> **Thinking**
>
> $n\le 10^5$ forbids walking to the root from every node. The product $\textit{nums}[i]\cdot \textit{nums}[\textit{anc}]$ is a square iff the two values share the same square-free kernel. A DFS maintains a frequency map of kernels on the root-to-node path, adding on entry and rolling back on exit.

The product of two positive integers is a perfect square if and only if the two numbers have the same square-free kernel. Factor $x$ and keep only the primes with odd exponents; their product is the kernel of $x$. A perfect square has kernel $1$.

Sieve the least prime factor of every integer in $[1, M]$, where $M = 10^5$. Then factor $\textit{nums}[i]$ by that table, multiply in each prime whose exponent is odd, and write the kernel back to $\textit{nums}[i]$.

Each edge is undirected, so the adjacency list stores both directions. Depth-first search from root $0$ keeps a hash map $\textit{freq}$ of how many times each kernel appears on the path from the root. On entering node $i$, $\textit{freq}[\textit{nums}[i]]$ ancestors already on the path form a perfect square with $\textit{nums}[i]$, so add that count to the answer and then increment the kernel's count. Decrement it after the subtree is finished. The depth can be $n$, which overflows a recursive call stack, so an explicit stack simulates entry and backtracking.

The time complexity is $O(M \log \log M + n \log M)$ and the space complexity is $O(M + n)$, where $n$ is the number of nodes and $M$ is the upper bound of $\textit{nums}[i]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树 edges 与点权 nums"]) --> A["埃氏筛预处理最小质因子 spf"]
    A --> B["提取 nums[i] 奇次质因子积作为无平方核 core[i]"]
    B --> C["从根 DFS，哈希表 cnt 维护祖先核频次"]
    C --> D["进入点 u 时累加同核祖先数 cnt[core[u]]"]
    D --> E["cnt[core[u]]++ 递归子树，回溯时减 1"]
    E --> Z(["返回总祖先对数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3715 Sum of Perfect Square Ancestors.js](./3715%20Sum%20of%20Perfect%20Square%20Ancestors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-perfect-square-ancestors/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number}
 */
function sumOfAncestors(n, edges, nums) {
    const m = 100000;
    const spf = Array.from({
        length: m + 1
    }, (_, i)=>i);
    for(let i = 2; i * i <= m; ++i){
        if (spf[i] !== i) {
            continue;
        }
        for(let j = i * i; j <= m; j += i){
            if (spf[j] === j) {
                spf[j] = i;
            }
        }
    }
    const shrink = (x)=>{
        let res = 1;
        while(x > 1){
            const p = spf[x];
            let cnt = 0;
            while(x % p === 0){
                x = Math.floor(x / p);
                ++cnt;
            }
            if (cnt % 2 === 1) {
                res *= p;
            }
        }
        return res;
    };
    for(let i = 0; i < n; ++i){
        nums[i] = shrink(nums[i]);
    }
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const freq = new Map();
    let ans = 0;
    const stk = [
        [
            0,
            -1,
            0
        ]
    ];
    while(stk.length){
        const cur = stk.pop();
        const i = cur[0], fa = cur[1], state = cur[2];
        if (state === 0) {
            ans += freq.get(nums[i]) ?? 0;
            freq.set(nums[i], (freq.get(nums[i]) ?? 0) + 1);
            stk.push([
                i,
                fa,
                1
            ]);
            for (const j of g[i]){
                if (j !== fa) {
                    stk.push([
                        j,
                        i,
                        0
                    ]);
                }
            }
        } else {
            freq.set(nums[i], (freq.get(nums[i]) ?? 0) - 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[3715 Sum of Perfect Square Ancestors.go](./3715%20Sum%20of%20Perfect%20Square%20Ancestors.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-perfect-square-ancestors/description/

func sumOfAncestors(n int, edges [][]int, nums []int) int64 {
	m := 100000
	spf := make([]int, m+1)
	for i := 1; i <= m; i++ {
		spf[i] = i
	}
	for i := 2; i*i <= m; i++ {
		if spf[i] != i {
			continue
		}
		for j := i * i; j <= m; j += i {
			if spf[j] == j {
				spf[j] = i
			}
		}
	}
	shrink := func(x int) int {
		res := 1
		for x > 1 {
			p := spf[x]
			cnt := 0
			for x%p == 0 {
				x /= p
				cnt++
			}
			if cnt%2 == 1 {
				res *= p
			}
		}
		return res
	}
	for i := 0; i < n; i++ {
		nums[i] = shrink(nums[i])
	}
	g := make([][]int, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], e[1])
		g[e[1]] = append(g[e[1]], e[0])
	}
	freq := map[int]int{}
	var ans int64
	stk := [][3]int{{0, -1, 0}}
	for len(stk) > 0 {
		cur := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		i, fa, state := cur[0], cur[1], cur[2]
		if state == 0 {
			ans += int64(freq[nums[i]])
			freq[nums[i]]++
			stk = append(stk, [3]int{i, fa, 1})
			for _, j := range g[i] {
				if j != fa {
					stk = append(stk, [3]int{j, i, 0})
				}
			}
		} else {
			freq[nums[i]]--
		}
	}
	return ans
}
```

### Rust

> 源码：[3715 Sum of Perfect Square Ancestors.rs](./3715%20Sum%20of%20Perfect%20Square%20Ancestors.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-perfect-square-ancestors/description/

impl Solution {
    pub fn sum_of_ancestors(n: i32, edges: Vec<Vec<i32>>, nums: Vec<i32>) -> i64 {
        let n = n as usize;
        let m = (*nums.iter().max().unwrap_or(&1) as usize).max(1);
        let mut spf: Vec<usize> = (0..=m).collect();
        let mut i = 2;
        while i * i <= m {
            if spf[i] == i {
                let mut j = i * i;
                while j <= m {
                    if spf[j] == j {
                        spf[j] = i;
                    }
                    j += i;
                }
            }
            i += 1;
        }

        let shrink = |mut x: usize| -> usize {
            let mut res = 1;
            while x > 1 {
                let p = spf[x];
                let mut cnt = 0;
                while x % p == 0 {
                    x /= p;
                    cnt += 1;
                }
                if cnt % 2 == 1 {
                    res *= p;
                }
            }
            res
        };

        let vals: Vec<usize> = nums.into_iter().map(|x| shrink(x as usize)).collect();
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            g[u].push(v);
            g[v].push(u);
        }

        let mut freq = vec![0i64; m + 1];
        let mut ans = 0i64;
        let mut stk = vec![(0usize, usize::MAX, 0u8)];
        while let Some((u, fa, state)) = stk.pop() {
            if state == 0 {
                ans += freq[vals[u]];
                freq[vals[u]] += 1;
                stk.push((u, fa, 1));
                for &v in &g[u] {
                    if v != fa {
                        stk.push((v, u, 0));
                    }
                }
            } else {
                freq[vals[u]] -= 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3715](https://leetcode.cn/problems/sum-of-perfect-square-ancestors/description/) · [LeetCode #3715](https://leetcode.com/problems/sum-of-perfect-square-ancestors/description/)。
