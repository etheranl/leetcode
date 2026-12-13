# [731. 我的日程安排表 II (My Calendar II)](https://leetcode.cn/problems/my-calendar-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`线段树`、`数组`、`二分查找`、`有序集合`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/my-calendar-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/my-calendar-ii/description/) | 源码：[JavaScript](./731%20My%20Calendar%20II.js) · [Go](./731%20My%20Calendar%20II.go) · [Rust](./731%20My%20Calendar%20II.rs)

## 题目描述

<p>实现一个程序来存放你的日程安排。如果要添加的时间内不会导致三重预订时，则可以存储这个新的日程安排。</p>

<p>当三个日程安排有一些时间上的交叉时（例如三个日程安排都在同一时间内），就会产生 <strong>三重预订</strong>。</p>

<p>事件能够用一对整数&nbsp;<code>startTime</code>&nbsp;和&nbsp;<code>endTime</code>&nbsp;表示，在一个半开区间的时间&nbsp;<code>[startTime, endTime)</code>&nbsp;上预定。实数&nbsp;<code>x</code> 的范围为&nbsp;&nbsp;<code>startTime &lt;= x &lt; endTime</code>。</p>

<p>实现&nbsp;<code>MyCalendarTwo</code> 类：</p>

<ul>
	<li><code>MyCalendarTwo()</code>&nbsp;初始化日历对象。</li>
	<li><code>boolean book(int startTime, int endTime)</code>&nbsp;如果可以将日程安排成功添加到日历中而不会导致三重预订，返回 <code>true</code>。否则，返回 <code>false</code> 并且不要将该日程安排添加到日历中。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["MyCalendarTwo", "book", "book", "book", "book", "book", "book"]
[[], [10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]
<strong>输出：</strong>
[null, true, true, true, false, true, true]

<strong>解释：</strong>
MyCalendarTwo myCalendarTwo = new MyCalendarTwo();
myCalendarTwo.book(10, 20); // 返回 True，能够预定该日程。
myCalendarTwo.book(50, 60); // 返回 True，能够预定该日程。
myCalendarTwo.book(10, 40); // 返回 True，该日程能够被重复预定。
myCalendarTwo.book(5, 15);  // 返回 False，该日程导致了三重预定，所以不能预定。
myCalendarTwo.book(5, 10); // 返回 True，能够预定该日程，因为它不使用已经双重预订的时间 10。
myCalendarTwo.book(25, 55); // 返回 True，能够预定该日程，因为时间段 [25, 40) 将被第三个日程重复预定，时间段 [40, 50) 将被单独预定，而时间段 [50, 55) 将被第二个日程重复预定。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= start &lt; end &lt;= 10<sup>9</sup></code></li>
	<li>最多调用&nbsp;<code>book</code>&nbsp;1000 次。</li>
</ul>

## 解题思路（中文）

### 方法一：差分

> **思考**
>
> 允许双重预订、禁止三重。端点仍到 $10^9$，调用 $1000$ 次。若维护每个已订区间再两两查重，需要额外记录双重区间，实现较碎。
>
> 覆盖次数随时间的变化可用差分数组描述：起点 $+1$、终点 $-1$。扫描有序时间点上的前缀和，一旦超过 $2$ 便拒绝并回滚本次差分。
>
> 值域大，用有序字典代替数组即可。每次预订扫描当前关键点，时间 $O(n)$，总 $O(n^2)$，在 $1000$ 次调用下可通过。

我们可以利用差分的思想，将每个时间点的预定情况记录下来，然后遍历所有时间点，统计当前时间点的预定情况，如果预定次数超过 $2$ 次，则返回 $\textit{false}$。否则，返回 $\textit{true}$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 表示日程安排的数量。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Double booking is allowed, triple is not. Endpoints reach $10^9$ with $1000$ calls. Checking every pair plus a second list of doubles is clumsy.
>
> Coverage is a difference array: $+1$ at start, $-1$ at end. A prefix scan over sorted times rejects a booking if the sum exceeds $2$, then rolls the two updates back.
>
> A sorted map stands in for the huge timeline. Each book scans the keys in $O(n)$, total $O(n^2)$, which is fine for $1000$ calls.

We can use the concept of a difference array to record the booking status at each time point. Then, we traverse all the time points and count the booking status at the current time point. If the number of bookings exceeds $2$, we return $\textit{false}$. Otherwise, we return $\textit{true}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of bookings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化有序差分表 tm"]) --> A["预订区间：tm[start]+1 且 tm[end]-1"]
    A --> B["按时间升序累加差分前缀和 s"]
    B --> C{"前缀和 s 大于 2?"}
    C -->|"是"| D["回滚本次增减操作并返回 false"]
    C -->|"否"| E(["未出现三重预订，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[731 My Calendar II.js](./731%20My%20Calendar%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/my-calendar-ii/description/
 */

var MyCalendarTwo = function () {
    this.tm = {};
};

/**
 * @param {number} startTime
 * @param {number} endTime
 * @return {boolean}
 */
MyCalendarTwo.prototype.book = function (startTime, endTime) {
    this.tm[startTime] = (this.tm[startTime] || 0) + 1;
    this.tm[endTime] = (this.tm[endTime] || 0) - 1;
    let s = 0;

    for (const v of Object.values(this.tm)) {
        s += v;
        if (s > 2) {
            if (--this.tm[startTime] === 0) {
                delete this.tm[startTime];
            }
            if (++this.tm[endTime] === 0) {
                delete this.tm[endTime];
            }
            return false;
        }
    }
    return true;
};

/**
 * Your MyCalendarTwo object will be instantiated and called as such:
 * var obj = new MyCalendarTwo()
 * var param_1 = obj.book(startTime,endTime)
 */
```

### Go

> 源码：[731 My Calendar II.go](./731%20My%20Calendar%20II.go)

```go
// @desc see:https://leetcode.com/problems/my-calendar-ii/description/

type MyCalendarTwo struct {
	rbt *redblacktree.Tree[int, int]
}

func Constructor() MyCalendarTwo {
	return MyCalendarTwo{rbt: redblacktree.New[int, int]()}
}

func (this *MyCalendarTwo) Book(startTime int, endTime int) bool {
	merge := func(x, v int) {
		c, _ := this.rbt.Get(x)
		if c+v == 0 {
			this.rbt.Remove(x)
		} else {
			this.rbt.Put(x, c+v)
		}
	}

	merge(startTime, 1)
	merge(endTime, -1)

	s := 0
	for _, v := range this.rbt.Values() {
		s += v
		if s > 2 {
			merge(startTime, -1)
			merge(endTime, 1)
			return false
		}
	}
	return true
}

/**
 * Your MyCalendarTwo object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.Book(startTime,endTime);
 */
```

### Rust

> 源码：[731 My Calendar II.rs](./731%20My%20Calendar%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/my-calendar-ii/description/

use std::collections::BTreeMap;

pub struct MyCalendarTwo {
    events: BTreeMap<i32, i8>,
}

impl MyCalendarTwo {
    fn new() -> Self {
        Self {
            events: BTreeMap::new(),
        }
    }

    fn book(&mut self, left: i32, right: i32) -> bool {
        let mut iter = self.events.iter().map(|(&k, &v)| (k, v));
        let mut count = 0;

        while let Some((mut x, mut event)) = iter.next() {
            if x <= left {
                count += event;
            } else {
                count += 1;

                if count == 3 {
                    return false;
                }

                while x < right {
                    count += event;

                    if count == 3 {
                        return false;
                    }

                    if let Some((next_x, next_event)) = iter.next() {
                        x = next_x;
                        event = next_event;
                    } else {
                        break;
                    }
                }

                break;
            }
        }

        self.events.entry(left).and_modify(|event| *event += 1).or_insert(1);
        self.events.entry(right).and_modify(|event| *event -= 1).or_insert(-1);

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #731](https://leetcode.cn/problems/my-calendar-ii/description/) · [LeetCode #731](https://leetcode.com/problems/my-calendar-ii/description/)。
