# [851. 喧闹和富有 (Loud and Rich)](https://leetcode.cn/problems/loud-and-rich/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`拓扑排序`、`数组`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/loud-and-rich/description/) · [LeetCode 英文题面](https://leetcode.com/problems/loud-and-rich/description/) | 源码：[JavaScript](./851%20Loud%20and%20Rich.js) · [Go](./851%20Loud%20and%20Rich.go) · [Rust](./851%20Loud%20and%20Rich.rs)

## 题目描述

<p>有一组 <code>n</code> 个人作为实验对象，从 <code>0</code> 到 <code>n - 1</code> 编号，其中每个人都有不同数目的钱，以及不同程度的安静值（quietness）。为了方便起见，我们将编号为&nbsp;<code>x</code>&nbsp;的人简称为 "person&nbsp;<code>x</code>&nbsp;"。</p>

<p>给你一个数组 <code>richer</code> ，其中 <code>richer[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示 person&nbsp;<code>a<sub>i</sub></code>&nbsp;比 person&nbsp;<code>b<sub>i</sub></code>&nbsp;更有钱。另给你一个整数数组 <code>quiet</code> ，其中&nbsp;<code>quiet[i]</code> 是 person <code>i</code> 的安静值。<code>richer</code> 中所给出的数据 <strong>逻辑自洽</strong>（也就是说，在 person <code>x</code> 比 person <code>y</code> 更有钱的同时，不会出现 person <code>y</code> 比 person <code>x</code> 更有钱的情况 ）。</p>

<p>现在，返回一个整数数组 <code>answer</code> 作为答案，其中&nbsp;<code>answer[x] = y</code>&nbsp;的前提是，在所有拥有的钱肯定不少于&nbsp;person&nbsp;<code>x</code>&nbsp;的人中，person&nbsp;<code>y</code>&nbsp;是最不安静的人（也就是安静值&nbsp;<code>quiet[y]</code>&nbsp;最小的人）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>richer = [[1,0],[2,1],[3,1],[3,7],[4,3],[5,3],[6,3]], quiet = [3,2,5,4,6,1,7,0]
<strong>输出：</strong>[5,5,2,5,4,5,6,7]
<strong>解释： </strong>
answer[0] = 5，
person 5 比 person 3 有更多的钱，person 3 比 person 1 有更多的钱，person 1 比 person 0 有更多的钱。
唯一较为安静（有较低的安静值 quiet[x]）的人是 person 7，
但是目前还不清楚他是否比 person 0 更有钱。
answer[7] = 7，
在所有拥有的钱肯定不少于 person 7 的人中（这可能包括 person 3，4，5，6 以及 7），
最安静（有较低安静值 quiet[x]）的人是 person 7。
其他的答案也可以用类似的推理来解释。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>richer = [], quiet = [0]
<strong>输出：</strong>[0]
</pre>

&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == quiet.length</code></li>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>0 &lt;= quiet[i] &lt; n</code></li>
	<li><code>quiet</code> 的所有值 <strong>互不相同</strong></li>
	<li><code>0 &lt;= richer.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i </sub>!= b<sub>i</sub></code></li>
	<li><code>richer</code> 中的所有数对 <strong>互不相同</strong></li>
	<li>对<strong> </strong><code>richer</code> 的观察在逻辑上是一致的</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 在「更富有」构成的 DAG 上，每人要找自己及所有更富者中最安静的人。 $n\le 500$，对每个人做一次搜索会重复走同一子图。
>
> 建从穷人指向富人的边，记忆化 DFS：答案先取自己，再与所有更富邻居的答案比安静值。每个点只算一次，再按编号输出。

我们先用邻接表 $g$ 存储 $\textit{richer}$ 数组中的信息，其中 $g[i]$ 表示所有比 $i$ 更有钱的人的集合。

然后对于每个人 $i$，我们用 DFS 遍历所有比 $i$ 更有钱的人，找到其中安静值最小的人，即为答案。

时间复杂度 $O(m + n)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为 $\textit{richer}$ 数组和 $\textit{quiet}$ 数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> On the DAG of “richer than”, each person wants the quietest among themselves and all richer people. $n\le 500$, so a fresh search per person retraces the same subgraphs.
>
> Point edges from poorer to richer and memoize DFS: start with oneself, then take the quieter answer among richer neighbors. Each node is computed once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 richer 与 quiet，建边 b → a"]) --> A["初始化记忆化数组 ans 为 -1"]
    A --> B["对未计算节点 i 调用 dfs(i)"]
    B --> C["先设 ans[i] = i，遍历更富邻接点 j"]
    C --> D["递归求得 y = dfs(j)"]
    D --> E{"quiet[y] 小于 quiet[ans[i]]?"}
    E -->|"是"| F["更新 ans[i] = y"]
    E -->|"否"| C
    F --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[851 Loud and Rich.js](./851%20Loud%20and%20Rich.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/loud-and-rich/description/
 */

/**
 * @param {number[][]} richer
 * @param {number[]} quiet
 * @return {number[]}
 */
function loudAndRich(richer, quiet) {
    const n = quiet.length;
    const g = new Array(n).fill(0).map(()=>[]);
    for (const [a, b] of richer){
        g[b].push(a);
    }
    const ans = new Array(n).fill(-1);
    const dfs = (i)=>{
        if (ans[i] != -1) {
            return ans;
        }
        ans[i] = i;
        for (const j of g[i]){
            dfs(j);
            if (quiet[ans[j]] < quiet[ans[i]]) {
                ans[i] = ans[j];
            }
        }
    };
    for(let i = 0; i < n; ++i){
        dfs(i);
    }
    return ans;
}
```

### Go

> 源码：[851 Loud and Rich.go](./851%20Loud%20and%20Rich.go)

```go
// @desc see:https://leetcode.com/problems/loud-and-rich/description/

func loudAndRich(richer [][]int, quiet []int) []int {
	n := len(quiet)
	g := make([][]int, n)
	ans := make([]int, n)
	for i := range g {
		ans[i] = -1
	}
	for _, r := range richer {
		a, b := r[0], r[1]
		g[b] = append(g[b], a)
	}
	var dfs func(int)
	dfs = func(i int) {
		if ans[i] != -1 {
			return
		}
		ans[i] = i
		for _, j := range g[i] {
			dfs(j)
			if quiet[ans[j]] < quiet[ans[i]] {
				ans[i] = ans[j]
			}
		}
	}
	for i := range ans {
		dfs(i)
	}
	return ans
}
```

### Rust

> 源码：[851 Loud and Rich.rs](./851%20Loud%20and%20Rich.rs)

```rust
// @desc see:https://leetcode.com/problems/loud-and-rich/description/

impl Solution {
    fn dfs(graph: &[Vec<usize>], quiet: &[i32], node: usize, loudest: &mut [i32]) -> usize {
        let mut result = loudest[node] as _;

        if result == usize::MAX {
            result = node;

            for &next in &graph[node] {
                let next_result = Self::dfs(graph, quiet, next, loudest);

                if quiet[next_result] < quiet[result] {
                    result = next_result;
                }
            }

            loudest[node] = result as _;
        }

        result
    }

    pub fn loud_and_rich(richer: Vec<Vec<i32>>, quiet: Vec<i32>) -> Vec<i32> {
        let n = quiet.len();
        let mut graph = vec![Vec::new(); n];

        for edge in &richer {
            let [rich, poor] = edge.as_slice().try_into().unwrap();

            graph[poor as usize].push(rich as usize);
        }

        let mut result = vec![-1; n];

        for node in 0..n {
            Self::dfs(&graph, &quiet, node, &mut result);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #851](https://leetcode.cn/problems/loud-and-rich/description/) · [LeetCode #851](https://leetcode.com/problems/loud-and-rich/description/)。
