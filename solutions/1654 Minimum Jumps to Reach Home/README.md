# [1654. 到家的最少跳跃次数 (Minimum Jumps to Reach Home)](https://leetcode.cn/problems/minimum-jumps-to-reach-home/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-jumps-to-reach-home/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-jumps-to-reach-home/description/) | 源码：[JavaScript](./1654%20Minimum%20Jumps%20to%20Reach%20Home.js) · [Go](./1654%20Minimum%20Jumps%20to%20Reach%20Home.go) · [Rust](./1654%20Minimum%20Jumps%20to%20Reach%20Home.rs)

## 题目描述

<p>有一只跳蚤的家在数轴上的位置 <code>x</code> 处。请你帮助它从位置 <code>0</code> 出发，到达它的家。</p>

<p>跳蚤跳跃的规则如下：</p>

<ul>
	<li>它可以 <strong>往前</strong> 跳恰好 <code>a</code> 个位置（即往右跳）。</li>
	<li>它可以 <strong>往后</strong> 跳恰好 <code>b</code> 个位置（即往左跳）。</li>
	<li>它不能 <strong>连续</strong> 往后跳 <code>2</code> 次。</li>
	<li>它不能跳到任何 <code>forbidden</code> 数组中的位置。</li>
</ul>

<p>跳蚤可以往前跳 <strong>超过</strong> 它的家的位置，但是它 <strong>不能跳到负整数</strong> 的位置。</p>

<p>给你一个整数数组 <code>forbidden</code> ，其中 <code>forbidden[i]</code> 是跳蚤不能跳到的位置，同时给你整数 <code>a</code>， <code>b</code> 和 <code>x</code> ，请你返回跳蚤到家的最少跳跃次数。如果没有恰好到达 <code>x</code> 的可行方案，请你返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>forbidden = [14,4,18,1,15], a = 3, b = 15, x = 9
<b>输出：</b>3
<b>解释：</b>往前跳 3 次（0 -> 3 -> 6 -> 9），跳蚤就到家了。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>forbidden = [8,3,16,6,12,20], a = 15, b = 13, x = 11
<b>输出：</b>-1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>forbidden = [1,6,2,14,5,17,4], a = 16, b = 9, x = 7
<b>输出：</b>2
<b>解释：</b>往前跳一次（0 -> 16），然后往回跳一次（16 -> 7），跳蚤就到家了。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= forbidden.length <= 1000</code></li>
	<li><code>1 <= a, b, forbidden[i] <= 2000</code></li>
	<li><code>0 <= x <= 2000</code></li>
	<li><code>forbidden</code> 中所有位置互不相同。</li>
	<li>位置 <code>x</code> 不在 <code>forbidden</code> 中。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 前跳 $a$、后跳 $b$ 且不能连续后跳，还有禁止坐标，求到 $x$ 的最少步数。状态是（位置，上一步是否可后跳），边权均为 $1$，适合 BFS。
>
> 位置可能越过 $x$ 再回来，需要右界：综合 $a,b$ 与禁区范围，取 $6000$ 即可覆盖所有有用状态。
>
> 队列存 $(i,k)$， $k=1$ 表示可以后跳；访问过的 $(i,k)$ 不再入队，禁区与越界丢弃。

我们可以将跳蚤的位置和跳跃方向作为状态，使用 BFS 搜索最短路径。本题比较关键的地方在于确定右边界，即跳蚤最远能跳到哪里。

如果 $a \geq b$，即往前跳的距离大于往后跳的距离，那么如果跳蚤在位置大于 $x+b$ 的地方，它就不能再往前跳了，因为跳蚤不能连续往后跳两次，如果继续往前跳，那么永远无法跳到 $x$ 的位置。因此，如果 $a \geq b$，那么右边界可以是 $x+b$。

如果 $a \lt b$，即往前跳的距离小于往后跳的距离，那么如果跳蚤所在的位置减去 $b$ 超过 $2000$，此时选择往后跳，否则往前跳。因此，如果 $a \lt b$，那么右边界不超过 $6000$。

综上，我们可以将右边界设置为 $6000$。

接下来，我们使用 BFS 搜索最短路径。我们使用一个队列，初始时将跳蚤的位置和跳跃方向作为状态加入队列。每次从队列中取出一个状态，如果该状态的位置等于 $x$，那么我们就找到了一条从初始状态到达目标状态的路径，返回当前的步数即可。否则，我们将当前状态的下一个状态加入队列，下一个状态有两种情况：

- 往前跳，跳跃方向为 $1$；
- 当前跳跃方向为 $1$ 时，往后跳，跳跃方向为 $0$。

注意，我们需要判断下一个状态是否合法，即下一个状态的位置不超过右边界，且不在禁止的位置中，且未被访问过。

如果队列为空，说明无法到达目标位置，返回 $-1$。

时间复杂度 $O(M)$，空间复杂度 $O(M)$。其中 $M$ 是右边界，本题中 $M \leq 6000$。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> We jump $+a$ or $-b$ (never twice backward) and avoid forbidden cells. A state is (position, whether a backward jump is allowed); all edges have length $1$, so BFS is shortest.
>
> We may overshoot $x$ and return, so a right bound is needed. $6000$ covers the useful positions given $a$, $b$, and the forbidden range.
>
> The queue stores $(i,k)$ with $k=1$ meaning a backward jump is allowed. Seen pairs $(i,k)$ are skipped; forbidden or out-of-range cells are dropped.

We can use the position and jumping direction of the flea as the state, and use BFS to search for the shortest path. The key point of this problem is to determine the right boundary, that is, how far the flea can jump.

If $a \geq b$, that is, the distance to jump forward is greater than the distance to jump backward, then if the flea is in a position greater than $x+b$, it can no longer jump forward, because the flea cannot jump backward consecutively. If it continues to jump forward, it will never be able to jump to the position $x$. Therefore, if $a \geq b$, the right boundary can be $x+b$.

If $a < b$, that is, the distance to jump forward is less than the distance to jump backward, then if the position of the flea minus $b$ exceeds $2000$, choose to jump backward, otherwise jump forward. Therefore, if $a < b$, the right boundary does not exceed $6000$.

In summary, we can set the right boundary to $6000$.

Next, we use BFS to search for the shortest path. We use a queue, initially adding the position and jumping direction of the flea as the state to the queue. Each time we take a state from the queue, if the position of this state is equal to $x$, then we have found a path from the initial state to the target state, and we can return the current number of steps. Otherwise, we add the next state of the current state to the queue. There are two cases for the next state:

- Jump forward, the jumping direction is $1$;
- When the current jumping direction is $1$, jump backward, the jumping direction is $0$.

Note that we need to judge whether the next state is legal, that is, the position of the next state does not exceed the right boundary, is not in the forbidden position, and has not been visited.

If the queue is empty, it means that the target position cannot be reached, return $-1$.

The time complexity is $O(M)$, and the space complexity is $O(M)$, where $M$ is the right boundary, and in this problem, $M \leq 6000$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入禁区 forbidden, 前跳 a, 后跳 b, 终点 x"]) --> A["禁区入集合 s, 队列与 vis 放入起点 (0, 1)"]
    A --> B{"按层 BFS 弹出 (pos, canBack)"}
    B --> C{"pos 等于 x?"}
    C -->|"是"| Z(["返回当前步数 ans"])
    C -->|"否"| D["尝试前跳 pos + a 并允许下一跳后退"]
    D --> E{"canBack 为 1?"}
    E -->|"是"| F["尝试后跳 pos - b 并禁止连续后退"]
    E -->|"否"| G["过滤越界 [0, 6000)、禁区及已访问状态后入队"]
    F --> G
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1654 Minimum Jumps to Reach Home.js](./1654%20Minimum%20Jumps%20to%20Reach%20Home.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-jumps-to-reach-home/description/
 */

/**
 * @param {number[]} forbidden
 * @param {number} a
 * @param {number} b
 * @param {number} x
 * @return {number}
 */
function minimumJumps(forbidden, a, b, x) {
    const s = new Set(forbidden);
    const q = [
        [
            0,
            1
        ]
    ];
    const n = 6000;
    const vis = Array.from({
        length: n
    }, ()=>[
            false,
            false
        ]);
    vis[0][1] = true;
    for(let ans = 0; q.length; ++ans){
        for(let t = q.length; t; --t){
            const [i, k] = q.shift();
            if (i === x) {
                return ans;
            }
            const nxt = [
                [
                    i + a,
                    1
                ]
            ];
            if (k & 1) {
                nxt.push([
                    i - b,
                    0
                ]);
            }
            for (const [j, k] of nxt){
                if (j >= 0 && j < n && !s.has(j) && !vis[j][k]) {
                    vis[j][k] = true;
                    q.push([
                        j,
                        k
                    ]);
                }
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[1654 Minimum Jumps to Reach Home.go](./1654%20Minimum%20Jumps%20to%20Reach%20Home.go)

```go
// @desc see:https://leetcode.com/problems/minimum-jumps-to-reach-home/description/

func minimumJumps(forbidden []int, a int, b int, x int) (ans int) {
	s := map[int]bool{}
	for _, v := range forbidden {
		s[v] = true
	}
	q := [][2]int{[2]int{0, 1}}
	const n = 6000
	vis := make([][2]bool, n)
	vis[0][1] = true
	for ; len(q) > 0; ans++ {
		for t := len(q); t > 0; t-- {
			p := q[0]
			q = q[1:]
			i, k := p[0], p[1]
			if i == x {
				return
			}
			nxt := [][2]int{[2]int{i + a, 1}}
			if k&1 == 1 {
				nxt = append(nxt, [2]int{i - b, 0})
			}
			for _, e := range nxt {
				j, l := e[0], e[1]
				if j >= 0 && j < n && !s[j] && !vis[j][l] {
					q = append(q, [2]int{j, l})
					vis[j][l] = true
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[1654 Minimum Jumps to Reach Home.rs](./1654%20Minimum%20Jumps%20to%20Reach%20Home.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-jumps-to-reach-home/description/

impl Solution {
    pub fn minimum_jumps(forbidden: Vec<i32>, a: i32, b: i32, x: i32) -> i32 {
        if x == 0 {
            return 0;
        }
        let a = a as usize;
        let b = b as usize;
        let x = x as usize;

        let mut visited = vec![0; 6000];
        visited[0] = 2;
        for i in forbidden.iter() {
            visited[(*i) as usize] = 2;
        }
        let mut q = std::collections::VecDeque::new();

        q.push_back((0, 0, true));

        while let Some((p, c, forward)) = q.pop_front() {
            if p + a == x {
                return c + 1;
            }
            if p + a < 6000 && visited[p + a] != 2 {
                visited[p + a] = 2;
                q.push_back((p + a, c + 1, true));
            }

            if forward && p > b {
                if p - b == x {
                    return c + 1;
                }
                if visited[p - b] == 0 {
                    visited[p - b] = 1;
                    q.push_back((p - b, c + 1, false));
                }
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #1654](https://leetcode.cn/problems/minimum-jumps-to-reach-home/description/) · [LeetCode #1654](https://leetcode.com/problems/minimum-jumps-to-reach-home/description/)。
