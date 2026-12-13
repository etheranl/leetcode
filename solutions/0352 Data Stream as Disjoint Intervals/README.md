# [352. 将数据流变为多个不相交区间 (Data Stream as Disjoint Intervals)](https://leetcode.cn/problems/data-stream-as-disjoint-intervals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`设计`、`哈希表`、`二分查找`、`数据流`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/data-stream-as-disjoint-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/data-stream-as-disjoint-intervals/description/) | 源码：[JavaScript](./352%20Data%20Stream%20as%20Disjoint%20Intervals.js) · [Go](./352%20Data%20Stream%20as%20Disjoint%20Intervals.go) · [Rust](./352%20Data%20Stream%20as%20Disjoint%20Intervals.rs)

## 题目描述

<p>给你一个由非负整数组成的数据流输入 <code>a<sub>1</sub>, a<sub>2</sub>, ..., a<sub>n</sub></code>，请你将目前为止看到的数字汇总为一组不相交的区间列表。</p>

<p>实现 <code>SummaryRanges</code> 类：</p>

<ul>
	<li><code>SummaryRanges()</code> 初始化一个空的数据流对象。</li>
	<li><code>void addNum(int value)</code> 将整数 <code>value</code> 添加到数据流中。</li>
	<li><code>int[][] getIntervals()</code> 返回当前数据流中的整数汇总为一组不相交的区间列表 <code>[start<sub>i</sub>, end<sub>i</sub>]</code>。答案应按 <code>start<sub>i</sub></code> 升序排序。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入</strong>
["SummaryRanges", "addNum", "getIntervals", "addNum", "getIntervals", "addNum", "getIntervals", "addNum", "getIntervals", "addNum", "getIntervals"]
[[], [1], [], [3], [], [7], [], [2], [], [6], []]
<strong>输出</strong>
[null, null, [[1, 1]], null, [[1, 1], [3, 3]], null, [[1, 1], [3, 3], [7, 7]], null, [[1, 3], [7, 7]], null, [[1, 3], [6, 7]]]

<strong>解释</strong>
SummaryRanges summaryRanges = new SummaryRanges();
summaryRanges.addNum(1);      // arr = [1]
summaryRanges.getIntervals(); // 返回 [[1, 1]]
summaryRanges.addNum(3);      // arr = [1, 3]
summaryRanges.getIntervals(); // 返回 [[1, 1], [3, 3]]
summaryRanges.addNum(7);      // arr = [1, 3, 7]
summaryRanges.getIntervals(); // 返回 [[1, 1], [3, 3], [7, 7]]
summaryRanges.addNum(2);      // arr = [1, 2, 3, 7]
summaryRanges.getIntervals(); // 返回 [[1, 3], [7, 7]]
summaryRanges.addNum(6);      // arr = [1, 2, 3, 6, 7]
summaryRanges.getIntervals(); // 返回 [[1, 3], [6, 7]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= value &lt;= 10<sup>4</sup></code></li>
	<li>最多会调用 <code>addNum</code> 和 <code>getIntervals</code> 方法 <code>3 * 10<sup>4</sup></code> 次。</li>
	<li>最多会调用 <code>getIntervals</code> 方法 <code>10<sup>2</sup></code> 次。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果存在大量合并，并且与数据流的大小相比，不相交区间的数量很小，该怎么办?</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 数据流中的整数要动态合并成不相交区间。每次全排序再合并偏慢。有序映射按左端点维护区间，插入只影响左右邻居。
>
> 用 `bisect` 找到后继与前驱：若正好填上两边空隙则合并三段；只贴一侧则扩展该段；否则新建单点。`getIntervals` 直接列出有序值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Integers from a stream must merge into disjoint intervals. Sorting everything on each insert is heavy. An ordered map keyed by left endpoints lets an insert touch only neighbors.
>
> Bisect to the successor and predecessor: fill a two-sided gap by joining three intervals, extend one side if adjacent, otherwise insert a singleton. `getIntervals` lists the sorted values.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入新整数 value 与有序区间列表"]) --> A["二分查找首个左端点大于 value 的位置 idx"]
    A --> B{"检查前驱与后继是否紧邻 value?"}
    B -->|"两侧均紧邻"| C["合并前驱、value 与后继为一个区间"]
    B -->|"仅贴近前驱"| D["扩展前驱右端点为 value"]
    B -->|"仅贴近后继"| E["扩展后继左端点为 value"]
    B -->|"均不紧邻"| F["插入单点新区间 [value, value]"]
    C --> Z(["返回当前不相交区间集合"])
    D --> Z
    E --> Z
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[352 Data Stream as Disjoint Intervals.js](./352%20Data%20Stream%20as%20Disjoint%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/data-stream-as-disjoint-intervals/description/
 */

var SummaryRanges = function () {
  this.intervals = [];
};

/** 
 * @param {number} value
 * @return {void}
 */
SummaryRanges.prototype.addNum = function (value) {
  const list = this.intervals;
  let lo = 0, hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid][0] <= value) lo = mid + 1; else hi = mid;
  }
  const prev = list[lo - 1], next = list[lo];
  if (prev && prev[1] >= value) return;
  const joinPrev = prev && prev[1] + 1 === value, joinNext = next && next[0] - 1 === value;
  if (joinPrev && joinNext) {
    prev[1] = next[1];
    list.splice(lo, 1);
  } else if (joinPrev) prev[1] = value;
  else if (joinNext) next[0] = value;
  else list.splice(lo, 0, [value, value]);
};

/**
 * @return {number[][]}
 */
SummaryRanges.prototype.getIntervals = function () {
  return this.intervals.map((interval) => interval.slice());
};
```

### Go

> 源码：[352 Data Stream as Disjoint Intervals.go](./352%20Data%20Stream%20as%20Disjoint%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/data-stream-as-disjoint-intervals/description/

import "sort"

type SummaryRanges struct {
	nums []int
	mp   map[int]int
}

func Constructor() SummaryRanges {
	return SummaryRanges{
		nums: []int{},
		mp:   map[int]int{},
	}
}

func (this *SummaryRanges) AddNum(val int) {
	if _, ok := this.mp[val]; !ok {
		this.mp[val] = 1
		this.nums = append(this.nums, val)
	}
	sort.Ints(this.nums)
}

func (this *SummaryRanges) GetIntervals() [][]int {
	n := len(this.nums)
	var ans [][]int
	if n == 0 {
		return ans
	}
	if n == 1 {
		ans = append(ans, []int{this.nums[0], this.nums[0]})
		return ans
	}
	start, end := this.nums[0], this.nums[0]
	ans = append(ans, []int{start, end})
	index := 0
	for i := 1; i < n; i++ {
		if this.nums[i] == end+1 {
			end = this.nums[i]
			ans[index][1] = end
		} else {
			start, end = this.nums[i], this.nums[i]
			ans = append(ans, []int{start, end})
			index++
		}
	}
	return ans
}
```

### Rust

> 源码：[352 Data Stream as Disjoint Intervals.rs](./352%20Data%20Stream%20as%20Disjoint%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/data-stream-as-disjoint-intervals/description/

use std::cmp::Ordering;
use std::collections::BTreeMap;

pub struct SummaryRanges {
    intervals: BTreeMap<i32, i32>,
}

impl SummaryRanges {
    fn new() -> Self {
        Self {
            intervals: BTreeMap::new(),
        }
    }

    fn add_num(&mut self, val: i32) {
        if let Some((right_from, right_to)) = self
            .intervals
            .range(val + 1..)
            .next()
            .and_then(|(&from, &to)| (from == val + 1).then_some((from, to)))
        {
            if let Some(left_to) = self
                .intervals
                .range_mut(..val)
                .next_back()
                .and_then(|(_, to)| (*to == val - 1).then_some(to))
            {
                *left_to = right_to;
            } else {
                self.intervals.insert(val, right_to);
            }

            self.intervals.remove(&right_from);
        } else if let Some((_, left_to)) = self.intervals.range_mut(..val).next_back() {
            match (*left_to).cmp(&(val - 1)) {
                Ordering::Less => {
                    self.intervals.entry(val).or_insert(val);
                }
                Ordering::Equal => *left_to = val,
                Ordering::Greater => {}
            }
        } else {
            self.intervals.entry(val).or_insert(val);
        }
    }

    fn get_intervals(&self) -> Vec<Vec<i32>> {
        self.intervals.iter().map(|(&from, &to)| vec![from, to]).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Go 题解实现参考自 [halfrost/LeetCode-Go](https://github.com/halfrost/LeetCode-Go)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #352](https://leetcode.cn/problems/data-stream-as-disjoint-intervals/description/) · [LeetCode #352](https://leetcode.com/problems/data-stream-as-disjoint-intervals/description/)。
