# [1396. 设计地铁系统 (Design Underground System)](https://leetcode.cn/problems/design-underground-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/design-underground-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-underground-system/description/) | 源码：[JavaScript](./1396%20Design%20Underground%20System.js) · [Go](./1396%20Design%20Underground%20System.go) · [Rust](./1396%20Design%20Underground%20System.rs)

## 题目描述

<p>地铁系统跟踪不同车站之间的乘客出行时间，并使用这一数据来计算从一站到另一站的平均时间。</p>

<p>实现 <code>UndergroundSystem</code> 类：</p>

<ul>
	<li><code>void checkIn(int id, string stationName, int t)</code>
    <ul>
    	<li>通行卡 ID 等于 <code>id</code> 的乘客，在时间 <code>t</code> ，从 <code>stationName</code> 站进入</li>
    	<li>乘客一次只能从一个站进入</li>
    </ul>
    </li>
    <li><code>void checkOut(int id, string stationName, int t)</code>
    <ul>
    	<li>通行卡 ID 等于 <code>id</code> 的乘客，在时间 <code>t</code> ，从 <code>stationName</code> 站离开</li>
    </ul>
    </li>
    <li><code>double getAverageTime(string startStation, string endStation)</code>
    <ul>
    	<li>返回从 <code>startStation</code> 站到 <code>endStation</code> 站的平均时间</li>
    	<li>平均时间会根据截至目前所有从 <code>startStation</code> 站 <strong>直接</strong> 到达 <code>endStation</code> 站的行程进行计算，也就是从 <code>startStation</code> 站进入并从 <code>endStation</code> 离开的行程</li>
    	<li>从 <code>startStation</code> 到 <code>endStation</code> 的行程时间与从 <code>endStation</code> 到 <code>startStation</code> 的行程时间可能不同</li>
    	<li>在调用 <code>getAverageTime</code> 之前，至少有一名乘客从 <code>startStation</code> 站到达 <code>endStation</code> 站</li>
    </ul>
    </li>
</ul>

<p>你可以假设对 <code>checkIn</code> 和 <code>checkOut</code> 方法的所有调用都是符合逻辑的。如果一名乘客在时间 <code>t<sub>1</sub></code> 进站、时间 <code>t<sub>2</sub></code> 出站，那么 <code>t<sub>1</sub> &lt; t<sub>2</sub></code> 。所有时间都按时间顺序发生。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入</strong>
["UndergroundSystem","checkIn","checkIn","checkIn","checkOut","checkOut","checkOut","getAverageTime","getAverageTime","checkIn","getAverageTime","checkOut","getAverageTime"]
[[],[45,"Leyton",3],[32,"Paradise",8],[27,"Leyton",10],[45,"Waterloo",15],[27,"Waterloo",20],[32,"Cambridge",22],["Paradise","Cambridge"],["Leyton","Waterloo"],[10,"Leyton",24],["Leyton","Waterloo"],[10,"Waterloo",38],["Leyton","Waterloo"]]

<strong>输出</strong>
[null,null,null,null,null,null,null,14.00000,11.00000,null,11.00000,null,12.00000]

<strong>解释</strong>
UndergroundSystem undergroundSystem = new UndergroundSystem();
undergroundSystem.checkIn(45, "Leyton", 3);
undergroundSystem.checkIn(32, "Paradise", 8);
undergroundSystem.checkIn(27, "Leyton", 10);
undergroundSystem.checkOut(45, "Waterloo", 15);  // 乘客 45 "Leyton" -&gt; "Waterloo" ，用时 15-3 = 12
undergroundSystem.checkOut(27, "Waterloo", 20);  // 乘客 27 "Leyton" -&gt; "Waterloo" ，用时 20-10 = 10
undergroundSystem.checkOut(32, "Cambridge", 22); // 乘客 32 "Paradise" -&gt; "Cambridge" ，用时 22-8 = 14
undergroundSystem.getAverageTime("Paradise", "Cambridge"); // 返回 14.00000 。只有一个 "Paradise" -&gt; "Cambridge" 的行程，(14) / 1 = 14
undergroundSystem.getAverageTime("Leyton", "Waterloo");    // 返回 11.00000 。有两个 "Leyton" -&gt; "Waterloo" 的行程，(10 + 12) / 2 = 11
undergroundSystem.checkIn(10, "Leyton", 24);
undergroundSystem.getAverageTime("Leyton", "Waterloo");    // 返回 11.00000
undergroundSystem.checkOut(10, "Waterloo", 38);  // 乘客 10 "Leyton" -&gt; "Waterloo" ，用时 38-24 = 14
undergroundSystem.getAverageTime("Leyton", "Waterloo");    // 返回 12.00000 。有三个 "Leyton" -&gt; "Waterloo" 的行程，(10 + 12 + 14) / 3 = 12
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入</strong>
["UndergroundSystem","checkIn","checkOut","getAverageTime","checkIn","checkOut","getAverageTime","checkIn","checkOut","getAverageTime"]
[[],[10,"Leyton",3],[10,"Paradise",8],["Leyton","Paradise"],[5,"Leyton",10],[5,"Paradise",16],["Leyton","Paradise"],[2,"Leyton",21],[2,"Paradise",30],["Leyton","Paradise"]]

<strong>输出</strong>
[null,null,null,5.00000,null,null,5.50000,null,null,6.66667]

<strong>解释</strong>
UndergroundSystem undergroundSystem = new UndergroundSystem();
undergroundSystem.checkIn(10, "Leyton", 3);
undergroundSystem.checkOut(10, "Paradise", 8); // 乘客 10 "Leyton" -&gt; "Paradise" ，用时 8-3 = 5
undergroundSystem.getAverageTime("Leyton", "Paradise"); // 返回 5.00000 ，(5) / 1 = 5
undergroundSystem.checkIn(5, "Leyton", 10);
undergroundSystem.checkOut(5, "Paradise", 16); // 乘客 5 "Leyton" -&gt; "Paradise" ，用时 16-10 = 6
undergroundSystem.getAverageTime("Leyton", "Paradise"); // 返回 5.50000 ，(5 + 6) / 2 = 5.5
undergroundSystem.checkIn(2, "Leyton", 21);
undergroundSystem.checkOut(2, "Paradise", 30); // 乘客 2 "Leyton" -&gt; "Paradise" ，用时 30-21 = 9
undergroundSystem.getAverageTime("Leyton", "Paradise"); // 返回 6.66667 ，(5 + 6 + 9) / 3 = 6.66667
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= id, t &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= stationName.length, startStation.length, endStation.length &lt;= 10</code></li>
	<li>所有字符串由大小写英文字母与数字组成</li>
	<li>总共最多调用 <code>checkIn</code>、<code>checkOut</code> 和 <code>getAverageTime</code> 方法 <code>2 * 10<sup>4</sup></code>&nbsp;次</li>
	<li>与标准答案误差在 <code>10<sup>-5</sup></code> 以内的结果都被视为正确结果</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 进站、出站、查询两站平均耗时，均需 $O(1)$。用 $id$ 映射到进站时刻与站名；出站时把耗时累加到 $(\textit{start},\textit{end})$ 对应的（总时间，次数）。查询即相除。

我们用两个哈希表来存储数据，其中：

- `ts`：存储乘客的 id 和乘客的进站时间和进站站点。其中键为乘客的 id，值为元组 `(t, stationName)`。
- `d`：存储乘客的进站站点和出站站点，以及乘客的行程时间和行程次数。其中键为元组 `(startStation, endStation)`，值为元组 `(totalTime, count)`。

当乘客进站时，我们将乘客的 id 和进站时间和进站站点存入 `ts` 中，即 `ts[id] = (t, stationName)`。

当乘客出站时，我们从 `ts` 中取出乘客的进站时间和进站站点 `(t0, station)`，然后计算乘客的行程时间 $t - t_0$，并将乘客的行程时间和行程次数存入 `d` 中。

当我们要求某个乘客的平均行程时间时，我们从 `d` 中取出乘客的行程时间和行程次数 `(totalTime, count)`，然后计算平均行程时间 $\textit{totalTime} / \textit{count}$ 即可。

时间复杂度 $O(1)$，空间复杂度 $O(n)$。其中 $n$ 为乘客的数量。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Check-in, check-out, and the average time between two stations must be $O(1)$. Map each $id$ to its check-in time and station; on check-out, add the duration into a $(\textit{start},\textit{end})\mapsto(\textit{total},\textit{count})$ table. The average is that ratio.

We use two hash tables to store data:

- `ts`: Stores the passenger's id, check-in time, and check-in station. The key is the passenger's id, and the value is a tuple `(t, stationName)`.
- `d`: Stores the passenger's check-in station, check-out station, travel time, and number of trips. The key is a tuple `(startStation, endStation)`, and the value is a tuple `(totalTime, count)`.

When a passenger checks in, we store the passenger's id, check-in time, and check-in station in `ts`, i.e., `ts[id] = (t, stationName)`.

When a passenger checks out, we retrieve the passenger's check-in time and station `(t0, station)` from `ts`, then calculate the passenger's travel time $t - t_0$, and store the passenger's travel time and number of trips in `d`.

When we want to calculate a passenger's average travel time, we retrieve the passenger's total travel time and number of trips `(totalTime, count)` from `d`, then calculate the average travel time as $\textit{totalTime} / \textit{count}$.

The time complexity is $O(1)$, and the space complexity is $O(n)$, where $n$ is the number of passengers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化进站表 travels 与区间统计表 averages"]) --> A{"调用方法?"}
    A -->|"checkIn(id, s, t)"| B["在 travels 中记录乘客 id 的进站名与时间"]
    A -->|"checkOut(id, e, t)"| C["取出进站信息, 将耗时 t-t0 累加到 (s, e) 总时间与次数"]
    A -->|"getAverageTime(s, e)"| D(["返回 (s, e) 的 总耗时 / 行程次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1396 Design Underground System.js](./1396%20Design%20Underground%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-underground-system/description/
 */

var UndergroundSystem = function() {
  this.travels = new Map();
  this.averages = new Map();
};

/**
 * @param {number} id
 * @param {string} stationName
 * @param {number} t
 * @return {void}
 */
UndergroundSystem.prototype.checkIn = function(id, stationName, t) {
  this.travels.set(id, { startStation: stationName, startTime: t });
};

/**
 * @param {number} id
 * @param {string} stationName
 * @param {number} t
 * @return {void}
 */
UndergroundSystem.prototype.checkOut = function(id, stationName, t) {
  const { startStation, startTime } = this.travels.get(id);
  const route = `${startStation}-${stationName}`;
  const duration = t - startTime;

  if (!this.averages.has(route)) {
    this.averages.set(route, { totalTime: 0, count: 0 });
  }

  const record = this.averages.get(route);
  record.totalTime += duration;
  record.count += 1;

  this.travels.delete(id);
};

/**
 * @param {string} startStation
 * @param {string} endStation
 * @return {number}
 */
UndergroundSystem.prototype.getAverageTime = function(startStation, endStation) {
  const route = `${startStation}-${endStation}`;
  const { totalTime, count } = this.averages.get(route);
  return totalTime / count;
};
```

### Go

> 源码：[1396 Design Underground System.go](./1396%20Design%20Underground%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-underground-system/description/

type UndergroundSystem struct {
	ts map[int]pair
	d  map[station][2]int
}

func Constructor() UndergroundSystem {
	return UndergroundSystem{
		ts: make(map[int]pair),
		d:  make(map[station][2]int),
	}
}

func (this *UndergroundSystem) CheckIn(id int, stationName string, t int) {
	this.ts[id] = pair{t, stationName}
}

func (this *UndergroundSystem) CheckOut(id int, stationName string, t int) {
	p := this.ts[id]
	s := station{p.a, stationName}
	if _, ok := this.d[s]; !ok {
		this.d[s] = [2]int{t - p.t, 1}
	} else {
		this.d[s] = [2]int{this.d[s][0] + t - p.t, this.d[s][1] + 1}
	}

}

func (this *UndergroundSystem) GetAverageTime(startStation string, endStation string) float64 {
	s := station{startStation, endStation}
	return float64(this.d[s][0]) / float64(this.d[s][1])
}

type station struct {
	a string
	b string
}

type pair struct {
	t int
	a string
}

/**
 * Your UndergroundSystem object will be instantiated and called as such:
 * obj := Constructor();
 * obj.CheckIn(id,stationName,t);
 * obj.CheckOut(id,stationName,t);
 * param_3 := obj.GetAverageTime(startStation,endStation);
 */
```

### Rust

> 源码：[1396 Design Underground System.rs](./1396%20Design%20Underground%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-underground-system/description/

use std::collections::HashMap;

struct State {
    total_time: u64,
    total_count: u32,
}

pub struct UndergroundSystem {
    records: HashMap<([u8; 10], [u8; 10]), State>,
    ongoing: HashMap<i32, ([u8; 10], u32)>,
}

impl UndergroundSystem {
    fn new() -> Self {
        Self {
            records: HashMap::new(),
            ongoing: HashMap::new(),
        }
    }

    fn get_station_name(s: String) -> [u8; 10] {
        let mut result = [0; 10];

        for (target, c) in result.iter_mut().zip(s.into_bytes()) {
            *target = c;
        }

        result
    }

    fn check_in(&mut self, id: i32, station_name: String, t: i32) {
        let station_name = Self::get_station_name(station_name);
        let t = t.cast_unsigned();

        self.ongoing.insert(id, (station_name, t));
    }

    fn check_out(&mut self, id: i32, station_name: String, t: i32) {
        let end_station = Self::get_station_name(station_name);
        let t = t.cast_unsigned();
        let (start_station, start_time) = self.ongoing.remove(&id).unwrap();
        let duration = u64::from(t - start_time);

        self.records
            .entry((start_station, end_station))
            .and_modify(|state| {
                state.total_time += duration;
                state.total_count += 1;
            })
            .or_insert_with(|| State {
                total_time: duration,
                total_count: 1,
            });
    }

    #[expect(clippy::cast_precision_loss, reason = "optimal")]
    fn get_average_time(&self, start_station: String, end_station: String) -> f64 {
        let start_station = Self::get_station_name(start_station);
        let end_station = Self::get_station_name(end_station);
        let state = &self.records[&(start_station, end_station)];

        (state.total_time as f64) / f64::from(state.total_count)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1396](https://leetcode.cn/problems/design-underground-system/description/) · [LeetCode #1396](https://leetcode.com/problems/design-underground-system/description/)。
