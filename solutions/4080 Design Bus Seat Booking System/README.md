# [4080. 设计公交车座位预订系统 (Design Bus Seat Booking System)](https://leetcode.cn/problems/design-bus-seat-booking-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/design-bus-seat-booking-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-bus-seat-booking-system/description/) | 源码：[JavaScript](./4080%20Design%20Bus%20Seat%20Booking%20System.js) · [Go](./4080%20Design%20Bus%20Seat%20Booking%20System.go) · [Rust](./4080%20Design%20Bus%20Seat%20Booking%20System.rs)

## 题目描述

<p>请你设计一个公交车座位预订系统。</p>

<p>公交车共有 <code>n</code> 排座位。每一排有四个座位，分别标记为 <code>"A"</code>、<code>"B"</code>、<code>"C"</code> 和 <code>"D"</code>。</p>

<p>座位 <code>"A"</code> 和 <code>"D"</code> 是<strong>&nbsp;靠窗</strong>&nbsp;座位；座位 <code>"B"</code> 和 <code>"C"</code> 是<strong>&nbsp;中间</strong>&nbsp;座位。在每一排中，座位 <code>"A"</code> 与座位 <code>"B"</code> <strong>相邻</strong>，座位 <code>"D"</code> 与座位 <code>"C"</code> <strong>相邻</strong>。</p>

<p>预订规则如下：</p>

<ul>
	<li>预订一个&nbsp;<strong>中间</strong>&nbsp;座位（<code>"B"</code> 或 <code>"C"</code>）始终需要 1 秒。</li>
	<li>预订一个<strong>&nbsp;靠窗</strong>&nbsp;座位（<code>"A"</code> 或 <code>"D"</code>）时，如果与其<strong>&nbsp;相邻的中间</strong>&nbsp;座位&nbsp;<strong>尚未</strong>&nbsp;被预订，则需要 1 秒；如果相邻的中间座位&nbsp;<strong>已经</strong>&nbsp;被预订，则需要 3 秒（额外增加 2 秒延迟）。</li>
</ul>

<p>一个座位由形如 <code>"A1"</code> 或 <code>"D20"</code> 的字符串表示，即一个从 <code>A</code> 到 <code>D</code> 的字母，后跟其所在的排号。</p>

<p>实现 <code>BusBooking</code> 类：</p>

<ul>
	<li><code>BusBooking(int n)</code>：使用 <code>n</code> 排<strong>空</strong>座位初始化系统。</li>
	<li><code>void toggle(string seat)</code>：如果 <code>seat</code> 尚未被预订，则预订该座位；如果已经被预订，则释放该座位。</li>
	<li><code>int getTotalTime()</code>：返回预订当前<strong>&nbsp;所有</strong>&nbsp;已预订座位所需的总时间（秒），预订顺序按照这些座位对应的 <code>toggle</code> 调用顺序。如果当前没有已预订座位，则返回 0。</li>
	<li><code>int getMinTime()</code>：返回预订当前<strong>&nbsp;所有&nbsp;</strong>已预订座位所需的&nbsp;<strong>最小</strong>&nbsp;总时间（秒），可以任意调整这些座位的预订顺序。如果当前没有已预订座位，则返回 0。</li>
</ul>

<p><strong>注意：</strong>一个座位的时间开销会在其被预订时确定，取决于当时其他座位的预订状态。之后再预订或释放其他座位，都不会改变已经预订座位的时间开销。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["BusBooking", "toggle", "toggle", "getTotalTime", "getMinTime", "toggle", "toggle", "getTotalTime", "getMinTime"]<br />
[[20], ["B3"], ["A3"], [], [], ["C3"], ["D3"], [], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, null, 4, 2, null, null, 8, 4]</span></p>

<p><strong>解释：</strong></p>

<p>BusBooking busBooking = new BusBooking(20); // 初始有 20 排空座位<br />
busBooking.toggle("B3"); // 预订 <code>"B3"</code>。这是一个中间座位，需要 1 秒。当前总时间为 1。<br />
busBooking.toggle("A3"); // 预订 <code>"A3"</code>。这是一个靠窗座位，其相邻的中间座位 <code>"B3"</code> 已经被预订，因此需要 3 秒。当前总时间为 <code>1 + 3 = 4</code>。<br />
busBooking.getTotalTime(); // 返回 4，因为按照 toggle 的调用顺序，<code>"B3"</code> 需要 1 秒，<code>"A3"</code> 需要 3 秒。<br />
busBooking.getMinTime(); // 返回 2。如果先预订 <code>"A3"</code>，再预订 <code>"B3"</code>，就可以避免额外延迟，因此预订两个座位共需要 2 秒。<br />
busBooking.toggle("C3"); // 预订 <code>"C3"</code>。这是一个中间座位，需要 1 秒。当前总时间为 <code>4 + 1 = 5</code>。<br />
busBooking.toggle("D3"); // 预订 <code>"D3"</code>。这是一个靠窗座位，其相邻的中间座位 <code>"C3"</code> 已经被预订，因此需要 3 秒。当前总时间为 <code>5 + 3 = 8</code>。<br />
busBooking.getTotalTime(); // 返回 8，因为按照 toggle 的调用顺序，各座位的时间开销依次为 1、3、1、3。<br />
busBooking.getMinTime(); // 返回 4。按照最优预订顺序，不会产生任何额外延迟，因此预订 4 个座位需要 <code>4 * 1 = 4</code> 秒。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["BusBooking", "toggle", "toggle", "getTotalTime", "toggle", "toggle", "toggle", "getTotalTime", "getMinTime"]<br />
[[10], ["C7"], ["D7"], [], ["D7"], ["C7"], ["D7"], [], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, null, 4, null, null, null, 1, 1]</span></p>

<p><strong>解释：</strong></p>

<p>BusBooking busBooking = new BusBooking(10); // 初始有 10 排空座位<br />
busBooking.toggle("C7"); // 预订 <code>"C7"</code>。这是一个中间座位，需要 1 秒。当前总时间为 1。<br />
busBooking.toggle("D7"); // 预订 <code>"D7"</code>。这是一个靠窗座位，其相邻的中间座位 <code>"C7"</code> 已经被预订，因此需要 3 秒。当前总时间为 <code>1 + 3 = 4</code>。<br />
busBooking.getTotalTime(); // 返回 4，因为按照 toggle 的调用顺序，<code>"C7"</code> 需要 1 秒，<code>"D7"</code> 需要 3 秒。<br />
busBooking.toggle("D7"); // <code>"D7"</code> 已经被预订，因此将其释放。这会移除它对应的 3 秒时间开销。当前总时间为 <code>4 - 3 = 1</code>。<br />
busBooking.toggle("C7"); // <code>"C7"</code> 已经被预订，因此将其释放。这会移除它对应的 1 秒时间开销。当前总时间为 <code>1 - 1 = 0</code>，此时第 7 排为空。<br />
busBooking.toggle("D7"); // 再次预订 <code>"D7"</code>。这是一个靠窗座位，这次其相邻的中间座位 <code>"C7"</code> 尚未被预订，因此只需要 1 秒。当前总时间为 <code>0 + 1 = 1</code>。<br />
busBooking.getTotalTime(); // 返回 1，因为当前只有 <code>"D7"</code> 被预订，并且这次预订的时间开销为 1 秒。<br />
busBooking.getMinTime(); // 返回 1。按照最优预订顺序，当前唯一一个已预订座位需要 <code>1 * 1 = 1</code> 秒。</p>
</div>

<p>&nbsp;</p>

<p><strong>&nbsp;提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>seat[0]</code> 是 <code>'A'</code>、<code>'B'</code>、<code>'C'</code>、<code>'D'</code> 之一。</li>
	<li><code>seat</code> 中剩余字符组成一个整数 <code>row</code>，满足 <code>1 &lt;= row &lt;= n</code>。</li>
	<li>对 <code>toggle</code>、<code>getTotalTime</code> 和 <code>getMinTime</code> 的调用总次数不超过 <code>10<sup>5</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一：记录预订开销

> **思考**
>
> 排数和调用次数都可以到 $10^5$，每次查询都重放全部预订顺序会超出时限。
>
> 靠窗座位多出来的 $2$ 秒，只在相邻中间座位已经被预订时出现，而且这个开销在 $\textit{toggle}$ 预订的那一刻就固定下来。 $\textit{getTotalTime}$ 就是当前仍被占用的座位、各自在预订时记下的开销之和。
>
> $\textit{getMinTime}$ 可以重排这些座位的预订顺序。中间座位始终只要 $1$ 秒；先订靠窗、再订相邻的中间座位，额外的 $2$ 秒就不会出现。最少时间等于当前已预订的座位数。每个座位只保存预订当时的开销，总时间和座位数分开维护，单次操作都是 $O(1)$。

每一排用长度为 $4$ 的数组记录座位。位置上的值为 $0$ 表示空闲，否则表示该座位被预订时确定的秒数。变量 $\textit{tot}$ 维护这些秒数之和，另一个计数器维护当前已预订的座位数。

$\textit{toggle}$ 遇到已预订座位时，从 $\textit{tot}$ 中减去它记下的开销，座位数减一，再把该位置清零。遇到空位时，中间座位 $\texttt{B}$ 和 $\texttt{C}$ 的开销为 $1$；靠窗座位 $\texttt{A}$ 和 $\texttt{D}$ 在相邻中间座位已被预订时开销为 $3$，否则为 $1$。把该开销写入数组，并同时更新 $\textit{tot}$ 与座位数。

$\textit{getTotalTime}$ 返回 $\textit{tot}$， $\textit{getMinTime}$ 返回已预订的座位数。

单次操作的时间复杂度为 $O(1)$，空间复杂度为 $O(n)$。其中 $n$ 是排数。

## Solution Explanation (English)

### Solution 1: Record the Booking Cost

> **Thinking**
>
> Both the number of rows and the number of calls can reach $10^5$, so replaying the whole booking history on every query exceeds the limit.
>
> A window seat costs an extra $2$ seconds only when its adjacent middle seat is already booked, and that cost is fixed at the moment $\textit{toggle}$ books it. $\textit{getTotalTime}$ is the sum of the costs recorded for the seats that are still occupied.
>
> $\textit{getMinTime}$ may reorder the booking of those seats. A middle seat always costs $1$ second; booking a window seat before its adjacent middle seat avoids the extra $2$ seconds. The minimum time is therefore the number of seats currently booked. Store each seat's cost from the moment it was booked, keep the total and the occupancy count separately, and every operation is $O(1)$.

Each row is stored as an array of length $4$. A cell value of $0$ means the seat is free; otherwise it is the number of seconds fixed when that seat was booked. The variable $\textit{tot}$ keeps the sum of these costs, and a counter keeps the number of seats currently booked.

When $\textit{toggle}$ sees a booked seat, subtract its stored cost from $\textit{tot}$, decrease the counter, and clear the cell. When the seat is free, a middle seat $\texttt{B}$ or $\texttt{C}$ costs $1$ second. A window seat $\texttt{A}$ or $\texttt{D}$ costs $3$ seconds if its adjacent middle seat is already booked, and $1$ second otherwise. Write that cost into the array and update both $\textit{tot}$ and the counter.

$\textit{getTotalTime}$ returns $\textit{tot}$, and $\textit{getMinTime}$ returns the number of booked seats.

Each operation takes $O(1)$ time, and the space complexity is $O(n)$, where $n$ is the number of rows.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 n 排座位预订系统"]) --> A["维护 tot、minTot 与每排 4 座状态 costData"]
    A --> B{"调用 toggle(seat) 或查询方法?"}
    B -->|"toggle"| C["解析排号与列号并翻转占用状态"]
    C --> D["靠窗遇邻座已占加 2 秒并同步更新 tot 与 minTot"]
    B -->|"getTotalTime"| E(["返回实际累计耗时 tot"])
    B -->|"getMinTime"| F(["返回重排最优耗时 minTot"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4080 Design Bus Seat Booking System.js](./4080%20Design%20Bus%20Seat%20Booking%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-bus-seat-booking-system/description/
 */

/**
 * @param {number} n
 */
class BusBooking {
    tot;
    minTot;
    costData;
    constructor(n){
        this.tot = 0;
        this.minTot = 0;
        this.costData = Array.from({
            length: n
        }, ()=>new Array(4).fill(0));
    }
    toggle(seat) {
        let i = 0;
        for(let k = 1; k < seat.length; k++){
            i = i * 10 + (seat.charCodeAt(k) - '0'.charCodeAt(0));
        }
        i -= 1;
        const j = seat.charCodeAt(0) - 'A'.charCodeAt(0);
        if (this.costData[i][j] > 0) {
            this.minTot -= 1;
            this.tot -= this.costData[i][j];
            this.costData[i][j] = 0;
            return;
        }
        let cost = 1;
        if (j === 0 && this.costData[i][1] > 0 || j === 3 && this.costData[i][2] > 0) {
            cost = 3;
        }
        this.minTot += 1;
        this.tot += cost;
        this.costData[i][j] = cost;
    }
    getTotalTime() {
        return this.tot;
    }
    getMinTime() {
        return this.minTot;
    }
}
```

### Go

> 源码：[4080 Design Bus Seat Booking System.go](./4080%20Design%20Bus%20Seat%20Booking%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-bus-seat-booking-system/description/

type BusBooking struct {
	tot      int
	minTot   int
	costData [][]int
}

func Constructor(n int) BusBooking {
	costData := make([][]int, n)
	for i := range costData {
		costData[i] = make([]int, 4)
	}
	return BusBooking{
		tot:      0,
		minTot:   0,
		costData: costData,
	}
}

func (this *BusBooking) Toggle(seat string) {
	i := 0
	for k := 1; k < len(seat); k++ {
		i = i*10 + int(seat[k]-'0')
	}
	i -= 1
	j := int(seat[0] - 'A')

	if this.costData[i][j] > 0 {
		this.minTot -= 1
		this.tot -= this.costData[i][j]
		this.costData[i][j] = 0
		return
	}

	cost := 1
	if (j == 0 && this.costData[i][1] > 0) || (j == 3 && this.costData[i][2] > 0) {
		cost = 3
	}
	this.minTot += 1
	this.tot += cost
	this.costData[i][j] = cost
}

func (this *BusBooking) GetTotalTime() int {
	return this.tot
}

func (this *BusBooking) GetMinTime() int {
	return this.minTot
}

/**
 * Your BusBooking object will be instantiated and called as such:
 * obj := Constructor(n);
 * obj.Toggle(seat);
 * param_2 := obj.GetTotalTime();
 * param_3 := obj.GetMinTime();
 */
```

### Rust

> 源码：[4080 Design Bus Seat Booking System.rs](./4080%20Design%20Bus%20Seat%20Booking%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-bus-seat-booking-system/description/

struct BusBooking {
    tot: i32,
    min_tot: i32,
    cost_data: Vec<[i32; 4]>,
}

impl BusBooking {
    fn new(n: i32) -> Self {
        Self {
            tot: 0,
            min_tot: 0,
            cost_data: vec![[0; 4]; n as usize],
        }
    }

    fn toggle(&mut self, seat: String) {
        let bytes = seat.as_bytes();
        let j = (bytes[0] - b'A') as usize;
        let i = seat[1..].parse::<usize>().unwrap() - 1;

        if self.cost_data[i][j] > 0 {
            self.min_tot -= 1;
            self.tot -= self.cost_data[i][j];
            self.cost_data[i][j] = 0;
            return;
        }

        let mut cost = 1;
        if (j == 0 && self.cost_data[i][1] > 0) || (j == 3 && self.cost_data[i][2] > 0) {
            cost = 3;
        }
        self.min_tot += 1;
        self.tot += cost;
        self.cost_data[i][j] = cost;
    }

    fn get_total_time(&self) -> i32 {
        self.tot
    }

    fn get_min_time(&self) -> i32 {
        self.min_tot
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4080](https://leetcode.cn/problems/design-bus-seat-booking-system/description/) · [LeetCode #4080](https://leetcode.com/problems/design-bus-seat-booking-system/description/)。
