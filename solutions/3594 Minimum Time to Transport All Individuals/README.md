# [3594. 所有人渡河所需的最短时间 (Minimum Time to Transport All Individuals)](https://leetcode.cn/problems/minimum-time-to-transport-all-individuals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`图`、`数组`、`位掩码`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-transport-all-individuals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-transport-all-individuals/description/) | 源码：[JavaScript](./3594%20Minimum%20Time%20to%20Transport%20All%20Individuals.js) · [Go](./3594%20Minimum%20Time%20to%20Transport%20All%20Individuals.go) · [Rust](./3594%20Minimum%20Time%20to%20Transport%20All%20Individuals.rs)

## 题目描述

<p>有 <code>n</code> 名人员在一个营地，他们需要使用一艘船过河到达目的地。这艘船一次最多可以承载 <code>k</code> 人。渡河过程受到环境条件的影响，这些条件以&nbsp;<strong>周期性&nbsp;</strong>的方式在 <code>m</code> 个阶段内变化。</p>

<p>每个阶段 <code>j</code> 都有一个速度倍率 <code>mul[j]</code>：</p>

<ul>
	<li>如果 <code>mul[j] &gt; 1</code>，渡河时间会变长。</li>
	<li>如果 <code>mul[j] &lt; 1</code>，渡河时间会缩短。</li>
</ul>

<p>每个人 <code>i</code> 都有一个划船能力，用 <code>time[i]</code> 表示，即在中性条件下（倍率为 1 时）单独渡河所需的时间（以分钟为单位）。</p>

<p><strong>规则：</strong></p>

<ul>
	<li>从阶段 <code>j</code> 出发的一组人 <code>g</code> 渡河所需的时间（以分钟为单位）为组内成员的 <strong>最大</strong> <code>time[i]</code>，乘以 <code>mul[j]</code>&nbsp;。</li>
	<li>该组人渡河所需的时间为 <code>d</code>，阶段会前进 <code>floor(d) % m</code> 步。</li>
	<li>如果还有人留在营地，则必须有一人带着船返回。设返回人的索引为 <code>r</code>，返回所需时间为 <code>time[r] × mul[current_stage]</code>，记为 <code>return_time</code>，阶段会前进 <code>floor(return_time) % m</code> 步。</li>
</ul>

<p>返回将所有人渡河所需的&nbsp;<strong>最少总时间&nbsp;</strong>。如果无法将所有人渡河，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1, k = 1, m = 2, time = [5], mul = [1.0,1.3]</span></p>

<p><strong>输出：</strong> <span class="example-io">5.00000</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 0 个人从阶段 0 出发，渡河时间 = <code>5 × 1.00 = 5.00</code> 分钟。</li>
	<li>所有人已经到达目的地，因此总时间为 <code>5.00</code> 分钟。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, k = 2, m = 3, time = [2,5,8], mul = [1.0,1.5,0.75]</span></p>

<p><strong>输出：</strong> <span class="example-io">14.50000</span></p>

<p><strong>解释：</strong></p>

<p>最佳策略如下：</p>

<ul>
	<li>第 0 和第 2 个人从阶段 0 出发渡河，时间为 <code>max(2, 8) × mul[0] = 8 × 1.00 = 8.00</code> 分钟。阶段前进 <code>floor(8.00) % 3 = 2</code> 步，下一个阶段为 <code>(0 + 2) % 3 = 2</code>。</li>
	<li>第 0 个人从阶段 2 独自返回营地，返回时间为 <code>2 × mul[2] = 2 × 0.75 = 1.50</code> 分钟。阶段前进 <code>floor(1.50) % 3 = 1</code> 步，下一个阶段为 <code>(2 + 1) % 3 = 0</code>。</li>
	<li>第 0 和第 1 个人从阶段 0 出发渡河，时间为 <code>max(2, 5) × mul[0] = 5 × 1.00 = 5.00</code> 分钟。阶段前进 <code>floor(5.00) % 3 = 2</code> 步，最终阶段为 <code>(0 + 2) % 3 = 2</code>。</li>
	<li>所有人已经到达目的地，总时间为 <code>8.00 + 1.50 + 5.00 = 14.50</code> 分钟。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, k = 1, m = 2, time = [10,10], mul = [2.0,2.0]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1.00000</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于船每次只能载一人，因此无法将两人全部渡河，总会有一人留在营地。因此答案为 <code>-1.00</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == time.length &lt;= 12</code></li>
	<li><code>1 &lt;= k &lt;= 5</code></li>
	<li><code>1 &lt;= m &lt;= 5</code></li>
	<li><code>1 &lt;= time[i] &lt;= 100</code></li>
	<li><code>m == mul.length</code></li>
	<li><code>0.5 &lt;= mul[i] &lt;= 2.0</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n \le 12$、 $k \le 5$、 $m \le 5$，状态可压成「营地侧人员掩码 × 船在哪一侧 × 当前阶段」。过河时间是上船者的最大 $\textit{time}$ 乘阶段倍率，阶段按 $\lfloor d \rfloor$ 前进。
>
> Dijkstra 在该状态图上求最短时间；船不在营地时必须派一人送回。无法使营地掩码为空则返回 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> With $n \le 12$, $k \le 5$, $m \le 5$, a state is (bit mask of people still in camp, which side the boat is on, current phase). Crossing time is the max $\textit{time}$ on board times the phase multiplier; the phase advances by $\lfloor d \rfloor$.
>
> Dijkstra computes the earliest time on that graph. When the boat is away, someone must return. If the camp mask can never become empty, return $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数 n、船载 k、阶段 m 与时间数组"]) --> A["定义状态 (营地掩码, 船位置, 当前阶段) 与最小堆"]
    A --> B["从全员在营地、船在营地、阶段 0 启动 Dijkstra"]
    B --> C{"营地掩码为空?"}
    C -->|"是"| Z(["返回当前最短耗时"])
    C -->|"否"| D{"船在营地一侧?"}
    D -->|"是"| E["枚举 1..k 人乘船子集跨河并推进阶段"]
    D -->|"否"| F["枚举对岸 1 人划船返回营地"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3594 Minimum Time to Transport All Individuals.js](./3594%20Minimum%20Time%20to%20Transport%20All%20Individuals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-transport-all-individuals/description/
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
 * @param {number} k
 * @param {number} m
 * @param {number[]} time
 * @param {number[]} mul
 * @return {number}
 */
var minTime = function(n, k, m, time, mul) {
  if (k === 1 && n > 1) return -1;
  const size = 1 << n;
  const fullMask = size - 1;
  const popcount = new Uint8Array(size);
  const maxTime = new Int32Array(size);
  for (let mask = 1; mask < size; mask++) {
    const lb = mask & -mask;
    const prev = mask ^ lb;
    const idx = 31 - Math.clz32(lb);
    popcount[mask] = popcount[prev] + 1;
    maxTime[mask] = time[idx] > maxTime[prev] ? time[idx] : maxTime[prev];
  }

  const dist = new Float64Array(2 * m * size);
  dist.fill(Infinity);
  const startState = fullMask;
  dist[startState] = 0;

  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, startState]);

  const update = (d, nr, s, mask, submask) => {
    const t = maxTime[submask] * mul[s];
    const ns = (s + Math.floor(t)) % m;
    const nmask = mask ^ submask;
    const nd = d + t;
    const nstate = ((nr * m + ns) << n) | nmask;
    if (nd < dist[nstate]) {
      dist[nstate] = nd;
      heap.push([nd, nstate]);
    }
  };

  while (heap.size) {
    const [d, state] = heap.pop();
    if (d !== dist[state]) continue;
    const mask = state & fullMask;
    if (mask === 0) return d;
    const rem = state >> n;
    const r = rem >= m ? 1 : 0;
    const s = r === 0 ? rem : rem - m;
    if (r === 0) {
      for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
        if (popcount[sub] <= k) {
          update(d, 1, s, mask, sub);
        }
      }
    } else {
      for (let i = 0; i < n; i++) {
        const bit = 1 << i;
        if (!(mask & bit)) {
          update(d, 0, s, mask, bit);
        }
      }
    }
  }
  return -1;
};
```

### Go

> 源码：[3594 Minimum Time to Transport All Individuals.go](./3594%20Minimum%20Time%20to%20Transport%20All%20Individuals.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-transport-all-individuals/description/

import (
	"math"
	"math/bits"
)

type minTimeItem3594 struct {
	d     float64
	state int
}

type minTimeHeap3594 []minTimeItem3594

func (h *minTimeHeap3594) push(v minTimeItem3594) {
	*h = append(*h, v)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if (*h)[i].d >= (*h)[p].d {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *minTimeHeap3594) pop() minTimeItem3594 {
	s := *h
	top := s[0]
	last := s[len(s)-1]
	s = s[:len(s)-1]
	n := len(s)
	if n > 0 {
		s[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < n && s[l].d < s[best].d {
				best = l
			}
			if r < n && s[r].d < s[best].d {
				best = r
			}
			if best == i {
				break
			}
			s[i], s[best] = s[best], s[i]
			i = best
		}
	}
	*h = s
	return top
}

func minTime(n int, k int, m int, time []int, mul []float64) float64 {
	if k == 1 && n > 1 {
		return -1
	}

	size := 1 << n
	fullMask := size - 1
	popcount := make([]int, size)
	maxTime := make([]int, size)
	for mask := 1; mask < size; mask++ {
		lb := mask & -mask
		prev := mask ^ lb
		idx := bits.TrailingZeros(uint(lb))
		popcount[mask] = popcount[prev] + 1
		maxTime[mask] = max(time[idx], maxTime[prev])
	}

	inf := math.Inf(1)
	dist := make([]float64, 2*m*size)
	for i := range dist {
		dist[i] = inf
	}
	startState := fullMask
	dist[startState] = 0

	var h minTimeHeap3594
	h.push(minTimeItem3594{0, startState})

	update := func(d float64, nr, s, mask, submask int) {
		t := float64(maxTime[submask]) * mul[s]
		ns := (s + int(math.Floor(t))) % m
		nmask := mask ^ submask
		nd := d + t
		nstate := ((nr*m + ns) << n) | nmask
		if nd < dist[nstate] {
			dist[nstate] = nd
			h.push(minTimeItem3594{nd, nstate})
		}
	}

	for len(h) > 0 {
		cur := h.pop()
		d, state := cur.d, cur.state
		if d != dist[state] {
			continue
		}
		mask := state & fullMask
		if mask == 0 {
			return d
		}
		rem := state >> n
		r := 0
		s := rem
		if rem >= m {
			r = 1
			s = rem - m
		}
		if r == 0 {
			for sub := mask; sub > 0; sub = (sub - 1) & mask {
				if popcount[sub] <= k {
					update(d, 1, s, mask, sub)
				}
			}
		} else {
			for i := 0; i < n; i++ {
				bit := 1 << i
				if (mask & bit) == 0 {
					update(d, 0, s, mask, bit)
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[3594 Minimum Time to Transport All Individuals.rs](./3594%20Minimum%20Time%20to%20Transport%20All%20Individuals.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-transport-all-individuals/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_time(n: i32, k: i32, m: i32, time: Vec<i32>, mul: Vec<f64>) -> f64 {
        #[derive(Copy, Clone, PartialEq)]
        struct State(f64, usize);
        impl Eq for State {}
        impl Ord for State {
            fn cmp(&self, other: &Self) -> Ordering {
                other.0.total_cmp(&self.0).then_with(|| self.1.cmp(&other.1))
            }
        }
        impl PartialOrd for State {
            fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
                Some(self.cmp(other))
            }
        }

        let n = n as usize;
        let k = k as usize;
        let m = m as usize;
        if k == 1 && n > 1 {
            return -1.0;
        }

        let size = 1usize << n;
        let full_mask = size - 1;
        let mut popcount = vec![0usize; size];
        let mut max_time = vec![0i32; size];
        for mask in 1..size {
            let lb = mask & mask.wrapping_neg();
            let prev = mask ^ lb;
            let idx = lb.trailing_zeros() as usize;
            popcount[mask] = popcount[prev] + 1;
            max_time[mask] = max_time[prev].max(time[idx]);
        }

        let mut dist = vec![f64::INFINITY; 2 * m * size];
        dist[full_mask] = 0.0;

        let mut heap = BinaryHeap::new();
        heap.push(State(0.0, full_mask));

        while let Some(State(d, state)) = heap.pop() {
            if d != dist[state] {
                continue;
            }
            let mask = state & full_mask;
            if mask == 0 {
                return d;
            }
            let rem = state >> n;
            let r = if rem >= m { 1 } else { 0 };
            let s = if r == 0 { rem } else { rem - m };

            if r == 0 {
                let mut sub = mask;
                while sub > 0 {
                    if popcount[sub] <= k {
                        let t = max_time[sub] as f64 * mul[s];
                        let ns = (s + (t.floor() as usize)) % m;
                        let nmask = mask ^ sub;
                        let nd = d + t;
                        let nstate = ((m + ns) << n) | nmask;
                        if nd < dist[nstate] {
                            dist[nstate] = nd;
                            heap.push(State(nd, nstate));
                        }
                    }
                    sub = (sub - 1) & mask;
                }
            } else {
                for i in 0..n {
                    if ((mask >> i) & 1) == 0 {
                        let sub = 1usize << i;
                        let t = max_time[sub] as f64 * mul[s];
                        let ns = (s + (t.floor() as usize)) % m;
                        let nmask = mask | sub;
                        let nd = d + t;
                        let nstate = (ns << n) | nmask;
                        if nd < dist[nstate] {
                            dist[nstate] = nd;
                            heap.push(State(nd, nstate));
                        }
                    }
                }
            }
        }

        -1.0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3594](https://leetcode.cn/problems/minimum-time-to-transport-all-individuals/description/) · [LeetCode #3594](https://leetcode.com/problems/minimum-time-to-transport-all-individuals/description/)。
