# [621. 任务调度器 (Task Scheduler)](https://leetcode.cn/problems/task-scheduler/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/task-scheduler/description/) · [LeetCode 英文题面](https://leetcode.com/problems/task-scheduler/description/) | 源码：[JavaScript](./621%20Task%20Scheduler.js) · [Go](./621%20Task%20Scheduler.go) · [Rust](./621%20Task%20Scheduler.rs)

## 题目描述

<p>给你一个用字符数组&nbsp;<code>tasks</code> 表示的 CPU 需要执行的任务列表，用字母 A 到 Z 表示，以及一个冷却时间 <code>n</code>。每个周期或时间间隔允许完成一项任务。任务可以按任何顺序完成，但有一个限制：两个<strong> 相同种类</strong> 的任务之间必须有长度为<strong>&nbsp;</strong><code>n</code><strong> </strong>的冷却时间。</p>

<p>返回完成所有任务所需要的<strong> 最短时间间隔</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block"><strong>输入：</strong>tasks = ["A","A","A","B","B","B"], n = 2</div>

<div class="example-block"><strong>输出：</strong>8</div>

<div class="example-block"><strong>解释：</strong></div>

<div class="example-block">在完成任务 A 之后，你必须等待两个间隔。对任务 B 来说也是一样。在第 3 个间隔，A 和 B 都不能完成，所以你需要待命。在第 4 个间隔，由于已经经过了 2 个间隔，你可以再次执行 A 任务。</div>

<div class="example-block">&nbsp;</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><b>输入：</b>tasks = ["A","C","A","B","D","B"], n = 1</p>

<p><b>输出：</b>6</p>

<p><b>解释：</b>一种可能的序列是：A -&gt; B -&gt; C -&gt; D -&gt; A -&gt; B。</p>

<p>由于冷却间隔为 1，你可以在完成另一个任务后重复执行这个任务。</p>
</div>

<p><strong>示例 3：</strong></p>

<div class="example-block"><strong>输入：</strong>tasks = ["A","A","A","B","B","B"], n = 3</div>

<div class="example-block"><strong>输出：</strong>10</div>

<div class="example-block"><strong>解释：</strong>一种可能的序列为：A -&gt; B -&gt; idle -&gt; idle -&gt; A -&gt; B -&gt; idle -&gt; idle -&gt; A -&gt; B。</div>

<div class="example-block">只有两种任务类型，A 和 B，需要被 3 个间隔分割。这导致重复执行这些任务的间隔当中有两次待命状态。</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tasks.length &lt;= 10<sup>4</sup></code></li>
	<li><code>tasks[i]</code> 是大写英文字母</li>
	<li><code>0 &lt;= n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 构造

> **思考**
>
> 相同任务之间至少间隔 $n$，直接模拟时间轴在任务数较大时偏慢，且冷却空档要显式填。
>
> 次数最多的任务决定「框架」： $(x-1)$ 个完整间隔加上最后一批 $s$ 个并列最多者。若任务总数更大，空档会被其余任务填满，故答案取 $\max(m, (x-1)(n+1)+s)$。

不妨设 $m$ 是任务的个数，统计每种任务出现的次数，记录在数组 `cnt` 中。

假设出现次数最多的任务为 `A`，出现次数为 $x$，则至少需要 $(x-1)\times(n+1) + 1$ 个时间单位才能安排完所有任务。如果出现次数最多的任务有 $s$ 个，则需要再加上出现次数最多的任务的个数。

答案是 $\max ((x-1) \times(n+1)+s, m)$。

时间复杂度 $O(m+|\Sigma|)$。其中 $|\Sigma|$ 是任务的种类数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Identical tasks must be at least $n$ apart. Simulating the timeline is unnecessary once the bottleneck task is known.
>
> The most frequent count $x$ builds $(x-1)$ full gaps plus $s$ tasks of that count at the end. If the total number of tasks is larger, idle slots fill, so the answer is $\max(m, (x-1)(n+1)+s)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务列表 tasks 与冷却时间 n"]) --> A["哈希表统计各任务出现次数"]
    A --> B["求最大频次 maxValue 与并列最多任务数 maxCount"]
    B --> C["计算框架所需时间 (maxValue - 1) × (n + 1) + maxCount"]
    C --> D["与总任务数 tasks.length 取较大值"]
    D --> Z(["返回最短完成时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[621 Task Scheduler.js](./621%20Task%20Scheduler.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/task-scheduler/description/
 */

/**
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
var leastInterval = function(tasks, n) {
  const map = new Map();
  let maxValue = 0;
  let maxCount = 0;

  tasks.forEach(key => {
    const value = map.has(key) ? map.get(key) + 1 : 1;
    map.set(key, value);

    if (value > maxValue) {
      maxValue = value;
      maxCount = 1;
    } else if (value === maxValue) {
      maxCount++;
    }
  });

  return Math.max(tasks.length, (maxValue - 1) * (n + 1) + maxCount);
};
```

### Go

> 源码：[621 Task Scheduler.go](./621%20Task%20Scheduler.go)

```go
// @desc see:https://leetcode.com/problems/task-scheduler/description/

func leastInterval(tasks []byte, n int) int {
	cnt := make([]int, 26)
	x := 0
	for _, c := range tasks {
		c -= 'A'
		cnt[c]++
		x = max(x, cnt[c])
	}
	s := 0
	for _, v := range cnt {
		if v == x {
			s++
		}
	}
	return max(len(tasks), (x-1)*(n+1)+s)
}
```

### Rust

> 源码：[621 Task Scheduler.rs](./621%20Task%20Scheduler.rs)

```rust
// @desc see:https://leetcode.com/problems/task-scheduler/description/

use std::collections::{BinaryHeap, VecDeque};

impl Solution {
    pub fn least_interval(tasks: Vec<char>, n: i32) -> i32 {
        let n = n + 1;
        let mut counts = [0; 26];

        for task in tasks {
            counts[usize::from(task as u8 - b'A')] += 1;
        }

        let mut ready_queue = counts
            .iter()
            .copied()
            .filter(|&count| count != 0)
            .collect::<BinaryHeap<_>>();

        let mut pending_queue = VecDeque::<(i32, i32)>::new();
        let mut time = 0;

        loop {
            let count = if let Some(&(task_time, count)) = pending_queue.front() {
                let min_time = task_time + n;

                if time == min_time {
                    pending_queue.pop_front();
                    ready_queue.push(count);
                    ready_queue.pop().unwrap()
                } else {
                    ready_queue.pop().unwrap_or_else(|| {
                        time = min_time;
                        pending_queue.pop_front();

                        count
                    })
                }
            } else if let Some(count) = ready_queue.pop() {
                count
            } else {
                break;
            };

            if count != 1 {
                pending_queue.push_back((time, count - 1));
            }

            time += 1;
        }

        time
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #621](https://leetcode.cn/problems/task-scheduler/description/) · [LeetCode #621](https://leetcode.com/problems/task-scheduler/description/)。
