# [773. 滑动谜题 (Sliding Puzzle)](https://leetcode.cn/problems/sliding-puzzle/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`记忆化`、`数组`、`动态规划`、`回溯`、`矩阵`、`双向搜索`、`A* 搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/sliding-puzzle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sliding-puzzle/description/) | 源码：[JavaScript](./773%20Sliding%20Puzzle.js) · [Go](./773%20Sliding%20Puzzle.go) · [Rust](./773%20Sliding%20Puzzle.rs)

## 题目描述

<p>在一个 <code>2 x 3</code> 的板上（<code>board</code>）有 5 块砖瓦，用数字 <code>1~5</code> 来表示, 以及一块空缺用&nbsp;<code>0</code>&nbsp;来表示。一次 <strong>移动</strong> 定义为选择&nbsp;<code>0</code>&nbsp;与一个相邻的数字（上下左右）进行交换.</p>

<p>最终当板&nbsp;<code>board</code>&nbsp;的结果是&nbsp;<code>[[1,2,3],[4,5,0]]</code>&nbsp;谜板被解开。</p>

<p>给出一个谜板的初始状态&nbsp;<code>board</code>&nbsp;，返回最少可以通过多少次移动解开谜板，如果不能解开谜板，则返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/slide1-grid.jpg" /></p>

<pre>
<strong>输入：</strong>board = [[1,2,3],[4,0,5]]
<strong>输出：</strong>1
<strong>解释：</strong>交换 0 和 5 ，1 步完成
</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/slide2-grid.jpg" /></p>

<pre>
<strong>输入：</strong>board = [[1,2,3],[5,4,0]]
<strong>输出：</strong>-1
<strong>解释：</strong>没有办法完成谜板
</pre>

<p><strong>示例 3:</strong></p>

<p><img alt="" src="./images/slide3-grid.jpg" /></p>

<pre>
<strong>输入：</strong>board = [[4,1,2],[5,0,3]]
<strong>输出：</strong>5
<strong>解释：</strong>
最少完成谜板的最少移动次数是 5 ，
一种移动路径:
尚未移动: [[4,1,2],[5,0,3]]
移动 1 次: [[4,1,2],[0,5,3]]
移动 2 次: [[0,1,2],[4,5,3]]
移动 3 次: [[1,0,2],[4,5,3]]
移动 4 次: [[1,2,0],[4,5,3]]
移动 5 次: [[1,2,3],[4,5,0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>board.length == 2</code></li>
	<li><code>board[i].length == 3</code></li>
	<li><code>0 &lt;= board[i][j] &lt;= 5</code></li>
	<li><code>board[i][j]</code>&nbsp;中每个值都 <strong>不同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> $2\times 3$ 棋盘状态只有 $720$ 种，空格四向滑动求最少步数，即无权最短路。把局面编成六字符便于入队去重。
>
> 每次还原棋盘、找到 $0$ 的位置、交换生成邻居。第一次到达 `123450` 的层数即答案，搜完则无解。

将棋盘编码成字符串，从初始局面广搜所有合法移动，首次到达 `123450` 即为最少步数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> A $2\times 3$ puzzle has $720$ states. Unweighted moves mean BFS. Encode the board as six characters.
>
> Restore the board, slide the zero, and enqueue unseen strings. The first time we see `123450` is the distance.

Encode the board as a string and BFS legal moves until `123450` is reached.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 2×3 棋盘 board"]) --> A["编为 6 字符起点入队并记录 seen"]
    A --> B{"BFS 队列非空?"}
    B -->|"否"| Z1(["无解，返回 -1"])
    B -->|"是"| C{"当前状态等于 123450?"}
    C -->|"是"| Z2(["返回当前步数 step"])
    C -->|"否"| D["找 0 的下标并按邻接表交换生成新串"]
    D --> E["未访问的新状态入队并加入 seen"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[773 Sliding Puzzle.js](./773%20Sliding%20Puzzle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sliding-puzzle/description/
 */

/**
 * @param {number[][]} board
 * @return {number}
 */
var slidingPuzzle = function(board) {
  const target = '123450';
  const moves = [
    [1, 3], [0, 2, 4], [1, 5],
    [0, 4], [1, 3, 5], [2, 4]
  ];

  const start = board.flat().join('');
  if (start === target) return 0;

  const queue = [[start, 0]];
  const seen = new Set([start]);

  while (queue.length) {
    const [state, steps] = queue.shift();
    const index = state.indexOf('0');

    for (const next of moves[index]) {
      const chars = state.split('');
      [chars[index], chars[next]] = [chars[next], chars[index]];
      const nextState = chars.join('');

      if (nextState === target) return steps + 1;

      if (!seen.has(nextState)) {
        seen.add(nextState);
        queue.push([nextState, steps + 1]);
      }
    }
  }

  return -1;
};
```

### Go

> 源码：[773 Sliding Puzzle.go](./773%20Sliding%20Puzzle.go)

```go
// @desc see:https://leetcode.com/problems/sliding-puzzle/description/

import "strings"

func slidingPuzzle(board [][]int) int {
	const target = "123450"
	moves := [6][]int{
		{1, 3}, {0, 2, 4}, {1, 5},
		{0, 4}, {1, 3, 5}, {2, 4},
	}

	startBytes := make([]byte, 0, 6)
	for _, row := range board {
		for _, v := range row {
			startBytes = append(startBytes, byte('0'+v))
		}
	}
	start := string(startBytes)
	if start == target {
		return 0
	}

	type item struct {
		state string
		steps int
	}
	queue := []item{{state: start, steps: 0}}
	seen := map[string]bool{start: true}

	for head := 0; head < len(queue); head++ {
		cur := queue[head]
		zeroIdx := strings.IndexByte(cur.state, '0')
		for _, nextIdx := range moves[zeroIdx] {
			buf := []byte(cur.state)
			buf[zeroIdx], buf[nextIdx] = buf[nextIdx], buf[zeroIdx]
			nextState := string(buf)
			if nextState == target {
				return cur.steps + 1
			}
			if !seen[nextState] {
				seen[nextState] = true
				queue = append(queue, item{state: nextState, steps: cur.steps + 1})
			}
		}
	}

	return -1
}
```

### Rust

> 源码：[773 Sliding Puzzle.rs](./773%20Sliding%20Puzzle.rs)

```rust
// @desc see:https://leetcode.com/problems/sliding-puzzle/description/

use std::collections::hash_map::Entry;
use std::collections::{HashMap, VecDeque};
use std::mem;

enum Items<T> {
    Zero,
    One(T),
    Two(T, T),
    Three(T, T, T),
}

impl<T> Iterator for Items<T> {
    type Item = T;

    fn next(&mut self) -> Option<Self::Item> {
        match mem::replace(self, Self::Zero) {
            Self::Zero => None,
            Self::One(first) => Some(first),
            Self::Two(second, first) => {
                *self = Self::One(second);

                Some(first)
            }
            Self::Three(third, second, first) => {
                *self = Self::Two(third, second);

                Some(first)
            }
        }
    }
}

impl Solution {
    fn encode([a0, a1, a2, a3, a4]: [u8; 5]) -> u16 {
        u16::from(a0) | (u16::from(a1) << 3) | (u16::from(a2) << 6) | (u16::from(a3) << 9) | (u16::from(a4) << 12)
    }

    fn decode(value: u16) -> [u8; 5] {
        let slot_0 = (value as u8) & 0b_0111;
        let slot_1 = ((value >> 3) as u8) & 0b_0111;
        let slot_2 = ((value >> 6) as u8) & 0b_0111;
        let slot_3 = ((value >> 9) as u8) & 0b_0111;
        let slot_4 = ((value >> 12) as u8) & 0b_0111;

        [slot_0, slot_1, slot_2, slot_3, slot_4]
    }

    fn neighbors(board: [u8; 5]) -> Items<[u8; 5]> {
        match board {
            [0, a1, a2, a3, a4] => Items::Two([a3, a1, a2, 0, a4], [a1, 0, a2, a3, a4]),
            [a0, 0, a2, a3, a4] => Items::Three([a0, a4, a2, a3, 0], [a0, a2, 0, a3, a4], [0, a0, a2, a3, a4]),
            [a0, a1, 0, a3, a4] => Items::Two([a0, a1, 15 - (a0 + a1 + a3 + a4), a3, a4], [a0, 0, a1, a3, a4]),
            [a0, a1, a2, 0, a4] => Items::Two([a0, a1, a2, a4, 0], [0, a1, a2, a0, a4]),
            [a0, a1, a2, a3, 0] => Items::Three(
                [a0, a1, a2, a3, 15 - (a0 + a1 + a2 + a3)],
                [a0, a1, a2, 0, a3],
                [a0, 0, a2, a3, a1],
            ),
            [a0, a1, a2, a3, a4] => Items::Two([a0, a1, a2, a3, 0], [a0, a1, 0, a3, a4]),
        }
    }

    pub fn sliding_puzzle(board: Vec<Vec<i32>>) -> i32 {
        let start = Self::encode([
            board[0][0] as _,
            board[0][1] as _,
            board[0][2] as _,
            board[1][0] as _,
            board[1][1] as _,
        ]);

        let mut result = 0;
        let target = Self::encode([1, 2, 3, 4, 5]);

        if start != target {
            let mut left_queue = VecDeque::from([start]);
            let mut right_queue = VecDeque::from([target]);
            let mut states = HashMap::new();

            states.insert(start, false);
            states.insert(target, true);

            loop {
                result += 1;

                if left_queue.len() < right_queue.len() {
                    for _ in 0..left_queue.len() {
                        for next in Self::neighbors(Self::decode(left_queue.pop_front().unwrap())).map(Self::encode) {
                            match states.entry(next) {
                                Entry::Occupied(entry) => {
                                    if *entry.into_mut() {
                                        return result;
                                    }
                                }
                                Entry::Vacant(entry) => {
                                    entry.insert(false);
                                    left_queue.push_back(next);
                                }
                            }
                        }
                    }

                    if left_queue.is_empty() {
                        return -1;
                    }
                } else {
                    for _ in 0..right_queue.len() {
                        for next in Self::neighbors(Self::decode(right_queue.pop_front().unwrap())).map(Self::encode) {
                            match states.entry(next) {
                                Entry::Occupied(entry) => {
                                    if !*entry.into_mut() {
                                        return result;
                                    }
                                }
                                Entry::Vacant(entry) => {
                                    entry.insert(true);
                                    right_queue.push_back(next);
                                }
                            }
                        }
                    }

                    if right_queue.is_empty() {
                        return -1;
                    }
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #773](https://leetcode.cn/problems/sliding-puzzle/description/) · [LeetCode #773](https://leetcode.com/problems/sliding-puzzle/description/)。
