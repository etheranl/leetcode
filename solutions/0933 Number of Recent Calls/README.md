# [933. 最近的请求次数 (Number of Recent Calls)](https://leetcode.cn/problems/number-of-recent-calls/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-recent-calls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-recent-calls/description/) | 源码：[JavaScript](./933%20Number%20of%20Recent%20Calls.js) · [Go](./933%20Number%20of%20Recent%20Calls.go) · [Rust](./933%20Number%20of%20Recent%20Calls.rs)

## 题目描述

<p>写一个&nbsp;<code>RecentCounter</code>&nbsp;类来计算特定时间范围内最近的请求。</p>

<p>请你实现 <code>RecentCounter</code> 类：</p>

<ul>
	<li><code>RecentCounter()</code> 初始化计数器，请求数为 0 。</li>
	<li><code>int ping(int t)</code> 在时间 <code>t</code> 添加一个新请求，其中 <code>t</code> 表示以毫秒为单位的某个时间，然后返回在包含范围 <code>[t - 3000, t]</code> 内发生的请求数量，即新请求加上所有早于或等于 <code>3000</code> 毫秒前的请求。</li>
</ul>

<p><strong>保证</strong> 每次对 <code>ping</code> 的调用都使用比之前更大的 <code>t</code> 值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["RecentCounter", "ping", "ping", "ping", "ping"]
[[], [1], [100], [3001], [3002]]
<strong>输出：</strong>
[null, 1, 2, 3, 3]

<strong>解释：</strong>
RecentCounter recentCounter = new RecentCounter();
recentCounter.ping(1);     // requests = [<strong>1</strong>]，范围是 [-2999,1]，返回 1
recentCounter.ping(100);   // requests = [<strong>1</strong>, <strong>100</strong>]，范围是 [-2900,100]，返回 2
recentCounter.ping(3001);  // requests = [<strong>1</strong>, <strong>100</strong>, <strong>3001</strong>]，范围是 [1,3001]，返回 3
recentCounter.ping(3002);  // requests = [1, <strong>100</strong>, <strong>3001</strong>, <strong>3002</strong>]，范围是 [2,3002]，返回 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= t &lt;= 10<sup>9</sup></code></li>
	<li>保证每次对 <code>ping</code> 调用所使用的 <code>t</code> 值都 <strong>严格递增</strong></li>
	<li>至多调用 <code>ping</code> 方法 <code>10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：队列

> **思考**
>
> $t$ 严格递增，过期请求（小于 $t-3000$）以后也不会再回来。用队列存请求时间，队头过期则弹出，队的大小即窗口内次数。

由题得知，`t` 是**严格递增**的，当一个元素不满足 `[t - 3000, t]` 条件时，在后续的请求当中，它也不可能满足。

对此，需要将其从记录容器中移除，减少无意义的比较。

可以使用队列。每次将 `t` 进入队尾，同时从队头开始，依次移除小于 `t - 3000` 的元素。然后返回队列的大小（`q.size()`）即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $t$ is strictly increasing, so a request older than $t-3000$ never returns. Store times in a queue and pop from the front while expired; the queue size is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 ping(t)"]) --> A["将新时间戳 t 入队尾"]
    A --> B{"队头元素小于 t - 3000?"}
    B -->|"是"| C["弹出过期队头"]
    C --> B
    B -->|"否"| Z(["返回当前队列长度 q.length"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[933 Number of Recent Calls.js](./933%20Number%20of%20Recent%20Calls.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-recent-calls/description/
 */

var RecentCounter = function () {
    this.q = [];
};

/**
 * @param {number} t
 * @return {number}
 */
RecentCounter.prototype.ping = function (t) {
    this.q.push(t);
    while (this.q[0] < t - 3000) {
        this.q.shift();
    }
    return this.q.length;
};

/**
 * Your RecentCounter object will be instantiated and called as such:
 * var obj = new RecentCounter()
 * var param_1 = obj.ping(t)
 */
```

### Go

> 源码：[933 Number of Recent Calls.go](./933%20Number%20of%20Recent%20Calls.go)

```go
// @desc see:https://leetcode.com/problems/number-of-recent-calls/description/

type RecentCounter struct {
	q []int
}

func Constructor() RecentCounter {
	return RecentCounter{[]int{}}
}

func (this *RecentCounter) Ping(t int) int {
	this.q = append(this.q, t)
	for this.q[0] < t-3000 {
		this.q = this.q[1:]
	}
	return len(this.q)
}

/**
 * Your RecentCounter object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.Ping(t);
 */
```

### Rust

> 源码：[933 Number of Recent Calls.rs](./933%20Number%20of%20Recent%20Calls.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-recent-calls/description/

use std::collections::VecDeque;
struct RecentCounter {
    queue: VecDeque<i32>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl RecentCounter {
    fn new() -> Self {
        Self {
            queue: VecDeque::new(),
        }
    }

    fn ping(&mut self, t: i32) -> i32 {
        self.queue.push_back(t);
        while let Some(&v) = self.queue.front() {
            if v >= t - 3000 {
                break;
            }
            self.queue.pop_front();
        }
        self.queue.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #933](https://leetcode.cn/problems/number-of-recent-calls/description/) · [LeetCode #933](https://leetcode.com/problems/number-of-recent-calls/description/)。
