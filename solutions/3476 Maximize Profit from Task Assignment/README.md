# [3476. 最大化任务分配的利润 (Maximize Profit from Task Assignment) 🔒](https://leetcode.cn/problems/maximize-profit-from-task-assignment/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-profit-from-task-assignment/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-profit-from-task-assignment/description/) | 源码：[JavaScript](./3476%20Maximize%20Profit%20from%20Task%20Assignment.js) · [Go](./3476%20Maximize%20Profit%20from%20Task%20Assignment.go) · [Rust](./3476%20Maximize%20Profit%20from%20Task%20Assignment.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>workers</code>，其中&nbsp;<code>workers[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个工人的技能等级。同时给定一个 2 维数组&nbsp;<code>tasks</code>，其中：</p>

<ul>
	<li><code>tasks[i][0]</code>&nbsp;表示完成任务所需的技能要求。</li>
	<li><code>tasks[i][1]</code>&nbsp;表示完成任务的收益。</li>
</ul>

<p>每一个工人 <strong>最多</strong>&nbsp;能完成一个任务，并且只有在他们的技能等级 <strong>等于</strong>&nbsp;任务的技能要求时才能获取此任务。今天又有一名 <strong>额外</strong> 工人加入，他可以承接任何任务，<strong>无论</strong>&nbsp;技能要求如何。</p>

<p>返回按照最优方式分配任务给工人所能获得的 <strong>最大</strong> 总利润。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>workers = [1,2,3,4,5], tasks = [[1,100],[2,400],[3,100],[3,400]]</span></p>

<p><span class="example-io"><b>输出：</b>1000</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>工人 0 完成任务 0。</li>
	<li>工人 1 完成任务 1。</li>
	<li>工人 2 完成任务 3。</li>
	<li>额外工人完成任务 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>workers = [10,10000,100000000], tasks = [[1,100]]</span></p>

<p><strong>输出：</strong><span class="example-io">100</span></p>

<p><strong>解释：</strong></p>

<p>由于没有工人满足技能需求，只有额外工人能够完成任务 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>workers = [7], tasks = [[3,3],[3,3]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>额外工人完成任务 1。由于没有任务的技能需求为 7，工人 0 无法工作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= workers.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= workers[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= tasks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>tasks[i].length == 2</code></li>
	<li><code>1 &lt;= tasks[i][0], tasks[i][1] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 优先队列

> **思考**
>
> 工人只能做技能相同的任务，每人至多一个，另可额外完成任意一个剩余任务。 $n,m\le 10^5$，应按利润取最大。
>
> 先让每个工人拿走其技能下当前最大利润，再用一个「额外任务」从所有剩余里取最大。顺序上工人先取，避免把本该给工人的最大值留给额外名额。
>
> 哈希表把利润放进各技能的有序集合。工人弹最大；最后再扫一遍剩余堆顶，加上其中的全局最大。

由于每个任务只能被一个特定技能的工人完成，因此，我们可以将任务按技能要求分组，放在一个哈希表 $d$ 中，其中键是技能要求，值是一个优先队列，按照利润从大到小排序。

然后，我们遍历工人，对于每个工人，我们从哈希表 $d$ 中找到其技能要求对应的优先队列，取出队首元素，即该工人能获得的最大利润，然后将其从优先队列中移除。如果优先队列为空，我们将其从哈希表中移除。

最后，我们将剩余任务中的最大利润加到结果中。

时间复杂度 $O((n + m) \log m)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别是工人和任务的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Priority Queue

> **Thinking**
>
> A worker may take one same-skill task, and we may assign one extra leftover task to anyone. $n,m\le 10^5$, so we should always take the current best profit.
>
> Each worker first pops the best task of that skill; the extra slot then takes the global leftover maximum. Workers go first so their best task is not reserved for the extra slot.
>
> A hash map stores profits in a sorted list per skill. Workers pop the max; a final scan of leftover tops adds the global maximum.

Since each task can only be completed by a worker with a specific skill, we can group the tasks by skill requirements and store them in a hash table $d$, where the key is the skill requirement and the value is a priority queue sorted by profit in descending order.

Then, we iterate through the workers. For each worker, we find the corresponding priority queue in the hash table $d$ based on their skill requirement, take the front element (i.e., the maximum profit the worker can earn), and remove it from the priority queue. If the priority queue is empty, we remove it from the hash table.

Finally, we add the maximum profit from the remaining tasks to the result.

The time complexity is $O((n + m) \log m)$, and the space complexity is $O(m)$, where $n$ and $m$ are the number of workers and tasks, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 workers 与 tasks"]) --> A["按技能分组存储任务利润并降序排列"]
    A --> B["遍历每位工人，弹出对应技能最高利润累加"]
    B --> C["扫描所有技能组剩余未分配的最大利润"]
    C --> D["选出全局最大剩余利润作为额外任务加入总额"]
    D --> Z(["返回最大总利润"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3476 Maximize Profit from Task Assignment.js](./3476%20Maximize%20Profit%20from%20Task%20Assignment.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-profit-from-task-assignment/description/
 */

/**
 * @param {number[]} workers
 * @param {number[][]} tasks
 * @return {number}
 */
var maxProfit = function(workers, tasks) {
  const map = new Map();

  for (const [skill, profit] of tasks) {
    if (!map.has(skill)) {
      map.set(skill, []);
    }
    map.get(skill).push(profit);
  }

  for (const [skill, profits] of map) {
    profits.sort((a, b) => b - a);
  }

  let totalProfit = 0;

  for (const worker of workers) {
    if (map.has(worker) && map.get(worker).length > 0) {
      totalProfit += map.get(worker).shift();
      if (map.get(worker).length === 0) {
        map.delete(worker);
      }
    }
  }

  let maxRemainingProfit = 0;
  for (const profits of map.values()) {
    if (profits.length > 0) {
      maxRemainingProfit = Math.max(maxRemainingProfit, profits[0]);
    }
  }

  return totalProfit + maxRemainingProfit;
};
```

### Go

> 源码：[3476 Maximize Profit from Task Assignment.go](./3476%20Maximize%20Profit%20from%20Task%20Assignment.go)

```go
// @desc see:https://leetcode.com/problems/maximize-profit-from-task-assignment/description/

func maxProfit(workers []int, tasks [][]int) (ans int64) {
	d := make(map[int]*hp)
	for _, t := range tasks {
		skill, profit := t[0], t[1]
		if _, ok := d[skill]; !ok {
			d[skill] = &hp{}
		}
		d[skill].push(profit)
	}
	for _, skill := range workers {
		if _, ok := d[skill]; !ok {
			continue
		}
		ans += int64(d[skill].pop())
		if d[skill].Len() == 0 {
			delete(d, skill)
		}
	}
	mx := 0
	for _, pq := range d {
		for pq.Len() > 0 {
			mx = max(mx, pq.pop())
		}
	}
	ans += int64(mx)
	return
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
func (h *hp) push(v int) { heap.Push(h, v) }
func (h *hp) pop() int   { return heap.Pop(h).(int) }
```

### Rust

> 源码：[3476 Maximize Profit from Task Assignment.rs](./3476%20Maximize%20Profit%20from%20Task%20Assignment.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-profit-from-task-assignment/description/

use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn max_profit(workers: Vec<i32>, tasks: Vec<Vec<i32>>) -> i64 {
        let mut d: HashMap<i32, BinaryHeap<i32>> = HashMap::new();
        for t in &tasks {
            d.entry(t[0]).or_default().push(t[1]);
        }

        let mut ans = 0i64;
        for skill in &workers {
            if let Some(pq) = d.get_mut(skill)
                && let Some(p) = pq.pop()
            {
                ans += p as i64;
            }
        }

        let mut mx = 0i32;
        for pq in d.values() {
            if let Some(&p) = pq.peek() {
                mx = mx.max(p);
            }
        }
        ans + mx as i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3476](https://leetcode.cn/problems/maximize-profit-from-task-assignment/description/) · [LeetCode #3476](https://leetcode.com/problems/maximize-profit-from-task-assignment/description/)。
