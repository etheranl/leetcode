# [4025. 交通灯的最大等待时间 (Minimize the Maximum Waiting Time at Synchronized Traffic Lights)](https://leetcode.cn/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/) | 源码：[JavaScript](./4025%20Minimize%20the%20Maximum%20Waiting%20Time%20at%20Synchronized%20Traffic%20Lights.js) · [Go](./4025%20Minimize%20the%20Maximum%20Waiting%20Time%20at%20Synchronized%20Traffic%20Lights.go) · [Rust](./4025%20Minimize%20the%20Maximum%20Waiting%20Time%20at%20Synchronized%20Traffic%20Lights.rs)

## 题目描述

<p>给你一个整数 <code>period</code> 和一个整数数组 <code>lights</code>，其中 <code>lights[i]</code> 表示第 <code>i<sup>th</sup></code> 个交通信号灯绿灯阶段的持续时间（单位为秒）。</p>

<p>在时间 0，所有交通信号灯均从绿灯阶段开始运行。它们的周期是同步的：所有交通信号灯会同时开始新的周期，并且每个周期的持续时间<strong>恰好</strong>为 <code>period</code> 秒。因此，第 <code>i<sup>th</sup></code> 个交通信号灯的红灯阶段持续 <code>period - lights[i]</code> 秒。</p>

<p>另给你一个整数数组 <code>arrivalTime</code>，其中 <code>arrivalTime[j]</code> 表示第 <code>j<sup>th</sup></code> 辆汽车的到达时间（单位为秒）。</p>

<p>每辆汽车必须被分配到<strong>恰好一个</strong>交通信号灯。多辆汽车可以被分配到同一个交通信号灯。绿灯亮起时，任意数量的汽车都可以同时通过同一个交通信号灯。汽车之间不会互相阻挡或造成延误。</p>

<p>对于被分配到第 <code>i<sup>th</sup></code> 个交通信号灯的汽车 <code>j</code>，令 <code>r = arrivalTime[j] % period</code>。如果 <code>r &lt; lights[i]</code>，则其等待时间为 0。否则，其等待时间为 <code>period - r</code>。</p>

<p>一种分配方案的<strong>惩罚值</strong>是所有汽车等待时间中的<strong>最大值</strong>。</p>

<p>返回一个整数，表示可能得到的<strong>最小惩罚值</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">period = 8, lights = [2,3], arrivalTime = [2,5,8,11]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方案如下：</p>

<ul>
	<li>将 <code>arrivalTime[0]</code> 分配给满足 <code>lights[1] = 3</code> 的交通信号灯。此时，<code>r = 2 % 8 = 2</code>。由于 <code>2 &lt; 3</code>，等待时间为 0。</li>
	<li>将 <code>arrivalTime[1]</code> 分配给满足 <code>lights[0] = 2</code> 的交通信号灯。此时，<code>r = 5 % 8 = 5</code>。由于 <code>5 &gt;= 2</code>，等待时间为 <code>8 - 5 = 3</code>。</li>
	<li>将 <code>arrivalTime[2]</code> 分配给满足 <code>lights[0] = 2</code> 的交通信号灯。此时，<code>r = 8 % 8 = 0</code>。由于 <code>0 &lt; 2</code>，等待时间为 0。</li>
	<li>将 <code>arrivalTime[3]</code> 分配给满足 <code>lights[0] = 2</code> 的交通信号灯。此时，<code>r = 11 % 8 = 3</code>。由于 <code>3 &gt;= 2</code>，等待时间为 <code>8 - 3 = 5</code>。</li>
</ul>

<p>该分配方案的惩罚值为 5，这是可能得到的最小值。也可能存在其他最优分配方案。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">period = 10, lights = [3,6,8], arrivalTime = [4,9,15]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方案如下：</p>

<ul>
	<li>将 <code>arrivalTime[0]</code> 分配给满足 <code>lights[2] = 8</code> 的交通信号灯。此时，<code>r = 4 % 10 = 4</code>。由于 <code>4 &lt; 8</code>，等待时间为 0。</li>
	<li>将 <code>arrivalTime[1]</code> 分配给满足 <code>lights[2] = 8</code> 的交通信号灯。此时，<code>r = 9 % 10 = 9</code>。由于 <code>9 &gt;= 8</code>，等待时间为 <code>10 - 9 = 1</code>。</li>
	<li>将 <code>arrivalTime[2]</code> 分配给满足 <code>lights[2] = 8</code> 的交通信号灯。此时，<code>r = 15 % 10 = 5</code>。由于 <code>5 &lt; 8</code>，等待时间为 0。</li>
</ul>

<p>该分配方案的惩罚值为 1，这是可能得到的最小值。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">period = 5, lights = [2], arrivalTime = [2,3,4,5,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方案如下：</p>

<ul>
	<li>将 <code>arrivalTime[0]</code> 分配给满足 <code>lights[0] = 2</code> 的交通信号灯。此时，<code>r = 2 % 5 = 2</code>。由于 <code>2 &gt;= 2</code>，等待时间为 <code>5 - 2 = 3</code>。</li>
	<li>将 <code>arrivalTime[1]</code> 分配给满足 <code>lights[0] = 2</code> 的交通信号灯。此时，<code>r = 3 % 5 = 3</code>。由于 <code>3 &gt;= 2</code>，等待时间为 <code>5 - 3 = 2</code>。</li>
	<li>将 <code>arrivalTime[2]</code> 分配给满足 <code>lights[0] = 2</code> 的交通信号灯。此时，<code>r = 4 % 5 = 4</code>。由于 <code>4 &gt;= 2</code>，等待时间为 <code>5 - 4 = 1</code>。</li>
	<li>将 <code>arrivalTime[3]</code> 分配给满足 <code>lights[0] = 2</code> 的交通信号灯。此时，<code>r = 5 % 5 = 0</code>。由于 <code>0 &lt; 2</code>，等待时间为 0。</li>
	<li>将 <code>arrivalTime[4]</code> 分配给满足 <code>lights[0] = 2</code> 的交通信号灯。此时，<code>r = 6 % 5 = 1</code>。由于 <code>1 &lt; 2</code>，等待时间为 0。</li>
</ul>

<p>该分配方案的惩罚值为 3，这是可能得到的最小值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= period &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= lights.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= lights[i] &lt;= period - 1</code></li>
	<li><code>1 &lt;= arrivalTime.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arrivalTime[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 信号灯同步且周期相同，汽车 $j$ 的到达余数为 $r=\textit{arrivalTime}[j]\bmod \textit{period}$。若再为每辆车枚举全部分配，只会重复同一计算。
>
> 设最长绿灯为 $mx$。若 $r<mx$，把该车分给这盏灯则等待为 $0$；若 $r\gemx$，则它对每盏灯都已错过绿灯，等待同为 $\textit{period}-r$。
>
> 因此惩罚只由余数不小于 $mx$ 的那些车决定，取其等待的最大值；若没有这样的车，答案为 $0$。

设最长绿灯时长为 $mx = \max(\textit{lights})$。汽车 $j$ 到达时刻在周期内的余数为 $r = \textit{arrivalTime}[j] \bmod \textit{period}$。

- 若 $r < mx$，可以把该车分配给绿灯最长的信号灯，等待时间为 $0$。
- 若 $r \ge mx$，则对任意信号灯都有 $r \ge \textit{lights}[i]$，等待时间均为 $\textit{period} - r$。

因此，惩罚值等于所有满足 $r \ge mx$ 的汽车中 $\textit{period} - r$ 的最大值；若所有汽车都能在绿灯通过，答案为 $0$。

时间复杂度 $O(n + m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是数组 $\textit{lights}$ 和 $\textit{arrivalTime}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The lights share one period. Car $j$ arrives at residue $r=\textit{arrivalTime}[j]\bmod \textit{period}$. Enumerating assignments for every car would repeat the same arithmetic.
>
> Let $mx$ be the longest green. If $r<mx$, sending the car to that light yields wait $0$; if $r\gemx$, the car has missed every green and waits $\textit{period}-r$ at every light.
>
> The penalty is therefore the maximum wait among cars with $r\gemx$, or $0$ if no such car exists.

Let $mx = \max(\textit{lights})$ be the longest green duration. For car $j$, let $r = \textit{arrivalTime}[j] \bmod \textit{period}$.

- If $r < mx$, we can assign the car to the light with the longest green phase, and the waiting time is $0$.
- If $r \ge mx$, then $r \ge \textit{lights}[i]$ for every light, so the waiting time is $\textit{period} - r$ regardless of the assignment.

Therefore, the penalty is the maximum of $\textit{period} - r$ over all cars with $r \ge mx$. If every car can pass during a green light, the answer is $0$.

The time complexity is $O(n + m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the lengths of $\textit{lights}$ and $\textit{arrivalTime}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入周期 period, lights 与 arrivalTime"]) --> A["找出最长绿灯时间 mx = max(lights)"]
    A --> B["遍历每辆车到达时间 x 计算余数 r = x % period"]
    B --> C{"余数 r ≥ mx?"}
    C -->|"是"| D["计算红灯等待 period - r 并更新最大值 ans"]
    C -->|"否"| E["车在绿灯放行, 等待为 0"]
    D --> F{"是否遍历完所有车辆?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最小化后的最大等待时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4025 Minimize the Maximum Waiting Time at Synchronized Traffic Lights.js](./4025%20Minimize%20the%20Maximum%20Waiting%20Time%20at%20Synchronized%20Traffic%20Lights.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/
 */

/**
 * @param {number} period
 * @param {number[]} lights
 * @param {number[]} arrivalTime
 * @return {number}
 */
function minPenalty(period, lights, arrivalTime) {
    const mx = Math.max(...lights);
    let ans = 0;
    for (const x of arrivalTime){
        const r = x % period;
        if (r >= mx) {
            ans = Math.max(ans, period - r);
        }
    }
    return ans;
}
```

### Go

> 源码：[4025 Minimize the Maximum Waiting Time at Synchronized Traffic Lights.go](./4025%20Minimize%20the%20Maximum%20Waiting%20Time%20at%20Synchronized%20Traffic%20Lights.go)

```go
// @desc see:https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/

func minPenalty(period int, lights []int, arrivalTime []int) int {
	mx := slices.Max(lights)
	ans := 0

	for _, x := range arrivalTime {
		r := x % period

		if r >= mx {
			ans = max(ans, period-r)
		}
	}

	return ans
}
```

### Rust

> 源码：[4025 Minimize the Maximum Waiting Time at Synchronized Traffic Lights.rs](./4025%20Minimize%20the%20Maximum%20Waiting%20Time%20at%20Synchronized%20Traffic%20Lights.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/

use std::num::NonZero;

impl Solution {
    pub fn min_penalty(period: i32, lights: Vec<i32>, arrival_time: Vec<i32>) -> i32 {
        let period = NonZero::new(period.cast_unsigned()).unwrap();
        let max_green = lights.into_iter().map(i32::cast_unsigned).fold(0, u32::max);

        arrival_time
            .into_iter()
            .fold(0, |penalty, arrival_time| {
                let arrival_time = arrival_time.cast_unsigned() % period;

                u32::max(
                    penalty,
                    if arrival_time < max_green {
                        0
                    } else {
                        period.get() - arrival_time
                    },
                )
            })
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4025](https://leetcode.cn/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/) · [LeetCode #4025](https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/)。
