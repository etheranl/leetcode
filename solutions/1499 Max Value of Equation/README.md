# [1499. 满足不等式的最大值 (Max Value of Equation)](https://leetcode.cn/problems/max-value-of-equation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`滑动窗口`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/max-value-of-equation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-value-of-equation/description/) | 源码：[JavaScript](./1499%20Max%20Value%20of%20Equation.js) · [Go](./1499%20Max%20Value%20of%20Equation.go) · [Rust](./1499%20Max%20Value%20of%20Equation.rs)

## 题目描述

<p>给你一个数组 <code>points</code> 和一个整数 <code>k</code> 。数组中每个元素都表示二维平面上的点的坐标，并按照横坐标 x 的值从小到大排序。也就是说 <code>points[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> ，并且在 <code>1 &lt;= i &lt; j &lt;= points.length</code> 的前提下， <code>x<sub>i</sub> &lt; x<sub>j</sub></code> 总成立。</p>

<p>请你找出<em> </em><code>y<sub>i</sub>&nbsp;+ y<sub>j</sub>&nbsp;+ |x<sub>i</sub>&nbsp;- x<sub>j</sub>|</code> 的 <strong>最大值</strong>，其中 <code>|x<sub>i</sub>&nbsp;- x<sub>j</sub>|&nbsp;&lt;= k</code> 且 <code>1 &lt;= i &lt; j &lt;= points.length</code>。</p>

<p>题目测试数据保证至少存在一对能够满足 <code>|x<sub>i</sub>&nbsp;- x<sub>j</sub>|&nbsp;&lt;= k</code> 的点。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>points = [[1,3],[2,0],[5,10],[6,-10]], k = 1
<strong>输出：</strong>4
<strong>解释：</strong>前两个点满足 |x<sub>i</sub>&nbsp;- x<sub>j</sub>| &lt;= 1 ，代入方程计算，则得到值 3 + 0 + |1 - 2| = 4 。第三个和第四个点也满足条件，得到值 10 + -10 + |5 - 6| = 1 。
没有其他满足条件的点，所以返回 4 和 1 中最大的那个。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>points = [[0,0],[3,0],[9,2]], k = 3
<strong>输出：</strong>3
<strong>解释：</strong>只有前两个点满足 |x<sub>i</sub>&nbsp;- x<sub>j</sub>| &lt;= 3 ，代入方程后得到值 0 + 0 + |0 - 3| = 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= points.length &lt;= 10<sup>5</sup></code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-10<sup>8</sup>&nbsp;&lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>8</sup></code></li>
	<li><code>0 &lt;= k &lt;= 2 * 10<sup>8</sup></code></li>
	<li>对于所有的 <code>1 &lt;= i &lt; j &lt;= points.length</code>，均有 <code>x<sub>i</sub>&nbsp;&lt; x<sub>j</sub></code>。</li>
	<li><code>x<sub>i</sub></code>&nbsp;构成一个严格递增序列。</li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大根堆）

> **思考**
>
> $x$ 严格递增， $n\le 10^5$，枚举点对不可行。 $y_i+y_j+|x_i-x_j|=(y_i-x_i)+(x_j+y_j)$，对当前 $j$ 只需窗口 $x_j-x_i\le k$ 内最大的 $y_i-x_i$。
>
> 堆中存 $(x_i-y_i,x_i)$（最小堆即最大 $y-x$），弹出过期点后与当前 $x+y$ 相加。

题目要求 $y_i + y_j + |x_i - x_j|$ 的最大值，其中 $i \lt j$，并且 $|x_i - x_j| \leq k$。由于 $x_i$ 是严格单调递增的，那么：

$$
\begin{aligned}
y_i + y_j + |x_i - x_j| & = y_i + y_j + x_j - x_i \\
& = (y_i - x_i) + (x_j + y_j)
\end{aligned}
$$

因此，对于当前遍历到的点 $(x_j, y_j)$，我们只需要找到前面所有满足 $x_j - x_i \leq k$ 的点 $(x_i, y_i)$ 中 $y_i - x_i$ 的最大值，再加上当前的 $x_j + y_j$ 即可。而 $y_i - x_i$ 的最大值，我们可以使用优先队列（大根堆）来维护。

具体地，我们定义一个优先队列（大根堆） $pq$，堆中每个元素是一个二元组 $(y_i - x_i, x_i)$。

当我们遍历到点 $(x, y)$ 时，如果堆 $pq$ 不为空，并且 $x - pq[0][1] \gt k$，那么循环将堆顶元素弹出，直到堆为空或者满足 $x - pq[0][1] \leq k$。此时，堆顶元素 $(y_i - x_i, x_i)$ 即为所有满足 $x_j - x_i \leq k$ 的点中 $y_i - x_i$ 的最大值，此时更新答案 $\textit{ans} = \max(\textit{ans}, x + y + pq[0][0])$。

然后，我们将点 $(x, y)$ 加入堆中，继续遍历下一个点，直到遍历完整个数组 $\textit{points}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{points}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $x$ is strictly increasing and $n\le 10^5$. Rewrite $y_i+y_j+|x_i-x_j|=(y_i-x_i)+(x_j+y_j)$. For each $j$ we need the max $y_i-x_i$ among $x_j-x_i\le k$.
>
> A heap of $(x_i-y_i,x_i)$ pops expired points (min-heap on $x-y$ is max $y-x$) and adds the current $x+y$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点列 points 与 k"]) --> A["初始化大根堆 pq（按 y - x 排序）"]
    A --> B["遍历当前点 (x, y)"]
    B --> C{"堆非空且 x - 堆顶横坐标 大于 k?"}
    C -->|"是"| D["弹出过期堆顶"]
    D --> C
    C -->|"否"| E["若堆非空用 x + y + 堆顶(y - x) 更新 ans"]
    E --> F["将 (y - x, x) 入堆继续"]
    F --> Z(["遍历结束返回最大价值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1499 Max Value of Equation.js](./1499%20Max%20Value%20of%20Equation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-value-of-equation/description/
 */

/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number}
 */
function findMaxValueOfEquation(points, k) {
    let ans = -(1 << 30);
    const pq = new Heap((a, b)=>b[0] - a[0]);
    for (const [x, y] of points){
        while(pq.size() && x - pq.top()[1] > k){
            pq.pop();
        }
        if (pq.size()) {
            ans = Math.max(ans, x + y + pq.top()[0]);
        }
        pq.push([
            y - x,
            x
        ]);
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

> 源码：[1499 Max Value of Equation.go](./1499%20Max%20Value%20of%20Equation.go)

```go
// @desc see:https://leetcode.com/problems/max-value-of-equation/description/

func findMaxValueOfEquation(points [][]int, k int) int {
	ans := -(1 << 30)
	hp := hp{}
	for _, p := range points {
		x, y := p[0], p[1]
		for hp.Len() > 0 && x-hp[0].x > k {
			heap.Pop(&hp)
		}
		if hp.Len() > 0 {
			ans = max(ans, x+y+hp[0].v)
		}
		heap.Push(&hp, pair{y - x, x})
	}
	return ans
}

type pair struct{ v, x int }

type hp []pair

func (h hp) Len() int { return len(h) }
func (h hp) Less(i, j int) bool {
	a, b := h[i], h[j]
	return a.v > b.v
}
func (h hp) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)   { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any     { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[1499 Max Value of Equation.rs](./1499%20Max%20Value%20of%20Equation.rs)

```rust
// @desc see:https://leetcode.com/problems/max-value-of-equation/description/

use std::collections::VecDeque;

struct Item {
    x_minus_y: i32,
    x_plus_k: i32,
}

impl Solution {
    pub fn find_max_value_of_equation(points: Vec<Vec<i32>>, k: i32) -> i32 {
        let mut queue = VecDeque::<Item>::new();
        let mut result = i32::MIN;

        for point in points {
            let [x, y] = point.try_into().ok().unwrap();
            let x_plus_y = x + y;

            while let Some(front) = queue.front() {
                if x <= front.x_plus_k {
                    result = result.max(x_plus_y - front.x_minus_y);

                    break;
                }

                queue.pop_front();
            }

            let item = Item {
                x_minus_y: x - y,
                x_plus_k: x + k,
            };

            while let Some(back) = queue.back() {
                if item.x_minus_y <= back.x_minus_y {
                    queue.pop_back();
                } else {
                    break;
                }
            }

            queue.push_back(item);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1499](https://leetcode.cn/problems/max-value-of-equation/description/) · [LeetCode #1499](https://leetcode.com/problems/max-value-of-equation/description/)。
