# [1916. 统计为蚁群构筑房间的不同顺序 (Count Ways to Build Rooms in an Ant Colony)](https://leetcode.cn/problems/count-ways-to-build-rooms-in-an-ant-colony/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`图`、`拓扑排序`、`数组`、`数学`、`动态规划`、`组合数学`、`树形 DP`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/count-ways-to-build-rooms-in-an-ant-colony/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/description/) | 源码：[JavaScript](./1916%20Count%20Ways%20to%20Build%20Rooms%20in%20an%20Ant%20Colony.js) · [Go](./1916%20Count%20Ways%20to%20Build%20Rooms%20in%20an%20Ant%20Colony.go) · [Rust](./1916%20Count%20Ways%20to%20Build%20Rooms%20in%20an%20Ant%20Colony.rs)

## 题目描述

<p>你是一只蚂蚁，负责为蚁群构筑 <code>n</code> 间编号从 <code>0</code> 到 <code>n-1</code> 的新房间。给你一个 <strong>下标从 0 开始</strong> 且长度为 <code>n</code> 的整数数组&nbsp;<code>prevRoom</code> 作为扩建计划。其中，<code>prevRoom[i]</code> 表示在构筑房间 <code>i</code> 之前，你必须先构筑房间 <code>prevRoom[i]</code> ，并且这两个房间必须 <strong>直接</strong> 相连。房间 <code>0</code> 已经构筑完成，所以 <code>prevRoom[0] = -1</code> 。扩建计划中还有一条硬性要求，在完成所有房间的构筑之后，从房间 <code>0</code> 可以访问到每个房间。</p>

<p>你一次只能构筑 <strong>一个</strong> 房间。你可以在 <strong>已经构筑好的</strong> 房间之间自由穿行，只要这些房间是 <strong>相连的</strong> 。如果房间&nbsp;<code>prevRoom[i]</code> 已经构筑完成，那么你就可以构筑房间 <code>i</code>。</p>

<p>返回你构筑所有房间的 <strong>不同顺序的数目</strong> 。由于答案可能很大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/d1.jpg" style="width: 200px; height: 212px;" />
<pre>
<strong>输入：</strong><code>prevRoom</code> = [-1,0,1]
<strong>输出：</strong>1
<strong>解释：</strong>仅有一种方案可以完成所有房间的构筑：0 → 1 → 2
</pre>

<p><strong>示例 2：</strong></p>
<strong><img alt="" src="./images/d2.jpg" style="width: 200px; height: 239px;" /></strong>

<pre>
<strong>输入：</strong><code>prevRoom</code> = [-1,0,0,1,2]
<strong>输出：</strong>6
<strong>解释：
</strong>有 6 种不同顺序：
0 → 1 → 3 → 2 → 4
0 → 2 → 4 → 1 → 3
0 → 1 → 2 → 3 → 4
0 → 1 → 2 → 4 → 3
0 → 2 → 1 → 3 → 4
0 → 2 → 1 → 4 → 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == prevRoom.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>prevRoom[0] == -1</code></li>
	<li>对于所有的&nbsp;<code>1 &lt;= i &lt; n</code>&nbsp;，都有&nbsp;<code>0 &lt;= prevRoom[i] &lt; n</code></li>
	<li>题目保证所有房间都构筑完成后，从房间 <code>0</code> 可以访问到每个房间</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 建造顺序必须尊重树形先序约束，合法序列是该有根树的拓扑序。枚举排列再检验在 $n\le 10^5$ 时不可行。
>
> 子树内部的建造顺序相互独立，合并两棵子树时只需在合并后的位置中为其中一棵选择下标，方案数为组合数。多子树则从左到右陆续合并。
>
> DFS 返回子树大小，对每个结点用 $\binom{s+t}{t}$ 把已合并大小 $s$ 与新子树大小 $t$ 相乘，并对模数取余。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Valid build orders are the topological orders of the given tree. Testing permutations is impossible for $n\le 10^5$.
>
> Orders inside disjoint subtrees are independent; merging two subtrees is the binomial choice of positions for one of them. Several children are merged left to right.
>
> A DFS returns subtree sizes and multiplies $\binom{s+t}{t}$ when folding a child of size $t$ into an already merged size $s$, taken modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 prevRoom"]) --> A["建有根树邻接表，预处理阶乘与逆元数组"]
    A --> B["从根 0 启动树形 DP dfs(u)"]
    B --> C["初始化方案数 ways=1，已合并子树大小 sum=0"]
    C --> D["遍历子结点 v，递归得 (cw, sz) 并按 C(sum+sz, sz) 乘入 ways"]
    D --> E["累加 sum += sz"]
    E --> F{"所有子结点处理完毕?"}
    F -->|"否"| D
    F -->|"是"| Z(["返回根结点总方案数 (mod 10^9+7)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1916 Count Ways to Build Rooms in an Ant Colony.js](./1916%20Count%20Ways%20to%20Build%20Rooms%20in%20an%20Ant%20Colony.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/description/
 */

/**
 * @param {number[]} prevRoom
 * @return {number}
 */
var waysToBuildRooms = function(prevRoom) {
  const n = prevRoom.length;
  const mod = 1e9 + 7;
  const graph = Array(n).fill().map(() => []);
  const factorial = Array(n + 1).fill(1n);
  const invFactorial = Array(n + 1).fill(1n);

  for (let i = 1; i <= n; i++) {
    factorial[i] = (factorial[i - 1] * BigInt(i)) % BigInt(mod);
  }

  for (let i = 1; i <= n; i++) {
    invFactorial[i] = modInverse(factorial[i], BigInt(mod));
  }

  for (let i = 1; i < n; i++) {
    graph[prevRoom[i]].push(i);
  }

  return Number(countSubtreeSizes(0)[1]);

  function countSubtreeSizes(node) {
    let size = 1;
    let result = 1n;

    for (const child of graph[node]) {
      const [childSize, childResult] = countSubtreeSizes(child);
      size += childSize;
      result = (result * childResult * invFactorial[childSize]) % BigInt(mod);
    }

    return [size, (result * factorial[size - 1]) % BigInt(mod)];
  }

  function modInverse(a, m) {
    const m0 = m;
    let q;
    let x0 = 0n;
    let x1 = 1n;

    while (a > 1n) {
      q = a / m;
      [a, m] = [m, a % m];
      [x0, x1] = [x1 - q * x0, x0];
    }
    return x1 < 0n ? x1 + m0 : x1;
  }
};
```

### Go

> 源码：[1916 Count Ways to Build Rooms in an Ant Colony.go](./1916%20Count%20Ways%20to%20Build%20Rooms%20in%20an%20Ant%20Colony.go)

```go
// @desc see:https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/description/

func waysToBuildRooms(prevRoom []int) int {
	const mod = 1_000_000_007
	n := len(prevRoom)
	g := make([][]int, n)
	for i := 1; i < n; i++ {
		g[prevRoom[i]] = append(g[prevRoom[i]], i)
	}
	fact := make([]int, n+1)
	invFact := make([]int, n+1)
	fact[0] = 1
	for i := 1; i <= n; i++ {
		fact[i] = fact[i-1] * i % mod
	}
	qpow := func(a, n int) int {
		res := 1
		for ; n > 0; n >>= 1 {
			if n&1 == 1 {
				res = res * a % mod
			}
			a = a * a % mod
		}
		return res
	}
	invFact[n] = qpow(fact[n], mod-2)
	for i := n; i > 0; i-- {
		invFact[i-1] = invFact[i] * i % mod
	}
	comb := func(n, k int) int {
		return fact[n] * invFact[k] % mod * invFact[n-k] % mod
	}
	ans := 1
	var dfs func(int) int
	dfs = func(u int) int {
		merged := 0
		for _, v := range g[u] {
			cn := dfs(v)
			if merged != 0 {
				ans = ans * comb(merged+cn, cn) % mod
			}
			merged += cn
		}
		return merged + 1
	}
	dfs(0)
	return ans
}
```

### Rust

> 源码：[1916 Count Ways to Build Rooms in an Ant Colony.rs](./1916%20Count%20Ways%20to%20Build%20Rooms%20in%20an%20Ant%20Colony.rs)

```rust
// @desc see:https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/description/

use std::num::NonZeroU64;

struct Context<'a> {
    nodes: &'a [Vec<u32>],
    factorials: &'a [i32],
}

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn factorials(result: &mut Vec<i32>, size: usize) {
        result.push(1);

        let mut prev = 1;

        result.extend((1..size as u64).map(|i| {
            prev = prev * i % Self::MODULUS;

            prev as i32
        }));
    }

    fn exp_mod(mut base: u64, mut exp: u32, modulus: NonZeroU64) -> u64 {
        let mut result = 1;

        while exp != 0 {
            if exp & 1 != 0 {
                result = (result * base) % modulus;
            }

            exp >>= 1;
            base = base * base % modulus;
        }

        result
    }

    fn mod_inverse(x: u64) -> u64 {
        Self::exp_mod(x, (Self::MODULUS - 2) as _, NonZeroU64::new(Self::MODULUS).unwrap())
    }

    fn dfs(context: &Context, node: u32) -> (u32, u64) {
        let mut nodes = 0;
        let mut ways = 1_u64;

        for &child in context.nodes[node as usize].as_slice() {
            let (child_nodes, child_ways) = Self::dfs(context, child);

            nodes += child_nodes;

            ways = (ways * child_ways) % Self::MODULUS;

            ways = (ways * Self::mod_inverse(u64::from(context.factorials[child_nodes as usize].cast_unsigned())))
                % Self::MODULUS;
        }

        ways = ways * u64::from(context.factorials[nodes as usize].cast_unsigned()) % Self::MODULUS;

        (nodes + 1, ways)
    }

    pub fn ways_to_build_rooms(prev_room: Vec<i32>) -> i32 {
        let mut nodes = vec![Vec::new(); prev_room.len()].into_boxed_slice();

        for (room, &parent) in (0_u32..).zip(&prev_room) {
            if let Some(children) = nodes.get_mut(parent as usize) {
                children.push(room);
            }
        }

        let mut factorials = prev_room;

        factorials.clear();

        Self::factorials(&mut factorials, nodes.len());

        Self::dfs(
            &Context {
                nodes: &nodes,
                factorials: &factorials,
            },
            0,
        )
        .1 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1916](https://leetcode.cn/problems/count-ways-to-build-rooms-in-an-ant-colony/description/) · [LeetCode #1916](https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/description/)。
