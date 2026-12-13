# [1705. 吃苹果的最大数目 (Maximum Number of Eaten Apples)](https://leetcode.cn/problems/maximum-number-of-eaten-apples/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-eaten-apples/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-eaten-apples/description/) | 源码：[JavaScript](./1705%20Maximum%20Number%20of%20Eaten%20Apples.js) · [Go](./1705%20Maximum%20Number%20of%20Eaten%20Apples.go) · [Rust](./1705%20Maximum%20Number%20of%20Eaten%20Apples.rs)

## 题目描述

<p>有一棵特殊的苹果树，一连 <code>n</code> 天，每天都可以长出若干个苹果。在第 <code>i</code> 天，树上会长出 <code>apples[i]</code> 个苹果，这些苹果将会在 <code>days[i]</code> 天后（也就是说，第 <code>i + days[i]</code> 天时）腐烂，变得无法食用。也可能有那么几天，树上不会长出新的苹果，此时用 <code>apples[i] == 0</code> 且 <code>days[i] == 0</code> 表示。</p>

<p>你打算每天 <strong>最多</strong> 吃一个苹果来保证营养均衡。注意，你可以在这 <code>n</code> 天之后继续吃苹果。</p>

<p>给你两个长度为 <code>n</code> 的整数数组 <code>days</code> 和 <code>apples</code> ，返回你可以吃掉的苹果的最大数目<em>。</em></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>apples = [1,2,3,5,2], days = [3,2,1,4,2]
<strong>输出：</strong>7
<strong>解释：</strong>你可以吃掉 7 个苹果：
- 第一天，你吃掉第一天长出来的苹果。
- 第二天，你吃掉一个第二天长出来的苹果。
- 第三天，你吃掉一个第二天长出来的苹果。过了这一天，第三天长出来的苹果就已经腐烂了。
- 第四天到第七天，你吃的都是第四天长出来的苹果。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>apples = [3,0,0,0,0,2], days = [3,0,0,0,0,2]
<strong>输出：</strong>5
<strong>解释：</strong>你可以吃掉 5 个苹果：
- 第一天到第三天，你吃的都是第一天长出来的苹果。
- 第四天和第五天不吃苹果。
- 第六天和第七天，你吃的都是第六天长出来的苹果。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>apples.length == n</code></li>
	<li><code>days.length == n</code></li>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= apples[i], days[i] &lt;= 2 * 10<sup>4</sup></code></li>
	<li>只有在 <code>apples[i] = 0</code> 时，<code>days[i] = 0</code> 才成立</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列

> **思考**
>
> 每天至多吃一个苹果，且必须吃尚未腐烂的。若随意选择，容易先吃掉保质期长的而浪费即将过期的，最终吃到的个数偏少。
>
> 在仍可食用的苹果中优先吃最早腐烂的，才能在每一天尽量不浪费。这对应按腐烂日期维护小根堆。
>
> 第 $i$ 天若有新苹果则把 $(\text{腐烂日},\text{数量})$ 入堆；弹出已过期的批次后，取堆顶吃一颗并写回剩余。持续到既无新货也无库存。

我们可以贪心地在未腐烂的苹果中优先选择最容易腐烂的苹果，这样可以使得吃到的苹果尽可能多。

因此，我们可以用优先队列（小根堆）存储苹果的腐烂时间以及对应苹果的数量，每次从优先队列中取出腐烂时间最小的苹果，然后将其数量减一，若减一后苹果的数量不为零，则将其重新放入优先队列中。若苹果已经腐烂，则从优先队列中弹出。

时间复杂度 $O(n \log n + M)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{days}$ 的长度，而 $M = \max(\textit{days})$。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue

> **Thinking**
>
> At most one apple may be eaten per day, and it must not have rotted. Eating long-lived apples first wastes those about to expire and reduces the total.
>
> Among still-edible apples, always eat the soonest to rot. That policy is a min-heap keyed by expiry.
>
> On day $i$, push any new batch as $(\textit{expiry},\textit{count})$. After dropping expired batches, eat one from the heap top and push the remainder back. Continue until both production and the heap are empty.

We can greedily choose the apples that are closest to rotting among the unrotten apples, so that we can eat as many apples as possible.

Therefore, we can use a priority queue (min-heap) to store the rotting time of the apples and the corresponding number of apples. Each time, we take out the apples with the smallest rotting time from the priority queue, then decrement their quantity by one. If the quantity is not zero after decrementing, we put them back into the priority queue. If the apples have already rotted, we remove them from the priority queue.

The time complexity is $O(n \log n + M)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{days}$, and $M = \max(\textit{days})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 apples 与 days"]) --> A["初始化按腐烂日排序的容器或数组 expiryCounts"]
    A --> B["逐天遍历：若有新苹果则按 i + days[i] - 1 登记"]
    B --> C["移除或跳过早于当天的已腐烂苹果"]
    C --> D{"尚有未腐烂的最早到期苹果?"}
    D -->|"是"| E["吃掉 1 颗，减少对应库存，ans 加 1"]
    D -->|"否"| F{"已过最后产果日且无库存?"}
    E --> B
    F -->|"否"| B
    F -->|"是"| Z(["返回最多吃到的苹果数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1705 Maximum Number of Eaten Apples.js](./1705%20Maximum%20Number%20of%20Eaten%20Apples.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-eaten-apples/description/
 */

/**
 * @param {number[]} apples
 * @param {number[]} days
 * @return {number}
 */
var eatenApples = function(apples, days) {
  const expiryCounts = new Array(40001).fill(0);
  let result = 0;
  let earliestExpiry = Infinity;
  let maxExpiry = apples.length;

  for (let day = 0; day <= maxExpiry; day++) {
    if (earliestExpiry < day) earliestExpiry = day;

    if (day < apples.length && apples[day]) {
      const expiry = day + days[day] - 1;
      expiryCounts[expiry] += apples[day];
      earliestExpiry = Math.min(expiry, earliestExpiry);
      maxExpiry = Math.max(expiry, maxExpiry);
    }

    while (!expiryCounts[earliestExpiry] && earliestExpiry < maxExpiry) {
      earliestExpiry++;
    }

    if (expiryCounts[earliestExpiry]) {
      result++;
      expiryCounts[earliestExpiry]--;
    }
  }

  return result;
};
```

### Go

> 源码：[1705 Maximum Number of Eaten Apples.go](./1705%20Maximum%20Number%20of%20Eaten%20Apples.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-eaten-apples/description/

func eatenApples(apples []int, days []int) int {
	var h hp
	ans, n := 0, len(apples)
	for i := 0; i < n || len(h) > 0; i++ {
		if i < n && apples[i] > 0 {
			heap.Push(&h, pair{i + days[i] - 1, apples[i]})
		}
		for len(h) > 0 && h[0].first < i {
			heap.Pop(&h)
		}
		if len(h) > 0 {
			h[0].second--
			if h[0].first == i || h[0].second == 0 {
				heap.Pop(&h)
			}
			ans++
		}
	}
	return ans
}

type pair struct {
	first  int
	second int
}

type hp []pair

func (a hp) Len() int           { return len(a) }
func (a hp) Swap(i, j int)      { a[i], a[j] = a[j], a[i] }
func (a hp) Less(i, j int) bool { return a[i].first < a[j].first }
func (a *hp) Push(x any)        { *a = append(*a, x.(pair)) }
func (a *hp) Pop() any          { l := len(*a); t := (*a)[l-1]; *a = (*a)[:l-1]; return t }
```

### Rust

> 源码：[1705 Maximum Number of Eaten Apples.rs](./1705%20Maximum%20Number%20of%20Eaten%20Apples.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-eaten-apples/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;
use std::collections::binary_heap::PeekMut;

struct Item {
    deadline: u16,
    count: u16,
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
        other.deadline.cmp(&self.deadline)
    }
}

impl Solution {
    pub fn eaten_apples(apples: Vec<i32>, days: Vec<i32>) -> i32 {
        let mut queue = BinaryHeap::new();
        let mut result = 0;
        let mut i = 0;

        for (count, day) in apples.into_iter().zip(days) {
            queue.push(Item {
                deadline: i + day as u16,
                count: count as _,
            });

            while let Some(mut top) = queue.peek_mut() {
                if i < top.deadline {
                    result += 1;

                    if top.count == 1 {
                        PeekMut::pop(top);
                    } else {
                        top.count -= 1;
                    }

                    break;
                }

                PeekMut::pop(top);
            }

            i += 1;
        }

        while let Some(top) = queue.pop() {
            let count = top.count.min(top.deadline - i);

            result += i32::from(count);

            i += count;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1705](https://leetcode.cn/problems/maximum-number-of-eaten-apples/description/) · [LeetCode #1705](https://leetcode.com/problems/maximum-number-of-eaten-apples/description/)。
