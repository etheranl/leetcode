# [3672. 子数组中加权众数的总和 (Sum of Weighted Modes in Subarrays) 🔒](https://leetcode.cn/problems/sum-of-weighted-modes-in-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`有序集合`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-weighted-modes-in-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/description/) | 源码：[JavaScript](./3672%20Sum%20of%20Weighted%20Modes%20in%20Subarrays.js) · [Go](./3672%20Sum%20of%20Weighted%20Modes%20in%20Subarrays.go) · [Rust](./3672%20Sum%20of%20Weighted%20Modes%20in%20Subarrays.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>。</p>

<p>对于每个长度为 <code>k</code>&nbsp;的 <strong>子数组</strong>：</p>

<ul>
	<li>众数 <code>mode</code> 是指 <strong>出现频率最高</strong> 的元素。如果有多个众数，取其中 <strong>最小</strong> 的那个元素。</li>
	<li><strong>权重</strong>&nbsp;定义为&nbsp;<code>mode * frequency(mode)</code>。</li>
</ul>

<p>返回长度为 <code>k</code> 的所有 <strong>子数组</strong> 的权重之 <strong>和</strong>。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>子数组</strong> 是数组中连续的 <strong>非空</strong> 元素序列。</li>
	<li>元素 <code>x</code> 的 <strong>频率</strong> 是它在数组中出现的次数。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,2,3], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>长度为 <code>k = 3</code>&nbsp;的子数组是：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">频率</th>
			<th style="border: 1px solid black;">众数</th>
			<th style="border: 1px solid black;">众数频率</th>
			<th style="border: 1px solid black;">权重</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">[1, 2, 2]</td>
			<td style="border: 1px solid black;">1: 1, 2: 2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 × 2 = 4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[2, 2, 3]</td>
			<td style="border: 1px solid black;">2: 2, 3: 1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 × 2 = 4</td>
		</tr>
	</tbody>
</table>

<p>因此，权重的和是&nbsp;<code>4 + 4 = 8</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,2], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>长度为&nbsp;<code>k = 2</code>&nbsp;的子数组是：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">频率</th>
			<th style="border: 1px solid black;">众数</th>
			<th style="border: 1px solid black;">众数频率</th>
			<th style="border: 1px solid black;">权重</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">1: 1, 2: 1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1 × 1 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[2, 1]</td>
			<td style="border: 1px solid black;">2: 1, 1: 1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1 × 1 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">1: 1, 2: 1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1 × 1 = 1</td>
		</tr>
	</tbody>
</table>

<p>因此，权重的和是&nbsp;<code>1 + 1 + 1 = 3</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,3,4,3], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<p>长度为&nbsp;<code>k = 3</code>&nbsp;的子数组是：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">频率</th>
			<th style="border: 1px solid black;">众数</th>
			<th style="border: 1px solid black;">众数频率</th>
			<th style="border: 1px solid black;">权重</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">[4, 3, 4]</td>
			<td style="border: 1px solid black;">4: 2, 3: 1</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 × 4 = 8</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[3, 4, 3]</td>
			<td style="border: 1px solid black;">3: 2, 4: 1</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2 × 3 = 6</td>
		</tr>
	</tbody>
</table>

<p>因此，权重的和是 <code>8 + 6 = 14</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 优先队列 + 滑动窗口 + 懒删除

> **思考**
>
> 每个长 $k$ 的窗口贡献 $\textit{mode}\times\textit{freq}$，并列取较小的 mode。窗口滑动时若每次重扫，总代价为 $O(nk)$。
>
> 哈希表维护频次，堆按 $(-\textit{freq},\textit{val})$ 取顶。懒删除：堆顶频次与表不一致则弹出。
>
> 滑窗时对新旧值分别入堆。 $\textit{get\_mode}$ 在堆顶稳定后返回乘积。每个下标引发常数次堆操作。

我们用一个哈希表 $\textit{cnt}$ 记录当前窗口中每个数字的出现次数。我们用一个优先队列 $pq$ 记录当前窗口中每个数字的出现次数和数字本身，优先级为出现次数从大到小，如果出现次数相同，则数字从小到大。

我们设计一个函数 $\textit{get\_mode}()$，用于获取当前窗口的众数及其出现次数。具体做法是不断弹出优先队列的堆顶元素，直到堆顶元素的出现次数与哈希表中记录的出现次数相同为止，此时堆顶元素即为当前窗口的众数及其出现次数。

我们用一个变量 $\textit{ans}$ 记录所有窗口的权重和。初始时，我们将数组的前 $k$ 个数字加入哈希表和优先队列中，然后调用 $\textit{get\_mode}()$ 获取第一个窗口的众数及其出现次数，并将其权重加入 $\textit{ans}$。

然后，我们从数组的第 $k$ 个数字开始，依次将每个数字加入哈希表和优先队列中，同时将窗口的左端数字从哈希表中删除（出现次数减一）。然后调用 $\textit{get\_mode}()$ 获取当前窗口的众数及其出现次数，并将其权重加入 $\textit{ans}$。

最后，返回 $\textit{ans}$。

时间复杂度 $O(n \log k)$，空间复杂度 $O(k)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Map + Priority Queue + Sliding Window + Lazy Deletion

> **Thinking**
>
> Each window of length $k$ contributes $\textit{mode}\times\textit{freq}$, breaking ties toward the smaller mode. Rescanning every window is $O(nk)$.
>
> A frequency map plus a heap keyed by $(-\textit{freq},\textit{val})$ yields the mode. Lazy deletion pops a heap top whose frequency no longer matches the map.
>
> On a slide, push both the incoming and outgoing values. $\textit{get\_mode}$ returns the product once the top is consistent. Each index causes a constant number of heap operations.

We use a hash map $\textit{cnt}$ to record the frequency of each number in the current window. We use a priority queue $pq$ to store the frequency and value of each number in the current window, with priority given to higher frequency, and for equal frequency, to smaller numbers.

We design a function $\textit{get}_\textit{mode}()$ to obtain the mode and its frequency in the current window. Specifically, we repeatedly pop the top element from the priority queue until its frequency matches the frequency recorded in the hash map; at that point, the top element is the mode and its frequency for the current window.

We use a variable $\textit{ans}$ to record the sum of weights for all windows. Initially, we add the first $k$ numbers of the array to the hash map and priority queue, then call $\textit{get}_\textit{mode}()$ to get the mode and its frequency for the first window, and add its weight to $\textit{ans}$.

Next, starting from the $k$-th number, we add each number to the hash map and priority queue, and decrement the frequency of the leftmost number in the window in the hash map. Then, we call $\textit{get}_\textit{mode}()$ to get the mode and its frequency for the current window, and add its weight to $\textit{ans}$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n \log k)$, and the space complexity is $O(k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与窗口长度 k"]) --> A["用哈希表 cnt 维护频次, 最大堆按 (-freq, val) 排序"]
    A --> B["滑动窗口右进左出并更新 cnt, 新计数入堆"]
    B --> C{"堆顶记录的频次与 cnt 一致?"}
    C -->|"否"| D["懒删除弹出过期堆顶"]
    D --> C
    C -->|"是"| E["累加堆顶 mode × freq 到总和"]
    E --> B
    E --> Z(["返回所有窗口加权众数总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3672 Sum of Weighted Modes in Subarrays.js](./3672%20Sum%20of%20Weighted%20Modes%20in%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/description/
 */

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

var modeWeight = function(nums, k) {
    const cnt = new Map();
    const pq = new Heap((a, b) => (a[0] !== b[0] ? b[0] - a[0] : a[1] - b[1]));

    for (let i = 0; i < k; i++) {
        const x = nums[i];
        const f = (cnt.get(x) || 0) + 1;
        cnt.set(x, f);
        pq.push([f, x]);
    }

    const getMode = () => {
        while (pq.peek()[0] !== (cnt.get(pq.peek()[1]) || 0)) {
            pq.pop();
        }
        const top = pq.peek();
        return top[0] * top[1];
    };

    let ans = getMode();
    for (let i = k; i < nums.length; i++) {
        const x = nums[i];
        const y = nums[i - k];
        if (x !== y) {
            const fx = (cnt.get(x) || 0) + 1;
            cnt.set(x, fx);
            pq.push([fx, x]);

            const fy = cnt.get(y) - 1;
            cnt.set(y, fy);
            if (fy > 0) pq.push([fy, y]);
        }
        ans += getMode();
    }
    return ans;
};
```

### Go

> 源码：[3672 Sum of Weighted Modes in Subarrays.go](./3672%20Sum%20of%20Weighted%20Modes%20in%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/description/

func modeWeight(nums []int, k int) int64 {
	cnt := make(map[int]int)
	pq := &MaxHeap{}
	heap.Init(pq)

	for i := 0; i < k; i++ {
		x := nums[i]
		cnt[x]++
		heap.Push(pq, pair{cnt[x], x})
	}

	getMode := func() int64 {
		for {
			top := (*pq)[0]
			if cnt[top.val] == top.freq {
				return int64(top.freq) * int64(top.val)
			}
			heap.Pop(pq)
		}
	}

	var ans int64
	ans += getMode()

	for i := k; i < len(nums); i++ {
		x, y := nums[i], nums[i-k]
		cnt[x]++
		cnt[y]--
		heap.Push(pq, pair{cnt[x], x})
		heap.Push(pq, pair{cnt[y], y})
		ans += getMode()
	}

	return ans
}

type pair struct {
	freq int
	val  int
}

type MaxHeap []pair

func (h MaxHeap) Len() int { return len(h) }
func (h MaxHeap) Less(i, j int) bool {
	if h[i].freq != h[j].freq {
		return h[i].freq > h[j].freq
	}
	return h[i].val < h[j].val
}
func (h MaxHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *MaxHeap) Push(x any) {
	*h = append(*h, x.(pair))
}
func (h *MaxHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}
```

### Rust

> 源码：[3672 Sum of Weighted Modes in Subarrays.rs](./3672%20Sum%20of%20Weighted%20Modes%20in%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn mode_weight(nums: Vec<i32>, k: i32) -> i64 {
        let k = k as usize;
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut pq: BinaryHeap<(i32, Reverse<i32>)> = BinaryHeap::new();

        for &x in &nums[..k] {
            let c = cnt.entry(x).or_insert(0);
            *c += 1;
            pq.push((*c, Reverse(x)));
        }

        let get_mode = |pq: &mut BinaryHeap<(i32, Reverse<i32>)>, cnt: &HashMap<i32, i32>| -> i64 {
            loop {
                let &(freq, Reverse(val)) = pq.peek().unwrap();
                if *cnt.get(&val).unwrap_or(&0) == freq {
                    return freq as i64 * val as i64;
                }
                pq.pop();
            }
        };

        let mut ans = get_mode(&mut pq, &cnt);
        for i in k..nums.len() {
            let x = nums[i];
            let y = nums[i - k];
            let cx = cnt.entry(x).or_insert(0);
            *cx += 1;
            pq.push((*cx, Reverse(x)));

            let cy = cnt.entry(y).or_insert(0);
            *cy -= 1;
            pq.push((*cy, Reverse(y)));

            ans += get_mode(&mut pq, &cnt);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3672](https://leetcode.cn/problems/sum-of-weighted-modes-in-subarrays/description/) · [LeetCode #3672](https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/description/)。
