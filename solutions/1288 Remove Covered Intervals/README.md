# [1288. 删除被覆盖区间 (Remove Covered Intervals)](https://leetcode.cn/problems/remove-covered-intervals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-covered-intervals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-covered-intervals/description/) | 源码：[JavaScript](./1288%20Remove%20Covered%20Intervals.js) · [Go](./1288%20Remove%20Covered%20Intervals.go) · [Rust](./1288%20Remove%20Covered%20Intervals.rs)

## 题目描述

<p>给你一个区间列表，请你删除列表中被其他区间所覆盖的区间。</p>

<p>只有当&nbsp;<code>c &lt;= a</code>&nbsp;且&nbsp;<code>b &lt;= d</code>&nbsp;时，我们才认为区间&nbsp;<code>[a,b)</code> 被区间&nbsp;<code>[c,d)</code> 覆盖。</p>

<p>在完成所有删除操作后，请你返回列表中剩余区间的数目。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,4],[3,6],[2,8]]
<strong>输出：</strong>2
<strong>解释：</strong>区间 [3,6] 被区间 [2,8] 覆盖，所以它被删除了。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong>​​​​​​</p>

<ul>
	<li><code>1 &lt;= intervals.length &lt;= 1000</code></li>
	<li><code>0 &lt;= intervals[i][0] &lt;&nbsp;intervals[i][1] &lt;= 10^5</code></li>
	<li>对于所有的&nbsp;<code>i != j</code>：<code>intervals[i] != intervals[j]</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 判断区间是否被另一个完全覆盖。按左端升序、左端相同时右端降序排序后，靠前的区间不可能被后面更窄的区间盖住。只需维护已见最大右端：当前右端更大则不被覆盖。排序把二维包含变成一维右端比较。

我们可以按照区间的左端点升序排序，如果左端点相同，则按照右端点降序排序。

排序后，我们可以遍历区间，如果当前区间的右端点大于之前的右端点，说明当前区间不被覆盖，答案加一。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是区间的数量。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> We drop intervals covered by another. Sorting by rising left end and, on ties, falling right end, an earlier interval cannot be covered by a later narrower one. We keep the largest right end seen: a strictly larger current right end is not covered. Sorting reduces 2-D containment to a 1-D right-end test.

We can sort the intervals in ascending order by their left endpoints, and if the left endpoints are the same, sort them in descending order by their right endpoints.

After sorting, we can traverse the intervals. If the right endpoint of the current interval is greater than the previous right endpoint, it means the current interval is not covered, and we increment the answer by one.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间列表 intervals"]) --> A["按左端升序, 左同按右端降序排序"]
    A --> B["初始化最大右端 pre = -∞, 计数 ans = 0"]
    B --> C["遍历区间右端点 cur"]
    C --> D{"cur 大于 pre?"}
    D -->|"是"| E["不被覆盖: ans 加 1 且更新 pre = cur"]
    D -->|"否"| F["被前面区间覆盖, 跳过"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回剩余区间数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1288 Remove Covered Intervals.js](./1288%20Remove%20Covered%20Intervals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-covered-intervals/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number}
 */
var removeCoveredIntervals = function (intervals) {
    intervals.sort((a, b) => (a[0] === b[0] ? b[1] - a[1] : a[0] - b[0]));
    let ans = 0;
    let pre = -Infinity;
    for (const [_, cur] of intervals) {
        if (cur > pre) {
            ++ans;
            pre = cur;
        }
    }
    return ans;
};
```

### Go

> 源码：[1288 Remove Covered Intervals.go](./1288%20Remove%20Covered%20Intervals.go)

```go
// @desc see:https://leetcode.com/problems/remove-covered-intervals/description/

func removeCoveredIntervals(intervals [][]int) (ans int) {
	sort.Slice(intervals, func(i, j int) bool {
		if intervals[i][0] == intervals[j][0] {
			return intervals[i][1] > intervals[j][1]
		}
		return intervals[i][0] < intervals[j][0]
	})
	pre := math.MinInt32
	for _, e := range intervals {
		cur := e[1]
		if cur > pre {
			ans++
			pre = cur
		}
	}
	return
}
```

### Rust

> 源码：[1288 Remove Covered Intervals.rs](./1288%20Remove%20Covered%20Intervals.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-covered-intervals/description/

use std::cmp::Reverse;

impl Solution {
    pub fn remove_covered_intervals(intervals: Vec<Vec<i32>>) -> i32 {
        let mut sorted_intervals = intervals
            .iter()
            .map(|interval| {
                let [left, right] = interval.as_slice().try_into().unwrap();

                (left.cast_unsigned(), right.cast_unsigned())
            })
            .collect::<Vec<_>>();

        drop(intervals);

        sorted_intervals.sort_unstable_by_key(|&(left, right)| (left, Reverse(right)));

        let mut max = 0;
        let mut result = 0;

        for (_, right) in sorted_intervals {
            if right > max {
                max = right;
                result += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1288](https://leetcode.cn/problems/remove-covered-intervals/description/) · [LeetCode #1288](https://leetcode.com/problems/remove-covered-intervals/description/)。
