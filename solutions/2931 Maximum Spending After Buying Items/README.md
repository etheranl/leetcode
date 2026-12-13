# [2931. 购买物品的最大开销 (Maximum Spending After Buying Items)](https://leetcode.cn/problems/maximum-spending-after-buying-items/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`矩阵`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-spending-after-buying-items/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-spending-after-buying-items/description/) | 源码：[JavaScript](./2931%20Maximum%20Spending%20After%20Buying%20Items.js) · [Go](./2931%20Maximum%20Spending%20After%20Buying%20Items.go) · [Rust](./2931%20Maximum%20Spending%20After%20Buying%20Items.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始大小为&nbsp;<code>m * n</code>&nbsp;的整数矩阵&nbsp;<code>values</code>&nbsp;，表示&nbsp;<code>m</code>&nbsp;个不同商店里&nbsp;<code>m * n</code>&nbsp;件不同的物品。每个商店有 <code>n</code>&nbsp;件物品，第&nbsp;<code>i</code>&nbsp;个商店的第 <code>j</code>&nbsp;件物品的价值为&nbsp;<code>values[i][j]</code>&nbsp;。除此以外，第&nbsp;<code>i</code>&nbsp;个商店的物品已经按照价值非递增排好序了，也就是说对于所有&nbsp;<code>0 &lt;= j &lt; n - 1</code>&nbsp;都有&nbsp;<code>values[i][j] &gt;= values[i][j + 1]</code>&nbsp;。</p>

<p>每一天，你可以在一个商店里购买一件物品。具体来说，在第&nbsp;<code>d</code>&nbsp;天，你可以：</p>

<ul>
	<li>选择商店&nbsp;<code>i</code>&nbsp;。</li>
	<li>购买数组中最右边的物品&nbsp;<code>j</code>&nbsp;，开销为&nbsp;<code>values[i][j] * d</code>&nbsp;。换句话说，选择该商店中还没购买过的物品中最大的下标&nbsp;<code>j</code>&nbsp;，并且花费&nbsp;<code>values[i][j] * d</code>&nbsp;去购买。</li>
</ul>

<p><strong>注意</strong>，所有物品都视为不同的物品。比方说如果你已经从商店 <code>1</code>&nbsp;购买了物品&nbsp;<code>0</code>&nbsp;，你还可以在别的商店里购买其他商店的物品&nbsp;<code>0</code>&nbsp;。</p>

<p>请你返回购买所有 <code>m * n</code>&nbsp;件物品需要的 <strong>最大开销</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>values = [[8,5,2],[6,4,1],[9,7,3]]
<b>输出：</b>285
<b>解释：</b>第一天，从商店 1 购买物品 2 ，开销为 values[1][2] * 1 = 1 。
第二天，从商店 0 购买物品 2 ，开销为 values[0][2] * 2 = 4 。
第三天，从商店 2 购买物品 2 ，开销为 values[2][2] * 3 = 9 。
第四天，从商店 1 购买物品 1 ，开销为 values[1][1] * 4 = 16 。
第五天，从商店 0 购买物品 1 ，开销为 values[0][1] * 5 = 25 。
第六天，从商店 1 购买物品 0 ，开销为 values[1][0] * 6 = 36 。
第七天，从商店 2 购买物品 1 ，开销为 values[2][1] * 7 = 49 。
第八天，从商店 0 购买物品 0 ，开销为 values[0][0] * 8 = 64 。
第九天，从商店 2 购买物品 0 ，开销为 values[2][0] * 9 = 81 。
所以总开销为 285 。
285 是购买所有 m * n 件物品的最大总开销。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>values = [[10,8,6,4,2],[9,7,5,3,2]]
<b>输出：</b>386
<b>解释：</b>第一天，从商店 0 购买物品 4 ，开销为 values[0][4] * 1 = 2 。
第二天，从商店 1 购买物品 4 ，开销为 values[1][4] * 2 = 4 。
第三天，从商店 1 购买物品 3 ，开销为 values[1][3] * 3 = 9 。
第四天，从商店 0 购买物品 3 ，开销为 values[0][3] * 4 = 16 。
第五天，从商店 1 购买物品 2 ，开销为 values[1][2] * 5 = 25 。
第六天，从商店 0 购买物品 2 ，开销为 values[0][2] * 6 = 36 。
第七天，从商店 1 购买物品 1 ，开销为 values[1][1] * 7 = 49 。
第八天，从商店 0 购买物品 1 ，开销为 values[0][1] * 8 = 64 。
第九天，从商店 1 购买物品 0 ，开销为 values[1][0] * 9 = 81 。
第十天，从商店 0 购买物品 0 ，开销为 values[0][0] * 10 = 100 。
所以总开销为 386 。
386 是购买所有 m * n 件物品的最大总开销。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == values.length &lt;= 10</code></li>
	<li><code>1 &lt;= n == values[i].length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= values[i][j] &lt;= 10<sup>6</sup></code></li>
	<li><code>values[i]</code>&nbsp;按照非递增顺序排序。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列

> **思考**
>
> 每天买一件，花费为价值乘天数，且每店必须从右往左买。天数越大乘数越大，应把大价值留到后面，等价于每天在当前各店「可买的最右件」中选最小者。
>
> 各店右端组成小根堆，弹出最小值计入 $d \cdot v$，再把该店前一件压入。共 $m \cdot n$ 次堆操作， $m \le 10$、 $n \le 10^4$。

根据题目描述，我们应该优先选择价值越小的物品，把价值越大的物品留到后面购买，这样才能使得总开销最大。因此，我们使用优先队列（小根堆）存储每个商店中还未购买的最小价值的物品。初始时，我们将每个商店中最右边的物品加入优先队列。

在每一天，我们从优先队列中取出价值最小的物品，将其加入答案，并将该物品所在商店中的上一个物品加入优先队列。我们重复上述操作，直到优先队列为空。

时间复杂度 $O(mn \log m)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是数组 $\textit{values}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue

> **Thinking**
>
> One item is bought per day at value times the day index, and each shop is consumed from right to left. Larger days multiply more, so large values should wait: each day take the smallest among the shops’ currently exposed rightmost items.
>
> Those right ends form a min-heap. Pop the minimum, add $d \cdot v$, and push the previous item of that shop. There are $m \cdot n$ heap operations with $m \le 10$ and $n \le 10^4$.

According to the problem description, we should prioritize purchasing items with smaller values and leave items with larger values to be purchased later in order to maximize the total cost. Therefore, we use a priority queue (min-heap) to store the smallest value item that has not been purchased in each store. Initially, we add the rightmost item in each store to the priority queue.

Each day, we take out the item with the smallest value from the priority queue, add it to the answer, and add the previous item in the store where the item is located to the priority queue. We repeat the above operation until the priority queue is empty.

The time complexity is $O(mn \log m)$, and the space complexity is $O(m)$, where $m$ and $n$ are the number of rows and columns of the array $\textit{values}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m 行 n 列价格矩阵 values"]) --> A["将各店最右商品入小根堆 pq"]
    A --> B["按天数 d = 1, 2, ... 循环购买"]
    B --> C{"pq 是否为空?"}
    C -->|"是"| Z(["返回最大总开销 ans"])
    C -->|"否"| D["弹出堆顶最小价格 v 累加 d * v"]
    D --> E["若该店左侧还有商品则压入 pq"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2931 Maximum Spending After Buying Items.js](./2931%20Maximum%20Spending%20After%20Buying%20Items.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-spending-after-buying-items/description/
 */

/**
 * @param {number[][]} values
 * @return {number}
 */
function maxSpending(values) {
    const m = values.length;
    const n = values[0].length;
    const pq = new _PQ({
        compare: (a, b)=>a[0] - b[0]
    });
    for(let i = 0; i < m; ++i){
        pq.enqueue([
            values[i][n - 1],
            i,
            n - 1
        ]);
    }
    let ans = 0;
    for(let d = 1; !pq.isEmpty(); ++d){
        const [v, i, j] = pq.dequeue();
        ans += v * d;
        if (j > 0) {
            pq.enqueue([
                values[i][j - 1],
                i,
                j - 1
            ]);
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

> 源码：[2931 Maximum Spending After Buying Items.go](./2931%20Maximum%20Spending%20After%20Buying%20Items.go)

```go
// @desc see:https://leetcode.com/problems/maximum-spending-after-buying-items/description/

func maxSpending(values [][]int) (ans int64) {
	pq := hp{}
	n := len(values[0])
	for i, row := range values {
		heap.Push(&pq, tuple{row[n-1], i, n - 1})
	}
	for d := 1; len(pq) > 0; d++ {
		p := heap.Pop(&pq).(tuple)
		ans += int64(p.v * d)
		if p.j > 0 {
			heap.Push(&pq, tuple{values[p.i][p.j-1], p.i, p.j - 1})
		}
	}
	return
}

type tuple struct{ v, i, j int }
type hp []tuple

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].v < h[j].v }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(tuple)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2931 Maximum Spending After Buying Items.rs](./2931%20Maximum%20Spending%20After%20Buying%20Items.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-spending-after-buying-items/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;
use std::collections::binary_heap::PeekMut;

struct Item {
    key: u32,
    row: Vec<u32>,
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        other.key.cmp(&self.key)
    }
}

impl Solution {
    pub fn max_spending(values: Vec<Vec<i32>>) -> i64 {
        let mut queue = values
            .into_iter()
            .map(|row| {
                let mut row = row.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
                let key = row.pop().unwrap();

                Item { key, row }
            })
            .collect::<BinaryHeap<_>>();

        let mut result = 0;
        let mut day = 0;

        while let Some(mut peek_mut) = queue.peek_mut() {
            day += 1;
            result += u64::from(peek_mut.key) * day;

            if let Some(next_key) = peek_mut.row.pop() {
                peek_mut.key = next_key;
            } else {
                PeekMut::pop(peek_mut);
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2931](https://leetcode.cn/problems/maximum-spending-after-buying-items/description/) · [LeetCode #2931](https://leetcode.com/problems/maximum-spending-after-buying-items/description/)。
