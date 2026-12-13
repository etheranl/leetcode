# [1167. 连接木棍的最低费用 (Minimum Cost to Connect Sticks) 🔒](https://leetcode.cn/problems/minimum-cost-to-connect-sticks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-connect-sticks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-connect-sticks/description/) | 源码：[JavaScript](./1167%20Minimum%20Cost%20to%20Connect%20Sticks.js) · [Go](./1167%20Minimum%20Cost%20to%20Connect%20Sticks.go) · [Rust](./1167%20Minimum%20Cost%20to%20Connect%20Sticks.rs)

## 题目描述

<p>你有一些长度为正整数的木棍。这些长度以数组<meta charset="UTF-8" />&nbsp;<code>sticks</code>&nbsp;的形式给出，<meta charset="UTF-8" />&nbsp;<code>sticks[i]</code>&nbsp;是第 <code>i</code> 个木棍的长度。</p>

<p>你可以通过支付 <code>x + y</code> 的成本将任意两个长度为 <code>x</code> 和 <code>y</code> 的木棍连接成一个木棍。你必须连接所有的木棍，直到剩下一个木棍。</p>

<p>返回以这种方式将所有给定的木棍连接成一个木棍的<em> 最小成本 </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>sticks = [2,4,3]
<strong>输出：</strong>14
<strong>解释：</strong>从 sticks = [2,4,3] 开始。
1. 连接 2 和 3 ，费用为 2 + 3 = 5 。现在 sticks = [5,4]
2. 连接 5 和 4 ，费用为 5 + 4 = 9 。现在 sticks = [9]
所有木棍已经连成一根，总费用 5 + 9 = 14
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>sticks = [1,8,3,5]
<strong>输出：</strong>30
<strong>解释：</strong>从 sticks = [1,8,3,5] 开始。
1. 连接 1 和 3 ，费用为 1 + 3 = 4 。现在 sticks = [4,8,5]
2. 连接 4 和 5 ，费用为 4 + 5 = 9 。现在 sticks = [9,8]
3. 连接 9 和 8 ，费用为 9 + 8 = 17 。现在 sticks = [17]
所有木棍已经连成一根，总费用 4 + 9 + 17 = 30
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>sticks = [5]
<strong>输出：</strong>0
<strong>解释：</strong>只有一根木棍，不必再连接。总费用 0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= sticks.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= sticks[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> 合并两根木棍的费用等于长度之和，且新棍会再次参与合并，较长的棍被反复计入。每次选当前最短的两根合并，可使大长度少出现在后续和中。小根堆维护当前长度，弹出两根、压入其和，直到剩一根，累加每次合并费用。

我们可以使用贪心的思路，每次选择最短的两根棍子进行拼接，这样可以保证拼接的代价最小。

因此，我们可以使用优先队列（小根堆）来维护当前棍子的长度，每次从优先队列中取出两根棍子进行拼接，再将拼接后的棍子放回优先队列中，直到优先队列中只剩下一根棍子为止。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{sticks}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Min Heap)

> **Thinking**
>
> The cost of joining two sticks is their sum, and the new stick is merged again, so longer sticks are charged repeatedly. Always joining the two shortest lengths limits how often large values reappear. A min-heap pops two sticks, pushes their sum, and accumulates the cost until one stick remains.

We can use a greedy approach, each time choosing the shortest two sticks to connect, which ensures the minimum cost of connection.

Therefore, we can use a priority queue (min heap) to maintain the current stick lengths. Each time, we take out two sticks from the priority queue to connect, then put the connected stick back into the priority queue, until there is only one stick left in the priority queue.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{sticks}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入木棍长度数组 sticks"]) --> A["将所有木棍长度加入小根堆 pq"]
    A --> B{"pq 中木棍数大于 1?"}
    B -->|"是"| C["弹出当前最短的两根木棍 x 与 y"]
    C --> D["合并代价累加 x + y 到总费用 ans"]
    D --> E["将合并后的新木棍 x + y 压回堆中"]
    E --> B
    B -->|"否"| Z(["返回最低总费用 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1167 Minimum Cost to Connect Sticks.js](./1167%20Minimum%20Cost%20to%20Connect%20Sticks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-connect-sticks/description/
 */

function connectSticks(sticks) {
    const pq = new Heap(sticks);
    let ans = 0;
    while(pq.size() > 1){
        const x = pq.pop();
        const y = pq.pop();
        ans += x + y;
        pq.push(x + y);
    }
    return ans;
}
class Heap {
    data;
    lt;
    constructor(data = [], compare = (lhs, rhs)=>lhs < rhs ? -1 : lhs > rhs ? 1 : 0){
        if (typeof data === 'function') {
            compare = data;
            data = [];
        }
        this.data = [
            null,
            ...data
        ];
        this.lt = (i, j)=>compare(this.data[i], this.data[j]) < 0;
        for(let i = this.size(); i > 0; i--)this.heapify(i);
    }
    size() {
        return this.data.length - 1;
    }
    push(v) {
        this.data.push(v);
        let i = this.size();
        while(i >> 1 !== 0 && this.lt(i, i >> 1))this.swap(i, i >>= 1);
    }
    pop() {
        this.swap(1, this.size());
        const top = this.data.pop();
        this.heapify(1);
        return top;
    }
    top() {
        return this.data[1];
    }
    heapify(i) {
        while(true){
            let min = i;
            const [l, r, n] = [
                i * 2,
                i * 2 + 1,
                this.data.length
            ];
            if (l < n && this.lt(l, min)) min = l;
            if (r < n && this.lt(r, min)) min = r;
            if (min !== i) {
                this.swap(i, min);
                i = min;
            } else break;
        }
    }
    clear() {
        this.data = [
            null
        ];
    }
    swap(i, j) {
        const d = this.data;
        [d[i], d[j]] = [
            d[j],
            d[i]
        ];
    }
}
```

### Go

> 源码：[1167 Minimum Cost to Connect Sticks.go](./1167%20Minimum%20Cost%20to%20Connect%20Sticks.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-connect-sticks/description/

func connectSticks(sticks []int) (ans int) {
	hp := &hp{sticks}
	heap.Init(hp)
	for hp.Len() > 1 {
		x, y := heap.Pop(hp).(int), heap.Pop(hp).(int)
		ans += x + y
		heap.Push(hp, x+y)
	}
	return
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] < h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[1167 Minimum Cost to Connect Sticks.rs](./1167%20Minimum%20Cost%20to%20Connect%20Sticks.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-connect-sticks/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn connect_sticks(sticks: Vec<i32>) -> i32 {
        let mut queue: BinaryHeap<Reverse<i32>> = BinaryHeap::new();
        let mut res = 0;
        for stick in sticks {
            queue.push(Reverse(stick));
        }
        while queue.len() > 1 {
            let x = queue.pop().unwrap().0;
            let y = queue.pop().unwrap().0;
            let z = x + y;
            res += z;
            queue.push(Reverse(z));
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1167](https://leetcode.cn/problems/minimum-cost-to-connect-sticks/description/) · [LeetCode #1167](https://leetcode.com/problems/minimum-cost-to-connect-sticks/description/)。
