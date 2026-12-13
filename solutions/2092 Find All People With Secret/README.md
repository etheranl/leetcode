# [2092. 找出知晓秘密的所有专家 (Find All People With Secret)](https://leetcode.cn/problems/find-all-people-with-secret/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-people-with-secret/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-people-with-secret/description/) | 源码：[JavaScript](./2092%20Find%20All%20People%20With%20Secret.js) · [Go](./2092%20Find%20All%20People%20With%20Secret.go) · [Rust](./2092%20Find%20All%20People%20With%20Secret.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，表示有 <code>n</code> 个专家从 <code>0</code> 到 <code>n - 1</code> 编号。另外给你一个下标从 0 开始的二维整数数组 <code>meetings</code> ，其中 <code>meetings[i] = [x<sub>i</sub>, y<sub>i</sub>, time<sub>i</sub>]</code> 表示专家 <code>x<sub>i</sub></code> 和专家 <code>y<sub>i</sub></code> 在时间 <code>time<sub>i</sub></code> 要开一场会。一个专家可以同时参加 <strong>多场会议</strong> 。最后，给你一个整数 <code>firstPerson</code> 。</p>

<p>专家 <code>0</code> 有一个 <strong>秘密</strong> ，最初，他在时间&nbsp;<code>0</code> 将这个秘密分享给了专家 <code>firstPerson</code> 。接着，这个秘密会在每次有知晓这个秘密的专家参加会议时进行传播。更正式的表达是，每次会议，如果专家 <code>x<sub>i</sub></code> 在时间 <code>time<sub>i</sub></code> 时知晓这个秘密，那么他将会与专家 <code>y<sub>i</sub></code> 分享这个秘密，反之亦然。</p>

<p>秘密共享是 <strong>瞬时发生</strong> 的。也就是说，在同一时间，一个专家不光可以接收到秘密，还能在其他会议上与其他专家分享。</p>

<p>在所有会议都结束之后，返回所有知晓这个秘密的专家列表。你可以按 <strong>任何顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 6, meetings = [[1,2,5],[2,3,8],[1,5,10]], firstPerson = 1
<strong>输出：</strong>[0,1,2,3,5]
<strong>解释：
</strong>时间 0 ，专家 0 将秘密与专家 1 共享。
时间 5 ，专家 1 将秘密与专家 2 共享。
时间 8 ，专家 2 将秘密与专家 3 共享。
时间 10 ，专家 1 将秘密与专家 5 共享。
因此，在所有会议结束后，专家 0、1、2、3 和 5 都将知晓这个秘密。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4, meetings = [[3,1,3],[1,2,2],[0,3,3]], firstPerson = 3
<strong>输出：</strong>[0,1,3]
<strong>解释：</strong>
时间 0 ，专家 0 将秘密与专家 3 共享。
时间 2 ，专家 1 与专家 2 都不知晓这个秘密。
时间 3 ，专家 3 将秘密与专家 0 和专家 1 共享。
因此，在所有会议结束后，专家 0、1 和 3 都将知晓这个秘密。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 5, meetings = [[3,4,2],[1,2,1],[2,3,1]], firstPerson = 1
<strong>输出：</strong>[0,1,2,3,4]
<strong>解释：</strong>
时间 0 ，专家 0 将秘密与专家 1 共享。
时间 1 ，专家 1 将秘密与专家 2 共享，专家 2 将秘密与专家 3 共享。
注意，专家 2 可以在收到秘密的同一时间分享此秘密。
时间 2 ，专家 3 将秘密与专家 4 共享。
因此，在所有会议结束后，专家 0、1、2、3 和 4 都将知晓这个秘密。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= meetings.length &lt;= 10<sup>5</sup></code></li>
	<li><code>meetings[i].length == 3</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i </sub>&lt;= n - 1</code></li>
	<li><code>x<sub>i</sub> != y<sub>i</sub></code></li>
	<li><code>1 &lt;= time<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= firstPerson &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 图遍历

> **思考**
>
> 秘密只在同一时刻的会议上沿连通块传播， $n$ 与会议数均为 $10^5$。按时间排序后，同一时刻的边构成一张临时图，只从已经知情的人 BFS。
>
> 不同时刻互不影响：本时刻传播结束才进入下一时刻。 $\textit{vis}$ 一旦为真则永久知情。

本题的核心思路是通过模拟会议的传播过程来找出所有最终会知道秘密的人。我们可以将每次会议视为一个无向图的边，其中每个参与者是图中的一个节点，会议的时间是节点之间连接的边的“时间戳”。在每个时间点，我们遍历所有会议，利用广度优先搜索（BFS）来模拟秘密的传播。

创建一个布尔数组 $\textit{vis}$ 来记录每个人是否知道秘密。初始时， $\textit{vis}[0] = \textit{true}$ 和 $\textit{vis}[\textit{firstPerson}] = \textit{true}$，表示0号和 $\textit{firstPerson}$ 已经知道秘密。

我们首先按照每个会议的时间进行排序，以确保每次遍历时能够按照正确的顺序处理会议。

接下来，处理每一组相同时间的会议。对于每一组相同时间的会议（即 $\textit{meetings}[i][2] = \textit{meetings}[i+1][2]$），我们将它们视为同一时刻发生的事件。对于每个会议，记录参与者的关系，并将这些参与者加入一个集合中。

然后，我们利用 BFS 来传播秘密。对于当前时间点的所有参与者，如果其中有任何人已经知道秘密，我们将通过 BFS 遍历该参与者的相邻节点（即会议中的其他参与者），将他们标记为知道秘密。这个过程会继续传播，直到所有在这次会议中能够知道秘密的人都被更新。

当所有会议处理完毕后，遍历 $\textit{vis}$ 数组，将所有知道秘密的人的编号加入结果列表并返回。

时间复杂度 $O(m \log m + n)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别是会议数量和专家数量。

## Solution Explanation (English)

### Solution 1: Simulation + Graph Traversal

> **Thinking**
>
> The secret spreads along same-time meeting components. Both $n$ and the meeting count are $10^5$. Sort by time; each timestamp is a temporary graph, BFS only from people who already know.
>
> Later times do not look backward. $\textit{vis}$ stays true once set.

The core idea of this problem is to find all people who eventually know the secret by simulating the propagation process through meetings. We can treat each meeting as an edge in an undirected graph, where each participant is a node in the graph, and the meeting time is the "timestamp" of the edge connecting the nodes. At each time point, we traverse all meetings and use Breadth-First Search (BFS) to simulate the propagation of the secret.

We create a boolean array $\textit{vis}$ to record whether each person knows the secret. Initially, $\textit{vis}[0] = \textit{true}$ and $\textit{vis}[\textit{firstPerson}] = \textit{true}$, indicating that person 0 and $\textit{firstPerson}$ already know the secret.

We first sort the meetings by time to ensure that we process meetings in the correct order during each traversal.

Next, we process each group of meetings at the same time. For each group of meetings at the same time (i.e., $\textit{meetings}[i][2] = \textit{meetings}[i+1][2]$), we treat them as events occurring at the same moment. For each meeting, we record the relationships between participants and add these participants to a set.

Then, we use BFS to propagate the secret. For all participants at the current time point, if any of them already know the secret, we will traverse the adjacent nodes of that participant (i.e., other participants in the meeting) through BFS and mark them as knowing the secret. This process continues to propagate until all people who can know the secret at this meeting are updated.

When all meetings are processed, we traverse the $\textit{vis}$ array, add the IDs of all people who know the secret to the result list, and return it.

The time complexity is $O(m \log m + n)$, and the space complexity is $O(n)$, where $m$ and $n$ are the number of meetings and the number of experts, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, meetings 与 firstPerson"]) --> A["初始化 vis 标记 0 与 firstPerson 知情, 会议按时间排序"]
    A --> B["按同一时间点切分会议分组"]
    B --> C["构建当前时刻临时邻接表, 收集组内已知情者入队"]
    C --> D["BFS 扩散秘密并永久标记新知情者 vis"]
    D --> B
    B -->|"所有时间分组处理完毕"| Z(["收集并返回所有 vis 为真的专家"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2092 Find All People With Secret.js](./2092%20Find%20All%20People%20With%20Secret.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-people-with-secret/description/
 */

/**
 * @param {number} n
 * @param {number[][]} meetings
 * @param {number} firstPerson
 * @return {number[]}
 */
function findAllPeople(n, meetings, firstPerson) {
    const vis = Array(n).fill(false);
    vis[0] = true;
    vis[firstPerson] = true;
    meetings.sort((x, y)=>x[2] - y[2]);
    for(let i = 0, m = meetings.length; i < m;){
        let j = i;
        while(j + 1 < m && meetings[j + 1][2] === meetings[i][2]){
            ++j;
        }
        const g = new Map();
        const s = new Set();
        for(let k = i; k <= j; ++k){
            const x = meetings[k][0];
            const y = meetings[k][1];
            if (!g.has(x)) g.set(x, []);
            if (!g.has(y)) g.set(y, []);
            g.get(x).push(y);
            g.get(y).push(x);
            s.add(x);
            s.add(y);
        }
        const q = [];
        for (const u of s){
            if (vis[u]) {
                q.push(u);
            }
        }
        for (const u of q){
            for (const v of g.get(u)){
                if (!vis[v]) {
                    vis[v] = true;
                    q.push(v);
                }
            }
        }
        i = j + 1;
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        if (vis[i]) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[2092 Find All People With Secret.go](./2092%20Find%20All%20People%20With%20Secret.go)

```go
// @desc see:https://leetcode.com/problems/find-all-people-with-secret/description/

func findAllPeople(n int, meetings [][]int, firstPerson int) []int {
	vis := make([]bool, n)
	vis[0], vis[firstPerson] = true, true
	sort.Slice(meetings, func(i, j int) bool {
		return meetings[i][2] < meetings[j][2]
	})
	for i, j, m := 0, 0, len(meetings); i < m; i = j + 1 {
		j = i
		for j+1 < m && meetings[j+1][2] == meetings[i][2] {
			j++
		}
		g := map[int][]int{}
		s := map[int]bool{}
		for _, e := range meetings[i : j+1] {
			x, y := e[0], e[1]
			g[x] = append(g[x], y)
			g[y] = append(g[y], x)
			s[x], s[y] = true, true
		}
		q := []int{}
		for u := range s {
			if vis[u] {
				q = append(q, u)
			}
		}
		for len(q) > 0 {
			u := q[0]
			q = q[1:]
			for _, v := range g[u] {
				if !vis[v] {
					vis[v] = true
					q = append(q, v)
				}
			}
		}
	}
	var ans []int
	for i, v := range vis {
		if v {
			ans = append(ans, i)
		}
	}
	return ans
}
```

### Rust

> 源码：[2092 Find All People With Secret.rs](./2092%20Find%20All%20People%20With%20Secret.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-people-with-secret/description/

use std::cell::Cell;
use std::ptr;

type State = (Cell<u32>, Cell<u32>);

impl Solution {
    fn get_node(union_find: &[State], state: &State) -> u32 {
        ((ptr::from_ref(state) as usize - union_find.as_ptr() as usize) / size_of::<State>()) as _
    }

    fn find_root<'a>(union_find: &'a [State], state: &'a State) -> &'a State {
        let parent = state.0.get();

        union_find.get(parent as usize).map_or(state, |parent_state| {
            let root = Self::find_root(union_find, parent_state);

            state.0.set(Self::get_node(union_find, root));

            root
        })
    }

    fn union(union_find: &[State], left: &State, right: &State) {
        let left_root = Self::find_root(union_find, left);
        let right_root = Self::find_root(union_find, right);

        if !ptr::eq(left_root, right_root) {
            let left_rank = left_root.1.get();
            let right_rank = right_root.1.get();

            if left_rank < right_rank {
                left_root.0.set(Self::get_node(union_find, right_root));
            } else {
                if left_rank == right_rank {
                    left_root.1.set(left_rank + 1);
                }

                right_root.0.set(Self::get_node(union_find, left_root));
            }
        }
    }

    fn broadcast_in_time_frame(union_find: &[State], time_frame: &mut Vec<(&State, &State)>) {
        for &(x, y) in &*time_frame {
            Self::union(union_find, x, y);
        }

        let zero_root = Self::find_root(union_find, &union_find[0]);

        while let Some(item) = time_frame.pop() {
            if !ptr::eq(Self::find_root(union_find, item.0), zero_root) {
                for node in <[_; 2]>::from(item) {
                    node.0.set(u32::MAX);
                    node.1.set(0);
                }
            }
        }
    }

    pub fn find_all_people(n: i32, meetings: Vec<Vec<i32>>, first_person: i32) -> Vec<i32> {
        let n = n.cast_unsigned() as usize;

        let mut meetings = meetings
            .into_iter()
            .map(|meeting| <[_; 3]>::map(meeting.try_into().ok().unwrap(), i32::cast_unsigned))
            .collect::<Vec<_>>();

        let first_person = first_person.cast_unsigned();

        meetings.sort_unstable_by_key(|&[_, _, time]| time);

        let union_find = vec![(Cell::new(u32::MAX), Cell::new(0)); n].into_boxed_slice();
        let mut prev_time = 0;
        let mut time_frame = vec![(&union_find[0], &union_find[first_person as usize])];

        for [x, y, time] in meetings {
            if time != prev_time {
                prev_time = time;

                Self::broadcast_in_time_frame(&union_find, &mut time_frame);
            }

            time_frame.push((&union_find[x as usize], &union_find[y as usize]));
        }

        Self::broadcast_in_time_frame(&union_find, &mut time_frame);

        let zero_root = Self::find_root(&union_find, &union_find[0]);

        union_find
            .iter()
            .filter(|&node| ptr::eq(Self::find_root(&union_find, node), zero_root))
            .map(|node| Self::get_node(&union_find, node) as _)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2092](https://leetcode.cn/problems/find-all-people-with-secret/description/) · [LeetCode #2092](https://leetcode.com/problems/find-all-people-with-secret/description/)。
