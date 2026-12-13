# [1696. 跳跃游戏 VI (Jump Game VI)](https://leetcode.cn/problems/jump-game-vi/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`动态规划`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game-vi/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game-vi/description/) | 源码：[JavaScript](./1696%20Jump%20Game%20VI.js) · [Go](./1696%20Jump%20Game%20VI.go) · [Rust](./1696%20Jump%20Game%20VI.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>一开始你在下标 <code>0</code> 处。每一步，你最多可以往前跳 <code>k</code> 步，但你不能跳出数组的边界。也就是说，你可以从下标 <code>i</code> 跳到 <code>[i + 1， min(n - 1, i + k)]</code> <strong>包含</strong> 两个端点的任意位置。</p>

<p>你的目标是到达数组最后一个位置（下标为 <code>n - 1</code> ），你的 <strong>得分</strong> 为经过的所有数字之和。</p>

<p>请你返回你能得到的 <strong>最大得分</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [<strong>1</strong>,<strong>-1</strong>,-2,<strong>4</strong>,-7,<strong>3</strong>], k = 2
<b>输出：</b>7
<b>解释：</b>你可以选择子序列 [1,-1,4,3] （上面加粗的数字），和为 7 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [<strong>10</strong>,-5,-2,<strong>4</strong>,0,<strong>3</strong>], k = 3
<b>输出：</b>17
<b>解释：</b>你可以选择子序列 [10,4,3] （上面加粗数字），和为 17 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,-5,-20,4,-1,3,-6,-3], k = 2
<b>输出：</b>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li> <code>1 <= nums.length, k <= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> <= nums[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 单调队列优化

> **思考**
>
> 从 $i$ 可跳到 $(i,i+k]$，得分累加落地值，求到终点的最大得分。朴素 $f[i]=\textit{nums}[i]+\max_{i-k \le j < i} f[j]$ 是 $O(nk)$， $n$ 达 $10^5$。
>
> 窗口最大值用单调递减队列存下标： $f[q[0]]$ 即最优前驱，队尾弹出不优的 $f$，队首丢掉滑出窗口的下标。

我们定义 $f[i]$ 表示到达下标 $i$ 的最大得分，那么 $f[i]$ 的值可以从 $f[j]$ 转移而来，其中 $j$ 满足 $i - k \leq j \leq i - 1$。因此我们可以使用动态规划求解。

状态转移方程为：

$$
f[i] = \max_{j \in [i - k, i - 1]} f[j] + \textit{nums}[i]
$$

我们可以使用单调队列优化状态转移方程，具体做法是维护一个单调递减的队列，队列中存储的是下标 $j$，并且队列中的下标对应的 $f[j]$ 值是单调递减的。在进行状态转移时，我们只需要取出队首的下标 $j$，即可得到 $f[j]$ 的最大值，然后将 $f[i]$ 的值更新为 $f[j] + \textit{nums}[i]$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Monotonic Queue Optimization

> **Thinking**
>
> From $i$ we may jump into $(i,i+k]$, adding the landing value, and want the best score at the end. Naive $f[i]=\textit{nums}[i]+\max_{i-k \le j < i} f[j]$ is $O(nk)$ for $n=10^5$.
>
> A decreasing deque of indices holds the window maximum: $f[q[0]]$ is the best predecessor; the back drops worse $f$ values and the front drops indices that left the window.

We define $f[i]$ as the maximum score when reaching index $i$. The value of $f[i]$ can be transferred from $f[j]$, where $j$ satisfies $i - k \leq j \leq i - 1$. Therefore, we can use dynamic programming to solve this problem.

The state transition equation is:

$$
f[i] = \max_{j \in [i - k, i - 1]} f[j] + \textit{nums}[i]
$$

We can use a monotonic queue to optimize the state transition equation. Specifically, we maintain a monotonically decreasing queue, which stores the index $j$, and the $f[j]$ values corresponding to the indices in the queue are monotonically decreasing. When performing state transition, we only need to take out the index $j$ at the front of the queue to get the maximum value of $f[j]$, and then update the value of $f[i]$ to $f[j] + \textit{nums}[i]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与跳跃步长 k"]) --> A["初始化 maxScores[0] = nums[0]，单调递减队列 q = [0]"]
    A --> B["遍历 i = 1 到 n - 1"]
    B --> C["弹出队首超出范围 i - k 的下标"]
    C --> D["转移 maxScores[i] = maxScores[q[0]] + nums[i]"]
    D --> E["从队尾弹出得分 ≤ maxScores[i] 的下标后 i 入队"]
    E --> B
    B --> Z(["返回 maxScores[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1696 Jump Game VI.js](./1696%20Jump%20Game%20VI.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game-vi/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxResult = function(nums, k) {
  const n = nums.length;
  const maxScores = new Array(n).fill(-Infinity);
  const deque = [];

  maxScores[0] = nums[0];
  deque.push(0);

  for (let i = 1; i < n; i++) {
    while (deque.length && deque[0] < i - k) {
      deque.shift();
    }

    maxScores[i] = nums[i] + maxScores[deque[0]];

    while (deque.length && maxScores[i] >= maxScores[deque[deque.length - 1]]) {
      deque.pop();
    }

    deque.push(i);
  }

  return maxScores[n - 1];
};
```

### Go

> 源码：[1696 Jump Game VI.go](./1696%20Jump%20Game%20VI.go)

```go
// @desc see:https://leetcode.com/problems/jump-game-vi/description/

func maxResult(nums []int, k int) int {
	n := len(nums)
	f := make([]int, n)
	q := Deque{}
	q.PushBack(0)
	for i := 0; i < n; i++ {
		if i-q.Front() > k {
			q.PopFront()
		}
		f[i] = nums[i] + f[q.Front()]
		for !q.Empty() && f[i] >= f[q.Back()] {
			q.PopBack()
		}
		q.PushBack(i)
	}
	return f[n-1]
}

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

> 源码：[1696 Jump Game VI.rs](./1696%20Jump%20Game%20VI.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game-vi/description/

use std::collections::VecDeque;

impl Solution {
    pub fn max_result(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned();
        let mut queue = VecDeque::<(u32, i32)>::new();
        let mut current_cost = 0;

        for (i, cost) in (0_u32..).zip(nums) {
            current_cost = loop {
                if let Some(&(left_index, left_cost)) = queue.front() {
                    if left_index + k >= i {
                        break left_cost + cost;
                    }

                    queue.pop_front();
                } else {
                    break cost;
                }
            };

            while queue.back().is_some_and(|back| back.1 <= current_cost) {
                queue.pop_back();
            }

            queue.push_back((i, current_cost));
        }

        current_cost
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1696](https://leetcode.cn/problems/jump-game-vi/description/) · [LeetCode #1696](https://leetcode.com/problems/jump-game-vi/description/)。
