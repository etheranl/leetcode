# [2671. 频率跟踪器 (Frequency Tracker)](https://leetcode.cn/problems/frequency-tracker/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/frequency-tracker/description/) · [LeetCode 英文题面](https://leetcode.com/problems/frequency-tracker/description/) | 源码：[JavaScript](./2671%20Frequency%20Tracker.js) · [Go](./2671%20Frequency%20Tracker.go) · [Rust](./2671%20Frequency%20Tracker.rs)

## 题目描述

<p>请你设计并实现一个能够对其中的值进行跟踪的数据结构，并支持对频率相关查询进行应答。</p>

<p>实现 <code>FrequencyTracker</code> 类：</p>

<ul>
	<li><code>FrequencyTracker()</code>：使用一个空数组初始化 <code>FrequencyTracker</code> 对象。</li>
	<li><code>void add(int number)</code>：添加一个 <code>number</code> 到数据结构中。</li>
	<li><code>void deleteOne(int number)</code>：从数据结构中删除一个 <code>number</code> 。数据结构 <strong>可能不包含</strong> <code>number</code> ，在这种情况下不删除任何内容。</li>
	<li><code>bool hasFrequency(int frequency)</code>: 如果数据结构中存在出现 <code>frequency</code> 次的数字，则返回 <code>true</code>，否则返回 <code>false</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入</strong>
["FrequencyTracker", "add", "add", "hasFrequency"]
[[], [3], [3], [2]]
<strong>输出</strong>
[null, null, null, true]

<strong>解释</strong>
FrequencyTracker frequencyTracker = new FrequencyTracker();
frequencyTracker.add(3); // 数据结构现在包含 [3]
frequencyTracker.add(3); // 数据结构现在包含 [3, 3]
frequencyTracker.hasFrequency(2); // 返回 true ，因为 3 出现 2 次
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入</strong>
["FrequencyTracker", "add", "deleteOne", "hasFrequency"]
[[], [1], [1], [1]]
<strong>输出</strong>
[null, null, null, false]

<strong>解释</strong>
FrequencyTracker frequencyTracker = new FrequencyTracker();
frequencyTracker.add(1); // 数据结构现在包含 [1]
frequencyTracker.deleteOne(1); // 数据结构现在为空 []
frequencyTracker.hasFrequency(1); // 返回 false ，因为数据结构为空
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入</strong>
["FrequencyTracker", "hasFrequency", "add", "hasFrequency"]
[[], [2], [3], [1]]
<strong>输出</strong>
[null, false, null, true]

<strong>解释</strong>
FrequencyTracker frequencyTracker = new FrequencyTracker();
frequencyTracker.hasFrequency(2); // 返回 false ，因为数据结构为空
frequencyTracker.add(3); // 数据结构现在包含 [3]
frequencyTracker.hasFrequency(1); // 返回 true ，因为 3 出现 1 次
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= number &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= frequency &lt;= 10<sup>5</sup></code></li>
	<li>最多调用 <code>add</code>、<code>deleteOne</code> 和 <code>hasFrequency</code> <strong>共计</strong> <code>2 *&nbsp;10<sup>5</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> `hasFrequency` 要判断是否存在某频次，若每次扫描全部计数， $q \le 10^5$ 不可行。
>
> 用 $\textit{cnt}$ 记每个数的出现次数，再用 $\textit{freq}$ 记「该次数出现了几个数」。增删时先把旧频次减一、新频次加一，查询即看 $\textit{freq}[f]>0$。

我们定义两个哈希表，其中 $\textit{cnt}$ 用于记录每个数字出现的次数，而 $\textit{freq}$ 用于记录每个出现次数的数字的个数。

对于 `add` 操作，我们直接将哈希表 $\textit{freq}$ 中 $\textit{cnt}[\textit{number}]$ 对应的值减一，然后将 $\textit{cnt}[\textit{number}]$ 加一，再将 $\textit{freq}[\textit{cnt}[\textit{number}]]$ 对应的值加一。

对于 `deleteOne` 操作，我们首先判断 $\textit{cnt}[\textit{number}]$ 是否大于零，如果大于零，我们将哈希表 $\textit{freq}$ 中 $\textit{cnt}[\textit{number}]$ 对应的值减一，然后将 $\textit{cnt}[\textit{number}]$ 减一，再将 $\textit{freq}[\textit{cnt}[\textit{number}]]$ 对应的值加一。

对于 `hasFrequency` 操作，我们直接返回 $\textit{freq}[\textit{frequency}]$ 是否大于零。

时间复杂度方面，由于我们使用了哈希表，因此每个操作的时间复杂度均为 $O(1)$。空间复杂度 $O(n)$，其中 $n$ 为不同的数字的个数。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> `hasFrequency` asks whether any value has a given count; scanning every counter fails for $q \le 10^5$.
>
> $\textit{cnt}$ stores each number's frequency and $\textit{freq}$ stores how many numbers have that frequency. Updates decrement the old bucket and increment the new one; a query is $\textit{freq}[f]>0$.

We define two hash tables, where $\textit{cnt}$ is used to record the occurrence count of each number, and $\textit{freq}$ is used to record the count of numbers with each frequency.

For the `add` operation, we directly decrement the value corresponding to $\textit{cnt}[\textit{number}]$ in the hash table $\textit{freq}$, then increment $\textit{cnt}[\textit{number}]$, and finally increment the value corresponding to $\textit{cnt}[\textit{number}]$ in $\textit{freq}$.

For the `deleteOne` operation, we first check if $\textit{cnt}[\textit{number}]$ is greater than zero. If it is, we decrement the value corresponding to $\textit{cnt}[\textit{number}]$ in the hash table $\textit{freq}$, then decrement $\textit{cnt}[\textit{number}]$, and finally increment the value corresponding to $\textit{cnt}[\textit{number}]$ in $\textit{freq}$.

For the `hasFrequency` operation, we directly return whether $\textit{freq}[\textit{frequency}]$ is greater than zero.

In terms of time complexity, since we use hash tables, the time complexity of each operation is $O(1)$. The space complexity is $O(n)$, where $n$ is the number of distinct numbers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 cnt 与频次计数表 freq"]) --> A{"执行哪种操作?"}
    A -->|"add / deleteOne"| B["查旧频次 f，将 freq[f] 减一"]
    B --> C["更新 cnt[num] = f'，将 freq[f'] 加一"]
    A -->|"hasFrequency(f)"| D{"freq[f] ≥ 1?"}
    D -->|"是"| Z1(["返回 true"])
    D -->|"否"| Z2(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2671 Frequency Tracker.js](./2671%20Frequency%20Tracker.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/frequency-tracker/description/
 */

class FrequencyTracker {
    cnt;
    freq;
    constructor(){
        this.cnt = new Map();
        this.freq = new Map();
    }
    add(number) {
        const f = this.cnt.get(number) || 0;
        this.freq.set(f, (this.freq.get(f) || 0) - 1);
        this.cnt.set(number, f + 1);
        this.freq.set(f + 1, (this.freq.get(f + 1) || 0) + 1);
    }
    deleteOne(number) {
        const f = this.cnt.get(number) || 0;
        if (f > 0) {
            this.freq.set(f, (this.freq.get(f) || 0) - 1);
            this.cnt.set(number, f - 1);
            this.freq.set(f - 1, (this.freq.get(f - 1) || 0) + 1);
        }
    }
    hasFrequency(frequency) {
        return (this.freq.get(frequency) || 0) > 0;
    }
}
```

### Go

> 源码：[2671 Frequency Tracker.go](./2671%20Frequency%20Tracker.go)

```go
// @desc see:https://leetcode.com/problems/frequency-tracker/description/

type FrequencyTracker struct {
	cnt  map[int]int
	freq map[int]int
}

func Constructor() FrequencyTracker {
	return FrequencyTracker{map[int]int{}, map[int]int{}}
}

func (this *FrequencyTracker) Add(number int) {
	this.freq[this.cnt[number]]--
	this.cnt[number]++
	this.freq[this.cnt[number]]++
}

func (this *FrequencyTracker) DeleteOne(number int) {
	if this.cnt[number] > 0 {
		this.freq[this.cnt[number]]--
		this.cnt[number]--
		this.freq[this.cnt[number]]++
	}
}

func (this *FrequencyTracker) HasFrequency(frequency int) bool {
	return this.freq[frequency] > 0
}

/**
 * Your FrequencyTracker object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Add(number);
 * obj.DeleteOne(number);
 * param_3 := obj.HasFrequency(frequency);
 */
```

### Rust

> 源码：[2671 Frequency Tracker.rs](./2671%20Frequency%20Tracker.rs)

```rust
// @desc see:https://leetcode.com/problems/frequency-tracker/description/

use std::collections::HashMap;

struct FrequencyTracker {
    cnt: HashMap<i32, i32>,
    freq: HashMap<i32, i32>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl FrequencyTracker {
    fn new() -> Self {
        FrequencyTracker {
            cnt: HashMap::new(),
            freq: HashMap::new(),
        }
    }

    fn add(&mut self, number: i32) {
        let count = self.cnt.entry(number).or_insert(0);
        let prev_freq = self.freq.entry(*count).or_insert(0);
        *prev_freq -= 1;
        *count += 1;
        let new_freq = self.freq.entry(*count).or_insert(0);
        *new_freq += 1;
    }

    fn delete_one(&mut self, number: i32) {
        if let Some(count) = self.cnt.get_mut(&number) {
            if *count > 0 {
                if let Some(prev_freq) = self.freq.get_mut(count) {
                    *prev_freq -= 1;
                }
                *count -= 1;
                if let Some(new_freq) = self.freq.get_mut(count) {
                    *new_freq += 1;
                }
            }
        }
    }

    fn has_frequency(&self, frequency: i32) -> bool {
        self.freq.get(&frequency).map_or(false, |&freq| freq > 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2671](https://leetcode.cn/problems/frequency-tracker/description/) · [LeetCode #2671](https://leetcode.com/problems/frequency-tracker/description/)。
