# [1606. 找到处理最多请求的服务器 (Find Servers That Handled Most Number of Requests)](https://leetcode.cn/problems/find-servers-that-handled-most-number-of-requests/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`有序集合`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-servers-that-handled-most-number-of-requests/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/description/) | 源码：[JavaScript](./1606%20Find%20Servers%20That%20Handled%20Most%20Number%20of%20Requests.js) · [Go](./1606%20Find%20Servers%20That%20Handled%20Most%20Number%20of%20Requests.go) · [Rust](./1606%20Find%20Servers%20That%20Handled%20Most%20Number%20of%20Requests.rs)

## 题目描述

<p>你有 <code>k</code>&nbsp;个服务器，编号为 <code>0</code>&nbsp;到 <code>k-1</code>&nbsp;，它们可以同时处理多个请求组。每个服务器有无穷的计算能力但是 <strong>不能同时处理超过一个请求</strong>&nbsp;。请求分配到服务器的规则如下：</p>

<ul>
	<li>第&nbsp;<code>i</code>&nbsp;（序号从 0 开始）个请求到达。</li>
	<li>如果所有服务器都已被占据，那么该请求被舍弃（完全不处理）。</li>
	<li>如果第&nbsp;<code>(i % k)</code>&nbsp;个服务器空闲，那么对应服务器会处理该请求。</li>
	<li>否则，将请求安排给下一个空闲的服务器（服务器构成一个环，必要的话可能从第 0 个服务器开始继续找下一个空闲的服务器）。比方说，如果第 <code>i</code>&nbsp;个服务器在忙，那么会查看第 <code>(i+1)</code>&nbsp;个服务器，第 <code>(i+2)</code>&nbsp;个服务器等等。</li>
</ul>

<p>给你一个 <strong>严格递增</strong>&nbsp;的正整数数组&nbsp;<code>arrival</code>&nbsp;，表示第&nbsp;<code>i</code>&nbsp;个任务的到达时间，和另一个数组&nbsp;<code>load</code>&nbsp;，其中&nbsp;<code>load[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个请求的工作量（也就是服务器完成它所需要的时间）。你的任务是找到 <strong>最繁忙的服务器</strong>&nbsp;。最繁忙定义为一个服务器处理的请求数是所有服务器里最多的。</p>

<p>请你返回包含所有&nbsp;<strong>最繁忙服务器</strong>&nbsp;序号的列表，你可以以任意顺序返回这个列表。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/load-1.png" style="height: 221px; width: 389px;" /></p>

<pre>
<strong>输入：</strong>k = 3, arrival = [1,2,3,4,5], load = [5,2,3,3,3] 
<strong>输出：</strong>[1] 
<strong>解释：</strong>
所有服务器一开始都是空闲的。
前 3 个请求分别由前 3 台服务器依次处理。
请求 3 进来的时候，服务器 0 被占据，所以它被安排到下一台空闲的服务器，也就是服务器 1 。
请求 4 进来的时候，由于所有服务器都被占据，该请求被舍弃。
服务器 0 和 2 分别都处理了一个请求，服务器 1 处理了两个请求。所以服务器 1 是最忙的服务器。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>k = 3, arrival = [1,2,3,4], load = [1,2,1,2]
<strong>输出：</strong>[0]
<strong>解释：</strong>
前 3 个请求分别被前 3 个服务器处理。
请求 3 进来，由于服务器 0 空闲，它被服务器 0 处理。
服务器 0 处理了两个请求，服务器 1 和 2 分别处理了一个请求。所以服务器 0 是最忙的服务器。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>k = 3, arrival = [1,2,3], load = [10,12,11]
<strong>输出：</strong>[0,1,2]
<strong>解释：</strong>每个服务器分别处理了一个请求，所以它们都是最忙的服务器。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>k = 3, arrival = [1,2,3,4,8,9,10], load = [5,2,10,3,1,2,2]
<strong>输出：</strong>[1]
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>k = 1, arrival = [1], load = [1]
<strong>输出：</strong>[0]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arrival.length, load.length &lt;= 10<sup>5</sup></code></li>
	<li><code>arrival.length == load.length</code></li>
	<li><code>1 &lt;= arrival[i], load[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>arrival</code>&nbsp;保证 <strong>严格递增</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：有序集合 + 优先队列

> **思考**
>
> 请求数与服务器数均可到 $10^5$，对每个请求线性扫描 $k$ 台机器会超时。需要在空闲集合中快速找到编号不小于 $i \bmod k$ 的第一台，若无则回到编号最小者。
>
> 忙机按结束时间出队后应立刻回到空闲集合，因此用优先队列维护 $(\textit{end},\textit{server})$，用有序集合维护空闲编号。
>
> 请求到达时先释放所有已完成的任务，再在 $\textit{free}$ 上 $\texttt{bisect\_left}(i \bmod k)$；同时用数组 $\textit{cnt}$ 统计处理次数，最后收集达到最大值的编号。

题目求的是最繁忙的服务器列表，因此可以想到用**哈希表**记录每个服务器处理的任务数，然后获取所有处理了最大任务数 mx 的服务器列表即可。关键的问题就在于，求出每个任务分配给了哪台服务器处理。

我们用 有序集合 free 存放所有的空闲服务器，优先队列 busy 存放正在处理请求的服务器的处理结束时间和对应的服务器编号，即二元组 `(end, server)`，优先队列满足队首元素的处理结束时间最小，用一个哈希表 cnt 记录每台服务器处理的任务数。

当第 i 个请求到达时，如果 busy 不为空，我们循环判断 busy 队首的任务结束时间是否小于等于当前请求的到达时间 `arrival[i]`，即 start。如果是，说明队首任务在此时刻已经处理结束，可以从 busy 队列中移出，循环判断。

接下来，如果 free 为空，说明当前没有空闲服务器能够处理第 i 个请求，直接 continue 丢弃；否则，查找 free 中大于等于 `i % k` 的第一个服务器，如果查找成功，那么由该服务器来处理该请求，否则，由 free 的第一个服务器（编号最小）来处理。假设该服务器是 server, 那么 `cnt[server]` 加 1，同时将二元组 `(end, server)` 放入优先队列 busy 中，并且将该 server 中有序集合 free 中移出。

最后，只需要获取 cnt 中的最大值 mx，找出处理了 mx 个任务数的服务器列表，即为答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Both $k$ and the number of requests can be $10^5$, so scanning all servers per request is too slow. We need the idle server with id at least $i \bmod k$, wrapping to the smallest id if none exists.
>
> Busy servers should rejoin the idle set when they finish, so a heap stores $(\textit{end},\textit{server})$ and an ordered set stores free ids.
>
> On each arrival, release finished jobs, then $\texttt{bisect\_left}(i \bmod k)$ in $\textit{free}$. Array $\textit{cnt}$ records load; the answer is every id that attains the maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入服务器数 k、arrival 与 load"]) --> A["初始化空闲有序集合 free = {0..k-1} 与忙碌最小堆 busy"]
    A --> B["按序处理第 i 个请求：释放 busy 中结束时间 ≤ arrival[i] 的机器回 free"]
    B --> C{"空闲集合 free 非空?"}
    C -->|"否"| D["直接丢弃该请求，继续下一请求"]
    C -->|"是"| E["在 free 中二分找 ≥ i % k 的首个编号（无则取最小编号）"]
    E --> F["移出 free 并入 busy 堆（结束时间 arrival[i]+load[i]），计数 cnt[s]++"]
    D --> B
    F --> B
    B -->|"全部请求处理完"| Z(["返回 cnt 最大的服务器编号列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1606 Find Servers That Handled Most Number of Requests.js](./1606%20Find%20Servers%20That%20Handled%20Most%20Number%20of%20Requests.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/description/
 */

/**
 * @param {number} k
 * @param {number[]} arrival
 * @param {number[]} load
 * @return {number[]}
 */
function busiestServers(k, arrival, load) {
    const free = new _PQ((a, b)=>a - b);
    for(let i = 0; i < k; ++i){
        free.enqueue(i);
    }
    const busy = new _PQ((a, b)=>a[0] - b[0]);
    const cnt = Array(k).fill(0);
    for(let i = 0; i < arrival.length; ++i){
        const start = arrival[i];
        const end = start + load[i];
        while(!busy.isEmpty() && busy.front()[0] <= start){
            const server = busy.dequeue()[1];
            free.enqueue(i + (server - i % k + k) % k);
        }
        if (free.isEmpty()) {
            continue;
        }
        const server = free.dequeue() % k;
        ++cnt[server];
        busy.enqueue([
            end,
            server
        ]);
    }
    let mx = 0;
    for (const v of cnt){
        mx = Math.max(mx, v);
    }
    const ans = [];
    for(let i = 0; i < k; ++i){
        if (cnt[i] === mx) {
            ans.push(i);
        }
    }
    return ans;
}

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[1606 Find Servers That Handled Most Number of Requests.go](./1606%20Find%20Servers%20That%20Handled%20Most%20Number%20of%20Requests.go)

```go
// @desc see:https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/description/

func busiestServers(k int, arrival, load []int) (ans []int) {
	free := redblacktree.NewWithIntComparator()
	for i := 0; i < k; i++ {
		free.Put(i, nil)
	}
	busy := hp{}
	cnt := make([]int, k)
	for i, t := range arrival {
		for len(busy) > 0 && busy[0].end <= t {
			free.Put(busy[0].server, nil)
			heap.Pop(&busy)
		}
		if free.Size() == 0 {
			continue
		}
		p, _ := free.Ceiling(i % k)
		if p == nil {
			p = free.Left()
		}
		server := p.Key.(int)
		cnt[server]++
		heap.Push(&busy, pair{t + load[i], server})
		free.Remove(server)
	}
	mx := slices.Max(cnt)
	for i, v := range cnt {
		if v == mx {
			ans = append(ans, i)
		}
	}
	return
}

type pair struct{ end, server int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].end < h[j].end }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[1606 Find Servers That Handled Most Number of Requests.rs](./1606%20Find%20Servers%20That%20Handled%20Most%20Number%20of%20Requests.rs)

```rust
// @desc see:https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/description/

use std::cmp::Reverse;
use std::collections::{BTreeSet, BinaryHeap};

impl Solution {
    pub fn busiest_servers(k: i32, arrival: Vec<i32>, load: Vec<i32>) -> Vec<i32> {
        let mut free: BTreeSet<i32> = (0..k).collect();
        let mut busy = BinaryHeap::new();
        let mut cnt = vec![0; k as usize];
        for i in 0..arrival.len() {
            let start = arrival[i];
            let end = start + load[i];
            loop {
                match busy.peek() {
                    Some(&Reverse((t, server))) if t <= start => {
                        busy.pop();
                        free.insert(server);
                    }
                    _ => break,
                }
            }
            if free.is_empty() {
                continue;
            }
            let j = i as i32 % k;
            let server = match free.range(j..).next() {
                Some(&server) => server,
                None => *free.iter().next().unwrap(),
            };
            cnt[server as usize] += 1;
            busy.push(Reverse((end, server)));
            free.remove(&server);
        }
        let mx = *cnt.iter().max().unwrap();
        (0..k).filter(|&i| cnt[i as usize] == mx).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1606](https://leetcode.cn/problems/find-servers-that-handled-most-number-of-requests/description/) · [LeetCode #1606](https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/description/)。
