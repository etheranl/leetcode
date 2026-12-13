# [635. 设计日志存储系统 (Design Log Storage System) 🔒](https://leetcode.cn/problems/design-log-storage-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`字符串`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/design-log-storage-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-log-storage-system/description/) | 源码：[JavaScript](./635%20Design%20Log%20Storage%20System.js) · [Go](./635%20Design%20Log%20Storage%20System.go) · [Rust](./635%20Design%20Log%20Storage%20System.rs)

## 题目描述

<p>你将获得多条日志，每条日志都有唯一的 <code>id</code> 和 <code>timestamp</code> ，<code>timestamp</code> 是形如 <code>Year:Month:Day:Hour:Minute:Second</code> 的字符串，<code>2017:01:01:23:59:59</code> ，所有值域都是零填充的十进制数。</p>

<p>实现 <code>LogSystem</code> 类：</p>

<ul>
	<li><code>LogSystem()</code> 初始化 <code>LogSystem</code><b> </b>对象</li>
	<li><code>void put(int id, string timestamp)</code> 给定日志的 <code>id</code> 和 <code>timestamp</code> ，将这个日志存入你的存储系统中。</li>
	<li><code>int[] retrieve(string start, string end, string granularity)</code> 返回在给定时间区间 <code>[start, end]</code> （包含两端）内的所有日志的 <code>id</code> 。<code>start</code> 、<code>end</code> 和 <code>timestamp</code> 的格式相同，<code>granularity</code> 表示考虑的时间粒度（例如，精确到 <code>Day</code>、<code>Minute</code> 等）。例如 <code>start = "2017:01:01:23:59:59"</code>、<code>end = "2017:01:02:23:59:59"</code> 且 <code>granularity = "Day"</code> 意味着需要查找从 <strong>Jan. 1st 2017</strong> 到 <strong>Jan. 2nd 2017 </strong>范围内的日志，可以忽略日志的 <code>Hour</code>、<code>Minute</code> 和 <code>Second</code> 。</li>
</ul>
 

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["LogSystem", "put", "put", "put", "retrieve", "retrieve"]
[[], [1, "2017:01:01:23:59:59"], [2, "2017:01:01:22:59:59"], [3, "2016:01:01:00:00:00"], ["2016:01:01:01:01:01", "2017:01:01:23:00:00", "Year"], ["2016:01:01:01:01:01", "2017:01:01:23:00:00", "Hour"]]
<strong>输出：</strong>
[null, null, null, null, [3, 2, 1], [2, 1]]

<strong>解释：</strong>
LogSystem logSystem = new LogSystem();
logSystem.put(1, "2017:01:01:23:59:59");
logSystem.put(2, "2017:01:01:22:59:59");
logSystem.put(3, "2016:01:01:00:00:00");

// 返回 [3,2,1]，返回从 2016 年到 2017 年所有的日志。
logSystem.retrieve("2016:01:01:01:01:01", "2017:01:01:23:00:00", "Year");

// 返回 [2,1]，返回从 Jan. 1, 2016 01:XX:XX 到 Jan. 1, 2017 23:XX:XX 之间的所有日志
// 不返回日志 3 因为记录时间 Jan. 1, 2016 00:00:00 超过范围的起始时间
logSystem.retrieve("2016:01:01:01:01:01", "2017:01:01:23:00:00", "Hour");
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= id <= 500</code></li>
	<li><code>2000 <= Year <= 2017</code></li>
	<li><code>1 <= Month <= 12</code></li>
	<li><code>1 <= Day <= 31</code></li>
	<li><code>0 <= Hour <= 23</code></li>
	<li><code>0 <= Minute, Second <= 59</code></li>
	<li><code>granularity</code> 是这些值 <code>["Year", "Month", "Day", "Hour", "Minute", "Second"]</code> 之一</li>
	<li>最多调用 <code>500</code> 次 <code>put</code> 和 <code>retrieve</code></li>
</ul>

## 解题思路（中文）

### 方法一：字符串比较

> **思考**
>
> 日志按粒度（年到秒）做闭区间检索。把时间解析成整数再按粒度截断，实现繁琐。
>
> 时间戳本身是定长、字典序与时间序一致的字符串。按粒度取前缀长度，直接比较 `start[:i] <= ts[:i] <= end[:i]` 即可。`put` 追加即可。

将日志的 `id` 和 `timestamp` 作为元组存入数组中，然后在 `retrieve()` 方法中，根据 `granularity` 截取 `start` 和 `end` 的相应部分，然后遍历数组，将符合条件的 `id` 加入结果数组中。

时间复杂度方面，`put()` 方法的时间复杂度为 $O(1)$，`retrieve()` 方法的时间复杂度为 $O(n)$，其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: String Comparison

> **Thinking**
>
> Queries filter timestamps at a chosen granularity. Parsing into integers and truncating fields is verbose.
>
> The stamp is a fixed-length string whose lexicographic order matches time. Slice to the granularity length and compare `start[:i] <= ts[:i] <= end[:i]`. `put` just appends.

Store the `id` and `timestamp` of the logs as tuples in an array. Then in the `retrieve()` method, truncate the corresponding parts of `start` and `end` based on `granularity`, and traverse the array, adding the `id` that meets the conditions to the result array.

In terms of time complexity, the time complexity of the `put()` method is $O(1)$, and the time complexity of the `retrieve()` method is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 put 或 retrieve"]) --> A{"操作类型?"}
    A -->|"put(id, ts)"| B["将 (ts, id) 追加存入日志列表"]
    A -->|"retrieve(s, e, gra)"| C["查粒度映射表获取前缀长度 L"]
    C --> D{"遍历日志截取 ts[0..L]?"}
    D -->|"遍历完毕"| Z(["返回匹配的 id 列表"])
    D -->|"取下一条"| E{"s[0..L] ≤ ts[0..L] ≤ e[0..L]?"}
    E -->|"是"| F["将该日志 id 加入结果集"]
    E -->|"否"| D
    F --> D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[635 Design Log Storage System.js](./635%20Design%20Log%20Storage%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-log-storage-system/description/
 */

var LogSystem = function() {
  this.logs = [];
  this.granularities = {
    Year: 4,
    Month: 7,
    Day: 10,
    Hour: 13,
    Minute: 16,
    Second: 19
  };
};

/**
 * @param {number} id
 * @param {string} timestamp
 * @return {void}
 */
LogSystem.prototype.put = function(id, timestamp) {
  this.logs.push([timestamp, id]);
};

/**
 * @param {string} start
 * @param {string} end
 * @param {string} granularity
 * @return {number[]}
 */
LogSystem.prototype.retrieve = function(start, end, granularity) {
  const precision = this.granularities[granularity];
  const startKey = start.slice(0, precision).padEnd(19, '0');
  const endKey = end.slice(0, precision).padEnd(19, '9');

  const result = [];
  for (const [timestamp, id] of this.logs) {
    const key = timestamp.slice(0, precision).padEnd(19, '0');
    if (key >= startKey && key <= endKey) {
      result.push(id);
    }
  }

  return result.sort((a, b) => a - b);
};
```

### Go

> 源码：[635 Design Log Storage System.go](./635%20Design%20Log%20Storage%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-log-storage-system/description/

type LogSystem struct {
	logs []pair
	d    map[string]int
}

func Constructor() LogSystem {
	d := map[string]int{
		"Year":   4,
		"Month":  7,
		"Day":    10,
		"Hour":   13,
		"Minute": 16,
		"Second": 19,
	}
	return LogSystem{[]pair{}, d}
}

func (this *LogSystem) Put(id int, timestamp string) {
	this.logs = append(this.logs, pair{id, timestamp})
}

func (this *LogSystem) Retrieve(start string, end string, granularity string) (ans []int) {
	i := this.d[granularity]
	s, e := start[:i], end[:i]
	for _, log := range this.logs {
		t := log.ts[:i]
		if s <= t && t <= e {
			ans = append(ans, log.id)
		}
	}
	return
}

type pair struct {
	id int
	ts string
}

/**
 * Your LogSystem object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Put(id,timestamp);
 * param_2 := obj.Retrieve(start,end,granularity);
 */
```

### Rust

> 源码：[635 Design Log Storage System.rs](./635%20Design%20Log%20Storage%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-log-storage-system/description/

use std::collections::BTreeMap;
use std::collections::HashMap;

#[derive(Default)]
struct LogSystem {
    min: String,
    max: String,
    map: HashMap<String, usize>,
    logs: BTreeMap<String, i32>,
}

impl LogSystem {
    fn new() -> Self {
        let min = "2000:01:01:00:00:00".to_string();
        let max = "2017:12:31:23:59:59".to_string();
        let map: HashMap<String, usize> = [
            ("Year", 4),
            ("Month", 7),
            ("Day", 10),
            ("Hour", 13),
            ("Minute", 16),
            ("Second", 19),
        ]
        .iter()
        .map(|(s, i)| ((*s).to_string(), *i))
        .collect();
        let logs: BTreeMap<String, i32> = BTreeMap::new();
        LogSystem {
            min,
            max,
            map,
            logs,
        }
    }

    fn put(&mut self, id: i32, timestamp: String) {
        *self.logs.entry(timestamp).or_default() = id;
    }

    fn retrieve(&self, s: String, e: String, gra: String) -> Vec<i32> {
        let i = self.map[&gra];
        let s = "".to_string() + &s[0..i] + &self.min[i..];
        let e = "".to_string() + &e[0..i] + &self.max[i..];
        self.logs.range(s..=e).map(|(_, &i)| i).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #635](https://leetcode.cn/problems/design-log-storage-system/description/) · [LeetCode #635](https://leetcode.com/problems/design-log-storage-system/description/)。
