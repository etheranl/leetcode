# [2534. 通过门的时间 (Time Taken to Cross the Door) 🔒](https://leetcode.cn/problems/time-taken-to-cross-the-door/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/time-taken-to-cross-the-door/description/) · [LeetCode 英文题面](https://leetcode.com/problems/time-taken-to-cross-the-door/description/) | 源码：[JavaScript](./2534%20Time%20Taken%20to%20Cross%20the%20Door.js) · [Go](./2534%20Time%20Taken%20to%20Cross%20the%20Door.go) · [Rust](./2534%20Time%20Taken%20to%20Cross%20the%20Door.rs)

## 题目描述

<p><code>n</code> 个人，按从 <code>0</code> 到 <code>n - 1</code> 编号。现在有一扇门，每个人只能通过门进入或离开一次，耗时一秒。</p>

<p>给你一个 <strong>非递减顺序</strong> 排列的整数数组 <code>arrival</code> ，数组长度为 <code>n</code> ，其中 <code>arrival[i]</code> 是第 <code>i</code> 个人到达门前的时间。另给你一个长度为 <code>n</code> 的数组 <code>state</code> ，其中 <code>state[i]</code> 是 <code>0</code> 则表示第 <code>i</code> 个人希望进入这扇门，是 <code>1</code> 则表示 TA 想要离开这扇门。</p>

<p>如果 <strong>同时</strong> 有两个或更多人想要使用这扇门，则必须遵循以下规则：</p>

<ul>
	<li>如果前一秒 <strong>没有</strong> 使用门，那么想要 <strong>离开</strong> 的人会先离开。</li>
	<li>如果前一秒使用门 <strong>进入</strong> ，那么想要 <strong>进入</strong> 的人会先进入。</li>
	<li>如果前一秒使用门 <strong>离开</strong> ，那么想要 <strong>离开</strong> 的人会先离开。</li>
	<li>如果多个人都想朝同一方向走（都进入或都离开），编号最小的人会先通过门。</li>
</ul>

<p>返回一个长度为 <code>n</code> 的数组<em> </em><code>answer</code><em> </em>，其中<em> </em><code>answer[i]</code><em> </em>是第 <code>i</code> 个人通过门的时刻（秒）。</p>
<strong>注意：</strong>

<ul>
	<li>每秒只有一个人可以通过门。</li>
	<li>为遵循上述规则，一个人可以在到达门附近后等待，而不通过门进入或离开。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arrival = [0,1,1,2,4], state = [0,1,0,0,1]
<strong>输出：</strong>[0,3,1,2,4]
<strong>解释：</strong>每秒发生的情况如下：
- t = 0 ：第 0 个人是唯一一个想要进入的人，所以 TA 可以直接进入。
- t = 1 ：第 1 个人想要离开，第 2 个人想要进入。因为前一秒有人使用门进入，所以第 2 个人先进入。
- t = 2 ：第 1 个人还是想要离开，第 3 个人想要进入。因为前一秒有人使用门进入，所以第 3 个人先进入。
- t = 3 ：第 1 个人是唯一一个想要离开的人，所以 TA 可以直接离开。
- t = 4 ：第 4 个人是唯一一个想要进入的人，所以 TA 可以直接离开。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arrival = [0,0,0], state = [1,0,1]
<strong>输出：</strong>[0,2,1]
<strong>解释：</strong>每秒发生的情况如下：
- t = 0 ：第 1 个人想要进入，但是第 0 个人和第 2 个人都想要离开。因为前一秒没有使用门，所以想要离开的人会先离开。又因为第 0 个人的编号更小，所以 TA 先离开。
- t = 1 ：第 1 个人想要进入，第 2 个人想要离开。因为前一秒有人使用门离开，所以第 2 个人先离开。
- t = 2 ：第 1 个人是唯一一个想要进入的人，所以 TA 可以直接进入。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == arrival.length == state.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= arrival[i] &lt;= n</code></li>
	<li><code>arrival</code> 按 <strong>非递减顺序</strong> 排列</li>
	<li><code>state[i]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：队列 + 模拟

> **思考**
>
> 每秒门只让一人通过；两侧都有人时沿用上一秒的方向，空闲后默认先出。按到达时间模拟即可， $n\le 10^5$ 时需避免每秒空转过久，但到达时间与 $n$ 同阶，逐秒处理仍是线性。
>
> 用两个队列分别收进入与离开的请求。时钟 $t$ 前进时把已到达者入队；两队皆非空则弹出门当前方向 $st$ 的队首，仅一队非空则改 $st$ 为该方向，皆空则把门重置为离开。每人的通过时刻写入答案。

我们定义两个队列，其中 $q[0]$ 存放想要进入的人的编号，而 $q[1]$ 存放想要离开的人的编号。

我们维护一个时间 $t$，表示当前时间，一个状态 $st$，表示当前门的状态，当 $st = 1$ 表示门没使用或者上一秒有人离开，当 $st = 0$ 表示上一秒有人进入。初始时 $t = 0$，而 $st = 1$。

我们遍历数组 $\textit{arrival}$，对于每个人，如果当前时间 $t$ 小于等于该人到达门前的时间 $\textit{arrival}[i]$，我们将该人的编号加入对应的队列 $q[\textit{state}[i]]$ 中。

然后我们判断当前队列 $q[0]$ 和 $q[1]$ 是否都不为空，如果都不为空，我们将 $q[st]$ 队列的队首元素出队，并将当前时间 $t$ 赋值给该人的通过时间；如果只有一个队列不为空，我们根据哪个队列不为空，更新 $st$ 的值，然后将该队列的队首元素出队，并将当前时间 $t$ 赋值给该人的通过时间；如果两个队列都为空，我们将 $st$ 的值更新为 $1$，表示门没使用。

接下来，我们将时间 $t$ 自增 $1$，继续遍历数组 $\textit{arrival}$，直到所有人都通过门。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示数组 $\textit{arrival}$ 的长度。

## Solution Explanation (English)

### Solution 1: Queue + Simulation

> **Thinking**
>
> The door lets one person through per second. When both sides wait, it keeps the previous direction; after idle time it prefers exit. Arrival times are $O(n)$, so a second-by-second loop stays linear.
>
> Two queues hold enter and exit requests. At time $t$, enqueue everyone who has arrived. If both queues are nonempty, pop the side $st$; if only one is nonempty, switch $st$ to that side; if both are empty, reset $st$ to exit. Record each person's crossing time.

We define two queues, where $q[0]$ stores the indices of people who want to enter, and $q[1]$ stores the indices of people who want to exit.

We maintain a variable $t$ to represent the current time, and a variable $st$ to represent the current state of the door. When $st = 1$, it means the door is not in use or someone exited in the previous second. When $st = 0$, it means someone entered in the previous second. Initially, $t = 0$ and $st = 1$.

We traverse the array $\textit{arrival}$. For each person, if the current time $t$ is less than or equal to the time the person arrives at the door $\textit{arrival}[i]$, we add the person's index to the corresponding queue $q[\textit{state}[i]]$.

Then we check if both queues $q[0]$ and $q[1]$ are not empty. If both are not empty, we dequeue the front element from the queue $q[st]$ and assign the current time $t$ to the person's passing time. If only one queue is not empty, we update the value of $st$ based on which queue is not empty, then dequeue the front element from that queue and assign the current time $t$ to the person's passing time. If both queues are empty, we update the value of $st$ to $1$, indicating the door is not in use.

Next, we increment the time $t$ by $1$ and continue traversing the array $\textit{arrival}$ until all people have passed through the door.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ represents the length of the array $\textit{arrival}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入到达时间 arrival 与方向 state"]) --> A["建进出双队列 q，时钟 t=0，方向 st=1"]
    A --> B{"还有人未入队或队列非空?"}
    B -->|"是"| C["将 arrival[i] ≤ t 的人员依次入对应队列"]
    C --> D{"判定两队列当前状态"}
    D -->|"两队非空"| E["保持方向 st 放行队首并记时刻 t"]
    D -->|"仅一队非空"| F["切换 st 为非空队方向并放行队首"]
    D -->|"两队皆空"| G["重置方向 st = 1，时钟跳过空闲"]
    E --> B
    F --> B
    G --> B
    B -->|"否"| Z(["返回每人通过门时刻数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2534 Time Taken to Cross the Door.js](./2534%20Time%20Taken%20to%20Cross%20the%20Door.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/time-taken-to-cross-the-door/description/
 */

function timeTaken(arrival, state) {
    const n = arrival.length;
    const q = [
        [],
        []
    ];
    let [t, i, st] = [
        0,
        0,
        1
    ];
    const ans = Array(n).fill(0);
    while(i < n || q[0].length || q[1].length){
        while(i < n && arrival[i] <= t){
            q[state[i]].push(i++);
        }
        if (q[0].length && q[1].length) {
            ans[q[st][0]] = t;
            q[st].shift();
        } else if (q[0].length || q[1].length) {
            st = q[0].length ? 0 : 1;
            ans[q[st][0]] = t;
            q[st].shift();
        } else {
            st = 1;
        }
        t++;
    }
    return ans;
}
```

### Go

> 源码：[2534 Time Taken to Cross the Door.go](./2534%20Time%20Taken%20to%20Cross%20the%20Door.go)

```go
// @desc see:https://leetcode.com/problems/time-taken-to-cross-the-door/description/

func timeTaken(arrival []int, state []int) []int {
	n := len(arrival)
	q := [2][]int{}
	t, i, st := 0, 0, 1
	ans := make([]int, n)

	for i < n || len(q[0]) > 0 || len(q[1]) > 0 {
		for i < n && arrival[i] <= t {
			q[state[i]] = append(q[state[i]], i)
			i++
		}

		if len(q[0]) > 0 && len(q[1]) > 0 {
			ans[q[st][0]] = t
			q[st] = q[st][1:]
		} else if len(q[0]) > 0 || len(q[1]) > 0 {
			if len(q[0]) == 0 {
				st = 1
			} else {
				st = 0
			}
			ans[q[st][0]] = t
			q[st] = q[st][1:]
		} else {
			st = 1
		}

		t++
	}

	return ans
}
```

### Rust

> 源码：[2534 Time Taken to Cross the Door.rs](./2534%20Time%20Taken%20to%20Cross%20the%20Door.rs)

```rust
// @desc see:https://leetcode.com/problems/time-taken-to-cross-the-door/description/

use std::collections::VecDeque;

impl Solution {
    pub fn time_taken(arrival: Vec<i32>, state: Vec<i32>) -> Vec<i32> {
        let n = arrival.len();
        let mut q = vec![VecDeque::new(), VecDeque::new()];
        let mut t = 0;
        let mut i = 0;
        let mut st = 1;
        let mut ans = vec![-1; n];

        while i < n || !q[0].is_empty() || !q[1].is_empty() {
            while i < n && arrival[i] <= t {
                q[state[i] as usize].push_back(i);
                i += 1;
            }

            if !q[0].is_empty() && !q[1].is_empty() {
                ans[*q[st].front().unwrap()] = t;
                q[st].pop_front();
            } else if !q[0].is_empty() || !q[1].is_empty() {
                st = if q[0].is_empty() { 1 } else { 0 };
                ans[*q[st].front().unwrap()] = t;
                q[st].pop_front();
            } else {
                st = 1;
            }

            t += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2534](https://leetcode.cn/problems/time-taken-to-cross-the-door/description/) · [LeetCode #2534](https://leetcode.com/problems/time-taken-to-cross-the-door/description/)。
