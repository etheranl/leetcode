# [3939. 统计有根树中不相邻子集的数目 (Count Non Adjacent Subsets in a Rooted Tree)](https://leetcode.cn/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/) | 源码：[JavaScript](./3939%20Count%20Non%20Adjacent%20Subsets%20in%20a%20Rooted%20Tree.js) · [Go](./3939%20Count%20Non%20Adjacent%20Subsets%20in%20a%20Rooted%20Tree.go) · [Rust](./3939%20Count%20Non%20Adjacent%20Subsets%20in%20a%20Rooted%20Tree.rs)

## 题目描述

<p data-end="186" data-start="43">给你一棵有 <code data-end="79" data-start="76">n</code> 个节点的有根树，节点编号从 0 到 <code data-end="113" data-start="106">n - 1</code> ，由一个长度为 <code data-end="178" data-start="175">n</code> 的整数数组 <code data-end="164" data-start="156">parent</code> 表示，其中：</p>

<ul>
	<li data-end="227" data-start="190"><code data-end="206" data-start="190">parent[0] = -1</code> （节点 0 是根节点）。</li>
	<li data-end="311" data-start="230">对于每个 <code data-end="250" data-start="239">1 &lt;= i &lt; n</code> ，<code data-end="263" data-start="252">parent[i]</code> 是节点 <code data-end="289" data-start="286">i</code> 的父节点（<code data-end="310" data-start="291">0 &lt;= parent[i] &lt; i</code>）。</li>
</ul>

<p data-end="439" data-start="313">另外给你一个长度为 <code data-end="377" data-start="374">n</code> 的整数数组 <code>nums</code> ，其中 <code>nums[i]</code> 是节点 <code data-end="418" data-start="415">i</code> 的值，以及一个整数 <code data-end="438" data-start="435">k</code>。</p>

<p data-end="488" data-start="441">如果节点的一个非空子集满足以下条件，则称为 <strong>有效</strong> 子集：</p>

<ul>
	<li data-end="555" data-start="491">所选节点的值之 <strong>和</strong> 可以被 <code data-end="554" data-start="551">k</code> <strong>整除</strong> 。</li>
	<li data-end="669" data-start="558">所选节点中没有 <strong>两</strong> 个节点在树中是 <strong>相邻</strong> 的（即没有节点及其直接父节点同时包含在子集中）。</li>
</ul>

<p data-end="721" data-start="671">返回有效子集的数量对 <code>10<sup>9</sup> + 7</code> 取余的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">parent = [-1,0,1], nums = [1,2,3], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/image1.png" style="width: 230px; height: 75px;" /></strong></p>

<p>唯一有效的子集是 <code>{2}</code> 。它包含值为 3 的节点 2，可以被 3 整除。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">parent = [-1,0,0,0], nums = [2,1,2,1], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/image2.png" style="width: 250px; height: 180px;" /></strong></p>

<p>有效的子集有：</p>

<ul>
	<li><code>{1, 2}</code>：节点 1 和 2 都是节点 0 的子节点，且彼此不直接相连。它们的值之和为 <code>1 + 2 = 3</code> ，可以被 3 整除。</li>
	<li><code>{2, 3}</code>：节点 2 和 3 也不相邻。它们的值之和为 <code>2 + 1 = 3</code> ，可以被 3 整除。</li>
</ul>

<p>没有其他子集同时满足两个条件。因此，答案是 2 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="57" data-start="20"><code data-end="55" data-start="20">n == parent.length == nums.length</code></li>
	<li data-end="78" data-start="60"><code data-end="76" data-start="60">1 &lt;= n &lt;= 1000</code></li>
	<li data-end="100" data-start="81"><code data-end="98" data-start="81">parent[0] == -1</code></li>
	<li data-end="147" data-start="103">对于所有的 <code data-end="123" data-start="111">1 &lt;= i &lt; n</code>：
	<ul>
		<li data-end="147" data-start="103"><code data-end="145" data-start="125">0 &lt;= parent[i] &lt; i</code></li>
	</ul>
	</li>
	<li data-end="174" data-start="150"><code data-end="172" data-start="150">1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li data-end="195" data-start="177"><code data-end="193" data-start="177">1 &lt;= k &lt;= 100</code>​​​​​​​<code data-end="193" data-start="177">​​​​​​​</code></li>
	<li data-end="195" data-start="177"><code data-end="206" data-start="198">parent</code> 表示一棵有效的有根树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n\le 1000$，子集指数枚举不可行。独立集（父子不同时选）上对 $k$ 取模的计数是树上背包：每个子树维护「选/不选根」且权和模 $k$ 的方案数。
>
> 合并子树时做卷积，注意不选根则子树可任选其合法状态，选根则每个孩子必须走「不选该孩子」的状态。对 $10^9+7$ 取模。
>
> 仓库中该题尚无实现代码，思考止于「树上独立集的模 $k$ 背包」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 1000$, so listing subsets is impossible. Counting independent sets (no parent-child pair) by residue modulo $k$ is a tree knapsack: each subtree stores ways to take or skip its root with a given sum modulo $k$.
>
> Children are merged by convolution. Skipping the root lets every child use any legal state; taking the root forces every child into its “skip that child” state. Reduce modulo $10^9+7$.
>
> This directory has no implemented solution yet; the walkthrough stops at that tree knapsack.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有根树 parent、权值 nums 与 k"]) --> A["构建有根树邻接表并执行后序 DFS"]
    A --> B["状态 dp[u][0/1][r] 记选或不选 u 且和模 k 余 r"]
    B --> C["合并子树时若不选 u 则子树可选可不选并做卷积"]
    C --> D["若选 u 则子树只能取不选状态并累加 nums[u]"]
    D --> E["答案累加模 10^9+7"]
    E --> Z(["返回根节点合法非空独立集方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3939 Count Non Adjacent Subsets in a Rooted Tree.js](./3939%20Count%20Non%20Adjacent%20Subsets%20in%20a%20Rooted%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/
 */

/**
 * @param {number[]} parent
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countValidSubsets = function(parent, nums, k) {
  const MOD = 1000000007;
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (let v = 1; v < n; v++) {
    adj[parent[v]].push(v);
  }

  const merge = (a, b) => {
    const res = new Int32Array(k);
    for (let i = 0; i < k; i++) {
      const ai = a[i];
      if (ai === 0) continue;
      const aHi = ai >>> 15;
      const aLo = ai & 32767;
      for (let j = 0; j < k; j++) {
        const bj = b[j];
        if (bj === 0) continue;
        let t = i + j;
        if (t >= k) t -= k;
        res[t] = (res[t] + ((aHi * bj) % MOD) * 32768 + aLo * bj) % MOD;
      }
    }
    return res;
  };

  const dp0 = new Array(n);
  const dp1 = new Array(n);
  const sumChild = new Int32Array(k);

  for (let u = n - 1; u >= 0; u--) {
    let cur0 = new Int32Array(k);
    let cur1 = new Int32Array(k);
    cur0[0] = 1;
    cur1[nums[u] % k] = 1;
    const children = adj[u];
    for (let idx = 0; idx < children.length; idx++) {
      const v = children[idx];
      const c0 = dp0[v], c1 = dp1[v];
      for (let r = 0; r < k; r++) {
        let s = c0[r] + c1[r];
        if (s >= MOD) s -= MOD;
        sumChild[r] = s;
      }
      cur0 = merge(cur0, sumChild);
      cur1 = merge(cur1, c0);
      dp0[v] = null;
      dp1[v] = null;
    }
    dp0[u] = cur0;
    dp1[u] = cur1;
  }

  return (dp0[0][0] + dp1[0][0] - 1 + MOD) % MOD;
};
```

### Go

> 源码：[3939 Count Non Adjacent Subsets in a Rooted Tree.go](./3939%20Count%20Non%20Adjacent%20Subsets%20in%20a%20Rooted%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/

func countValidSubsets(parent []int, nums []int, k int) int {
	const mod = 1_000_000_007
	n := len(parent)
	g := make([][]int, n)
	for i := 1; i < n; i++ {
		p := parent[i]
		g[p] = append(g[p], i)
	}

	var dfs func(int) ([]int, []int)
	dfs = func(x int) ([]int, []int) {
		f0 := make([]int, k) // f0[i] 表示不选 x 时，子树 x 的子集点权和模 k 为 i 的方案数
		f1 := make([]int, k) // f1[i] 表示选 x 时，子树 x 的子集点权和模 k 为 i 的方案数
		f0[0] = 1
		f1[nums[x]%k] = 1

		for _, y := range g[x] {
			fy0, fy1 := dfs(y)

			// 不选 x，那么 y 可选可不选
			nf0 := make([]int, k)
			for i := range k { // 枚举从子树 y 中选出的点权和模 k 为 i
				v := fy0[i] + fy1[i]
				if v == 0 { // 优化
					continue
				}
				for j, w := range f0 { // 枚举从之前的子树中选出的点权和模 k 为 j
					s := (i + j) % k
					nf0[s] = (nf0[s] + v*w) % mod
				}
			}

			// 选 x，那么 y 不能选
			nf1 := make([]int, k)
			for i, v := range fy0 { // 枚举从子树 y 中选出的点权和模 k 为 i
				if v == 0 { // 优化
					continue
				}
				for j, w := range f1 { // 枚举从 x 以及之前的子树中选出的点权和模 k 为 j
					s := (i + j) % k
					nf1[s] = (nf1[s] + v*w) % mod
				}
			}
			f0, f1 = nf0, nf1
		}

		return f0, f1
	}

	f0, f1 := dfs(0)
	// 恰好被 k 整除即模 k 为 0，注意减去空集的方案数 1
	return (f0[0] + f1[0] - 1 + mod) % mod
}
```

### Rust

> 源码：[3939 Count Non Adjacent Subsets in a Rooted Tree.rs](./3939%20Count%20Non%20Adjacent%20Subsets%20in%20a%20Rooted%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/

impl Solution {
    pub fn count_valid_subsets(parent: Vec<i32>, nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = parent.len();
        let k_us = k as usize;
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[parent[i] as usize].push(i);
        }

        fn dfs(x: usize, g: &[Vec<usize>], nums: &[i32], k: usize) -> (Vec<i64>, Vec<i64>) {
            let mut f0 = vec![0i64; k];
            let mut f1 = vec![0i64; k];
            f0[0] = 1;
            f1[(nums[x] as usize) % k] = 1;

            for &y in &g[x] {
                let (fy0, fy1) = dfs(y, g, nums, k);

                let mut nf0 = vec![0i64; k];
                for i in 0..k {
                    let v = (fy0[i] + fy1[i]) % MOD;
                    if v == 0 {
                        continue;
                    }
                    for j in 0..k {
                        let s = (i + j) % k;
                        nf0[s] = (nf0[s] + v * f0[j]) % MOD;
                    }
                }

                let mut nf1 = vec![0i64; k];
                for i in 0..k {
                    let v = fy0[i];
                    if v == 0 {
                        continue;
                    }
                    for j in 0..k {
                        let s = (i + j) % k;
                        nf1[s] = (nf1[s] + v * f1[j]) % MOD;
                    }
                }

                f0 = nf0;
                f1 = nf1;
            }

            (f0, f1)
        }

        let (f0, f1) = dfs(0, &g, &nums, k_us);
        ((f0[0] + f1[0] - 1 + MOD) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3939](https://leetcode.cn/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/) · [LeetCode #3939](https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/)。
