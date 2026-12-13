# [2969. 购买水果需要的最少金币数 II (Minimum Number of Coins for Fruits II) 🔒](https://leetcode.cn/problems/minimum-number-of-coins-for-fruits-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`动态规划`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-coins-for-fruits-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/description/) | 源码：[JavaScript](./2969%20Minimum%20Number%20of%20Coins%20for%20Fruits%20II.js) · [Go](./2969%20Minimum%20Number%20of%20Coins%20for%20Fruits%20II.go) · [Rust](./2969%20Minimum%20Number%20of%20Coins%20for%20Fruits%20II.rs)

## 题目描述

<p>你在一个水果超市里，货架上摆满了玲琅满目的奇珍异果。</p>

<p>给你一个 <b>下标从 1 开始</b>&nbsp;的数组&nbsp;<code>prices</code>，其中&nbsp;<code>prices[i]</code>&nbsp;表示你购买第&nbsp;<code>i</code>&nbsp;个水果所需的硬币数量。</p>

<p>水果市场有以下优惠活动：</p>

<ul>
	<li>如果你用&nbsp;<code>prices[i]</code>&nbsp;个硬币购买第 <code>i</code> 个水果， 那么接下来的 i 个水果你都可以免费获得。</li>
</ul>

<p><strong>请注意</strong>&nbsp;即使你 <strong>可以</strong> 免费获得第&nbsp;<code>j</code>&nbsp;个水果，你仍然可以用&nbsp;<code>prices[j]</code>&nbsp;个硬币来购买它，以获取新的优惠。</p>

<p>返回 <em>获得所有水果所需的 <strong>最小</strong> 硬币数量。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>prices = [3,1,2]
<strong>输出：</strong>4
<strong>解释：</strong>你可以按以下方式获取水果：
- 用3个硬币购买第1个水果，并且可以免费获得第2个水果。
- 用1个硬币购买第2个水果，并且可以免费获得第3个水果。
- 免费获得第三个水果。
请注意，即使你可以免费获得第2个水果，你还是购买了它，因为这是更优的选择。
可以证明4是获取所有水果所需的最小硬币数量。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
输入：prices = [1,10,1,1]
输出：2
解释：你可以按以下方式获取水果：
- 用1个硬币购买第1个水果，并且可以免费获得第2个水果。
- 免费获得第2个水果。
- 用1个硬币购买第3个水果，并且可以免费获得第4个水果。
- 免费获得第4个水果。
可以证明2是获取所有水果所需的最小硬币数量。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 转移与「水果 I」相同： $f[i]=\textit{prices}[i-1]+\min_{i+1 \le j \le 2i+1} f[j]$，但 $n$ 达到 $10^5$，双重循环不可行。窗口右端随 $i$ 减小而收缩，单调队列可 $O(1)$ 取最小。
>
> 从后往前弹出超过 $2i+1$ 的下标，用队首更新 $\textit{prices}[i-1]$，再按代价保持递增。原地滚动后 $\textit{prices}[0]$ 即为答案。

我们定义 $f[i]$ 表示从第 $i$ 个水果开始购买所有水果所需要的最少金币数。那么答案就是 $f[1]$。

状态转移方程为 $f[i] = \min_{i + 1 \le j \le 2i + 1} f[j] + \textit{prices}[i - 1]$。

在实现上，我们从后往前计算，并且可以直接在数组 $\textit{prices}$ 上进行状态转移，这样可以节省空间。

以上做法的时间复杂度为 $O(n^2)$，由于本题 $n$ 的规模达到 $10^5$，因此会超时。

我们观察状态转移方程，可以发现，对于每个 $i$，我们需要求出 $f[i + 1], f[i + 2], \cdots, f[2i + 1]$ 的最小值，并且随着 $i$ 的减小，这些值的范围也在减小。这实际上是求一个单调收窄的滑动窗口的最小值，我们可以使用单调队列来优化。

我们从后往前计算，维护一个单调递增的队列 $q$，队列中存储的是下标。如果 $q$ 的队首元素大于 $i \times 2 + 1$，说明 $i$ 之后的元素都不会被用到，所以我们将队首元素出队。如果 $i$ 不大于 $(n - 1) / 2$，那么我们可以将 $\textit{prices}[q[0] - 1]$ 加到 $\textit{prices}[i - 1]$ 上，然后将 $i$ 加入队尾。如果 $q$ 的队尾元素对应的水果价格大于等于 $\textit{prices}[i - 1]$，那么我们将队尾元素出队，直到队尾元素对应的水果价格小于 $\textit{prices}[i - 1]$ 或者队列为空，然后将 $i$ 加入队尾。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The recurrence matches “Fruits I”: $f[i]=\textit{prices}[i-1]+\min_{i+1 \le j \le 2i+1} f[j]$, but $n$ is $10^5$, so a double loop fails. The window’s right end shrinks as $i$ decreases, and a monotonic queue extracts the minimum in amortized $O(1)$.
>
> Going backwards, drop indices beyond $2i+1$, add the head into $\textit{prices}[i-1]$, and keep the queue increasing by cost. After the in-place roll, $\textit{prices}[0]$ is the answer.

We define $f[i]$ as the minimum number of coins needed to buy all fruits starting from the $i$th fruit. So the answer is $f[1]$.

The state transition equation is $f[i] = \min_{i + 1 \le j \le 2i + 1} f[j] + \textit{prices}[i - 1]$.

In implementation, we calculate from back to front, and we can directly perform state transition on the array $\textit{prices}$, which can save space.

The time complexity of the above method is $O(n^2)$. Since the scale of $n$ in this problem reaches $10^5$, it will time out.

We observe the state transition equation and find that for each $i$, we need to find the minimum value of $f[i + 1], f[i + 2], \cdots, f[2i + 1]$, and as $i$ decreases, the range of these values is also decreasing. This is actually finding the minimum value of a monotonically narrowing sliding window, and we can use a monotonic queue to optimize.

We calculate from back to front, maintain a monotonically increasing queue $q$, and the queue stores the index. If the head element of $q$ is greater than $i \times 2 + 1$, it means that the elements after $i$ will not be used, so we dequeue the head element. If $i$ is not greater than $(n - 1) / 2$, then we can add $\textit{prices}[q[0] - 1]$ to $\textit{prices}[i - 1]$, and then add $i$ to the tail of the queue. If the price of the fruit corresponding to the tail element of $q$ is greater than or equal to $\textit{prices}[i - 1]$, then we dequeue the tail element until the price of the fruit corresponding to the tail element is less than $\textit{prices}[i - 1]$ or the queue is empty, and then add $i$ to the tail of the queue.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{prices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices，长度 n"]) --> A["初始化 DP 数组 dp 与单调递增双端队列 deque"]
    A --> B["遍历 i=1..n-1，先弹出队首过期下标 (2j+1 小于 i)"]
    B --> C["取队首转移：dp[i] = dp[deque[0]] + prices[i]"]
    C --> D["维护递增性：队尾 dp 值 ≥ dp[i] 则出队，将 i 入队"]
    D --> E{"遍历结束?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回满足覆盖终点的最小代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2969 Minimum Number of Coins for Fruits II.js](./2969%20Minimum%20Number%20of%20Coins%20for%20Fruits%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/description/
 */

/**
 * @param {number[]} prices
 * @return {number}
 */
var minimumCoins = function(prices) {
  const n = prices.length;
  const dp = new Array(n);
  const deque = [];

  dp[0] = prices[0];
  deque.push(0);

  for (let i = 1; i < n; i++) {
    dp[i] = dp[deque[0]] + prices[i];

    while (deque.length > 0 && deque[0] + deque[0] + 1 < i) {
      deque.shift();
    }
    while (deque.length > 0 && dp[deque[deque.length - 1]] >= dp[i]) {
      deque.pop();
    }

    deque.push(i);
  }

  return dp[deque[0]];
};
```

### Go

> 源码：[2969 Minimum Number of Coins for Fruits II.go](./2969%20Minimum%20Number%20of%20Coins%20for%20Fruits%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/description/

func minimumCoins(prices []int) int {
	n := len(prices)
	q := Deque{}
	for i := n; i > 0; i-- {
		for q.Size() > 0 && q.Front() > i*2+1 {
			q.PopFront()
		}
		if i <= (n-1)/2 {
			prices[i-1] += prices[q.Front()-1]
		}
		for q.Size() > 0 && prices[q.Back()-1] >= prices[i-1] {
			q.PopBack()
		}
		q.PushBack(i)
	}
	return prices[0]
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

> 源码：[2969 Minimum Number of Coins for Fruits II.rs](./2969%20Minimum%20Number%20of%20Coins%20for%20Fruits%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn minimum_coins(prices: Vec<i32>) -> i32 {
        let n = prices.len();
        let mut dp: Vec<i64> = prices.into_iter().map(|x| x as i64).collect();
        let mut q: VecDeque<usize> = VecDeque::new();
        for i in (1..=n).rev() {
            while let Some(&front) = q.front() {
                if front > i * 2 + 1 {
                    q.pop_front();
                } else {
                    break;
                }
            }
            if i <= (n - 1) / 2 {
                if let Some(&front) = q.front() {
                    dp[i - 1] += dp[front - 1];
                }
            }
            while let Some(&back) = q.back() {
                if dp[back - 1] >= dp[i - 1] {
                    q.pop_back();
                } else {
                    break;
                }
            }
            q.push_back(i);
        }
        dp[0] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2969](https://leetcode.cn/problems/minimum-number-of-coins-for-fruits-ii/description/) · [LeetCode #2969](https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/description/)。
