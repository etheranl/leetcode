# [3296. 移山所需的最少秒数 (Minimum Number of Seconds to Make Mountain Height Zero)](https://leetcode.cn/problems/minimum-number-of-seconds-to-make-mountain-height-zero/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`二分查找`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-seconds-to-make-mountain-height-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/description/) | 源码：[JavaScript](./3296%20Minimum%20Number%20of%20Seconds%20to%20Make%20Mountain%20Height%20Zero.js) · [Go](./3296%20Minimum%20Number%20of%20Seconds%20to%20Make%20Mountain%20Height%20Zero.go) · [Rust](./3296%20Minimum%20Number%20of%20Seconds%20to%20Make%20Mountain%20Height%20Zero.rs)

## 题目描述

<p>给你一个整数 <code>mountainHeight</code> 表示山的高度。</p>

<p>同时给你一个整数数组 <code>workerTimes</code>，表示工人们的工作时间（单位：<strong>秒</strong>）。</p>

<p>工人们需要 <strong>同时 </strong>进行工作以 <strong>降低 </strong>山的高度。对于工人 <code>i</code> :</p>

<ul>
	<li>山的高度降低 1，需要 <code>workerTimes[i]</code> 秒。</li>
	<li>山的高度降低 2，需要 <code>workerTimes[i] * 2</code> 秒。</li>
	<li>...</li>
	<li>山的高度降低 <code>x</code>，需要 <code>workerTimes[i] * x</code> 秒。</li>
</ul>

<p>工人 <code>i</code> 所花费的总时间是所有 <code>x</code> 单位所需时间的总和。由于所有工人同时操作，所需的总时间是任何工人花费的 <strong>最大</strong> 时间。</p>

<p>返回一个整数，表示工人们使山的高度降低到 0 所需的 <strong>最少</strong> 秒数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">mountainHeight = 4, workerTimes = [2,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>将山的高度降低到 0 的一种方式是：</p>

<ul>
	<li>工人 0 将高度降低 1，花费 <code>workerTimes[0] = 2</code> 秒。</li>
	<li>工人 1 将高度降低 2，花费 <code>workerTimes[1] + workerTimes[1] * 2 = 3</code> 秒。</li>
	<li>工人 2 将高度降低 1，花费 <code>workerTimes[2] = 1</code> 秒。</li>
</ul>

<p>因为工人同时工作，所需的最少时间为 <code>max(2, 3, 1) = 3</code> 秒。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">mountainHeight = 10, workerTimes = [3,2,2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>工人 0 将高度降低 2，花费 <code>workerTimes[0] + workerTimes[0] * 2 = 9</code> 秒。</li>
	<li>工人 1 将高度降低 3，花费 <code>workerTimes[1] + workerTimes[1] * 2 + workerTimes[1] * 3 = 12</code> 秒。</li>
	<li>工人 2 将高度降低 3，花费 <code>workerTimes[2] + workerTimes[2] * 2 + workerTimes[2] * 3 = 12</code> 秒。</li>
	<li>工人 3 将高度降低 2，花费 <code>workerTimes[3] + workerTimes[3] * 2 = 12</code> 秒。</li>
</ul>

<p>所需的最少时间为 <code>max(9, 12, 12, 12) = 12</code> 秒。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">mountainHeight = 5, workerTimes = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p>这个示例中只有一个工人，所以答案是 <code>workerTimes[0] + workerTimes[0] * 2 + workerTimes[0] * 3 + workerTimes[0] * 4 + workerTimes[0] * 5 = 15</code> 秒。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= mountainHeight &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= workerTimes.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= workerTimes[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 工人 $i$ 降低 $h$ 层耗时 $wt_i\cdot h(h+1)/2$，可并行，求使总降低量达到 $H$ 的最短时间。 $H\le 10^5$、工人 $10^4$，枚举时间不可行。时间越大完成量越大，可二分。
>
> $\textit{check}(t)$ 对每个工人解不等式得到其在 $t$ 内最多降低的层数并求和。二分上界取足够大的常数（如 $10^{16}$），`bisect_left` 找最小可行 $t$。

我们注意到，如果所有的工人能在 $t$ 秒内将山的高度降低到 $0$，那么对于任意 $t' > t$，工人们也能在 $t'$ 秒内将山的高度降低到 $0$。因此，我们可以使用二分查找的方法找到最小的 $t$，使得工人们能在 $t$ 秒内将山的高度降低到 $0$。

我们定义一个函数 $\textit{check}(t)$，表示工人们能否在 $t$ 秒内将山的高度降低到 $0$。具体地，我们遍历每一个工人，对于当前工人 $\textit{workerTimes}[i]$，假设他在 $t$ 秒内降低了 $h'$ 的高度，那么我们可以得到一个不等式：

<!-- (1+h')h'/2 wt <= t -->

$$
\left(1 + h'\right) \cdot \frac{h'}{2} \cdot \textit{workerTimes}[i] \leq t
$$

解不等式得到：

$$
h' \leq \left\lfloor \sqrt{\frac{2t}{\textit{workerTimes}[i]} + \frac{1}{4}} - \frac{1}{2} \right\rfloor
$$

我们可以将所有工人的 $h'$ 相加，得到总共降低的高度 $h$，如果 $h \geq \textit{mountainHeight}$，那么说明工人们能在 $t$ 秒内将山的高度降低到 $0$。

接下来，我们确定二分查找的左边界 $l = 1$，由于最少有一个工作，且每个工人的工作时间不超过 $10^6$，要想使山的高度降低到 $0$，最少需要 $(1 + \textit{mountainHeight}) \cdot \textit{mountainHeight} / 2 \cdot \textit{workerTimes}[i] \leq 10^{16}$ 秒，因此我们可以确定二分查找的右边界 $r = 10^{16}$。然后我们不断地将区间 $[l, r]$ 二分，直到 $l = r$，此时 $l$ 即为答案。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 为工人的数量，而 $M$ 为二分查找的右边界，本题中 $M = 10^{16}$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Worker $i$ spends $wt_i\cdot h(h+1)/2$ to remove $h$ layers; they work in parallel. $H\le 10^5$ and $10^4$ workers forbid enumerating time. More time means more height removed, so we binary-search.
>
> $\textit{check}(t)$ solves each worker's quadratic for the layers they can remove in $t$ and sums them. The search upper bound is a large constant such as $10^{16}$; `bisect_left` yields the least feasible $t$.

We notice that if all workers can reduce the mountain height to $0$ in $t$ seconds, then for any $t' > t$, the workers can also reduce the mountain height to $0$ in $t'$ seconds. Therefore, we can use binary search to find the minimum $t$ such that the workers can reduce the mountain height to $0$ in $t$ seconds.

We define a function $\textit{check}(t)$, which indicates whether the workers can reduce the mountain height to $0$ in $t$ seconds. Specifically, we iterate through each worker. For the current worker $\textit{workerTimes}[i]$, assuming they reduce the height by $h'$ in $t$ seconds, we can derive the inequality:

$$
\left(1 + h'\right) \cdot \frac{h'}{2} \cdot \textit{workerTimes}[i] \leq t
$$

Solving the inequality, we get:

$$
h' \leq \left\lfloor \sqrt{\frac{2t}{\textit{workerTimes}[i]} + \frac{1}{4}} - \frac{1}{2} \right\rfloor
$$

We can sum up all the $h'$ values for the workers to get the total reduced height $h$. If $h \geq \textit{mountainHeight}$, it means the workers can reduce the mountain height to $0$ in $t$ seconds.

Next, we determine the left boundary of the binary search $l = 1$. Since there is at least one worker, and each worker's working time does not exceed $10^6$, to reduce the mountain height to $0$, it takes at least $(1 + \textit{mountainHeight}) \cdot \textit{mountainHeight} / 2 \cdot \textit{workerTimes}[i] \leq 10^{16}$ seconds. Therefore, we can set the right boundary of the binary search to $r = 10^{16}$. Then, we continuously halve the interval $[l, r]$ until $l = r$. At this point, $l$ is the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ is the number of workers, and $M$ is the right boundary of the binary search, which is $10^{16}$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 mountainHeight 与 workerTimes"]) --> A["设定二分时间范围 l = 1, r = 10^16"]
    A --> B["取中点时间 mid，计算每位工人可降层数"]
    B --> C["解二次不等式累加 h_i = floor(sqrt(2*mid/wt + 0.25) - 0.5)"]
    C --> D{"总降低层数 ≥ mountainHeight?"}
    D -->|"是"| E["可行，收缩右边界 r = mid"]
    D -->|"否"| F["不足，增大左边界 l = mid + 1"]
    E --> G{"l 小于 r?"}
    F --> G
    G -->|"是"| B
    G -->|"否"| Z(["返回最小可行时间 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3296 Minimum Number of Seconds to Make Mountain Height Zero.js](./3296%20Minimum%20Number%20of%20Seconds%20to%20Make%20Mountain%20Height%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/description/
 */

/**
 * @param {number} mountainHeight
 * @param {number[]} workerTimes
 * @return {number}
 */
var minNumberOfSeconds = function (mountainHeight, workerTimes) {
    const check = t => {
        let h = 0n;
        for (const wt of workerTimes) {
            h += BigInt(Math.floor(Math.sqrt((Number(t) * 2.0) / wt + 0.25) - 0.5));
        }
        return h >= BigInt(mountainHeight);
    };

    let l = 1n;
    let r = 10000000000000000n;

    while (l < r) {
        const mid = (l + r) >> 1n;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1n;
        }
    }

    return Number(l);
};
```

### Go

> 源码：[3296 Minimum Number of Seconds to Make Mountain Height Zero.go](./3296%20Minimum%20Number%20of%20Seconds%20to%20Make%20Mountain%20Height%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/description/

func minNumberOfSeconds(mountainHeight int, workerTimes []int) int64 {
	return int64(sort.Search(1e16, func(t int) bool {
		var h int64
		for _, wt := range workerTimes {
			h += int64(math.Sqrt(float64(t)*2.0/float64(wt)+0.25) - 0.5)
		}
		return h >= int64(mountainHeight)
	}))
}
```

### Rust

> 源码：[3296 Minimum Number of Seconds to Make Mountain Height Zero.rs](./3296%20Minimum%20Number%20of%20Seconds%20to%20Make%20Mountain%20Height%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/description/

impl Solution {
    pub fn min_number_of_seconds(mountain_height: i32, worker_times: Vec<i32>) -> i64 {
        let mut l: i64 = 1;
        let mut r: i64 = 10_i64.pow(16);

        let check = |t: i64| -> bool {
            let mut h: i64 = 0;
            for &wt in &worker_times {
                let wt = wt as f64;
                let t_f = t as f64;
                let val = ((t_f * 2.0 / wt + 0.25).sqrt() - 0.5).floor() as i64;
                h += val;
                if h >= mountain_height as i64 {
                    return true;
                }
            }
            h >= mountain_height as i64
        };

        while l < r {
            let mid = (l + r) >> 1;
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }

        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3296](https://leetcode.cn/problems/minimum-number-of-seconds-to-make-mountain-height-zero/description/) · [LeetCode #3296](https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/description/)。
