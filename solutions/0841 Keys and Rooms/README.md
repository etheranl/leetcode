# [841. 钥匙和房间 (Keys and Rooms)](https://leetcode.cn/problems/keys-and-rooms/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/keys-and-rooms/description/) · [LeetCode 英文题面](https://leetcode.com/problems/keys-and-rooms/description/) | 源码：[JavaScript](./841%20Keys%20and%20Rooms.js) · [Go](./841%20Keys%20and%20Rooms.go) · [Rust](./841%20Keys%20and%20Rooms.rs)

## 题目描述

<p>有 <code>n</code> 个房间，房间按从 <code>0</code> 到 <code>n - 1</code> 编号。最初，除 <code>0</code> 号房间外的其余所有房间都被锁住。你的目标是进入所有的房间。然而，你不能在没有获得钥匙的时候进入锁住的房间。</p>

<p>当你进入一个房间，你可能会在里面找到一套 <strong>不同的钥匙</strong>，每把钥匙上都有对应的房间号，即表示钥匙可以打开的房间。你可以拿上所有钥匙去解锁其他房间。</p>

<p>给你一个数组 <code>rooms</code> 其中 <code>rooms[i]</code> 是你进入 <code>i</code> 号房间可以获得的钥匙集合。如果能进入 <strong>所有</strong> 房间返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rooms = [[1],[2],[3],[]]
<strong>输出：</strong>true
<strong>解释：</strong>
我们从 0 号房间开始，拿到钥匙 1。
之后我们去 1 号房间，拿到钥匙 2。
然后我们去 2 号房间，拿到钥匙 3。
最后我们去了 3 号房间。
由于我们能够进入每个房间，我们返回 true。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rooms = [[1,3],[3,0,1],[2],[0]]
<strong>输出：</strong>false
<strong>解释：</strong>我们不能进入 2 号房间。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == rooms.length</code></li>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= rooms[i].length &lt;= 1000</code></li>
	<li><code>1 &lt;= sum(rooms[i].length) &lt;= 3000</code></li>
	<li><code>0 &lt;= rooms[i][j] &lt; n</code></li>
	<li>所有 <code>rooms[i]</code> 的值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 房间构成有向图，钥匙即出边，问从 $0$ 出发能否到达全部房间。 $n\le 1000$，一次图遍历即可。
>
> DFS 从 $0$ 沿钥匙深入，访问集合大小等于房间数则成功。

我们可以使用深度优先搜索的方法遍历整张图，统计可以到达的节点个数，并利用数组 `vis` 标记当前节点是否访问过，以防止重复访问。

最后统计访问过的节点个数，若与节点总数相同则说明可以访问所有节点，否则说明存在无法到达的节点。

时间复杂度 $O(n + m)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数，而 $m$ 为边的个数。

## Solution Explanation (English)

### Solution 1: Depth-First Search (DFS)

> **Thinking**
>
> Rooms form a directed graph whose edges are keys. We ask whether $0$ reaches every room. $n\le 1000$, so one traversal is enough.
>
> DFS from $0$ follows keys; success is $|\textit{vis}|=n$.

We can use the Depth-First Search (DFS) method to traverse the entire graph, count the number of reachable nodes, and use an array $\textit{vis}$ to mark whether the current node has been visited to prevent repeated visits.

Finally, we count the number of visited nodes. If it is the same as the total number of nodes, it means that all nodes can be visited; otherwise, there are nodes that cannot be reached.

The time complexity is $O(n + m)$, and the space complexity is $O(n)$, where $n$ is the number of nodes, and $m$ is the number of edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 rooms，初始化 vis 数组"]) --> A["从房间 0 调用 dfs(0)"]
    A --> B{"vis[i] 为 true?"}
    B -->|"是"| C["回溯返回"]
    B -->|"否"| D["置 vis[i] = true，遍历 rooms[i] 中钥匙 j"]
    D --> E["递归调用 dfs(j)"]
    E --> B
    A --> Z(["DFS 结束，返回 vis 是否全为 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[841 Keys and Rooms.js](./841%20Keys%20and%20Rooms.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/keys-and-rooms/description/
 */

/**
 * @param {number[][]} rooms
 * @return {boolean}
 */
function canVisitAllRooms(rooms) {
    const n = rooms.length;
    const vis = Array(n).fill(false);
    const dfs = (i)=>{
        if (vis[i]) {
            return;
        }
        vis[i] = true;
        for (const j of rooms[i]){
            dfs(j);
        }
    };
    dfs(0);
    return vis.every((v)=>v);
}
```

### Go

> 源码：[841 Keys and Rooms.go](./841%20Keys%20and%20Rooms.go)

```go
// @desc see:https://leetcode.com/problems/keys-and-rooms/description/

func canVisitAllRooms(rooms [][]int) bool {
	n := len(rooms)
	cnt := 0
	vis := make([]bool, n)
	var dfs func(int)
	dfs = func(i int) {
		if vis[i] {
			return
		}
		vis[i] = true
		cnt++
		for _, j := range rooms[i] {
			dfs(j)
		}
	}
	dfs(0)
	return cnt == n
}
```

### Rust

> 源码：[841 Keys and Rooms.rs](./841%20Keys%20and%20Rooms.rs)

```rust
// @desc see:https://leetcode.com/problems/keys-and-rooms/description/

impl Solution {
    pub fn can_visit_all_rooms(rooms: Vec<Vec<i32>>) -> bool {
        let n = rooms.len();
        let mut is_open = vec![false; n];
        let mut keys = vec![0];
        while !keys.is_empty() {
            let i = keys.pop().unwrap();
            if is_open[i] {
                continue;
            }
            is_open[i] = true;
            rooms[i].iter().for_each(|&key| keys.push(key as usize));
        }
        is_open.iter().all(|&v| v)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #841](https://leetcode.cn/problems/keys-and-rooms/description/) · [LeetCode #841](https://leetcode.com/problems/keys-and-rooms/description/)。
