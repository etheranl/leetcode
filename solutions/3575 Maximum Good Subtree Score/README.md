# [3575. 最大好子树分数 (Maximum Good Subtree Score)](https://leetcode.cn/problems/maximum-good-subtree-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-good-subtree-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-good-subtree-score/description/) | 源码：[JavaScript](./3575%20Maximum%20Good%20Subtree%20Score.js) · [Go](./3575%20Maximum%20Good%20Subtree%20Score.go) · [Rust](./3575%20Maximum%20Good%20Subtree%20Score.rs)

## 题目描述

<p>给你一个根节点为 0 的无向树，包含 <code>n</code> 个节点，编号从 0 到 <code>n - 1</code>。每个节点 <code>i</code> 都有一个整数值 <code>vals[i]</code>，其父节点为&nbsp;<code>par[i]</code> 。</p>

<p>从一个节点&nbsp;<strong>子树&nbsp;</strong>内选取部分节点，它们的数值组成一个&nbsp;<strong>子集&nbsp;</strong>，如果所选数值的十进制表示中，从 0 到 9 每个数字在所有数的数位最多出现一次，那么我们称它是 <strong>好 </strong>子集。</p>

<p>一个好子集的&nbsp;<strong>分数&nbsp;</strong>是其节点值的总和。</p>

<p>定义一个长度为 <code>n</code> 的数组 <code>maxScore</code>，其中 <code>maxScore[u]</code> 表示以节点 <code>u</code> 为根的子树（包括 <code>u</code> 本身及其所有后代）中，好子集的最大可能值总和。</p>

<p>返回 <code>maxScore</code> 中所有值的总和。</p>

<p>由于答案可能很大，请将其对&nbsp;<code>10<sup>9</sup> + 7</code> <strong>取模</strong>&nbsp;后返回。</p>

<p>数组的&nbsp;<strong>子集&nbsp;</strong>是选取数组中元素得到的集合（可能为空）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">vals = [2,3], par = [-1,0]</span></p>

<p><strong>输出:</strong> <span class="example-io">8</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/1749281526-IiXefp-screenshot-2025-04-29-at-150754.png" style="width: 180px; height: 84px;" /></p>

<ul>
	<li>以节点 0 为根的子树包括节点 <code>{0, 1}</code>。子集 <code>{2, 3}</code> 是<i> </i>好的，因为数字 2 和 3 只出现一次。此子集的分数是 <code>2 + 3 = 5</code>。</li>
	<li>以节点 1 为根的子树只包括节点 <code>{1}</code>。子集 <code>{3}</code> 是<i> </i>好的。此子集的分数是 3。</li>
	<li><code>maxScore</code> 数组为&nbsp;<code>[5, 3]</code>，并且 <code>maxScore</code> 中所有值的总和是 <code>5 + 3 = 8</code>。因此，答案是 8。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">vals = [1,5,2], par = [-1,0,0]</span></p>

<p><strong>输出:</strong> <span class="example-io">15</span></p>

<p><strong>解释:</strong></p>

<p><strong><img alt="" src="./images/1749281526-byGNAL-screenshot-2025-04-29-at-151408.png" style="width: 205px; height: 140px;" /></strong></p>

<ul>
	<li>以节点 0 为根的子树包括节点 <code>{0, 1, 2}</code>。子集 <code>{1, 5, 2}</code> 是<i> </i>好的，因为数字 1、5 和 2 只出现一次。此子集的分数是 <code>1 + 5 + 2 = 8</code>。</li>
	<li>以节点 1 为根的子树只包括节点 <code>{1}</code>。子集 <code>{5}</code> 是<i> </i>好的。此子集的分数是 5。</li>
	<li>以节点 2 为根的子树只包括节点 <code>{2}</code>。子集 <code>{2}</code> 是<i> </i>好的。此子集的分数是 2。</li>
	<li><code>maxScore</code> 数组为&nbsp;<code>[8, 5, 2]</code>，并且 <code>maxScore</code> 中所有值的总和是 <code>8 + 5 + 2 = 15</code>。因此，答案是 15。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">vals = [34,1,2], par = [-1,0,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">42</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/1749281526-aAsfns-screenshot-2025-04-29-at-151747.png" style="height: 80px; width: 256px;" /></p>

<ul>
	<li>以节点 0 为根的子树包括节点 <code>{0, 1, 2}</code>。子集 <code>{34, 1, 2}</code> 是<i> </i>好的，因为数字 3、4、1 和 2 只出现一次。此子集的分数是 <code>34 + 1 + 2 = 37</code>。</li>
	<li>以节点 1 为根的子树包括节点 <code>{1, 2}</code>。子集 <code>{1, 2}</code> 是<i> </i>好的，因为数字 1 和 2 只出现一次。此子集的分数是 <code>1 + 2 = 3</code>。</li>
	<li>以节点 2 为根的子树只包括节点 <code>{2}</code>。子集 <code>{2}</code> 是<i> </i>好的。此子集的分数是 2。</li>
	<li><code>maxScore</code> 数组为&nbsp;<code>[37, 3, 2]</code>，并且 <code>maxScore</code> 中所有值的总和是 <code>37 + 3 + 2 = 42</code>。因此，答案是 42。</li>
</ul>
</div>

<p><strong class="example">示例 4:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">vals = [3,22,5], par = [-1,0,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">18</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>以节点 0 为根的子树包括节点 <code>{0, 1, 2}</code>。子集 <code>{3, 22, 5}</code>&nbsp;不是好子集，因为数字 2 出现两次。子集 <code>{3, 5}</code> 是好子集，此子集的分数是 <code>3 + 5 = 8</code>。</li>
	<li>以节点 1 为根的子树包括节点 <code>{1, 2}</code>。子集 <code>{22, 5}</code> 不是好子集，因为数字 2 出现两次。子集 <code>{5}</code> 是好子集，此子集的分数是 5。</li>
	<li>以节点 2 为根的子树包括 <code>{2}</code>。子集 <code>{5}</code> 是<i> </i>好的。此子集的分数是 5。</li>
	<li><code>maxScore</code> 数组为&nbsp;<code>[8, 5, 5]</code>，并且 <code>maxScore</code> 中所有值的总和是 <code>8 + 5 + 5 = 18</code>。因此，答案是 18。</li>
</ul>

<ul>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == vals.length &lt;= 500</code></li>
	<li><code>1 &lt;= vals[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>par.length == n</code></li>
	<li><code>par[0] == -1</code></li>
	<li>对于&nbsp;<code>[1, n - 1]</code>&nbsp;中的每一个&nbsp;<code>i</code>&nbsp;，都有&nbsp;<code>0 &lt;= par[i] &lt; n</code>&nbsp;。</li>
	<li>输入生成保证父数组 <code>par</code> 表示一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 「好子集」要求选出的值在十进制数位 $0$– $9$ 上无重复，可用 $10$ 位掩码表示。 $n \le 500$，在每个子树内做背包：掩码互不冲突的子女方案与本结点值合并。
>
> 子树间相互独立地取最大得分，答案是各结点 $\textit{maxScore}[u]$ 之和。结点值若自身数位冲突则不能单独入选。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A good subset’s decimal digits $0$– $9$ appear at most once, which is a $10$-bit mask. With $n \le 500$, pack each subtree: merge children’s disjoint-mask scores with the node’s own value.
>
> Subtrees contribute independently to $\textit{maxScore}[u]$; the answer is the sum over $u$. A node whose own digits collide cannot be taken alone.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 vals 与父节点 par"]) --> A["建树并用 10 位掩码表示各节点十进制数位"]
    A --> B["自底向上 DFS 处理每个子树 u"]
    B --> C["初始化当前节点合法掩码及分值映射"]
    C --> D["遍历子树 v 并枚举互不冲突掩码合并"]
    D --> E{"m1 & m2 == 0?"}
    E -->|"是"| F["更新合并后掩码最大得分"]
    E -->|"否"| D
    F --> G["累加每个节点 maxScore[u] 取模"]
    G --> Z(["返回总得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3575 Maximum Good Subtree Score.js](./3575%20Maximum%20Good%20Subtree%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-good-subtree-score/description/
 */

/**
 * @param {number[]} vals
 * @param {number[]} par
 * @return {number}
 */
var goodSubtreeSum = function(vals, par) {
  const MOD = 1000000007;
  const n = vals.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[par[i]].push(i);

  const order = new Int32Array(n);
  let head = 0;
  let tail = 0;
  order[tail++] = 0;
  while (head < tail) {
    const u = order[head++];
    const ch = children[u];
    for (let i = 0; i < ch.length; i++) order[tail++] = ch[i];
  }

  const getMask = (x) => {
    let mask = 0;
    while (x > 0) {
      const d = x % 10;
      const bit = 1 << d;
      if (mask & bit) return -1;
      mask |= bit;
      x = Math.floor(x / 10);
    }
    return mask;
  };

  const dpArr = new Array(n);
  const masksArr = new Array(n);
  let ans = 0;

  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    let dpU = new Int32Array(1024);
    let masksU = [];
    const m = getMask(vals[u]);
    if (m !== -1) {
      dpU[m] = vals[u];
      masksU.push(m);
    }

    const ch = children[u];
    for (let ci = 0; ci < ch.length; ci++) {
      const v = ch[ci];
      const dpV = dpArr[v];
      const masksV = masksArr[v];
      dpArr[v] = null;
      masksArr[v] = null;

      if (masksV.length === 0) continue;
      if (masksU.length === 0) {
        dpU = dpV;
        masksU = masksV;
        continue;
      }

      const next = new Int32Array(dpU);
      for (let i = 0; i < masksV.length; i++) {
        const m2 = masksV[i];
        if (dpV[m2] > next[m2]) next[m2] = dpV[m2];
      }

      if (masksU.length * masksV.length <= 60000) {
        for (let i = 0; i < masksU.length; i++) {
          const m1 = masksU[i];
          const v1 = dpU[m1];
          for (let j = 0; j < masksV.length; j++) {
            const m2 = masksV[j];
            if ((m1 & m2) === 0) {
              const sum = v1 + dpV[m2];
              const comb = m1 | m2;
              if (sum > next[comb]) next[comb] = sum;
            }
          }
        }
      } else {
        for (let i = 0; i < masksU.length; i++) {
          const m1 = masksU[i];
          const v1 = dpU[m1];
          const rem = 1023 ^ m1;
          for (let m2 = rem; m2 > 0; m2 = (m2 - 1) & rem) {
            const v2 = dpV[m2];
            if (v2 > 0) {
              const sum = v1 + v2;
              const comb = m1 | m2;
              if (sum > next[comb]) next[comb] = sum;
            }
          }
        }
      }

      dpU = next;
      masksU = [];
      for (let mask = 1; mask < 1024; mask++) {
        if (dpU[mask] > 0) masksU.push(mask);
      }
    }

    let best = 0;
    for (let i = 0; i < masksU.length; i++) {
      const val = dpU[masksU[i]];
      if (val > best) best = val;
    }
    ans = (ans + best) % MOD;
    dpArr[u] = dpU;
    masksArr[u] = masksU;
  }

  return ans;
};
```

### Go

> 源码：[3575 Maximum Good Subtree Score.go](./3575%20Maximum%20Good%20Subtree%20Score.go)

```go
// @desc see:https://leetcode.com/problems/maximum-good-subtree-score/description/

import (
	"maps"
	"slices"
)
func goodSubtreeSum1(vals, par []int) (ans int) {
	const mod = 1_000_000_007
	const D = 10
	n := len(par)
	g := make([][]int, n)
	for i := 1; i < n; i++ {
		p := par[i]
		g[p] = append(g[p], i)
	}

	var dfs func(int) [1 << D]int
	dfs = func(x int) (f [1 << D]int) {
		// 计算 vals[x] 的数位集合 mask
		mask := 0
		for v := vals[x]; v > 0; v /= D {
			d := v % D
			if mask>>d&1 > 0 { // d 在集合 mask 中
				mask = 0 // 不符合要求
				break
			}
			mask |= 1 << d // 把 d 加到集合 mask 中
		}

		if mask > 0 {
			f[mask] = vals[x]
		}

		// 同一个集合 i 至多选一个，直接取 max
		for _, y := range g[x] {
			fy := dfs(y)
			for i, sum := range fy {
				f[i] = max(f[i], sum)
			}
		}

		for i := range f {
			// 枚举集合 i 的非空真子集
			for sub := i & (i - 1); sub > 0; sub = (sub - 1) & i {
				f[i] = max(f[i], f[sub]+f[i^sub])
			}
		}

		ans += slices.Max(f[:])
		return
	}
	dfs(0)
	return ans % mod
}

func goodSubtreeSumHSon(vals, par []int) (ans int) {
	const mod = 1_000_000_007
	const D = 10
	n := len(par)
	g := make([][]int, n)
	for i := 1; i < n; i++ {
		p := par[i]
		g[p] = append(g[p], i)
	}

	var init func(int) int
	init = func(x int) int {
		if g[x] == nil {
			return 1
		}
		size, hsz, hIdx := 1, 0, 0
		for i, y := range g[x] {
			sz := init(y)
			size += sz
			if sz > hsz {
				hsz, hIdx = sz, i
			}
		}
		// 把重儿子换到最前面
		g[x][0], g[x][hIdx] = g[x][hIdx], g[x][0]
		return size
	}
	init(0)

	type pair struct{ mask, val int }
	var dfs func(int) (map[int]int, []pair)
	dfs = func(x int) (f map[int]int, single []pair) {
		val := vals[x]

		// 计算 val 的数位集合 mask
		mask := 0
		for v := val; v > 0; v /= D {
			d := v % D
			if mask>>d&1 > 0 {
				mask = 0
				break
			}
			mask |= 1 << d
		}

		if g[x] == nil { // x 是叶子
			f = map[int]int{}
			if mask > 0 {
				ans += val
				f[mask] = val
				single = append(single, pair{mask, val})
			}
			return
		}

		f, single = dfs(g[x][0]) // 优先遍历重儿子
		update := func(msk, v int) {
			if v <= f[msk] {
				return
			}
			nf := maps.Clone(f)
			nf[msk] = v
			for msk2, s2 := range f {
				if msk&msk2 == 0 {
					nf[msk|msk2] = max(nf[msk|msk2], v+s2)
				}
			}
			f = nf
		}

		for _, y := range g[x][1:] {
			_, singleY := dfs(y)
			single = append(single, singleY...)
			// 把子树 y 中的 mask 和 val 一个一个地加到 f 中
			for _, p := range singleY {
				update(p.mask, p.val)
			}
		}

		if mask > 0 {
			update(mask, val)
			single = append(single, pair{mask, val})
		}

		mx := 0
		for _, s := range f {
			mx = max(mx, s)
		}
		ans += mx

		return
	}
	dfs(0)
	return ans % mod
}

func goodSubtreeSum(vals, par []int) (ans int) {
	const mod = 1_000_000_007
	const D = 10
	n := len(par)
	g := make([][]int, n)
	for i := 1; i < n; i++ {
		p := par[i]
		g[p] = append(g[p], i)
	}

	type pair struct{ mask, val int }
	var dfs func(int) (map[int]int, []pair)
	dfs = func(x int) (f map[int]int, single []pair) {
		f = map[int]int{}

		// 计算 val 的数位集合 mask
		val := vals[x]
		mask := 0
		for v := val; v > 0; v /= D {
			d := v % D
			if mask>>d&1 > 0 {
				mask = 0
				break
			}
			mask |= 1 << d
		}

		if mask > 0 {
			f[mask] = val
			single = append(single, pair{mask, val})
		}

		for _, y := range g[x] {
			fy, singleY := dfs(y)

			// 启发式合并
			if len(singleY) > len(single) {
				single, singleY = singleY, single
				f, fy = fy, f
			}
			
			single = append(single, singleY...)
			
			// 把子树 y 中的 mask 和 val 一个一个地加到 f 中
			for _, p := range singleY {
				msk, v := p.mask, p.val
				if v <= f[msk] {
					continue
				}
				nf := maps.Clone(f)
				nf[msk] = v
				for msk2, s2 := range f {
					if msk&msk2 == 0 {
						nf[msk|msk2] = max(nf[msk|msk2], v+s2)
					}
				}
				f = nf
			}
		}

		mx := 0
		for _, s := range f {
			mx = max(mx, s)
		}
		ans += mx

		return
	}
	dfs(0)
	return ans % mod
}
```

### Rust

> 源码：[3575 Maximum Good Subtree Score.rs](./3575%20Maximum%20Good%20Subtree%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-good-subtree-score/description/

impl Solution {
    pub fn good_subtree_sum(vals: Vec<i32>, par: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        const STATES: usize = 1 << 10;
        let n = par.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[par[i] as usize].push(i);
        }

        let mut ans = 0i64;
        fn dfs(x: usize, g: &[Vec<usize>], vals: &[i32], ans: &mut i64) -> Vec<i64> {
            let mut f = vec![0i64; STATES];
            let mut mask = 0usize;
            let mut v = vals[x];
            while v > 0 {
                let d = (v % 10) as usize;
                if ((mask >> d) & 1) != 0 {
                    mask = 0;
                    break;
                }
                mask |= 1 << d;
                v /= 10;
            }
            if mask > 0 {
                f[mask] = vals[x] as i64;
            }

            for &y in &g[x] {
                let fy = dfs(y, g, vals, ans);
                for i in 0..STATES {
                    if fy[i] > f[i] {
                        f[i] = fy[i];
                    }
                }
            }

            for i in 1..STATES {
                let mut sub = i & (i - 1);
                while sub > 0 {
                    let cand = f[sub] + f[i ^ sub];
                    if cand > f[i] {
                        f[i] = cand;
                    }
                    sub = (sub - 1) & i;
                }
            }

            let mx = f.iter().copied().max().unwrap_or(0);
            *ans = (*ans + mx) % MOD;
            f
        }

        dfs(0, &g, &vals, &mut ans);
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3575](https://leetcode.cn/problems/maximum-good-subtree-score/description/) · [LeetCode #3575](https://leetcode.com/problems/maximum-good-subtree-score/description/)。
