# [981. 基于时间的键值存储 (Time Based Key-Value Store)](https://leetcode.cn/problems/time-based-key-value-store/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`字符串`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/time-based-key-value-store/description/) · [LeetCode 英文题面](https://leetcode.com/problems/time-based-key-value-store/description/) | 源码：[JavaScript](./981%20Time%20Based%20Key-Value%20Store.js) · [Go](./981%20Time%20Based%20Key-Value%20Store.go) · [Rust](./981%20Time%20Based%20Key-Value%20Store.rs)

## 题目描述

<p>设计一个基于时间的键值数据结构，该结构可以在不同时间戳存储对应同一个键的多个值，并针对特定时间戳检索键对应的值。</p>

<p>实现 <code>TimeMap</code> 类：</p>

<ul>
	<li><code>TimeMap()</code> 初始化数据结构对象</li>
	<li><code>void set(String key, String value, int timestamp)</code> 存储给定时间戳&nbsp;<code>timestamp</code>&nbsp;时的键&nbsp;<code>key</code>&nbsp;和值&nbsp;<code>value</code>。</li>
	<li><code>String get(String key, int timestamp)</code>&nbsp;返回一个值，该值在之前调用了 <code>set</code>，其中&nbsp;<code>timestamp_prev &lt;= timestamp</code>&nbsp;。如果有多个这样的值，它将返回与最大 &nbsp;<code>timestamp_prev</code>&nbsp;关联的值。如果没有值，则返回空字符串（<code>""</code>）。</li>
</ul>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["TimeMap", "set", "get", "get", "set", "get", "get"]
[[], ["foo", "bar", 1], ["foo", 1], ["foo", 3], ["foo", "bar2", 4], ["foo", 4], ["foo", 5]]
<strong>输出：</strong>
[null, null, "bar", "bar", null, "bar2", "bar2"]

<strong>解释：</strong>
TimeMap timeMap = new TimeMap();
timeMap.set("foo", "bar", 1);  // 存储键 "foo" 和值 "bar" ，时间戳 timestamp = 1 &nbsp; 
timeMap.get("foo", 1);         // 返回 "bar"
timeMap.get("foo", 3);         // 返回 "bar", 因为在时间戳 3 和时间戳 2 处没有对应 "foo" 的值，所以唯一的值位于时间戳 1 处（即 "bar"） 。
timeMap.set("foo", "bar2", 4); // 存储键 "foo" 和值 "bar2" ，时间戳 timestamp = 4&nbsp; 
timeMap.get("foo", 4);         // 返回 "bar2"
timeMap.get("foo", 5);         // 返回 "bar2"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= key.length, value.length &lt;= 100</code></li>
	<li><code>key</code> 和 <code>value</code> 由小写英文字母和数字组成</li>
	<li><code>1 &lt;= timestamp &lt;= 10<sup>7</sup></code></li>
	<li><code>set</code> 操作中的时间戳 <code>timestamp</code> 都是严格递增的</li>
	<li>最多调用&nbsp;<code>set</code> 和 <code>get</code> 操作 <code>2 * 10<sup>5</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合（或二分查找）

> **思考**
>
> $\textit{set}$ 的时间戳严格递增，同一 key 的历史天然有序。 $\textit{get}$ 要不超过给定时间戳的最近一次值，线性扫描在 $2\times 10^5$ 次调用下偏慢。按 key 存 $(\textit{timestamp},\textit{value})$ 列表，查询时二分上界即可。

我们可以用哈希表 $\textit{kvt}$ 记录键值对，其中键为字符串 $\textit{key}$，值为一个有序集合，集合中的每个元素为一个二元组 $(\textit{timestamp}, \textit{value})$，表示键 $\textit{key}$ 在时间戳 $\textit{timestamp}$ 时对应的值为 $\textit{value}$。

当我们需要查询键 $\textit{key}$ 在时间戳 $\textit{timestamp}$ 时对应的值时，我们可以通过有序集合的方法找到最大的时间戳 $\textit{timestamp}'$，使得 $\textit{timestamp}' \leq \textit{timestamp}$，然后返回对应的值即可。

时间复杂度方面，对于 $\textit{set}$ 操作，由于哈希表的插入操作的时间复杂度为 $O(1)$，因此时间复杂度为 $O(1)$。对于 $\textit{get}$ 操作，由于哈希表的查找操作的时间复杂度为 $O(1)$，而有序集合的查找操作的时间复杂度为 $O(\log n)$，因此时间复杂度为 $O(\log n)$。空间复杂度为 $O(n)$，其中 $n$ 为 $\textit{set}$ 操作的次数。

## Solution Explanation (English)

### Solution 1: Hash Table + Ordered Set (or Binary Search)

> **Thinking**
>
> $\textit{set}$ timestamps are strictly increasing, so each key's history is already sorted. $\textit{get}$ wants the latest value at a time $\le$ the query. A linear scan is too slow over $2\times 10^5$ calls. Store $(\textit{timestamp},\textit{value})$ lists per key and binary-search the upper bound.

We can use a hash table $\textit{kvt}$ to record key-value pairs, where the key is the string $\textit{key}$ and the value is an ordered set. Each element in the set is a tuple $(\textit{timestamp}, \textit{value})$, representing the value $\textit{value}$ corresponding to the key $\textit{key}$ at the timestamp $\textit{timestamp}$.

When we need to query the value corresponding to the key $\textit{key}$ at the timestamp $\textit{timestamp}$, we can use the ordered set to find the largest timestamp $\textit{timestamp}'$ such that $\textit{timestamp}' \leq \textit{timestamp}$, and then return the corresponding value.

In terms of time complexity, for the $\textit{set}$ operation, since the insertion operation of the hash table has a time complexity of $O(1)$, the time complexity is $O(1)$. For the $\textit{get}$ operation, since the lookup operation of the hash table has a time complexity of $O(1)$ and the lookup operation of the ordered set has a time complexity of $O(\log n)$, the time complexity is $O(\log n)$. The space complexity is $O(n)$, where $n$ is the number of $\textit{set}$ operations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 TimeMap 操作"]) --> A{"操作是 set 还是 get?"}
    A -->|"set"| B["按 key 追加 (timestamp, value) 到有序列表"]
    B --> Z(["结束操作"])
    A -->|"get"| C{"key 是否存在于 store?"}
    C -->|"否"| D(["返回空串"])
    C -->|"是"| E["二分上界查找最大 t ≤ timestamp"]
    E --> F(["返回对应 value 或空串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[981 Time Based Key-Value Store.js](./981%20Time%20Based%20Key-Value%20Store.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/time-based-key-value-store/description/
 */

var TimeMap = function() {
  this.store = new Map();
};

/**
 * @param {string} key
 * @param {string} value
 * @param {number} timestamp
 * @return {void}
 */
TimeMap.prototype.set = function(key, value, timestamp) {
  if (!this.store.has(key)) this.store.set(key, []);
  this.store.get(key).push([timestamp, value]);
};

/**
 * @param {string} key
 * @param {number} timestamp
 * @return {string}
 */
TimeMap.prototype.get = function(key, timestamp) {
  if (!this.store.has(key)) return '';
  const entries = this.store.get(key);
  let left = 0;
  let right = entries.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const [midTime, midValue] = entries[mid];

    if (midTime === timestamp) return midValue;
    if (midTime < timestamp) left = mid + 1;
    else right = mid - 1;
  }

  return right >= 0 ? entries[right][1] : '';
};
```

### Go

> 源码：[981 Time Based Key-Value Store.go](./981%20Time%20Based%20Key-Value%20Store.go)

```go
// @desc see:https://leetcode.com/problems/time-based-key-value-store/description/

type TimeMap struct {
	ktv map[string][]pair
}

func Constructor() TimeMap {
	return TimeMap{map[string][]pair{}}
}

func (this *TimeMap) Set(key string, value string, timestamp int) {
	this.ktv[key] = append(this.ktv[key], pair{timestamp, value})
}

func (this *TimeMap) Get(key string, timestamp int) string {
	pairs := this.ktv[key]
	i := sort.Search(len(pairs), func(i int) bool { return pairs[i].t > timestamp })
	if i > 0 {
		return pairs[i-1].v
	}
	return ""
}

type pair struct {
	t int
	v string
}

/**
 * Your TimeMap object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Set(key,value,timestamp);
 * param_2 := obj.Get(key,timestamp);
 */
```

### Rust

> 源码：[981 Time Based Key-Value Store.rs](./981%20Time%20Based%20Key-Value%20Store.rs)

```rust
// @desc see:https://leetcode.com/problems/time-based-key-value-store/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

pub struct TimeMap {
    inner: HashMap<String, Vec<(u32, String)>>,
}

impl TimeMap {
    fn new() -> Self {
        Self { inner: HashMap::new() }
    }

    fn set(&mut self, key: String, value: String, timestamp: i32) {
        let event = (timestamp.cast_unsigned(), value);

        match self.inner.entry(key) {
            Entry::Occupied(entry) => entry.into_mut().push(event),
            Entry::Vacant(entry) => {
                entry.insert(vec![event]);
            }
        }
    }

    fn get(&self, key: String, timestamp: i32) -> String {
        let timestamp = timestamp.cast_unsigned();

        self.inner
            .get(&key)
            .and_then(|events| {
                events
                    .get(events.partition_point(|&(time, _)| time <= timestamp).wrapping_sub(1))
                    .map(|(_, value)| value.clone())
            })
            .unwrap_or_default()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #981](https://leetcode.cn/problems/time-based-key-value-store/description/) · [LeetCode #981](https://leetcode.com/problems/time-based-key-value-store/description/)。
