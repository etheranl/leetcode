# [3377. 使两个整数相等的数位操作 (Digit Operations to Make Two Integers Equal)](https://leetcode.cn/problems/digit-operations-to-make-two-integers-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数学`、`数论`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/digit-operations-to-make-two-integers-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/description/) | 源码：[JavaScript](./3377%20Digit%20Operations%20to%20Make%20Two%20Integers%20Equal.js) · [Go](./3377%20Digit%20Operations%20to%20Make%20Two%20Integers%20Equal.go) · [Rust](./3377%20Digit%20Operations%20to%20Make%20Two%20Integers%20Equal.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>n</code> 和&nbsp;<code>m</code>&nbsp;，两个整数有 <strong>相同的</strong>&nbsp;数位数目。</p>

<p>你可以执行以下操作 <strong>任意</strong>&nbsp;次：</p>

<ul>
	<li>从 <code>n</code>&nbsp;中选择 <strong>任意一个</strong>&nbsp;不是 9 的数位，并将它 <b>增加&nbsp;</b>1 。</li>
	<li>从 <code>n</code>&nbsp;中选择 <strong>任意一个</strong>&nbsp;不是 0&nbsp;的数位，并将它 <b>减少&nbsp;</b>1 。</li>
</ul>

<p>任意时刻，整数&nbsp;<code>n</code>&nbsp;都不能是一个 <span data-keyword="prime-number">质数</span>&nbsp;，意味着一开始以及每次操作以后 <code>n</code>&nbsp;都不能是质数。</p>

<p>进行一系列操作的代价为 <code>n</code>&nbsp;在变化过程中 <strong>所有</strong>&nbsp;值之和。</p>

<p>请你返回将 <code>n</code>&nbsp;变为 <code>m</code>&nbsp;需要的 <strong>最小</strong>&nbsp;代价，如果无法将 <code>n</code>&nbsp;变为 <code>m</code>&nbsp;，请你返回 -1 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 10, m = 12</span></p>

<p><span class="example-io"><b>输出：</b>85</span></p>

<p><b>解释：</b></p>

<p>我们执行以下操作：</p>

<ul>
	<li>增加第一个数位，得到&nbsp;<code>n = <u><strong>2</strong></u>0</code>&nbsp;。</li>
	<li>增加第二个数位，得到&nbsp;<code>n = 2<strong><u>1</u></strong></code><strong>&nbsp;</strong>。</li>
	<li>增加第二个数位，得到 <code>n = 2<strong><u>2</u></strong></code>&nbsp;。</li>
	<li>减少第一个数位，得到 <code>n = <strong><u>1</u></strong>2</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, m = 8</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<p>无法将&nbsp;<code>n</code>&nbsp;变为&nbsp;<code>m</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 6, m = 2</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<p>由于 2 已经是质数，我们无法将&nbsp;<code>n</code>&nbsp;变为&nbsp;<code>m</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt; 10<sup>4</sup></code></li>
	<li><code>n</code> 和&nbsp;<code>m</code>&nbsp;包含的数位数目相同。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次把某个数位加一或减一（不得有前导零），且不能走到质数，代价为经过的数值之和，求 $n$ 到 $m$ 的最小代价。值不超过 $10^4$，可在隐式图上最短路。
>
> 先筛出 $10^5$ 内的质数。 $n$ 或 $m$ 为质数则无解。其余每位 $\pm 1$ 作为边，边权为到达的新值。
>
> Dijkstra 以累计和为关键字；第一次弹出 $m$ 即为最小和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may increment or decrement one digit (no leading zero) and must avoid primes. The cost is the sum of visited values from $n$ to $m$. Values stay below $10^4$, so this is a shortest path on an implicit graph.
>
> Sieve primes up to $10^5$. If $n$ or $m$ is prime there is no path. Each digit $\pm 1$ is an edge whose weight is the newly reached number.
>
> Dijkstra on the running sum pops $m$ with the minimum total.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与 m"]) --> A["埃氏筛预处理 100000 内质数表"]
    A --> B{"n 或 m 为质数?"}
    B -->|"是"| C(["无法转换返回 -1"])
    B -->|"否"| D["将 (n, n) 入最小堆开始 Dijkstra"]
    D --> E["弹出当前和最小状态，若等于 m 即返回"]
    E --> F["枚举非质数且无前导零的每位 ±1 邻居入堆"]
    F --> E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3377 Digit Operations to Make Two Integers Equal.js](./3377%20Digit%20Operations%20to%20Make%20Two%20Integers%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/description/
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
/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var minOperations = function(n, m) {
  const MAX = 10000;
  const isPrime = new Uint8Array(MAX);
  isPrime.fill(1, 2);
  for (let i = 2; i * i < MAX; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j < MAX; j += i) {
        isPrime[j] = 0;
      }
    }
  }

  if (isPrime[n] || isPrime[m]) return -1;
  if (n === m) return n;

  let len = 1;
  for (let t = n; t >= 10; t = Math.floor(t / 10)) len++;
  const pow10 = [1, 10, 100, 1000];

  const INF = 1e9;
  const dist = new Int32Array(MAX).fill(INF);
  dist[n] = n;
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([n, n]);

  while (heap.size > 0) {
    const [cost, cur] = heap.pop();
    if (cost > dist[cur]) continue;
    if (cur === m) return cost;

    for (let k = 0; k < len; k++) {
      const p = pow10[k];
      const d = Math.floor(cur / p) % 10;
      if (d < 9) {
        const next = cur + p;
        if (!isPrime[next] && cost + next < dist[next]) {
          dist[next] = cost + next;
          heap.push([cost + next, next]);
        }
      }
      if (d > 0 && !(k === len - 1 && d === 1)) {
        const next = cur - p;
        if (!isPrime[next] && cost + next < dist[next]) {
          dist[next] = cost + next;
          heap.push([cost + next, next]);
        }
      }
    }
  }
  return -1;
};
```

### Go

> 源码：[3377 Digit Operations to Make Two Integers Equal.go](./3377%20Digit%20Operations%20to%20Make%20Two%20Integers%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/description/

type MinHeap [][]int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i][0] < h[j][0] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x interface{}) {
	*h = append(*h, x.([]int))
}
func (h *MinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

var sieve []bool

func runSieve() {
	sieve = make([]bool, 100000)
	for i := range sieve {
		sieve[i] = true
	}
	sieve[0], sieve[1] = false, false
	for i := 2; i < 100000; i++ {
		if sieve[i] {
			for j := 2 * i; j < 100000; j += i {
				sieve[j] = false
			}
		}
	}
}

func solve(n int, m int) int {
	pq := &MinHeap{}
	heap.Init(pq)
	heap.Push(pq, []int{n, n})
	visited := make(map[int]bool)

	for pq.Len() > 0 {
		top := heap.Pop(pq).([]int)
		sum, cur := top[0], top[1]

		if visited[cur] {
			continue
		}
		visited[cur] = true

		if cur == m {
			return sum
		}

		s := []rune(strconv.Itoa(cur))
		for i := 0; i < len(s); i++ {
			c := s[i]

			if s[i] < '9' {
				s[i]++
				next, _ := strconv.Atoi(string(s))
				if !sieve[next] && !visited[next] {
					heap.Push(pq, []int{sum + next, next})
				}
				s[i] = c
			}

			if s[i] > '0' && !(i == 0 && s[i] == '1') {
				s[i]--
				next, _ := strconv.Atoi(string(s))
				if !sieve[next] && !visited[next] {
					heap.Push(pq, []int{sum + next, next})
				}
				s[i] = c
			}
		}
	}

	return -1
}

func minOperations(n int, m int) int {
	runSieve()
	if sieve[n] || sieve[m] {
		return -1
	}
	return solve(n, m)
}
```

### Rust

> 源码：[3377 Digit Operations to Make Two Integers Equal.rs](./3377%20Digit%20Operations%20to%20Make%20Two%20Integers%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_operations(n: i32, m: i32) -> i32 {
        const LIM: usize = 10_000;
        let mut is_prime = vec![true; LIM];
        is_prime[0] = false;
        is_prime[1] = false;
        for i in 2..LIM {
            if is_prime[i] {
                let mut j = i * 2;
                while j < LIM {
                    is_prime[j] = false;
                    j += i;
                }
            }
        }

        if is_prime[n as usize] || is_prime[m as usize] {
            return -1;
        }

        let mut dist = vec![i32::MAX; LIM];
        dist[n as usize] = n;
        let mut pq = BinaryHeap::new();
        pq.push((Reverse(n), n));

        while let Some((Reverse(sum), cur)) = pq.pop() {
            if sum > dist[cur as usize] {
                continue;
            }
            if cur == m {
                return sum;
            }
            let mut bytes = cur.to_string().into_bytes();
            for i in 0..bytes.len() {
                let orig = bytes[i];
                if orig < b'9' {
                    bytes[i] = orig + 1;
                    let next: i32 = std::str::from_utf8(&bytes).unwrap().parse().unwrap();
                    if !is_prime[next as usize] && sum + next < dist[next as usize] {
                        dist[next as usize] = sum + next;
                        pq.push((Reverse(sum + next), next));
                    }
                }
                if orig > b'0' && !(i == 0 && orig == b'1') {
                    bytes[i] = orig - 1;
                    let next: i32 = std::str::from_utf8(&bytes).unwrap().parse().unwrap();
                    if !is_prime[next as usize] && sum + next < dist[next as usize] {
                        dist[next as usize] = sum + next;
                        pq.push((Reverse(sum + next), next));
                    }
                }
                bytes[i] = orig;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3377](https://leetcode.cn/problems/digit-operations-to-make-two-integers-equal/description/) · [LeetCode #3377](https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/description/)。
