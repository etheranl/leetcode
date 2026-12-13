# [1306. 跳跃游戏 III (Jump Game III)](https://leetcode.cn/problems/jump-game-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game-iii/description/) | 源码：[JavaScript](./1306%20Jump%20Game%20III.js) · [Go](./1306%20Jump%20Game%20III.go) · [Rust](./1306%20Jump%20Game%20III.rs)

## 题目描述

<p>给定一个非负整数数组&nbsp;<code>arr</code>，你最开始位于该数组的起始下标&nbsp;<code>start</code>&nbsp;处。当你位于下标&nbsp;<code>i</code>&nbsp;处时，你可以跳到&nbsp;<code>i + arr[i]</code> 或者 <code>i - arr[i]</code>。</p>

<p>请你判断自己是否能够跳到对应元素值为 0 的 <strong>任一</strong> 下标处。</p>

<p>注意，不管是什么情况下，你都无法跳到数组之外。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [4,2,3,0,3,1,2], start = 5
<strong>输出：</strong>true
<strong>解释：</strong>
到达值为 0 的下标 3 有以下可能方案： 
下标 5 -&gt; 下标 4 -&gt; 下标 1 -&gt; 下标 3 
下标 5 -&gt; 下标 6 -&gt; 下标 4 -&gt; 下标 1 -&gt; 下标 3 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [4,2,3,0,3,1,2], start = 0
<strong>输出：</strong>true 
<strong>解释：
</strong>到达值为 0 的下标 3 有以下可能方案： 
下标 0 -&gt; 下标 4 -&gt; 下标 1 -&gt; 下标 3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,0,2,1,2], start = 2
<strong>输出：</strong>false
<strong>解释：</strong>无法到达值为 0 的下标 1 处。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= arr[i] &lt;&nbsp;arr.length</code></li>
	<li><code>0 &lt;= start &lt; arr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 从 $\textit{start}$ 每次跳到 $i \pm \textit{arr}[i]$，询问能否到达值为 $0$ 的下标。 $n \le 5 \times 10^4$，若对同一位置反复搜索，会在环上空转。每个下标最多进入一次队列即可判定可达性。
>
> 将问题看作有向图上的可达：出队时若值为 $0$ 则成功；否则把该格标为已访问（写入 $-1$），再把合法且未访问的两步入队。访问标记兼作剪枝，保证 $O(n)$。

我们可以使用 BFS 来判断是否能够到达值为 $0$ 的下标。

定义一个队列 $q$，用于存储当前能够到达的下标。初始时，将 $\textit{start}$ 下标入队。

当队列不为空时，取出队首下标 $i$，如果 $\textit{arr}[i] = 0$，则返回 `true`。否则，我们将下标 $i$ 标记为已访问，如果 $i + \textit{arr}[i]$ 和 $i - \textit{arr}[i]$ 在数组范围内且未被访问过，则将其入队，继续搜索。

最后，如果队列为空，说明无法到达值为 $0$ 的下标，返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> From $\textit{start}$ we jump to $i \pm \textit{arr}[i]$ and ask whether a $0$ is reachable. With $n \le 5 \times 10^4$, revisiting the same index loops forever. Each index needs to enter the queue at most once.
>
> The search is ordinary BFS on that graph: a dequeued $0$ succeeds; otherwise we mark the cell visited (write $-1$) and enqueue the two in-range, unvisited jumps. The mark is the prune that keeps the work $O(n)$.

We can use BFS to determine whether we can reach the index with a value of $0$.

Define a queue $q$ to store the currently reachable indices. Initially, enqueue the $\textit{start}$ index.

When the queue is not empty, take out the front index $i$ of the queue. If $\textit{arr}[i] = 0$, return `true`. Otherwise, mark the index $i$ as visited. If $i + \textit{arr}[i]$ and $i - \textit{arr}[i]$ are within the array range and have not been visited, enqueue them and continue searching.

Finally, if the queue is empty, it means that we cannot reach the index with a value of $0$, so return `false`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与起点 start"]) --> A["队列 q 初始化放入 start"]
    A --> B{"队列非空?"}
    B -->|"否"| Z(["返回 false"])
    B -->|"是"| C["出队下标 i"]
    C --> D{"arr[i] = 0?"}
    D -->|"是"| E(["到达目标返回 true"])
    D -->|"否且未访问"| F["将 i+arr[i] 与 i-arr[i] 入队, 置 arr[i] = -1"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1306 Jump Game III.js](./1306%20Jump%20Game%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game-iii/description/
 */

/**
 * @param {number[]} arr
 * @param {number} start
 * @return {boolean}
 */
function canReach(arr, start) {
    const q = [
        start
    ];
    for (const i of q){
        if (arr[i] === 0) {
            return true;
        }
        if (arr[i] === -1 || arr[i] === undefined) {
            continue;
        }
        q.push(i + arr[i], i - arr[i]);
        arr[i] = -1;
    }
    return false;
}
```

### Go

> 源码：[1306 Jump Game III.go](./1306%20Jump%20Game%20III.go)

```go
// @desc see:https://leetcode.com/problems/jump-game-iii/description/

func canReach(arr []int, start int) bool {
	q := []int{start}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		if arr[i] == 0 {
			return true
		}
		x := arr[i]
		arr[i] = -1
		for _, j := range []int{i + x, i - x} {
			if j >= 0 && j < len(arr) && arr[j] >= 0 {
				q = append(q, j)
			}
		}
	}
	return false
}
```

### Rust

> 源码：[1306 Jump Game III.rs](./1306%20Jump%20Game%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game-iii/description/

use std::collections::VecDeque;
use std::mem;

impl Solution {
    pub fn can_reach(arr: Vec<i32>, start: i32) -> bool {
        let mut arr = arr;
        let mut state = (start, mem::replace(&mut arr[start as usize], -1));
        let mut queue = VecDeque::new();

        if state.1 == 0 {
            true
        } else {
            loop {
                for next in [state.0 - state.1, state.0 + state.1] {
                    match arr.get_mut(next as usize) {
                        None | Some(-1) => {}
                        Some(0) => return true,
                        Some(next_jump) => queue.push_back((next, mem::replace(next_jump, -1))),
                    }
                }

                if let Some(next_state) = queue.pop_front() {
                    state = next_state;
                } else {
                    break;
                }
            }

            false
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1306](https://leetcode.cn/problems/jump-game-iii/description/) · [LeetCode #1306](https://leetcode.com/problems/jump-game-iii/description/)。
