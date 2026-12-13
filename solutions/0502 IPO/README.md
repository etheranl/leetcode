# [502. IPO](https://leetcode.cn/problems/ipo/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/ipo/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ipo/description/) | 源码：[JavaScript](./502%20IPO.js) · [Go](./502%20IPO.go) · [Rust](./502%20IPO.rs)

## 题目描述

<p>假设 力扣（LeetCode）即将开始 <strong>IPO</strong> 。为了以更高的价格将股票卖给风险投资公司，力扣 希望在 IPO 之前开展一些项目以增加其资本。 由于资源有限，它只能在 IPO 之前完成最多 <code>k</code> 个不同的项目。帮助 力扣 设计完成最多 <code>k</code> 个不同项目后得到最大总资本的方式。</p>

<p>给你 <code>n</code> 个项目。对于每个项目 <code>i</code><strong> </strong>，它都有一个纯利润 <code>profits[i]</code> ，和启动该项目需要的最小资本 <code>capital[i]</code> 。</p>

<p>最初，你的资本为 <code>w</code> 。当你完成一个项目时，你将获得纯利润，且利润将被添加到你的总资本中。</p>

<p>总而言之，从给定项目中选择 <strong>最多</strong> <code>k</code> 个不同项目的列表，以 <strong>最大化最终资本</strong> ，并输出最终可获得的最多资本。</p>

<p>答案保证在 32 位有符号整数范围内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>k = 2, w = 0, profits = [1,2,3], capital = [0,1,1]
<strong>输出：</strong>4
<strong>解释：
</strong>由于你的初始资本为 0，你仅可以从 0 号项目开始。
在完成后，你将获得 1 的利润，你的总资本将变为 1。
此时你可以选择开始 1 号或 2 号项目。
由于你最多可以选择两个项目，所以你需要完成 2 号项目以获得最大的资本。
因此，输出最后最大化的资本，为 0 + 1 + 3 = 4。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>k = 3, w = 0, profits = [1,2,3], capital = [0,1,2]
<strong>输出：</strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= w &lt;= 10<sup>9</sup></code></li>
	<li><code>n == profits.length</code></li>
	<li><code>n == capital.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= profits[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= capital[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（双堆）

> **思考**
>
> 每次在资本允许的项目中选利润最大者，共做 $k$ 次。若每次扫描全部项目， $O(kn)$ 在 $n,k \le 10^5$ 下偏慢。
>
> 资本门槛只升不降，因此可先按启动资本建小根堆；当前资本够格的项目再进入按利润排序的大根堆。每次从大根堆取出最大利润并更新资本。两个堆保证「刚解锁」与「最优可选」都是堆顶操作，总复杂度受排序与堆操作支配。

将每个项目放入优先队列 $q_1$ 中，按照启动资本从小到大排序。如果堆顶元素启动资本不超过当前已有的资金，则循环弹出，放入另一个优先队列 $q_2$ 中，按照纯利润从大到小排序。取出当前利润最大的项目，将其纯利润加入到当前资金中，重复上述操作 $k$ 次。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为项目数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each of the $k$ choices should take the most profitable project we can afford. Scanning all $n$ projects every time is $O(kn)$, which is heavy for $n,k \le 10^5$.
>
> Capital never decreases, so keep locked projects in a min-heap by capital and move those we can afford into a max-heap by profit. Each round pops the best profit and updates capital. Both heaps expose the next unlock and the best pick at the top.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 k, 初始资本 w, profits 与 capital"]) --> A["将项目下标按启动资本 capital 升序排序"]
    A --> B["循环至多 k 轮挑选项目"]
    B --> C["将所有 capital ≤ w 的项目利润压入大根堆"]
    C --> D{"大根堆非空?"}
    D -->|"否"| Z(["提前结束返回总资本 w"])
    D -->|"是"| E["弹出堆顶最大利润并累加至 w"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[502 IPO.js](./502%20IPO.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ipo/description/
 */

/**
 * @param {number} k
 * @param {number} w
 * @param {number[]} profits
 * @param {number[]} capital
 * @return {number}
 */
var findMaximizedCapital = function (k, w, profits, capital) {
  const order = capital.map((c, i) => i).sort((a, b) => capital[a] - capital[b]);
  const heap = new Heap((a, b) => b - a);
  let next = 0;
  for (let i = 0; i < k; i++) {
    while (next < order.length && capital[order[next]] <= w) heap.push(profits[order[next++]]);
    if (!heap.size) break;
    w += heap.pop();
  }
  return w;
};

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[502 IPO.go](./502%20IPO.go)

```go
// @desc see:https://leetcode.com/problems/ipo/description/

func findMaximizedCapital(k int, w int, profits []int, capital []int) int {
	q1 := hp2{}
	for i, c := range capital {
		heap.Push(&q1, pair{c, profits[i]})
	}
	q2 := hp{}
	for k > 0 {
		for len(q1) > 0 && q1[0].c <= w {
			heap.Push(&q2, heap.Pop(&q1).(pair).p)
		}
		if q2.Len() == 0 {
			break
		}
		w += heap.Pop(&q2).(int)
		k--
	}
	return w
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

type pair struct{ c, p int }
type hp2 []pair

func (h hp2) Len() int           { return len(h) }
func (h hp2) Less(i, j int) bool { return h[i].c < h[j].c }
func (h hp2) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp2) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp2) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[502 IPO.rs](./502%20IPO.rs)

```rust
// @desc see:https://leetcode.com/problems/ipo/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn find_maximized_capital(k: i32, w: i32, profits: Vec<i32>, capital: Vec<i32>) -> i32 {
        let mut w = w;
        let mut projects = profits.into_iter().zip(capital).collect::<Vec<_>>();
        let mut queue = BinaryHeap::with_capacity(projects.len());

        projects.sort_unstable_by_key(|&(_, capital)| capital);

        let mut project_iter = projects.into_iter().peekable();

        for _ in 0..k {
            while let Some(profit) = project_iter
                .peek()
                .and_then(|&(profit, capital)| (capital <= w).then_some(profit))
            {
                queue.push(profit);
                project_iter.next();
            }

            if let Some(profit) = queue.pop() {
                w += profit;
            } else {
                break;
            }
        }

        w
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #502](https://leetcode.cn/problems/ipo/description/) · [LeetCode #502](https://leetcode.com/problems/ipo/description/)。
