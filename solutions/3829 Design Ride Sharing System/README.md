# [3829. 设计共享出行系统 (Design Ride Sharing System)](https://leetcode.cn/problems/design-ride-sharing-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`哈希表`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/design-ride-sharing-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-ride-sharing-system/description/) | 源码：[JavaScript](./3829%20Design%20Ride%20Sharing%20System.js) · [Go](./3829%20Design%20Ride%20Sharing%20System.go) · [Rust](./3829%20Design%20Ride%20Sharing%20System.rs)

## 题目描述

<p>现在需要设计一个共享出行系统管理乘客的叫车请求和司机的空闲状态。乘客发出叫车请求，司机在系统中陆续变为可用状态。系统需要按照乘客和司机到达的顺序进行匹配。</p>

<p>实现 <code>RideSharingSystem</code> 类：</p>

<ul>
	<li><code>RideSharingSystem()</code> 初始化系统。</li>
	<li><code>void addRider(int riderId)</code> 添加一个新的乘客，其 ID 为 <code>riderId</code>。</li>
	<li><code>void addDriver(int driverId)</code> 添加一个新的司机，其 ID 为 <code>driverId</code>。</li>
	<li><code>int[] matchDriverWithRider()</code> 匹配<strong>最早到达的</strong>空闲司机和<strong>最早等待的</strong>乘客，并将这两者从系统中移除。返回一个大小为 2 的整数数组，<code>result = [driverId, riderId]</code>，表示匹配成功。如果没有可用的匹配，返回 <code>[-1, -1]</code>。</li>
	<li><code>void cancelRider(int riderId)</code> 取消指定 <code>riderId</code> 的乘客的叫车请求，<strong>前提是该乘客存在</strong>并且<strong>尚未被匹配</strong>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["RideSharingSystem", "addRider", "addDriver", "addRider", "matchDriverWithRider", "addDriver", "cancelRider", "matchDriverWithRider", "matchDriverWithRider"]<br />
[[], [3], [2], [1], [], [5], [3], [], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, null, null, [2, 3], null, null, [5, 1], [-1, -1]] </span></p>

<p><strong>解释：</strong></p>
RideSharingSystem rideSharingSystem = new RideSharingSystem(); // 初始化系统<br />
rideSharingSystem.addRider(3); // 乘客 3 加入队列<br />
rideSharingSystem.addDriver(2); // 司机 2 加入队列<br />
rideSharingSystem.addRider(1); // 乘客 1 加入队列<br />
rideSharingSystem.matchDriverWithRider(); // 返回 [2, 3]<br />
rideSharingSystem.addDriver(5); // 司机 5 变为可用<br />
rideSharingSystem.cancelRider(3); // 乘客 3 已被匹配，取消操作无效<br />
rideSharingSystem.matchDriverWithRider(); // 返回 [5, 1]<br />
rideSharingSystem.matchDriverWithRider(); // 返回 [-1, -1]</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["RideSharingSystem", "addRider", "addDriver", "addDriver", "matchDriverWithRider", "addRider", "cancelRider", "matchDriverWithRider"]<br />
[[], [8], [8], [6], [], [2], [2], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, null, null, [8, 8], null, null, [-1, -1]] </span></p>

<p><strong>解释：</strong></p>
RideSharingSystem rideSharingSystem = new RideSharingSystem(); // 初始化系统<br />
rideSharingSystem.addRider(8); // 乘客 8 加入队列<br />
rideSharingSystem.addDriver(8); // 司机 8 加入队列<br />
rideSharingSystem.addDriver(6); // 司机 6 加入队列<br />
rideSharingSystem.matchDriverWithRider(); // 返回 [8, 8]<br />
rideSharingSystem.addRider(2); // 乘客 2 加入队列<br />
rideSharingSystem.cancelRider(2); // 乘客 2 取消<br />
rideSharingSystem.matchDriverWithRider(); // 返回 [-1, -1]</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= riderId, driverId &lt;= 1000</code></li>
	<li>每个 <code>riderId</code> 在乘客中是<strong>唯一</strong>的，且最多被添加<strong>一次</strong>。</li>
	<li>每个 <code>driverId</code> 在司机中是<strong>唯一</strong>的，且最多被添加<strong>一次</strong>。</li>
	<li>最多会调用 1000 次 <code>addRider</code>、<code>addDriver</code>、<code>matchDriverWithRider</code> 和 <code>cancelRider</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：有序集合 + 哈希表

> **思考**
>
> 需按到达顺序匹配最早司机与最早乘客，并支持取消未匹配乘客。调用至多 $1000$ 次，但顺序查询要能取最小时间戳。
>
> 先进先出若用普通队列，取消中间乘客需要扫描。应按时间戳有序存储。
>
> 用有序集合保存 $(t,id)$，全局时间戳自增以区分先后；哈希表记下乘客的 $t$ 以便 $O(\log n)$ 取消。
>
> 匹配时若任一侧为空则失败，否则弹出两侧最小元。

我们使用两个有序集合 $\textit{riders}$ 和 $\textit{drivers}$ 分别存储等待的乘客和空闲的司机。其中，每个元素为一个二元组 $(t, id)$，表示该乘客/司机的 ID 以及其加入系统的时间戳 $t$。时间戳 $t$ 用于区分先后顺序，初始时 $t = 0$，每次添加乘客或司机时， $t$ 自增 $1$。

此外，我们使用哈希表 $d$ 存储每个乘客的 ID 和其时间戳的映射关系，方便在取消乘客请求时进行查找。

具体地：

- 在添加乘客时，我们将 $(t, \textit{riderId})$ 添加到 $\textit{riders}$ 中，并将 $d[\textit{riderId}] = t$，然后将 $t$ 自增 $1$。
- 在添加司机时，我们将 $(t, \textit{driverId})$ 添加到 $\textit{drivers}$ 中，然后将 $t$ 自增 $1$。
- 在匹配司机和乘客时，如果 $\textit{riders}$ 或 $\textit{drivers}$ 为空，则返回 $[-1, -1]$。否则，我们分别取出 $\textit{riders}$ 和 $\textit{drivers}$ 中时间戳最小的元素 $(t_r, \textit{riderId})$ 和 $(t_d, \textit{driverId})$，将它们从各自的集合中移除，并返回 $[\textit{driverId}, \textit{riderId}]$。
- 在取消乘客请求时，我们通过 $d$ 查找该乘客的时间戳 $t$，然后将 $(t, \textit{riderId})$ 从 $\textit{riders}$ 中移除。

时间复杂度为每次操作 $O(\log n)$，其中 $n$ 是当前乘客或司机的数量。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Sorted Set + Hash Table

> **Thinking**
>
> We match the earliest driver to the earliest rider and may cancel an unmatched rider. At most $1000$ calls, yet order queries need the smallest timestamp.
>
> A plain FIFO queue would scan on mid-list cancellations. Store by timestamp instead.
>
> Ordered sets hold $(t,id)$ with a global increasing clock; a hash map remembers each rider's $t$ for $O(\log n)$ cancel.
>
> A match fails if either side is empty; otherwise both minima are popped.

We use two sorted sets $\textit{riders}$ and $\textit{drivers}$ to store waiting riders and available drivers respectively. Each element is a tuple $(t, id)$, representing the ID of the rider/driver and their timestamp $t$ when they joined the system. The timestamp $t$ is used to distinguish the order of arrival. Initially, $t = 0$, and each time a rider or driver is added, $t$ is incremented by $1$.

Additionally, we use a hash table $d$ to store the mapping between each rider's ID and their timestamp, which facilitates lookup when canceling a rider's request.

Specifically:

- When adding a rider, we add $(t, \textit{riderId})$ to $\textit{riders}$, set $d[\textit{riderId}] = t$, and then increment $t$ by $1$.
- When adding a driver, we add $(t, \textit{driverId})$ to $\textit{drivers}$ and then increment $t$ by $1$.
- When matching a driver with a rider, if either $\textit{riders}$ or $\textit{drivers}$ is empty, we return $[-1, -1]$. Otherwise, we remove the elements with the smallest timestamps from both $\textit{riders}$ and $\textit{drivers}$, namely $(t_r, \textit{riderId})$ and $(t_d, \textit{driverId})$, and return $[\textit{driverId}, \textit{riderId}]$.
- When canceling a rider's request, we look up the rider's timestamp $t$ through $d$, and then remove $(t, \textit{riderId})$ from $\textit{riders}$.

The time complexity is $O(\log n)$ per operation, where $n$ is the current number of riders or drivers. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["接收乘客、司机入队与匹配、取消请求"]) --> A["用队列按到达序存储乘客与司机，用集合 waiting 记有效乘客"]
    A --> B{"操作类型?"}
    B -->|"取消"| C["将 riderId 从 waiting 集合移除"]
    B -->|"匹配"| D["先跳过队头已不在 waiting 的无效乘客"]
    D --> E{"有效乘客与等待司机均非空?"}
    E -->|"是"| F["各出队一人完成配对"]
    E -->|"否"| Z(["返回空匹配 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3829 Design Ride Sharing System.js](./3829%20Design%20Ride%20Sharing%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-ride-sharing-system/description/
 */

var RideSharingSystem = function() {
  this.riders = [];
  this.rHead = 0;
  this.drivers = [];
  this.dHead = 0;
  this.waiting = new Set();
};

/** 
 * @param {number} riderId
 * @return {void}
 */
RideSharingSystem.prototype.addRider = function(riderId) {
  this.riders.push(riderId);
  this.waiting.add(riderId);
};

/** 
 * @param {number} driverId
 * @return {void}
 */
RideSharingSystem.prototype.addDriver = function(driverId) {
  this.drivers.push(driverId);
};

/**
 * @return {number[]}
 */
RideSharingSystem.prototype.matchDriverWithRider = function() {
  while (this.rHead < this.riders.length && !this.waiting.has(this.riders[this.rHead])) {
    this.rHead++;
  }
  if (this.rHead >= this.riders.length || this.dHead >= this.drivers.length) {
    return [-1, -1];
  }
  const driverId = this.drivers[this.dHead++];
  const riderId = this.riders[this.rHead++];
  this.waiting.delete(riderId);
  return [driverId, riderId];
};

/** 
 * @param {number} riderId
 * @return {void}
 */
RideSharingSystem.prototype.cancelRider = function(riderId) {
  this.waiting.delete(riderId);
};
```

### Go

> 源码：[3829 Design Ride Sharing System.go](./3829%20Design%20Ride%20Sharing%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-ride-sharing-system/description/

type RideSharingSystem struct {
	t       int
	riders  *redblacktree.Tree[int, int]
	drivers *redblacktree.Tree[int, int]
	d       map[int]int
}

func Constructor() RideSharingSystem {
	return RideSharingSystem{
		t:       0,
		riders:  redblacktree.New[int, int](),
		drivers: redblacktree.New[int, int](),
		d:       make(map[int]int),
	}
}

func (this *RideSharingSystem) AddRider(riderId int) {
	this.d[riderId] = this.t
	this.riders.Put(this.t, riderId)
	this.t++
}

func (this *RideSharingSystem) AddDriver(driverId int) {
	this.drivers.Put(this.t, driverId)
	this.t++
}

func (this *RideSharingSystem) MatchDriverWithRider() []int {
	if this.riders.Empty() || this.drivers.Empty() {
		return []int{-1, -1}
	}

	driverTime, driverId := this.drivers.Left().Key, this.drivers.Left().Value
	riderTime, riderId := this.riders.Left().Key, this.riders.Left().Value

	this.drivers.Remove(driverTime)
	this.riders.Remove(riderTime)

	return []int{driverId, riderId}
}

func (this *RideSharingSystem) CancelRider(riderId int) {
	time, exists := this.d[riderId]
	if !exists {
		return
	}
	this.riders.Remove(time)
}

/**
 * Your RideSharingSystem object will be instantiated and called as such:
 * obj := Constructor();
 * obj.AddRider(riderId);
 * obj.AddDriver(driverId);
 * param_3 := obj.MatchDriverWithRider();
 * obj.CancelRider(riderId);
 */
```

### Rust

> 源码：[3829 Design Ride Sharing System.rs](./3829%20Design%20Ride%20Sharing%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-ride-sharing-system/description/

use std::collections::{HashMap, VecDeque};

pub struct RideSharingSystem {
    drivers: VecDeque<i32>,
    riders: VecDeque<i32>,
    riders_offset: u32,
    rider_id_to_index: HashMap<i32, u32>,
}

impl RideSharingSystem {
    fn new() -> Self {
        Self {
            drivers: VecDeque::new(),
            riders: VecDeque::new(),
            riders_offset: 0,
            rider_id_to_index: HashMap::new(),
        }
    }

    fn add_rider(&mut self, rider_id: i32) {
        let index = self.riders_offset + self.riders.len() as u32;

        self.riders.push_back(rider_id);
        self.rider_id_to_index.insert(rider_id, index);
    }

    fn add_driver(&mut self, driver_id: i32) {
        self.drivers.push_back(driver_id);
    }

    fn clean_removed_riders(&mut self) {
        while self.riders.front().is_some_and(|&rider_id| rider_id == 0) {
            self.riders.pop_front();
            self.riders_offset += 1;
        }
    }

    fn match_driver_with_rider(&mut self) -> Vec<i32> {
        if !self.drivers.is_empty()
            && let Some(rider_id) = self.riders.pop_front()
        {
            let driver_id = self.drivers.pop_front().unwrap();

            self.riders_offset += 1;
            self.rider_id_to_index.remove(&rider_id);
            self.clean_removed_riders();

            [driver_id, rider_id]
        } else {
            [-1, -1]
        }
        .into()
    }

    fn cancel_rider(&mut self, rider_id: i32) {
        if let Some(index) = self.rider_id_to_index.remove(&rider_id) {
            self.riders[(index - self.riders_offset) as usize] = 0;
            self.clean_removed_riders();
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3829](https://leetcode.cn/problems/design-ride-sharing-system/description/) · [LeetCode #3829](https://leetcode.com/problems/design-ride-sharing-system/description/)。
