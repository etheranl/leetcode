# [1345. 跳跃游戏 IV (Jump Game IV)](https://leetcode.cn/problems/jump-game-iv/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game-iv/description/) | 源码：[JavaScript](./1345%20Jump%20Game%20IV.js) · [Go](./1345%20Jump%20Game%20IV.go) · [Rust](./1345%20Jump%20Game%20IV.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>&nbsp;，你一开始在数组的第一个元素处（下标为 0）。</p>

<p>每一步，你可以从下标&nbsp;<code>i</code>&nbsp;跳到下标&nbsp;<code>i + 1</code> 、<code>i - 1</code> 或者 <code>j</code> ：</p>

<ul>
	<li><code>i + 1</code> 需满足：<code>i + 1 &lt; arr.length</code></li>
	<li><code>i - 1</code>&nbsp;需满足：<code>i - 1 &gt;= 0</code></li>
	<li><code>j</code>&nbsp;需满足：<code>arr[i] == arr[j]</code>&nbsp;且&nbsp;<code>i != j</code></li>
</ul>

<p>请你返回到达数组最后一个元素的下标处所需的&nbsp;<strong>最少操作次数</strong>&nbsp;。</p>

<p>注意：任何时候你都不能跳到数组外面。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [100,-23,-23,404,100,23,23,23,3,404]
<strong>输出：</strong>3
<strong>解释：</strong>那你需要跳跃 3 次，下标依次为 0 --&gt; 4 --&gt; 3 --&gt; 9 。下标 9 为数组的最后一个元素的下标。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [7]
<strong>输出：</strong>0
<strong>解释：</strong>一开始就在最后一个元素处，所以你不需要跳跃。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [7,6,9,6,9,6,9,7]
<strong>输出：</strong>1
<strong>解释：</strong>你可以直接从下标 0 处跳到下标 7 处，也就是数组的最后一个元素处。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>1 &lt;= arr.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>8</sup>&nbsp;&lt;= arr[i] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每步可到相邻下标或任一等值下标，求到末尾的最少步数。 $n \le 5 \times 10^4$，同一值的下标列表若反复遍历会退化。按层 BFS，出队时把 $i\pm 1$ 以及同值下标入队，并用 $\textit{pop}$ 清空该值的列表，保证每条同值边只用一次。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A jump may go to a neighbor or to any equal value; we want the fewest jumps to the last index. $n \le 5 \times 10^4$, so rescanning an equal-value list is too slow. Layered BFS enqueues $i\pm 1$ and the equal indices, then $\textit{pop}$s that value's list so each such edge is used once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["哈希表 g 记录每个值对应的下标列表"]
    A --> B["队列初始化起点 0, 标记 vis[0] = true"]
    B --> C["按层 BFS 出队当前下标 i"]
    C --> D{"i 等于末尾 n - 1?"}
    D -->|"是"| Z(["返回当前步数 ans"])
    D -->|"否"| E["扩展未访问的 i±1 与同值列表 g[arr[i]]"]
    E --> F["清空 g[arr[i]] 避免同值边重复遍历"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1345 Jump Game IV.js](./1345%20Jump%20Game%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game-iv/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function minJumps(arr) {
    const g = new Map();
    const n = arr.length;
    for(let i = 0; i < n; ++i){
        if (!g.has(arr[i])) {
            g.set(arr[i], []);
        }
        g.get(arr[i]).push(i);
    }
    let q = [
        0
    ];
    const vis = Array(n).fill(false);
    vis[0] = true;
    for(let ans = 0;; ++ans){
        const nq = [];
        for (const i of q){
            if (i === n - 1) {
                return ans;
            }
            for (const j of g.get(arr[i])){
                if (!vis[j]) {
                    vis[j] = true;
                    nq.push(j);
                }
            }
            g.get(arr[i]).length = 0;
            for (const j of [
                i - 1,
                i + 1
            ]){
                if (j >= 0 && j < n && !vis[j]) {
                    vis[j] = true;
                    nq.push(j);
                }
            }
        }
        q = nq;
    }
}
```

### Go

> 源码：[1345 Jump Game IV.go](./1345%20Jump%20Game%20IV.go)

```go
// @desc see:https://leetcode.com/problems/jump-game-iv/description/

func minJumps(arr []int) int {
	g := map[int][]int{}
	for i, x := range arr {
		g[x] = append(g[x], i)
	}
	n := len(arr)
	q := []int{0}
	vis := make([]bool, n)
	vis[0] = true
	for ans := 0; ; ans++ {
		for k := len(q); k > 0; k-- {
			i := q[0]
			q = q[1:]
			if i == n-1 {
				return ans
			}
			for _, j := range g[arr[i]] {
				if !vis[j] {
					vis[j] = true
					q = append(q, j)
				}
			}
			g[arr[i]] = nil
			for _, j := range []int{i - 1, i + 1} {
				if 0 <= j && j < n && !vis[j] {
					vis[j] = true
					q = append(q, j)
				}
			}
		}
	}
}
```

### Rust

> 源码：[1345 Jump Game IV.rs](./1345%20Jump%20Game%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game-iv/description/

use std::collections::{HashMap, VecDeque};

impl Solution {
    fn add_to_graph(graph: &mut HashMap<i32, Vec<usize>>, (index, value): (usize, i32)) {
        graph
            .entry(value)
            .and_modify(|indices| indices.push(index))
            .or_insert_with(|| vec![index]);
    }

    pub fn min_jumps(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let mut result = 0;

        if n != 1 {
            let target = n - 1;
            let mut iter = arr.iter().copied().enumerate();
            let mut graph = HashMap::new();
            let mut prev = iter.next().unwrap();

            'outer: loop {
                if let Some(current) = iter.next() {
                    if current.1 != prev.1 {
                        Self::add_to_graph(&mut graph, prev);
                        Self::add_to_graph(&mut graph, current);

                        prev = current;

                        loop {
                            if let Some(current) = iter.next() {
                                if current.1 == prev.1 {
                                    break;
                                }

                                Self::add_to_graph(&mut graph, current);

                                prev = current;
                            } else {
                                break 'outer;
                            }
                        }
                    }

                    prev = current;
                } else {
                    Self::add_to_graph(&mut graph, prev);

                    break;
                }
            }

            let mut queue = VecDeque::from([0]);
            let mut visited = vec![false; n];

            visited[0] = true;

            'outer: loop {
                result += 1;

                for _ in 0..queue.len() {
                    let current = queue.pop_front().unwrap();

                    if let Some(indices) = graph.remove(&arr[current]) {
                        for index in indices {
                            if index == target {
                                break 'outer;
                            }

                            if let visited_value @ false = &mut visited[index] {
                                *visited_value = true;

                                queue.push_back(index);
                            }
                        }
                    }

                    for index in [current.wrapping_sub(1), current + 1] {
                        if index == target {
                            break 'outer;
                        }

                        if let Some(visited_value @ false) = visited.get_mut(index) {
                            *visited_value = true;

                            queue.push_back(index);
                        }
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
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1345](https://leetcode.cn/problems/jump-game-iv/description/) · [LeetCode #1345](https://leetcode.com/problems/jump-game-iv/description/)。
