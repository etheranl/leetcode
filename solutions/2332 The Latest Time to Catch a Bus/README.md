# [2332. 坐上公交的最晚时间 (The Latest Time to Catch a Bus)](https://leetcode.cn/problems/the-latest-time-to-catch-a-bus/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/the-latest-time-to-catch-a-bus/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-latest-time-to-catch-a-bus/description/) | 源码：[JavaScript](./2332%20The%20Latest%20Time%20to%20Catch%20a%20Bus.js) · [Go](./2332%20The%20Latest%20Time%20to%20Catch%20a%20Bus.go) · [Rust](./2332%20The%20Latest%20Time%20to%20Catch%20a%20Bus.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>buses</code>&nbsp;，其中&nbsp;<code>buses[i]</code>&nbsp;表示第 <code>i</code>&nbsp;辆公交车的出发时间。同时给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>m</code>&nbsp;的整数数组&nbsp;<code>passengers</code>&nbsp;，其中&nbsp;<code>passengers[j]</code>&nbsp;表示第&nbsp;<code>j</code>&nbsp;位乘客的到达时间。所有公交车出发的时间互不相同，所有乘客到达的时间也互不相同。</p>

<p>给你一个整数&nbsp;<code>capacity</code>&nbsp;，表示每辆公交车&nbsp;<strong>最多</strong>&nbsp;能容纳的乘客数目。</p>

<p>每位乘客都会排队搭乘下一辆有座位的公交车。如果你在 <code>y</code>&nbsp;时刻到达，公交在&nbsp;<code>x</code>&nbsp;时刻出发，满足&nbsp;<code>y &lt;= x</code>&nbsp;&nbsp;且公交没有满，那么你可以搭乘这一辆公交。<strong>最早</strong>&nbsp;到达的乘客优先上车。</p>

<p>返回你可以搭乘公交车的最晚到达公交站时间。你 <strong>不能</strong>&nbsp;跟别的乘客同时刻到达。</p>

<p><strong>注意：</strong>数组&nbsp;<code>buses</code> 和&nbsp;<code>passengers</code>&nbsp;不一定是有序的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>buses = [10,20], passengers = [2,17,18,19], capacity = 2
<b>输出：</b>16
<strong>解释：</strong>
第 1 辆公交车载着第 1 位乘客。
第 2 辆公交车载着你和第 2 位乘客。
注意你不能跟其他乘客同一时间到达，所以你必须在第二位乘客之前到达。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>buses = [20,30,10], passengers = [19,13,26,4,25,11,21], capacity = 2
<b>输出：</b>20
<b>解释：</b>
第 1 辆公交车载着第 4 位乘客。
第 2 辆公交车载着第 6 位和第 2 位乘客。
第 3 辆公交车载着第 1 位乘客和你。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == buses.length</code></li>
	<li><code>m == passengers.length</code></li>
	<li><code>1 &lt;= n, m, capacity &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= buses[i], passengers[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>buses</code>&nbsp;中的元素 <strong>互不相同&nbsp;</strong>。</li>
	<li><code>passengers</code>&nbsp;中的元素 <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 要在不与他人撞车的前提下最晚到达。车辆与乘客均可达 $10^5$，须先排序再线性模拟上车。
>
> 按发车时刻依次让已到达乘客上车，记下末班剩余空位。若有空位则从末班时刻往前避开已有乘客；否则从最后上车者的时刻往前找空隙。

我们先排序，然后用双指针模拟乘客上车的过程：遍历公交车 $\textit{bus}$，乘客遵循“先到先上车”的原则。

模拟结束后，判断最后一班公交车是否还有空位：

- 若有空位，我们可以在公交车发车时 $\textit{bus}[|\textit{bus}|-1]$ 到达公交站；若此时有人，可以顺着往前找到没人到达的时刻；
- 若无空位，我们可以找到上一个上车的乘客，顺着他往前找到没人到达的时刻。

时间复杂度 $O(n \log n + m \log m)$，空间复杂度 $O(\log n + \log m)$。其中 $n$ 和 $m$ 分别是公交车和乘客的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We want the latest arrival that does not collide with another passenger. Both arrays can have $10^5$ entries, so sort and simulate boarding.
>
> Fill each bus in arrival order and note leftover seats on the last bus. If a seat remains, walk back from the last departure; otherwise walk back from the last boarded passenger, skipping occupied times.

First, we sort, and then use double pointers to simulate the process of passengers getting on the bus: traverse the bus $\textit{bus}$, passengers follow the principle of "first come, first served".

After the simulation ends, judge whether the last bus still has seats:

- If there are seats, we can arrive at the bus station when the bus departs at $\textit{bus}[|\textit{bus}|-1]$; if there are people at this time, we can find the time when no one arrives by going forward.
- If there are no seats, we can find the last passenger who got on the bus, and find the time when no one arrives by going forward from him.

The time complexity is $O(n \log n + m \log m)$, and the space complexity is $O(\log n + \log m)$, where $n$ and $m$ are the numbers of buses and passengers respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 buses, passengers, capacity"]) --> A["对 buses 与 passengers 升序排序"]
    A --> B["双指针模拟每班车按容量 capacity 让已到乘客上车"]
    B --> C{"末班车仍有空余座位?"}
    C -->|"是"| D["候选时间 ans 设为末班发车时间"]
    C -->|"否"| E["候选时间 ans 设为最后上车乘客时间减 1"]
    D --> F["循环检查 ans 是否撞车, 若在已到乘客中则 ans 减 1"]
    E --> F
    F --> Z(["返回最晚到达时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2332 The Latest Time to Catch a Bus.js](./2332%20The%20Latest%20Time%20to%20Catch%20a%20Bus.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-latest-time-to-catch-a-bus/description/
 */

/**
 * @param {number[]} buses
 * @param {number[]} passengers
 * @param {number} capacity
 * @return {number}
 */
var latestTimeCatchTheBus = function (buses, passengers, capacity) {
    buses.sort((a, b) => a - b);
    passengers.sort((a, b) => a - b);
    let [j, c] = [0, 0];
    for (const t of buses) {
        c = capacity;
        while (c && j < passengers.length && passengers[j] <= t) {
            --c;
            ++j;
        }
    }
    --j;
    let ans = c > 0 ? buses.at(-1) : passengers[j];
    while (j >= 0 && passengers[j] === ans) {
        --ans;
        --j;
    }
    return ans;
};
```

### Go

> 源码：[2332 The Latest Time to Catch a Bus.go](./2332%20The%20Latest%20Time%20to%20Catch%20a%20Bus.go)

```go
// @desc see:https://leetcode.com/problems/the-latest-time-to-catch-a-bus/description/

func latestTimeCatchTheBus(buses []int, passengers []int, capacity int) int {
	sort.Ints(buses)
	sort.Ints(passengers)
	j, c := 0, 0
	for _, t := range buses {
		c = capacity
		for c > 0 && j < len(passengers) && passengers[j] <= t {
			j++
			c--
		}
	}
	j--
	ans := buses[len(buses)-1]
	if c == 0 {
		ans = passengers[j]
	}
	for j >= 0 && ans == passengers[j] {
		ans--
		j--
	}
	return ans
}
```

### Rust

> 源码：[2332 The Latest Time to Catch a Bus.rs](./2332%20The%20Latest%20Time%20to%20Catch%20a%20Bus.rs)

```rust
// @desc see:https://leetcode.com/problems/the-latest-time-to-catch-a-bus/description/

impl Solution {
    fn helper(buses: &[u32], passengers: &[u32], capacity: u32) -> u32 {
        let mut buses_iter = buses.iter().copied();
        let mut passengers_iter = passengers.iter().copied();
        let mut prev_passenger = 0;
        let mut result = 0;

        'outer: while let Some(mut bus) = buses_iter.next() {
            let mut available = capacity;

            loop {
                if let Some(passenger) = passengers_iter.next() {
                    while bus < passenger {
                        if let Some(next_bus) = buses_iter.next() {
                            bus = next_bus;
                            available = capacity;
                        } else {
                            if prev_passenger != bus {
                                result = bus;
                            }

                            break 'outer;
                        }
                    }

                    available -= 1;

                    if prev_passenger != passenger - 1 {
                        result = passenger - 1;
                    }

                    prev_passenger = passenger;

                    if available == 0 {
                        continue 'outer;
                    }
                } else {
                    if let Some(last) = buses_iter.last() {
                        result = last;
                    } else if prev_passenger != bus {
                        result = bus;
                    }

                    break 'outer;
                }
            }
        }

        result
    }

    pub fn latest_time_catch_the_bus(buses: Vec<i32>, passengers: Vec<i32>, capacity: i32) -> i32 {
        let mut buses = buses.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut passengers = passengers.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        buses.sort_unstable();
        passengers.sort_unstable();

        Self::helper(&buses, &passengers, capacity.cast_unsigned()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2332](https://leetcode.cn/problems/the-latest-time-to-catch-a-bus/description/) · [LeetCode #2332](https://leetcode.com/problems/the-latest-time-to-catch-a-bus/description/)。
