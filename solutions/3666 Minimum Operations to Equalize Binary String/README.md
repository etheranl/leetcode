# [3666. 使二进制字符串全为 1 的最少操作次数 (Minimum Operations to Equalize Binary String)](https://leetcode.cn/problems/minimum-operations-to-equalize-binary-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`并查集`、`数学`、`字符串`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-equalize-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/description/) | 源码：[JavaScript](./3666%20Minimum%20Operations%20to%20Equalize%20Binary%20String.js) · [Go](./3666%20Minimum%20Operations%20to%20Equalize%20Binary%20String.go) · [Rust](./3666%20Minimum%20Operations%20to%20Equalize%20Binary%20String.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>在一次操作中，你必须选择&nbsp;<strong>恰好</strong> <code>k</code> 个&nbsp;<strong>不同的&nbsp;</strong>下标，并将每个 <code>'0'</code> <strong>翻转&nbsp;</strong>为 <code>'1'</code>，每个 <code>'1'</code> 翻转为 <code>'0'</code>。</p>

<p>返回使字符串中所有字符都等于 <code>'1'</code> 所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。如果不可能，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "110", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s</code> 中有一个 <code>'0'</code>。</li>
	<li>由于 <code>k = 1</code>，我们可以直接在一次操作中翻转它。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "0101", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>每次操作选择 <code>k = 3</code> 个下标的一种最优操作方案是：</p>

<ul>
	<li><strong>操作 1</strong>：翻转下标&nbsp;<code>[0, 1, 3]</code>。<code>s</code> 从 <code>"0101"</code> 变为 <code>"1000"</code>。</li>
	<li><strong>操作 2</strong>：翻转下标&nbsp;<code>[1, 2, 3]</code>。<code>s</code> 从 <code>"1000"</code> 变为 <code>"1111"</code>。</li>
</ul>

<p>因此，最少操作次数为 2。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "101", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>由于 <code>k = 2</code> 且 <code>s</code> 中只有一个 <code>'0'</code>，因此不可能通过翻转恰好 <code>k</code> 个位来使所有字符变为 <code>'1'</code>。因此，答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 的值为 <code>'0'</code> 或 <code>'1'</code>。</li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 有序集合

> **思考**
>
> 一次翻转恰好 $k$ 个位置，目标是全 $1$。状态可用「当前 $0$ 的个数」表示，因为具体哪些位为 $0$ 不影响可翻转范围。
>
> 从 $\textit{cur}$ 个 $0$ 出发，可翻 $x$ 个 $0$（其余翻 $1$），新的 $0$ 个数为 $\textit{cur}+k-2x$，且 $x$ 落在 $[\max(k-n+\textit{cur},0),\min(\textit{cur},k)]$。到达的 $0$ 个数构成一段同奇偶区间。
>
> 按奇偶分两个有序集合存放尚未访问的计数。BFS 弹出 $\textit{cur}$，把 $[l,r]$ 内同奇偶的值全部入队并删除。到达 $0$ 的层数即为最少操作；集合空则无解。

我们记字符串 $s$ 的长度为 $n$，记当前字符串中 '0' 的数量为 $\textit{cur}$，每一次操作，我们选择其中 $k$ 个下标进行翻转，其中有 $x$ 个下标从 '0' 翻转为 '1'，有 $k-x$ 个下标从 '1' 翻转为 '0'，则翻转后字符串中 '0' 的数量为 $\textit{cur} + k - 2x$。

而 $x$ 的取值需要满足以下条件：

1. 最多取 $\min(\textit{cur}, k)$ 个 '0'，因为我们不能翻转超过 $\textit{cur}$ 个 '0'，那么 $0 \leq x \leq \min(\textit{cur}, k)$。
2. 最多取 $n - \textit{cur}$ 个 '1'，因为我们不能翻转超过 $n - \textit{cur}$ 个 '1'，那么 $k - x \leq n - \textit{cur}$，即 $x \geq k - n + \textit{cur}$。

因此 $x$ 的取值范围为 $[\max(k - n + \textit{cur}, 0), \min(\textit{cur}, k)]$，翻转后字符串中 '0' 的数量的取值范围为 $[\textit{cur} + k - 2 \cdot \min(\textit{cur}, k), \textit{cur} + k - 2 \cdot \max(k - n + \textit{cur}, 0)]$。

我们注意到，翻转后字符串中 '0' 的数量的奇偶性与翻转前字符串中 '0' 的数量的奇偶性相同。因此，我们可以使用两个有序集合分别存储 '0' 的数量为偶数和奇数的状态。

我们使用 BFS 来搜索状态转移图，初始状态为字符串中 '0' 的数量，目标状态为 0。每次从队列中取出一个状态 $\textit{cur}$，计算翻转后字符串中 '0' 的数量的取值范围 $[l, r]$，在有序集合中找到所有在 $[l, r]$ 范围内的状态，并将它们加入队列，同时从有序集合中删除它们。

如果我们在 BFS 过程中访问到了状态 0，则返回当前的操作次数；如果 BFS 结束后仍未访问到状态 0，则返回 -1。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $O(n)$ 是 BFS 过程中可能访问的状态数量，而 $O(\log n)$ 是在有序集合中插入和删除元素的时间复杂度。

## Solution Explanation (English)

### Solution 1: BFS + Ordered Set

> **Thinking**
>
> Each move flips exactly $k$ positions and we want the all-ones string. The state collapses to the number of zeros: which zeros they are does not change the feasible range.
>
> From $\textit{cur}$ zeros we flip $x$ of them, landing on $\textit{cur}+k-2x$ zeros for $x\in[\max(k-n+\textit{cur},0),\min(\textit{cur},k)]$. Those values form a same-parity interval.
>
> Store unseen counts in two ordered sets by parity. BFS pops $\textit{cur}$ and enqueues every remaining value in $[l,r]$. The layer that reaches $0$ is the answer; exhaustion means impossible.

We denote the length of string $s$ as $n$, and the current number of '0's in the string as $\textit{cur}$. In each operation, we select $k$ indices to flip, where $x$ indices flip from '0' to '1', and $k-x$ indices flip from '1' to '0'. Then the number of '0's in the string after flipping is $\textit{cur} + k - 2x$.

The value of $x$ needs to satisfy the following conditions:

1. At most $\min(\textit{cur}, k)$ '0's can be taken, because we cannot flip more than $\textit{cur}$ '0's, so $0 \leq x \leq \min(\textit{cur}, k)$.
2. At most $n - \textit{cur}$ '1's can be taken, because we cannot flip more than $n - \textit{cur}$ '1's, so $k - x \leq n - \textit{cur}$, i.e., $x \geq k - n + \textit{cur}$.

Therefore, the range of $x$ is $[\max(k - n + \textit{cur}, 0), \min(\textit{cur}, k)]$, and the range of the number of '0's in the string after flipping is $[\textit{cur} + k - 2 \cdot \min(\textit{cur}, k), \textit{cur} + k - 2 \cdot \max(k - n + \textit{cur}, 0)]$.

We notice that the parity of the number of '0's in the string after flipping is the same as the parity of the number of '0's in the string before flipping. Therefore, we can use two ordered sets to store states where the number of '0's is even and odd, respectively.

We use BFS to search the state transition graph, where the initial state is the number of '0's in the string, and the target state is 0. Each time we dequeue a state $\textit{cur}$, we calculate the range $[l, r]$ of the number of '0's in the string after flipping, find all states in the range $[l, r]$ in the ordered set, add them to the queue, and remove them from the ordered set.

If we visit state 0 during the BFS process, we return the current number of operations; if state 0 is not visited after BFS ends, we return -1.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $O(n)$ is the number of states that may be visited during the BFS process, and $O(\log n)$ is the time complexity of inserting and deleting elements in the ordered set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与 k"]) --> A["统计初始 0 的个数 cnt0, 若为 0 返回 0"]
    A --> B["按奇偶建两个并查集/有序集合存未访状态"]
    B --> C["BFS 队列弹出当前 0 个数 cur"]
    C --> D["算出翻转 k 位后 0 个数的可达同奇偶区间"]
    D --> E["跳删区间内所有未访状态并入队"]
    E --> F{"状态 0 已到达?"}
    F -->|"是"| Z(["返回 BFS 步数"])
    F -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3666 Minimum Operations to Equalize Binary String.js](./3666%20Minimum%20Operations%20to%20Equalize%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minOperations = function(s, k) {
  const n = s.length;
  let cnt0 = 0;
  for (let i = 0; i < n; i++) {
    if (s.charCodeAt(i) === 48) cnt0++;
  }
  if (cnt0 === 0) return 0;

  const next = new Int32Array(n + 3);
  for (let i = 0; i <= n + 2; i++) next[i] = i;

  const find = (x) => {
    let r = x;
    while (next[r] !== r) r = next[r];
    while (next[x] !== r) {
      const tmp = next[x];
      next[x] = r;
      x = tmp;
    }
    return r;
  };

  next[cnt0] = find(cnt0 + 2);
  const q = new Int32Array(n + 1);
  let head = 0;
  let tail = 0;
  q[tail++] = cnt0;

  let steps = 0;
  while (head < tail) {
    steps++;
    const end = tail;
    while (head < end) {
      const cur = q[head++];
      const l = cur + k - 2 * (cur < k ? cur : k);
      const minFlip = k - n + cur;
      const r = cur + k - 2 * (minFlip > 0 ? minFlip : 0);
      for (let v = find(l); v <= r; v = find(v)) {
        if (v === 0) return steps;
        next[v] = find(v + 2);
        q[tail++] = v;
      }
    }
  }
  return -1;
};
```

### Go

> 源码：[3666 Minimum Operations to Equalize Binary String.go](./3666%20Minimum%20Operations%20to%20Equalize%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/description/

func minOperations(s string, k int) int {
	n := len(s)

	ts := [2]*redblacktree.Tree{
		redblacktree.NewWithIntComparator(),
		redblacktree.NewWithIntComparator(),
	}

	for i := 0; i <= n; i++ {
		ts[i%2].Put(i, struct{}{})
	}

	cnt0 := strings.Count(s, "0")
	ts[cnt0%2].Remove(cnt0)

	q := []int{cnt0}
	ans := 0

	for len(q) > 0 {
		nq := []int{}

		for _, cur := range q {
			if cur == 0 {
				return ans
			}

			l := cur + k - 2*min(cur, k)
			r := cur + k - 2*max(k-n+cur, 0)
			t := ts[l%2]

			node, found := t.Ceiling(l)
			for found && node.Key.(int) <= r {
				val := node.Key.(int)
				nq = append(nq, val)
				t.Remove(val)
				node, found = t.Ceiling(l)
			}
		}

		q = nq
		ans++
	}

	return -1
}
```

### Rust

> 源码：[3666 Minimum Operations to Equalize Binary String.rs](./3666%20Minimum%20Operations%20to%20Equalize%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/description/

use std::collections::{BTreeSet, VecDeque};

impl Solution {
    pub fn min_operations(s: String, k: i32) -> i32 {
        let n: i32 = s.len() as i32;
        let k: i32 = k;

        let mut ts: [BTreeSet<i32>; 2] = [BTreeSet::new(), BTreeSet::new()];
        for i in 0..=n {
            ts[(i % 2) as usize].insert(i);
        }

        let cnt0: i32 = s.bytes().filter(|&c| c == b'0').count() as i32;
        ts[(cnt0 % 2) as usize].remove(&cnt0);

        let mut q: VecDeque<i32> = VecDeque::new();
        q.push_back(cnt0);

        let mut ans: i32 = 0;

        while !q.is_empty() {
            let size = q.len();
            for _ in 0..size {
                let cur = q.pop_front().unwrap();
                if cur == 0 {
                    return ans;
                }

                let l = cur + k - 2 * cur.min(k);
                let r = cur + k - 2 * (k - n + cur).max(0);

                let parity = (l % 2) as usize;

                let vals: Vec<i32> = ts[parity].range(l..=r).cloned().collect();

                for v in vals {
                    q.push_back(v);
                    ts[parity].remove(&v);
                }
            }
            ans += 1;
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3666](https://leetcode.cn/problems/minimum-operations-to-equalize-binary-string/description/) · [LeetCode #3666](https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/description/)。
