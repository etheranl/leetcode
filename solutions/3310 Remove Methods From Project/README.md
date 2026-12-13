# [3310. 移除可疑的方法 (Remove Methods From Project)](https://leetcode.cn/problems/remove-methods-from-project/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-methods-from-project/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-methods-from-project/description/) | 源码：[JavaScript](./3310%20Remove%20Methods%20From%20Project.js) · [Go](./3310%20Remove%20Methods%20From%20Project.go) · [Rust](./3310%20Remove%20Methods%20From%20Project.rs)

## 题目描述

<p>你正在维护一个项目，该项目有 <code>n</code> 个方法，编号从 <code>0</code> 到 <code>n - 1</code>。</p>

<p>给你两个整数 <code>n</code> 和 <code>k</code>，以及一个二维整数数组 <code>invocations</code>，其中 <code>invocations[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示方法 <code>a<sub>i</sub></code> 调用了方法 <code>b<sub>i</sub></code>。</p>

<p>已知如果方法 <code>k</code> 存在一个已知的 bug。那么方法 <code>k</code> 以及它直接或间接调用的任何方法都被视为<strong> </strong><strong>可疑方法</strong> ，我们需要从项目中移除这些方法。</p>

<p><span class="text-only" data-eleid="13" style="white-space: pre;">只有当一组方法没有被这组之外的任何方法调用时，这组方法才能被移除。</span></p>

<p>返回一个数组，包含移除所有<strong> </strong><strong>可疑方法</strong> 后剩下的所有方法。你可以以任意顺序返回答案。如果无法移除<strong> 所有 </strong>可疑方法，则<strong> 不 </strong>移除任何方法。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 4, k = 1, invocations = [[1,2],[0,1],[3,2]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[0,1,2,3]</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/graph-2.png" style="width: 200px; height: 200px;" /></p>

<p>方法 2 和方法 1 是可疑方法，但它们分别直接被方法 3 和方法 0 调用。由于方法 3 和方法 0 不是可疑方法，我们无法移除任何方法，故返回所有方法。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 5, k = 0, invocations = [[1,2],[0,2],[0,1],[3,4]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[3,4]</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/graph-3.png" style="width: 200px; height: 200px;" /></p>

<p>方法 0、方法 1 和方法 2 是可疑方法，且没有被任何其他方法直接调用。我们可以移除它们。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3, k = 2, invocations = [[1,2],[0,1],[2,0]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[]</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/graph.png" style="width: 200px; height: 200px;" /></p>

<p>所有方法都是可疑方法。我们可以移除它们。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= n - 1</code></li>
	<li><code>0 &lt;= invocations.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>invocations[i] == [a<sub>i</sub>, b<sub>i</sub>]</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>invocations[i] != invocations[j]</code></li>
</ul>

## 解题思路（中文）

### 方法一：两次 DFS

> **思考**
>
> 从 $k$ 沿调用边可达的方法是可疑的，但不能删除仍被干净方法调用的节点，否则会误伤整块可达代码。图规模允许线性遍历。
>
> 第一次沿有向边从 $k$ 标记可疑闭包。第二次从所有尚未标记的点出发，沿无向边把被干净方法触及的节点撤销标记。
>
> 两次遍历后仍保持可疑的方法才真正删除，其余下标即为答案。

我们可以先从 $k$ 出发，找到所有可疑方法，用数组 $\textit{suspicious}$ 记录。然后再从 $0$ 到 $n-1$ 遍历，从所有不可疑方法出发，将所有可达的方法标记为不可疑方法。最后返回所有不可疑方法。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别表示方法数量和调用关系数量。

## Solution Explanation (English)

### Solution 1: Two DFS

> **Thinking**
>
> Methods reachable from $k$ along call edges are suspicious, yet we must not remove a node that a clean method still invokes. The graph is large enough that only linear traversals are acceptable.
>
> The first DFS marks the directed closure of $k$. The second starts from every unmarked node and, along undirected edges, clears any node that a clean method can reach.
>
> Only nodes that remain marked after both passes are removed; the rest form the answer.

We can start from $k$ and find all suspicious methods, recording them in the array $\textit{suspicious}$. Then, we traverse from $0$ to $n-1$, starting from all non-suspicious methods, and mark all reachable methods as non-suspicious. Finally, we return all non-suspicious methods.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ represent the number of methods and the number of call relationships, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, k 与调用边 invocations"]) --> A["建有向邻接表 f 与无向邻接表 g"]
    A --> B["从 k 出发沿 f 做 DFS 标记所有可达点为可疑"]
    B --> C["遍历 0..n-1 中所有未被标记的干净方法"]
    C --> D["从干净方法沿无向边 g 做 DFS 撤销可达点可疑标记"]
    D --> E["收集最终未被标记为可疑的节点下标"]
    E --> Z(["返回剩余方法列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3310 Remove Methods From Project.js](./3310%20Remove%20Methods%20From%20Project.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-methods-from-project/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} invocations
 * @return {number[]}
 */
function remainingMethods(n, k, invocations) {
    const suspicious = Array(n).fill(false);
    const vis = Array(n).fill(false);
    const f = Array.from({
        length: n
    }, ()=>[]);
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of invocations){
        f[a].push(b);
        f[b].push(a);
        g[a].push(b);
    }
    const dfs = (i)=>{
        suspicious[i] = true;
        for (const j of g[i]){
            if (!suspicious[j]) {
                dfs(j);
            }
        }
    };
    dfs(k);
    const dfs2 = (i)=>{
        vis[i] = true;
        for (const j of f[i]){
            if (!vis[j]) {
                suspicious[j] = false;
                dfs2(j);
            }
        }
    };
    for(let i = 0; i < n; i++){
        if (!suspicious[i] && !vis[i]) {
            dfs2(i);
        }
    }
    return Array.from({
        length: n
    }, (_, i)=>i).filter((i)=>!suspicious[i]);
}
```

### Go

> 源码：[3310 Remove Methods From Project.go](./3310%20Remove%20Methods%20From%20Project.go)

```go
// @desc see:https://leetcode.com/problems/remove-methods-from-project/description/

func remainingMethods(n int, k int, invocations [][]int) []int {
	suspicious := make([]bool, n)
	vis := make([]bool, n)
	f := make([][]int, n)
	g := make([][]int, n)

	for _, e := range invocations {
		a, b := e[0], e[1]
		f[a] = append(f[a], b)
		f[b] = append(f[b], a)
		g[a] = append(g[a], b)
	}

	var dfs func(int)
	dfs = func(i int) {
		suspicious[i] = true
		for _, j := range g[i] {
			if !suspicious[j] {
				dfs(j)
			}
		}
	}

	dfs(k)

	var dfs2 func(int)
	dfs2 = func(i int) {
		vis[i] = true
		for _, j := range f[i] {
			if !vis[j] {
				suspicious[j] = false
				dfs2(j)
			}
		}
	}

	for i := 0; i < n; i++ {
		if !suspicious[i] && !vis[i] {
			dfs2(i)
		}
	}

	var ans []int
	for i := 0; i < n; i++ {
		if !suspicious[i] {
			ans = append(ans, i)
		}
	}

	return ans
}
```

### Rust

> 源码：[3310 Remove Methods From Project.rs](./3310%20Remove%20Methods%20From%20Project.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-methods-from-project/description/

impl Solution {
    pub fn remaining_methods(n: i32, k: i32, invocations: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let k = k as usize;
        let mut f = vec![Vec::new(); n];
        let mut g = vec![Vec::new(); n];

        for e in invocations {
            let (a, b) = (e[0] as usize, e[1] as usize);
            f[a].push(b);
            f[b].push(a);
            g[a].push(b);
        }

        let mut suspicious = vec![false; n];
        let mut stack = vec![k];
        suspicious[k] = true;
        while let Some(u) = stack.pop() {
            for &v in &g[u] {
                if !suspicious[v] {
                    suspicious[v] = true;
                    stack.push(v);
                }
            }
        }

        let mut vis = vec![false; n];
        for i in 0..n {
            if !suspicious[i] && !vis[i] {
                vis[i] = true;
                stack.push(i);
                while let Some(u) = stack.pop() {
                    for &v in &f[u] {
                        if !vis[v] {
                            vis[v] = true;
                            suspicious[v] = false;
                            stack.push(v);
                        }
                    }
                }
            }
        }

        (0..n)
            .filter(|&i| !suspicious[i])
            .map(|i| i as i32)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3310](https://leetcode.cn/problems/remove-methods-from-project/description/) · [LeetCode #3310](https://leetcode.com/problems/remove-methods-from-project/description/)。
