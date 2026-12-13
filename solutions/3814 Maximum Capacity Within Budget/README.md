# [3814. 预算下的最大总容量 (Maximum Capacity Within Budget)](https://leetcode.cn/problems/maximum-capacity-within-budget/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-capacity-within-budget/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-capacity-within-budget/description/) | 源码：[JavaScript](./3814%20Maximum%20Capacity%20Within%20Budget.js) · [Go](./3814%20Maximum%20Capacity%20Within%20Budget.go) · [Rust](./3814%20Maximum%20Capacity%20Within%20Budget.rs)

## 题目描述

<p>给你两个长度为 <code>n</code> 的整数数组 <code>costs</code> 和 <code>capacity</code>，其中 <code>costs[i]</code> 表示第 <code>i</code> 台机器的购买成本，<code>capacity[i]</code> 表示其性能容量。</p>

<p>同时，给定一个整数 <code>budget</code>。</p>

<p>你可以选择<strong>&nbsp;最多两台不同的机器</strong>，使得所选机器的<strong>&nbsp;总成本&nbsp;</strong>严格小于 <code>budget</code>。</p>

<p>返回可以实现的&nbsp;<strong>最大总容量</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">costs = [4,8,5,3], capacity = [1,5,2,7], budget = 8</span></p>

<p><strong>输出:</strong> <span class="example-io">8</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择两台机器，分别为 <code>costs[0] = 4</code> 和 <code>costs[3] = 3</code>。</li>
	<li>总成本为 <code>4 + 3 = 7</code>，严格小于 <code>budget = 8</code>。</li>
	<li>最大总容量为 <code>capacity[0] + capacity[3] = 1 + 7 = 8</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">costs = [3,5,7,4], capacity = [2,4,3,6], budget = 7</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择一台机器，其 <code>costs[3] = 4</code>。</li>
	<li>总成本为 4，严格小于 <code>budget = 7</code>。</li>
	<li>最大总容量为 <code>capacity[3] = 6</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">costs = [2,2,2], capacity = [3,5,4], budget = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">9</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>选择两台机器，分别为 <code>costs[1] = 2</code> 和 <code>costs[2] = 2</code>。</li>
	<li>总成本为 <code>2 + 2 = 4</code>，严格小于 <code>budget = 5</code>。</li>
	<li>最大总容量为 <code>capacity[1] + capacity[2] = 5 + 4 = 9</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == costs.length == capacity.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= costs[i], capacity[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= budget &lt;= 2 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 有序集合

> **思考**
>
> 至多买两台，总成本严格小于 $\textit{budget}$，求容量和最大。 $n \le 10^5$，枚举全部配对过慢。
>
> 单价不低于预算的机器永远无法单独购买，可先丢掉。单台最优即剩余中的最大容量。
>
> 两台时，将机器按成本排序后，对每个较便宜的 $i$，能与之配对的是成本小于 $\textit{budget}-\textit{cost}_i$ 的机器。该右边界随 $i$ 增大而左移。
>
> 用有序集合按容量维护当前可行的右侧机器，去掉自身后取最大容量相加。双指针收缩右端，保证对数更新。

我们首先筛选出所有成本小于预算的机器，并将它们按成本从小到大排序，记录在数组 $\texttt{arr}$ 中，其中 $\texttt{arr}[i] = (\textit{costs}[i], \textit{capacity}[i])$。如果 $\texttt{arr}$ 为空，则无法购买任何机器，返回 $0$。

否则，我们可以获得 $\texttt{arr}$ 中最大容量的机器，初始化答案为该容量。

接下来，我们使用双指针方法枚举 $\texttt{arr}$ 中的机器对，用一个有序集合 $\textit{remain}$ 来维护当前所有可选的机器容量。初始时， $\textit{remain}$ 包含 $\texttt{arr}$ 中所有机器的容量。

我们使用指针 $i$ 和 $j$ 分别指向 $\texttt{arr}$ 的开头和结尾。对于每个 $i$，我们将 $\texttt{arr}[i]$ 从 $\textit{remain}$ 中移除，然后移动指针 $j$，直到 $\texttt{arr}[i].\textit{cost} + \texttt{arr}[j].\textit{cost} < \textit{budget}$。在此过程中，我们将不满足条件的机器从 $\textit{remain}$ 中移除。此时， $\textit{remain}$ 中的机器均可与 $\texttt{arr}[i]$ 组成一对购买，我们取出 $\textit{remain}$ 中容量最大的机器，与 $\texttt{arr}[i]$ 的容量相加，更新答案。最后，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为机器的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Ordered Set

> **Thinking**
>
> Buy at most two machines with total cost strictly below $\textit{budget}$, maximizing capacity. $n \le 10^5$ forbids all pairs.
>
> A machine whose own cost is already at least the budget can never be bought; drop it. The best single machine is the max remaining capacity.
>
> For two machines, sort by cost. For each cheaper $i$, partners are those costing less than $\textit{budget}-\textit{cost}_i$. That right bound moves left as $i$ grows.
>
> An ordered set of capacities on the feasible right side, after removing $i$ itself, gives the best partner. Shrinking the right pointer keeps updates logarithmic.

We first filter out all machines with costs less than the budget and sort them by cost in ascending order, recording them in the array $\textit{arr}$, where $\textit{arr}[i] = (\textit{costs}[i], \textit{capacity}[i])$. If $\textit{arr}$ is empty, we cannot buy any machine, so we return $0$.

Otherwise, we can obtain the machine with the maximum capacity in $\textit{arr}$ and initialize the answer with this capacity.

Next, we use a two-pointer approach to iterate through pairs of machines in $\textit{arr}$, using an ordered set $\textit{remain}$ to maintain the capacities of all currently available machines. Initially, $\textit{remain}$ contains the capacities of all machines in $\textit{arr}$.

We use pointers $i$ and $j$ pointing to the beginning and end of $\textit{arr}$, respectively. For each $i$, we remove $\textit{arr}[i]$ from $\textit{remain}$, and then move pointer $j$ until $\textit{arr}[i].\textit{cost} + \textit{arr}[j].\textit{cost} < \textit{budget}$. During this process, we remove the machines that do not satisfy the condition from $\textit{remain}$. At this point, any machine in $\textit{remain}$ can be bought together with $\textit{arr}[i]$. We take the machine with the maximum capacity from $\textit{remain}$, add its capacity to $\textit{arr}[i]$'s capacity, and update the answer. Finally, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of machines.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入成本 costs、容量 capacity 与预算 budget"]) --> A["过滤成本 ≥ budget 的机器后按成本升序排序"]
    A --> B["用当前成本更新单台最大容量"]
    B --> C["双指针随左端成本增加向左收缩右端上限"]
    C --> D["维护前缀或有序集合内可行机器的最大容量"]
    D --> E["尝试配对两台总成本严格小于 budget 更新最大值"]
    E --> Z(["返回最大总容量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3814 Maximum Capacity Within Budget.js](./3814%20Maximum%20Capacity%20Within%20Budget.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-capacity-within-budget/description/
 */

/**
 * @param {number[]} costs
 * @param {number[]} capacity
 * @param {number} budget
 * @return {number}
 */
var maxCapacity = function(costs, capacity, budget) {
  const items = [];
  for (let i = 0; i < costs.length; i++) {
    if (costs[i] < budget) {
      items.push([costs[i], capacity[i]]);
    }
  }
  const m = items.length;
  if (m === 0) return 0;
  items.sort((a, b) => a[0] - b[0]);
  const prefMax = new Int32Array(m);
  prefMax[0] = items[0][1];
  for (let i = 1; i < m; i++) {
    prefMax[i] = Math.max(prefMax[i - 1], items[i][1]);
  }
  let ans = 0;
  let p = m - 1;
  for (let j = 0; j < m; j++) {
    const costJ = items[j][0];
    const capJ = items[j][1];
    if (capJ > ans) ans = capJ;
    while (p >= 0 && items[p][0] + costJ >= budget) {
      p--;
    }
    const idx = p < j - 1 ? p : j - 1;
    if (idx >= 0) {
      const cand = capJ + prefMax[idx];
      if (cand > ans) ans = cand;
    }
  }
  return ans;
};
```

### Go

> 源码：[3814 Maximum Capacity Within Budget.go](./3814%20Maximum%20Capacity%20Within%20Budget.go)

```go
// @desc see:https://leetcode.com/problems/maximum-capacity-within-budget/description/

type Node struct {
	b int
	i int
}

type MaxHeap []Node

func (h MaxHeap) Len() int { return len(h) }
func (h MaxHeap) Less(i, j int) bool {
	if h[i].b != h[j].b {
		return h[i].b > h[j].b
	}
	return h[i].i > h[j].i
}
func (h MaxHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *MaxHeap) Push(x interface{}) {
	*h = append(*h, x.(Node))
}
func (h *MaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func maxCapacity(costs []int, capacity []int, budget int) int {
	arr := make([][2]int, 0)
	for k := 0; k < len(costs); k++ {
		a, b := costs[k], capacity[k]
		if a < budget {
			arr = append(arr, [2]int{a, b})
		}
	}
	if len(arr) == 0 {
		return 0
	}
	sort.Slice(arr, func(i, j int) bool {
		if arr[i][0] != arr[j][0] {
			return arr[i][0] < arr[j][0]
		}
		return arr[i][1] < arr[j][1]
	})
	alive := make([]bool, len(arr))
	h := &MaxHeap{}
	for i := 0; i < len(arr); i++ {
		alive[i] = true
		heap.Push(h, Node{arr[i][1], i})
	}
	i, j := 0, len(arr)-1
	for h.Len() > 0 && !alive[(*h)[0].i] {
		heap.Pop(h)
	}
	ans := (*h)[0].b
	for i < j {
		alive[i] = false
		for i < j && arr[i][0]+arr[j][0] >= budget {
			alive[j] = false
			j--
		}
		for h.Len() > 0 && !alive[(*h)[0].i] {
			heap.Pop(h)
		}
		if h.Len() > 0 {
			if arr[i][1]+(*h)[0].b > ans {
				ans = arr[i][1] + (*h)[0].b
			}
		}
		i++
	}
	return ans
}
```

### Rust

> 源码：[3814 Maximum Capacity Within Budget.rs](./3814%20Maximum%20Capacity%20Within%20Budget.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-capacity-within-budget/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn max_capacity(costs: Vec<i32>, capacity: Vec<i32>, budget: i32) -> i32 {
        let mut arr: Vec<(i32, i32)> = costs
            .into_iter()
            .zip(capacity)
            .filter(|&(c, _)| c < budget)
            .collect();
        if arr.is_empty() {
            return 0;
        }
        arr.sort_unstable();

        let mut alive = vec![true; arr.len()];
        let mut heap = BinaryHeap::with_capacity(arr.len());
        for (idx, &(_, cap)) in arr.iter().enumerate() {
            heap.push((cap, idx));
        }

        let mut ans = heap.peek().unwrap().0;
        let (mut i, mut j) = (0, arr.len() - 1);
        let budget = budget as i64;
        while i < j {
            alive[i] = false;
            while i < j && arr[i].0 as i64 + arr[j].0 as i64 >= budget {
                alive[j] = false;
                j -= 1;
            }
            while let Some(&(_, idx)) = heap.peek() {
                if !alive[idx] {
                    heap.pop();
                } else {
                    break;
                }
            }
            if let Some(&(cap, _)) = heap.peek() {
                ans = ans.max(arr[i].1 + cap);
            }
            i += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3814](https://leetcode.cn/problems/maximum-capacity-within-budget/description/) · [LeetCode #3814](https://leetcode.com/problems/maximum-capacity-within-budget/description/)。
