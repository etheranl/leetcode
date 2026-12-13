# [2398. 预算内的最多机器人数目 (Maximum Number of Robots Within Budget)](https://leetcode.cn/problems/maximum-number-of-robots-within-budget/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`二分查找`、`前缀和`、`滑动窗口`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-robots-within-budget/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-robots-within-budget/description/) | 源码：[JavaScript](./2398%20Maximum%20Number%20of%20Robots%20Within%20Budget.js) · [Go](./2398%20Maximum%20Number%20of%20Robots%20Within%20Budget.go) · [Rust](./2398%20Maximum%20Number%20of%20Robots%20Within%20Budget.rs)

## 题目描述

<p>你有&nbsp;<code>n</code>&nbsp;个机器人，给你两个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>chargeTimes</code> 和&nbsp;<code>runningCosts</code>&nbsp;，两者长度都为&nbsp;<code>n</code>&nbsp;。第&nbsp;<code>i</code>&nbsp;个机器人充电时间为&nbsp;<code>chargeTimes[i]</code>&nbsp;单位时间，花费&nbsp;<code>runningCosts[i]</code>&nbsp;单位时间运行。再给你一个整数&nbsp;<code>budget</code>&nbsp;。</p>

<p>运行&nbsp;<code>k</code>&nbsp;个机器人 <strong>总开销</strong>&nbsp;是&nbsp;<code>max(chargeTimes) + k * sum(runningCosts)</code>&nbsp;，其中&nbsp;<code>max(chargeTimes)</code>&nbsp;是这&nbsp;<code>k</code>&nbsp;个机器人中最大充电时间，<code>sum(runningCosts)</code>&nbsp;是这 <code>k</code>&nbsp;个机器人的运行时间之和。</p>

<p>请你返回在 <strong>不超过</strong>&nbsp;<code>budget</code>&nbsp;的前提下，你 <strong>最多</strong>&nbsp;可以运行的 <strong>连续</strong>&nbsp;的机器人数目为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>chargeTimes = [3,6,1,3,4], runningCosts = [2,1,3,4,5], budget = 25
<b>输出：</b>3
<b>解释：</b>
可以在 budget 以内运行所有单个机器人或者连续运行 2 个机器人。
选择前 3 个机器人，可以得到答案最大值 3 。总开销是 max(3,6,1) + 3 * sum(2,1,3) = 6 + 3 * 6 = 24 ，小于 25 。
可以看出无法在 budget 以内连续运行超过 3 个机器人，所以我们返回 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>chargeTimes = [11,12,19], runningCosts = [10,8,7], budget = 19
<b>输出：</b>0
<b>解释：</b>即使运行任何一个单个机器人，还是会超出 budget，所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>chargeTimes.length == runningCosts.length == n</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= chargeTimes[i], runningCosts[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= budget &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 单调队列

> **思考**
>
> 连续一段机器人的花费是窗口最大充电时间加上长度乘运行费用和。 $n \le 5 \times 10^4$，枚举窗口并求最大会超时。费用随窗口变长而增加，左端只需右移。
>
> 右指针扩张时用单调队列维护充电时间最大值，并用和 $s$ 维护运行费用。超预算则弹出过期下标并右移左端。窗口长度的最大值即答案。

问题实际上是求滑动窗口内的最大值，可以用单调队列来求解。

我们只需要二分枚举窗口 $k$ 的大小，找到一个最大的 $k$，使得满足题目要求。

实现过程中，实际上不需要进行二分枚举，只需要将固定窗口改为双指针非固定窗口即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是题目中机器人的数目。

## Solution Explanation (English)

### Solution 1: Two Pointers + Monotonic Queue

> **Thinking**
>
> A contiguous team costs the window’s max charge time plus length times the sum of running costs. $n \le 5 \times 10^4$; scanning every window for the max is too slow. Cost grows with length, so the left end only moves right.
>
> Expand the right end with a monotonic deque for the max charge and a sum $s$ for running costs. When over budget, drop stale indices and move left. The maximum width is the answer.

The problem is essentially finding the maximum value within a sliding window, which can be solved using a monotonic queue.

We only need to use binary search to enumerate the size of the window $k$, and find the largest $k$ that satisfies the problem requirements.

In the implementation process, we don't actually need to perform binary search enumeration. We just need to change the fixed window to a non-fixed window with double pointers.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of robots in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 chargeTimes、runningCosts 与 budget"]) --> A["初始化左指针 left、开销和 runningSum、单调递减队列 q"]
    A --> B["右指针 right 扩展，累加 runningSum 并维护队列最大充电时间"]
    B --> C["计算当前花费：队头最大充电 + 窗口长度 × runningSum"]
    C --> D{"当前总花费大于 budget?"}
    D -->|"是"| E["若队头等于 left 则出队，left 右移并减去 runningCosts[left]"]
    E --> C
    D -->|"否"| F["更新最大合法窗口长度 result = max(result, right - left + 1)"]
    F --> Z(["遍历结束，返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2398 Maximum Number of Robots Within Budget.js](./2398%20Maximum%20Number%20of%20Robots%20Within%20Budget.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-robots-within-budget/description/
 */

/**
 * @param {number[]} chargeTimes
 * @param {number[]} runningCosts
 * @param {number} budget
 * @return {number}
 */
var maximumRobots = function(chargeTimes, runningCosts, budget) {
  const n = chargeTimes.length;
  let left = 0;
  let result = 0;
  let runningSum = 0;
  const queue = [];

  for (let right = 0; right < n; right++) {
    runningSum += runningCosts[right];

    while (queue.length > 0 && chargeTimes[queue[queue.length - 1]] <= chargeTimes[right]) {
      queue.pop();
    }
    queue.push(right);

    while (left <= right) {
      const maxCharge = chargeTimes[queue[0]];
      const totalCost = maxCharge + (right - left + 1) * runningSum;

      if (totalCost <= budget) {
        result = Math.max(result, right - left + 1);
        break;
      }

      if (queue[0] === left) {
        queue.shift();
      }
      runningSum -= runningCosts[left];
      left++;
    }
  }

  return result;
};
```

### Go

> 源码：[2398 Maximum Number of Robots Within Budget.go](./2398%20Maximum%20Number%20of%20Robots%20Within%20Budget.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-robots-within-budget/description/

func maximumRobots(chargeTimes []int, runningCosts []int, budget int64) (ans int) {
	q := Deque{}
	s := int64(0)
	l := 0
	for r, t := range chargeTimes {
		s += int64(runningCosts[r])
		for !q.Empty() && chargeTimes[q.Back()] <= t {
			q.PopBack()
		}
		q.PushBack(r)
		for !q.Empty() && int64(r-l+1)*s+int64(chargeTimes[q.Front()]) > budget {
			if q.Front() == l {
				q.PopFront()
			}
			s -= int64(runningCosts[l])
			l++
		}
		ans = max(ans, r-l+1)
	}
	return
}

// template
type Deque struct{ l, r []int }

func (q Deque) Empty() bool {
	return len(q.l) == 0 && len(q.r) == 0
}

func (q Deque) Size() int {
	return len(q.l) + len(q.r)
}

func (q *Deque) PushFront(v int) {
	q.l = append(q.l, v)
}

func (q *Deque) PushBack(v int) {
	q.r = append(q.r, v)
}

func (q *Deque) PopFront() (v int) {
	if len(q.l) > 0 {
		q.l, v = q.l[:len(q.l)-1], q.l[len(q.l)-1]
	} else {
		v, q.r = q.r[0], q.r[1:]
	}
	return
}

func (q *Deque) PopBack() (v int) {
	if len(q.r) > 0 {
		q.r, v = q.r[:len(q.r)-1], q.r[len(q.r)-1]
	} else {
		v, q.l = q.l[0], q.l[1:]
	}
	return
}

func (q Deque) Front() int {
	if len(q.l) > 0 {
		return q.l[len(q.l)-1]
	}
	return q.r[0]
}

func (q Deque) Back() int {
	if len(q.r) > 0 {
		return q.r[len(q.r)-1]
	}
	return q.l[0]
}

func (q Deque) Get(i int) int {
	if i < len(q.l) {
		return q.l[len(q.l)-1-i]
	}
	return q.r[i-len(q.l)]
}
```

### Rust

> 源码：[2398 Maximum Number of Robots Within Budget.rs](./2398%20Maximum%20Number%20of%20Robots%20Within%20Budget.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-robots-within-budget/description/

use std::collections::VecDeque;
use std::ptr;

impl Solution {
    pub fn maximum_robots(charge_times: Vec<i32>, running_costs: Vec<i32>, budget: i64) -> i32 {
        let charge_times = charge_times.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let running_costs = running_costs.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let budget = budget.cast_unsigned();
        let n = charge_times.len();
        let mut start = 0;
        let mut charge_time_queue = VecDeque::new();
        let mut running_cost_sum = 0;

        (1..)
            .zip(charge_times.iter().zip(&running_costs))
            .for_each(|(end, (charge_time, &running_cost))| {
                while let Some(&back) = charge_time_queue.back() {
                    if back < charge_time {
                        charge_time_queue.pop_back();
                    } else {
                        break;
                    }
                }

                charge_time_queue.push_back(charge_time);
                running_cost_sum += u64::from(running_cost);

                let max_charge_time = *charge_time_queue.front().unwrap();

                if u64::from(*max_charge_time) + (end - start) as u64 * running_cost_sum > budget {
                    if ptr::eq(max_charge_time, &raw const charge_times[start]) {
                        charge_time_queue.pop_front();
                    }

                    running_cost_sum -= u64::from(running_costs[start]);
                    start += 1;
                }
            });

        (n - start) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2398](https://leetcode.cn/problems/maximum-number-of-robots-within-budget/description/) · [LeetCode #2398](https://leetcode.com/problems/maximum-number-of-robots-within-budget/description/)。
