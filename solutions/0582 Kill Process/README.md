# [582. 杀掉进程 (Kill Process) 🔒](https://leetcode.cn/problems/kill-process/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/kill-process/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kill-process/description/) | 源码：[JavaScript](./582%20Kill%20Process.js) · [Go](./582%20Kill%20Process.go) · [Rust](./582%20Kill%20Process.rs)

## 题目描述

<p>系统中存在 <code>n</code>&nbsp;个进程，形成一个有根树结构。给你两个整数数组&nbsp;<code>pid</code> 和 <code>ppid</code> ，其中 <code>pid[i]</code> 是第 <code>i</code> 个进程的 ID ，<code>ppid[i]</code> 是第 <code>i</code> 个进程的父进程 ID 。</p>

<p>每一个进程只有 <strong>一个父进程</strong> ，但是可能会有 <strong>一个或者多个子进程</strong> 。只有一个进程的 <code>ppid[i] = 0</code> ，意味着这个进程 <strong>没有父进程</strong> 。</p>

<p>当一个进程 <strong>被杀掉</strong> 的时候，它所有的子进程和后代进程都要被杀掉。</p>

<p>给你一个整数 <code>kill</code> 表示要杀掉​​进程的 ID ，返回被杀掉的进程的 ID 列表。可以按 <strong>任意顺序</strong> 返回答案。</p>
&nbsp;

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ptree.jpg" style="width: 207px; height: 302px;" />
<pre>
<strong>输入：</strong>pid = [1,3,10,5], ppid = [3,0,5,3], kill = 5
<strong>输出：</strong>[5,10]
<strong>解释：</strong>涂为红色的进程是应该被杀掉的进程。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>pid = [1], ppid = [0], kill = 1
<strong>输出：</strong>[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == pid.length</code></li>
	<li><code>n == ppid.length</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= pid[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= ppid[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li>仅有一个进程没有父进程</li>
	<li><code>pid</code> 中的所有值 <strong>互不相同</strong></li>
	<li>题目数据保证 <code>kill</code> 在 <code>pid</code> 中</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 杀掉一个进程会杀掉它的整棵子进程树。父子关系由两个平行数组给出，宜先建成邻接表。
>
> $g[p]$ 存 $p$ 的孩子。从 $\textit{kill}$ 出发 DFS/BFS，沿子边收集全部节点。每个进程至多进入一次。

我们先根据 $\textit{pid}$ 和 $\textit{ppid}$ 构建出图 $g$，其中 $g[i]$ 表示进程 $i$ 的所有子进程。然后从进程 $\textit{kill}$ 开始，进行深度优先搜索，即可得到所有被杀掉的进程。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是进程的数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Killing a process kills its whole descendant tree. The parent arrays should become an adjacency list first.
>
> $g[p]$ stores children of $p$. DFS or BFS from $\textit{kill}$ gathers every reachable id. Each process is entered once.

We first construct a graph $g$ based on $\textit{pid}$ and $\textit{ppid}$, where $g[i]$ represents all child processes of process $i$. Then, starting from the process $\textit{kill}$, we perform depth-first search to obtain all killed processes.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of processes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 pid, ppid 与待杀进程 kill"]) --> A["遍历 pid/ppid 建立父到子邻接表 g"]
    A --> B["从 kill 启动 dfs(i)"]
    B --> C["将进程 i 加入结果集 ans"]
    C --> D["遍历 g[i] 的每个子进程 j 递归 dfs(j)"]
    D --> C
    D --> Z(["遍历结束返回被杀进程列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[582 Kill Process.js](./582%20Kill%20Process.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kill-process/description/
 */

function killProcess(pid, ppid, kill) {
    const g = new Map();
    for(let i = 0; i < pid.length; ++i){
        if (!g.has(ppid[i])) {
            g.set(ppid[i], []);
        }
        g.get(ppid[i])?.push(pid[i]);
    }
    const ans = [];
    const dfs = (i)=>{
        ans.push(i);
        for (const j of g.get(i) ?? []){
            dfs(j);
        }
    };
    dfs(kill);
    return ans;
}
```

### Go

> 源码：[582 Kill Process.go](./582%20Kill%20Process.go)

```go
// @desc see:https://leetcode.com/problems/kill-process/description/

func killProcess(pid []int, ppid []int, kill int) (ans []int) {
	g := map[int][]int{}
	for i, p := range ppid {
		g[p] = append(g[p], pid[i])
	}
	var dfs func(int)
	dfs = func(i int) {
		ans = append(ans, i)
		for _, j := range g[i] {
			dfs(j)
		}
	}
	dfs(kill)
	return
}
```

### Rust

> 源码：[582 Kill Process.rs](./582%20Kill%20Process.rs)

```rust
// @desc see:https://leetcode.com/problems/kill-process/description/

use std::collections::HashMap;

impl Solution {
    pub fn kill_process(pid: Vec<i32>, ppid: Vec<i32>, kill: i32) -> Vec<i32> {
        let mut g: HashMap<i32, Vec<i32>> = HashMap::new();
        let mut ans: Vec<i32> = Vec::new();

        let n = pid.len();
        for i in 0..n {
            g.entry(ppid[i]).or_insert(Vec::new()).push(pid[i]);
        }

        Self::dfs(&mut ans, &g, kill);
        ans
    }

    fn dfs(ans: &mut Vec<i32>, g: &HashMap<i32, Vec<i32>>, i: i32) {
        ans.push(i);
        if let Some(children) = g.get(&i) {
            for &j in children {
                Self::dfs(ans, g, j);
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #582](https://leetcode.cn/problems/kill-process/description/) · [LeetCode #582](https://leetcode.com/problems/kill-process/description/)。
