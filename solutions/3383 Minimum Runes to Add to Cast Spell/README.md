# [3383. 施法所需最低符文数量 (Minimum Runes to Add to Cast Spell) 🔒](https://leetcode.cn/problems/minimum-runes-to-add-to-cast-spell/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-runes-to-add-to-cast-spell/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/) | 源码：[JavaScript](./3383%20Minimum%20Runes%20to%20Add%20to%20Cast%20Spell.js) · [Go](./3383%20Minimum%20Runes%20to%20Add%20to%20Cast%20Spell.go) · [Rust](./3383%20Minimum%20Runes%20to%20Add%20to%20Cast%20Spell.rs)

## 题目描述

<p>Alice 刚刚从巫师学校毕业，并且希望施展一个魔法咒语来庆祝。魔法咒语包含某些需要集中魔力的焦点，其中一些焦点含有作为咒语能量源的魔法水晶。焦点可以通过 <strong>有向符文</strong>&nbsp;进行连接，这些符文将魔力流从一个焦点传输到另一个焦点。</p>

<p>给定一个整数&nbsp;<code>n</code>&nbsp;表示焦点的数量，以及一个整数数组&nbsp;<code>crystals</code>，其中&nbsp;<code>crystals[i]</code>&nbsp;表示有魔法水晶的焦点。同时给定两个整数数组&nbsp;<code>flowFrom</code> 和&nbsp;<code>flowTo</code>，表示存在的 <strong>有向符文</strong>。第&nbsp;<code>i<sup>th</sup></code>&nbsp;个符文允许魔力流从焦点&nbsp;<code>flowFrom[i]</code>&nbsp;传输到焦点&nbsp;<code>flowTo[i]</code>。</p>

<p>你需要找到 Alice 必须添加到她的咒语中的定向符文数量，使得每个焦点要么：</p>

<ul>
	<li><strong>包含</strong>&nbsp;一个魔法水晶。</li>
	<li>从其它焦点&nbsp;<strong>接收</strong>&nbsp;魔力流。</li>
</ul>

<p>返回她所需要添加的 <strong>最少</strong>&nbsp;有向符文数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 6, crystals = [0], flowFrom = [0,1,2,3], flowTo = [1,2,3,0]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/runesexample0.png" style="width: 250px; height: 252px;" /></p>

<p>添加两个有向符文：</p>

<ul>
	<li>从焦点 0 到焦点 4。</li>
	<li>从焦点 0 到焦点 5。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 7, crystals = [3,5], flowFrom = [0,1,2,3,5], flowTo = [1,2,0,4,6]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/runesexample1.png" style="width: 250px; height: 250px;" /></p>

<p>添加从焦点 4 到焦点 2 的有向符文。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= crystals.length &lt;= n</code></li>
	<li><code>0 &lt;= crystals[i] &lt;= n - 1</code></li>
	<li><code>1 &lt;= flowFrom.length == flowTo.length &lt;= min(2 * 10<sup>5</sup>, (n * (n - 1)) / 2)</code></li>
	<li><code>0 &lt;= flowFrom[i], flowTo[i] &lt;= n - 1</code></li>
	<li><code>flowFrom[i] != flowTo[i]</code></li>
	<li>所有的有向符文 <strong>互不相同</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 有向图中晶体已点亮其可达点，问最少再加几条从「已亮」出发的边，使全图可达。 $n \le 10^5$，先把已亮闭包 BFS 掉。
>
> 剩余点按 DFS 完成序倒序处理，相当于在缩点后的 DAG 上从汇点往回看源。
>
> 每个尚未被照亮的完成序节点需要一条新符文，再 BFS 扩大闭包。这样每条新边都连接一个尚未覆盖的弱连通源。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Crystals already light their reachable set. We want the fewest extra runes from a lit node that light the whole digraph. With $n \le 10^5$ we first BFS the lit closure.
>
> The remaining nodes are processed in reverse DFS finishing order, i.e. sources of the residual DAG first.
>
> Each still-dark node in that order needs one new rune; a BFS then extends the closure. Every added edge therefore covers a new residual source.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n、晶体 crystals 与有向边"]) --> A["从所有晶体出发 BFS 标记初始可达点"]
    A --> B["对其余未访问点做 DFS 记录逆后续表"]
    B --> C["按完成序逆序枚举每个点 u"]
    C --> D{"u 尚未被标记可达?"}
    D -->|"是"| E["新增 1 枚符文并从 u 启动 BFS 扩展闭包"]
    D -->|"否"| C
    E --> Z(["返回最少新增符文数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3383 Minimum Runes to Add to Cast Spell.js](./3383%20Minimum%20Runes%20to%20Add%20to%20Cast%20Spell.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/
 */

function minRunesToAdd(n, crystals, flowFrom, flowTo) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 0; i < flowFrom.length; i++){
        const a = flowFrom[i], b = flowTo[i];
        g[a].push(b);
    }
    const vis = Array(n).fill(0);
    for (const x of crystals){
        vis[x] = 1;
    }
    const bfs = (q)=>{
        while(q.length > 0){
            const a = q.shift();
            for (const b of g[a]){
                if (vis[b] === 1) continue;
                vis[b] = 1;
                q.push(b);
            }
        }
    };
    const seq = [];
    const dfs = (a)=>{
        vis[a] = 2;
        for (const b of g[a]){
            if (vis[b] > 0) continue;
            dfs(b);
        }
        seq.push(a);
    };
    bfs(crystals);
    for(let i = 0; i < n; i++){
        if (vis[i] === 0) {
            dfs(i);
        }
    }
    seq.reverse();
    let ans = 0;
    for (const i of seq){
        if (vis[i] === 2) {
            bfs([
                i
            ]);
            vis[i] = 1;
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3383 Minimum Runes to Add to Cast Spell.go](./3383%20Minimum%20Runes%20to%20Add%20to%20Cast%20Spell.go)

```go
// @desc see:https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/

func minRunesToAdd(n int, crystals []int, flowFrom []int, flowTo []int) (ans int) {
	g := make([][]int, n)
	for i := 0; i < len(flowFrom); i++ {
		a, b := flowFrom[i], flowTo[i]
		g[a] = append(g[a], b)
	}

	vis := make([]int, n)
	for _, x := range crystals {
		vis[x] = 1
	}

	bfs := func(q []int) {
		for len(q) > 0 {
			a := q[0]
			q = q[1:]
			for _, b := range g[a] {
				if vis[b] == 1 {
					continue
				}
				vis[b] = 1
				q = append(q, b)
			}
		}
	}

	seq := []int{}
	var dfs func(a int)
	dfs = func(a int) {
		vis[a] = 2
		for _, b := range g[a] {
			if vis[b] > 0 {
				continue
			}
			dfs(b)
		}
		seq = append(seq, a)
	}

	q := crystals
	bfs(q)

	for i := 0; i < n; i++ {
		if vis[i] == 0 {
			dfs(i)
		}
	}

	for i, j := 0, len(seq)-1; i < j; i, j = i+1, j-1 {
		seq[i], seq[j] = seq[j], seq[i]
	}
	for _, i := range seq {
		if vis[i] == 2 {
			q = []int{i}
			vis[i] = 1
			bfs(q)
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3383 Minimum Runes to Add to Cast Spell.rs](./3383%20Minimum%20Runes%20to%20Add%20to%20Cast%20Spell.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_runes_to_add(
        n: i32,
        crystals: Vec<i32>,
        flow_from: Vec<i32>,
        flow_to: Vec<i32>,
    ) -> i32 {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for i in 0..flow_from.len() {
            g[flow_from[i] as usize].push(flow_to[i] as usize);
        }

        let mut vis = vec![0u8; n];
        let mut q = VecDeque::new();
        for x in crystals {
            let xu = x as usize;
            if vis[xu] != 1 {
                vis[xu] = 1;
                q.push_back(xu);
            }
        }

        let bfs = |vis: &mut [u8], q: &mut VecDeque<usize>| {
            while let Some(a) = q.pop_front() {
                for &b in &g[a] {
                    if vis[b] != 1 {
                        vis[b] = 1;
                        q.push_back(b);
                    }
                }
            }
        };

        bfs(&mut vis, &mut q);

        let mut seq = Vec::new();
        let mut idx = vec![0usize; n];
        let mut stack = Vec::new();
        for start in 0..n {
            if vis[start] != 0 {
                continue;
            }
            vis[start] = 2;
            stack.push(start);
            while let Some(&a) = stack.last() {
                if idx[a] < g[a].len() {
                    let b = g[a][idx[a]];
                    idx[a] += 1;
                    if vis[b] == 0 {
                        vis[b] = 2;
                        stack.push(b);
                    }
                } else {
                    stack.pop();
                    seq.push(a);
                }
            }
        }

        let mut ans = 0;
        for &i in seq.iter().rev() {
            if vis[i] == 2 {
                vis[i] = 1;
                q.push_back(i);
                bfs(&mut vis, &mut q);
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3383](https://leetcode.cn/problems/minimum-runes-to-add-to-cast-spell/description/) · [LeetCode #3383](https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/)。
