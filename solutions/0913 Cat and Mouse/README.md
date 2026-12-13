# [913. 猫和老鼠 (Cat and Mouse)](https://leetcode.cn/problems/cat-and-mouse/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`记忆化`、`极小化极大`、`数学`、`动态规划`、`博弈`、`零和博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/cat-and-mouse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cat-and-mouse/description/) | 源码：[JavaScript](./913%20Cat%20and%20Mouse.js) · [Go](./913%20Cat%20and%20Mouse.go) · [Rust](./913%20Cat%20and%20Mouse.rs)

## 题目描述

<p>两位玩家分别扮演猫和老鼠，在一张 <strong>无向</strong> 图上进行游戏，两人轮流行动。</p>

<p>图的形式是：<code>graph[a]</code> 是一个列表，由满足&nbsp;<code>ab</code> 是图中的一条边的所有节点 <code>b</code> 组成。</p>

<p>老鼠从节点 <code>1</code> 开始，第一个出发；猫从节点 <code>2</code> 开始，第二个出发。在节点 <code>0</code> 处有一个洞。</p>

<p>在每个玩家的行动中，他们 <strong>必须</strong> 沿着图中与所在当前位置连通的一条边移动。例如，如果老鼠在节点 <code>1</code> ，那么它必须移动到 <code>graph[1]</code> 中的任一节点。</p>

<p>此外，猫无法移动到洞中（节点 <code>0</code>）。</p>

<p>然后，游戏在出现以下三种情形之一时结束：</p>

<ul>
	<li>如果猫和老鼠出现在同一个节点，猫获胜。</li>
	<li>如果老鼠到达洞中，老鼠获胜。</li>
	<li>如果某一位置重复出现（即，玩家的位置和移动顺序都与上一次行动相同），游戏平局。</li>
</ul>

<p>给你一张图 <code>graph</code> ，并假设两位玩家都都以最佳状态参与游戏：</p>

<ul>
	<li>如果老鼠获胜，则返回&nbsp;<code>1</code>；</li>
	<li>如果猫获胜，则返回 <code>2</code>；</li>
	<li>如果平局，则返回 <code>0</code> 。</li>
</ul>
&nbsp;

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/cat1.jpg" style="width: 300px; height: 300px;" />
<pre>
<strong>输入：</strong>graph = [[2,5],[3],[0,4,5],[1,4,5],[2,3],[0,2,3]]
<strong>输出：</strong>0
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/cat2.jpg" style="width: 200px; height: 200px;" />
<pre>
<strong>输入：</strong>graph = [[1,3],[0],[3],[0,2]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= graph.length &lt;= 50</code></li>
	<li><code>1&nbsp;&lt;= graph[i].length &lt; graph.length</code></li>
	<li><code>0 &lt;= graph[i][j] &lt; graph.length</code></li>
	<li><code>graph[i][j] != i</code></li>
	<li><code>graph[i]</code> 互不相同</li>
	<li>猫和老鼠在游戏中总是可以移动</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 状态为（鼠位、猫位、轮到谁）， $n\le 50$，正向搜索难以及时判定平局。从终局反推：鼠入洞则鼠胜，同格则猫胜。
>
> 上一状态若轮到的一方能走进己方必胜，则记为该方胜；否则将出度减一，减尽后记为对方胜。按此拓扑序扫完后读取初始状态 $(1,2,\text{鼠回合})$。

根据题目描述，游戏中的状态由老鼠的位置、猫的位置和移动方决定。当状态为以下情况，可以直接确定胜负：

- 当猫和老鼠的位置相同时，猫获胜，这是猫的必胜状态，老鼠的必败状态。
- 当老鼠位于洞时，老鼠获胜，这是老鼠的必胜状态，猫的必败状态。

为了得到初始状态的游戏结果，需要从边界状态开始遍历所有的状态。每个状态包含老鼠的位置、猫的位置和移动方，根据当前状态可以得到上一轮的所有可能状态，上一轮状态的移动方和当前状态的移动方相反，上一轮状态的移动方在上一轮状态的位置和当前状态的位置不同。

我们用元组 $(m, c, t)$ 表示本轮的状态，用 $(pm, pc, pt)$ 表示上一轮可能的状态，那么上一轮的所有可能状态有：

- 如果本轮的移动方是老鼠，那么上一轮的移动方是猫，上一轮的老鼠位置是本轮老鼠位置，上一轮的猫位置是本轮猫位置的所有邻接点。
- 如果本轮的移动方是猫，那么上一轮的移动方是老鼠，上一轮的猫位置是本轮猫位置，上一轮的老鼠位置是本轮老鼠位置的所有邻接点。

初始时，除了边界状态以外，其他所有状态的结果都是未知的。我们从边界状态开始，对于每个状态，得到上一轮的所有可能状态并更新结果，更新的逻辑如下：

1. 如果上一轮的移动方与本轮的获胜方相同，那么上一轮的移动方可以到达当前状态并获胜，直接更新上一轮的状态为本轮的获胜方。
1. 如果上一轮的移动方与本轮的获胜方不同，且上一轮的移动方可以到达的所有状态都是上一轮的移动方的必败状态，那么我们将上一轮的状态更新为本轮的获胜方。

对于第 $2$ 个更新逻辑，我们需要记录每个状态的度。初始时，每个状态的度表示该状态的移动方可以移动到的结点数，即移动方所在节点的相邻结点数，如果移动方是猫且所在结点与洞相邻则需要将该状态的度减 $1$。

当所有状态的结果都更新完毕时，初始状态的结果即为最终结果。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 是图中的结点数。

## Solution Explanation (English)

### Solution 1: Topological Sorting

> **Thinking**
>
> A state is (mouse, cat, whose turn). $n\le 50$, and searching forward struggles to classify draws. Work backward from terminals: the mouse wins in the hole, the cat wins on a coincidence.
>
> If the player to move in a previous state can step into their own winning state, mark it a win; otherwise decrease the out-degree and, when it hits zero, mark a loss. After this topological sweep, read the start state $(1,2,\text{mouse turn})$.

According to the problem description, the state of the game is determined by the position of the mouse, the position of the cat, and the player who is moving. The outcome can be directly determined in the following situations:

- When the positions of the cat and the mouse are the same, the cat wins. This is a winning state for the cat and a losing state for the mouse.
- When the mouse is at the hole, the mouse wins. This is a winning state for the mouse and a losing state for the cat.

To determine the result of the initial state, we need to traverse all states starting from the boundary states. Each state includes the position of the mouse, the position of the cat, and the player who is moving. Based on the current state, we can determine all possible states from the previous round. The player who moved in the previous round is the opposite of the player who is moving in the current state, and the positions of the players in the previous round are different from their positions in the current state.

We use the tuple $(m, c, t)$ to represent the current state and $(pm, pc, pt)$ to represent a possible state from the previous round. The possible states from the previous round are:

- If the player moving in the current round is the mouse, then the player moving in the previous round is the cat. The position of the mouse in the previous round is the same as the current position of the mouse, and the position of the cat in the previous round is any adjacent node of the current position of the cat.
- If the player moving in the current round is the cat, then the player moving in the previous round is the mouse. The position of the cat in the previous round is the same as the current position of the cat, and the position of the mouse in the previous round is any adjacent node of the current position of the mouse.

Initially, all states except the boundary states are unknown. Starting from the boundary states, for each state, we determine all possible states from the previous round and update the results. The update logic is as follows:

1. If the player moving in the previous round is the same as the winner in the current round, then the player moving in the previous round can reach the current state and win. We directly update the state of the previous round to the winner of the current round.
2. If the player moving in the previous round is different from the winner in the current round, and all states that the player moving in the previous round can reach are losing states for that player, then we update the state of the previous round to the winner of the current round.

For the second update logic, we need to record the degree of each state. Initially, the degree of each state represents the number of nodes the player moving in that state can move to, which is the number of adjacent nodes of the node where the player is located. If the player is the cat and the node is adjacent to the hole, the degree of that state is reduced by $1$.

When all states have been updated, the result of the initial state is the final result.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the number of nodes in the graph.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无向图 graph"]) --> A["初始化终局状态: 鼠入洞胜 / 同格猫胜"]
    A --> B["计算各状态 (m,c,t) 出度并终局入队"]
    B --> C{"队列非空?"}
    C -->|"否"| Z(["返回初始状态 (1,2,鼠回合) 结果"])
    C -->|"是"| D["弹出必胜或必败状态, 枚举前驱 prev"]
    D --> E{"移动方与胜方相同?"}
    E -->|"是"| F["prev 标为胜方并入队"]
    E -->|"否"| G["prev 出度减 1, 归零则判对方胜入队"]
    F --> C
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[913 Cat and Mouse.js](./913%20Cat%20and%20Mouse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cat-and-mouse/description/
 */

/**
 * @param {number[][]} graph
 * @return {number}
 */
function catMouseGame(graph) {
    const [HOLE, MOUSE_START, CAT_START] = [
        0,
        1,
        2
    ];
    const [MOUSE_TURN, CAT_TURN] = [
        0,
        1
    ];
    const [MOUSE_WIN, CAT_WIN, TIE] = [
        1,
        2,
        0
    ];
    function get_prev_states(state) {
        const [m, c, t] = state;
        const pt = t ^ 1;
        const pre = [];
        if (pt === CAT_TURN) {
            for (const pc of graph[c]){
                if (pc !== HOLE) {
                    pre.push([
                        m,
                        pc,
                        pt
                    ]);
                }
            }
        } else {
            for (const pm of graph[m]){
                pre.push([
                    pm,
                    c,
                    pt
                ]);
            }
        }
        return pre;
    }
    const n = graph.length;
    const ans = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>[
                TIE,
                TIE
            ]));
    const degree = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>[
                0,
                0
            ]));
    for(let i = 0; i < n; i++){
        for(let j = 1; j < n; j++){
            degree[i][j][MOUSE_TURN] = graph[i].length;
            degree[i][j][CAT_TURN] = graph[j].length;
        }
        for (const j of graph[HOLE]){
            degree[i][j][CAT_TURN] -= 1;
        }
    }
    const q = [];
    for(let j = 1; j < n; j++){
        ans[0][j][MOUSE_TURN] = ans[0][j][CAT_TURN] = MOUSE_WIN;
        q.push([
            0,
            j,
            MOUSE_TURN
        ], [
            0,
            j,
            CAT_TURN
        ]);
    }
    for(let i = 1; i < n; i++){
        ans[i][i][MOUSE_TURN] = ans[i][i][CAT_TURN] = CAT_WIN;
        q.push([
            i,
            i,
            MOUSE_TURN
        ], [
            i,
            i,
            CAT_TURN
        ]);
    }
    while(q.length > 0){
        const state = q.shift();
        const [m, c, t] = state;
        const result = ans[m][c][t];
        for (const prev_state of get_prev_states(state)){
            const [pm, pc, pt] = prev_state;
            if (ans[pm][pc][pt] === TIE) {
                const win = result === MOUSE_WIN && pt === MOUSE_TURN || result === CAT_WIN && pt === CAT_TURN;
                if (win) {
                    ans[pm][pc][pt] = result;
                    q.push(prev_state);
                } else {
                    degree[pm][pc][pt] -= 1;
                    if (degree[pm][pc][pt] === 0) {
                        ans[pm][pc][pt] = result;
                        q.push(prev_state);
                    }
                }
            }
        }
    }
    return ans[MOUSE_START][CAT_START][MOUSE_TURN];
}
```

### Go

> 源码：[913 Cat and Mouse.go](./913%20Cat%20and%20Mouse.go)

```go
// @desc see:https://leetcode.com/problems/cat-and-mouse/description/

const (
	hole       = 0
	mouseStart = 1
	catStart   = 2
	mouseTurn  = 0
	catTurn    = 1
	mouseWin   = 1
	catWin     = 2
	tie        = 0
)

func catMouseGame(graph [][]int) int {
	ans := [50][50][2]int{}
	degree := [50][50][2]int{}
	n := len(graph)
	for i := 0; i < n; i++ {
		for j := 1; j < n; j++ {
			degree[i][j][mouseTurn] = len(graph[i])
			degree[i][j][catTurn] = len(graph[j])
		}
		for _, j := range graph[hole] {
			degree[i][j][catTurn]--
		}
	}
	type tuple struct{ m, c, t int }
	q := []tuple{}
	for j := 1; j < n; j++ {
		ans[0][j][mouseTurn], ans[0][j][catTurn] = mouseWin, mouseWin
		q = append(q, tuple{0, j, mouseTurn})
		q = append(q, tuple{0, j, catTurn})
	}
	for i := 1; i < n; i++ {
		ans[i][i][mouseTurn], ans[i][i][catTurn] = catWin, catWin
		q = append(q, tuple{i, i, mouseTurn})
		q = append(q, tuple{i, i, catTurn})
	}
	getPrevStates := func(m, c, t int) []tuple {
		pre := []tuple{}
		pt := t ^ 1
		if pt == catTurn {
			for _, pc := range graph[c] {
				if pc != hole {
					pre = append(pre, tuple{m, pc, pt})
				}
			}
		} else {
			for _, pm := range graph[m] {
				pre = append(pre, tuple{pm, c, pt})
			}
		}
		return pre
	}
	for len(q) > 0 {
		state := q[0]
		m, c, t := state.m, state.c, state.t
		q = q[1:]
		x := ans[m][c][t]
		for _, prevState := range getPrevStates(m, c, t) {
			pm, pc, pt := prevState.m, prevState.c, prevState.t
			if ans[pm][pc][pt] == tie {
				win := (x == mouseWin && pt == mouseTurn) || (x == catWin && pt == catTurn)
				if win {
					ans[pm][pc][pt] = x
					q = append(q, tuple{pm, pc, pt})
				} else {
					degree[pm][pc][pt]--
					if degree[pm][pc][pt] == 0 {
						ans[pm][pc][pt] = x
						q = append(q, tuple{pm, pc, pt})
					}
				}
			}
		}
	}
	return ans[mouseStart][catStart][mouseTurn]
}
```

### Rust

> 源码：[913 Cat and Mouse.rs](./913%20Cat%20and%20Mouse.rs)

```rust
// @desc see:https://leetcode.com/problems/cat-and-mouse/description/

use std::collections::VecDeque;
use std::num::NonZeroU8;

impl Solution {
    pub fn cat_mouse_game(graph: Vec<Vec<i32>>) -> i32 {
        const DRAW: u8 = 0;
        const MOUSE_WINS: u8 = 1;
        const CAT_WINS: u8 = 2;

        let n = graph.len();
        let mut states = vec![(0_u8, DRAW); (n - 1) * n * 2];

        let index =
            |cat, mouse, cat_first| 2 * n * (usize::from(cat) - 1) + 2 * usize::from(mouse) + usize::from(cat_first);

        // Fill node degrees.

        for (cat, cat_neighbors) in (1..).zip(&graph[1..]) {
            let cat_moves = cat_neighbors.iter().filter(|&&neighbor| neighbor != 0).count() as _;

            for (mouse, neighbors) in (0..).zip(&graph) {
                states[index(cat, mouse, false)].0 = neighbors.len() as _;
                states[index(cat, mouse, true)].0 = cat_moves;
            }
        }

        // Build queue.

        let mut queue = VecDeque::with_capacity(4 * (n - 1));

        for cat in 1..n as _ {
            // Mouse wins.

            states[index(cat, 0, false)].1 = MOUSE_WINS;
            states[index(cat, 0, true)].1 = MOUSE_WINS;

            // Cat wins.

            states[index(cat, cat, false)].1 = CAT_WINS;
            states[index(cat, cat, true)].1 = CAT_WINS;

            // Fill queue.

            queue.extend([(cat, 0, false), (cat, 0, true), (cat, cat, false), (cat, cat, true)]);
        }

        // Minimax.

        while let Some((cat, mouse, cat_move)) = queue.pop_front() {
            let outcome = states[index(cat, mouse, cat_move)].1;

            if cat_move {
                let prev_mouses = graph[usize::from(mouse)].iter().map(|&mouse| mouse as _);

                if outcome == MOUSE_WINS {
                    for prev_mouse in prev_mouses {
                        if let prev_outcome @ &mut DRAW = &mut states[index(cat, prev_mouse, false)].1 {
                            *prev_outcome = MOUSE_WINS;
                            queue.push_back((cat, prev_mouse, false));
                        }
                    }
                } else {
                    for prev_mouse in prev_mouses {
                        if let (prev_degree, prev_outcome @ DRAW) = &mut states[index(cat, prev_mouse, false)] {
                            *prev_degree -= 1;

                            if *prev_degree == 0 {
                                *prev_outcome = CAT_WINS;
                                queue.push_back((cat, prev_mouse, false));
                            }
                        }
                    }
                }
            } else {
                let prev_cats = graph[usize::from(cat)]
                    .iter()
                    .filter_map(|&cat| NonZeroU8::new(cat as _).map(NonZeroU8::get));

                if outcome == CAT_WINS {
                    for prev_cat in prev_cats {
                        if let prev_outcome @ &mut DRAW = &mut states[index(prev_cat, mouse, true)].1 {
                            *prev_outcome = CAT_WINS;
                            queue.push_back((prev_cat, mouse, true));
                        }
                    }
                } else {
                    for prev_cat in prev_cats {
                        if let (prev_degree, prev_outcome @ DRAW) = &mut states[index(prev_cat, mouse, true)] {
                            *prev_degree -= 1;

                            if *prev_degree == 0 {
                                *prev_outcome = MOUSE_WINS;
                                queue.push_back((prev_cat, mouse, true));
                            }
                        }
                    }
                }
            }
        }

        i32::from(states[index(2, 1, false)].1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #913](https://leetcode.cn/problems/cat-and-mouse/description/) · [LeetCode #913](https://leetcode.com/problems/cat-and-mouse/description/)。
