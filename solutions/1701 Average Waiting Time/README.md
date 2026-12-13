# [1701. 平均等待时间 (Average Waiting Time)](https://leetcode.cn/problems/average-waiting-time/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/average-waiting-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/average-waiting-time/description/) | 源码：[JavaScript](./1701%20Average%20Waiting%20Time.js) · [Go](./1701%20Average%20Waiting%20Time.go) · [Rust](./1701%20Average%20Waiting%20Time.rs)

## 题目描述

<p>有一个餐厅，只有一位厨师。你有一个顾客数组 <code>customers</code> ，其中 <code>customers[i] = [arrival<sub>i</sub>, time<sub>i</sub>]</code> ：</p>

<ul>
	<li><code>arrival<sub>i</sub></code> 是第 <code>i</code> 位顾客到达的时间，到达时间按 <strong>非递减</strong> 顺序排列。</li>
	<li><code>time<sub>i</sub></code> 是给第 <code>i</code> 位顾客做菜需要的时间。</li>
</ul>

<p>当一位顾客到达时，他将他的订单给厨师，厨师一旦空闲的时候就开始做这位顾客的菜。每位顾客会一直等待到厨师完成他的订单。厨师同时只能做一个人的订单。厨师会严格按照 <strong>订单给他的顺序</strong> 做菜。</p>

<p>请你返回所有顾客需要等待的 <strong>平均 </strong>时间。与标准答案误差在 <code>10<sup>-5</sup></code> 范围以内，都视为正确结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>customers = [[1,2],[2,5],[4,3]]
<b>输出：</b>5.00000
<strong>解释：
</strong>1) 第一位顾客在时刻 1 到达，厨师拿到他的订单并在时刻 1 立马开始做菜，并在时刻 3 完成，第一位顾客等待时间为 3 - 1 = 2 。
2) 第二位顾客在时刻 2 到达，厨师在时刻 3 开始为他做菜，并在时刻 8 完成，第二位顾客等待时间为 8 - 2 = 6 。
3) 第三位顾客在时刻 4 到达，厨师在时刻 8 开始为他做菜，并在时刻 11 完成，第三位顾客等待时间为 11 - 4 = 7 。
平均等待时间为 (2 + 6 + 7) / 3 = 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>customers = [[5,2],[5,4],[10,3],[20,1]]
<b>输出：</b>3.25000
<strong>解释：
</strong>1) 第一位顾客在时刻 5 到达，厨师拿到他的订单并在时刻 5 立马开始做菜，并在时刻 7 完成，第一位顾客等待时间为 7 - 5 = 2 。
2) 第二位顾客在时刻 5 到达，厨师在时刻 7 开始为他做菜，并在时刻 11 完成，第二位顾客等待时间为 11 - 5 = 6 。
3) 第三位顾客在时刻 10 到达，厨师在时刻 11 开始为他做菜，并在时刻 14 完成，第三位顾客等待时间为 14 - 10 = 4 。
4) 第四位顾客在时刻 20 到达，厨师拿到他的订单并在时刻 20 立马开始做菜，并在时刻 21 完成，第四位顾客等待时间为 21 - 20 = 1 。
平均等待时间为 (2 + 6 + 4 + 1) / 4 = 3.25 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= customers.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= arrival<sub>i</sub>, time<sub>i</sub> <= 10<sup>4</sup></code></li>
	<li><code>arrival<sub>i </sub><= arrival<sub>i+1</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每位顾客的等待时间由厨师何时空闲与到达时刻共同决定。顾客按到达时间给出，且厨师严格按订单顺序做菜，因此不必重排，按序模拟即可。
>
> 维护厨师完成上一单的时刻 $t$。下一位到达时刻为 $a$、做菜时间为 $b$ 时，开工时刻为 $\max(t,a)$，完成时刻为 $\max(t,a)+b$，等待为完成时刻减去 $a$。
>
> 累加全部等待再除以人数，得到平均等待时间。

我们用变量 `tot` 记录顾客的总等待时间，用变量 `t` 记录做完每个顾客的订单的时间，初始值均为 $0$。

遍历顾客数组 $\textit{customers}$，对于每个顾客：

如果当前时间 `t` 小于等于顾客的到达时间 `customers[i][0]`，说明厨师没有在做菜，那么厨师可以立即开始做菜，做完这道菜的时间为 $t = \textit{customers}[i][0] + \textit{customers}[i][1]$，顾客的等待时间为 `customers[i][1]`。

否则，说明厨师正在做菜，那么顾客需要等待厨师做完此前的菜，才能开始做自己的菜，做完这道菜的时间为 $t = t + \textit{customers}[i][1]$，顾客的等待时间为 $t - \textit{customers}[i][0]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为顾客数组 $\textit{customers}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each customer's wait depends on when the chef becomes free and when they arrive. Arrivals are already nondecreasing and the chef cooks in order, so we need not reorder—simulate in sequence.
>
> Keep the time $t$ when the previous dish finishes. For arrival $a$ and cook time $b$, work starts at $\max(t,a)$ and finishes at $\max(t,a)+b$, so the wait is that finish time minus $a$.
>
> Sum all waits and divide by the number of customers.

We use a variable `tot` to record the total waiting time of the customers, and a variable `t` to record the time when each customer's order is completed. The initial values of both are $0$.

We traverse the customer array $\textit{customers}$. For each customer:

If the current time `t` is less than or equal to the customer's arrival time `customers[i][0]`, it means that the chef is not cooking, so the chef can start cooking immediately. The time to complete this dish is $t = \textit{customers}[i][0] + \textit{customers}[i][1]$, and the customer's waiting time is `customers[i][1]`.

Otherwise, it means that the chef is cooking, so the customer needs to wait for the chef to finish the previous dishes before starting to cook their own dishes. The time to complete this dish is $t = t + \textit{customers}[i][1]$, and the customer's waiting time is $t - \textit{customers}[i][0]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the customer array $\textit{customers}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入顾客数组 customers"]) --> A["初始化总等待 tot = 0，厨师空闲时间 t = 0"]
    A --> B["遍历每位顾客 [到达时间 a, 耗时 b]"]
    B --> C["更新完成时刻 t = max(t, a) + b"]
    C --> D["累加该顾客等待时长 tot += t - a"]
    D --> B
    B --> Z(["返回平均等待时间 tot / customers.length"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1701 Average Waiting Time.js](./1701%20Average%20Waiting%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/average-waiting-time/description/
 */

/**
 * @param {number[][]} customers
 * @return {number}
 */
function averageWaitingTime(customers) {
    let [tot, t] = [0, 0];
    for (const [a, b] of customers) {
        t = Math.max(t, a) + b;
        tot += t - a;
    }
    return tot / customers.length;
}
```

### Go

> 源码：[1701 Average Waiting Time.go](./1701%20Average%20Waiting%20Time.go)

```go
// @desc see:https://leetcode.com/problems/average-waiting-time/description/

func averageWaitingTime(customers [][]int) float64 {
	tot, t := 0, 0
	for _, e := range customers {
		a, b := e[0], e[1]
		t = max(t, a) + b
		tot += t - a
	}
	return float64(tot) / float64(len(customers))
}
```

### Rust

> 源码：[1701 Average Waiting Time.rs](./1701%20Average%20Waiting%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/average-waiting-time/description/

impl Solution {
    pub fn average_waiting_time(customers: Vec<Vec<i32>>) -> f64 {
        let mut tot = 0.0;
        let mut t = 0;

        for e in customers.iter() {
            let a = e[0];
            let b = e[1];
            t = t.max(a) + b;
            tot += (t - a) as f64;
        }

        tot / customers.len() as f64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1701](https://leetcode.cn/problems/average-waiting-time/description/) · [LeetCode #1701](https://leetcode.com/problems/average-waiting-time/description/)。
