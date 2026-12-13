# [436. 寻找右区间 (Find Right Interval)](https://leetcode.cn/problems/find-right-interval/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-right-interval/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-right-interval/description/) | 源码：[JavaScript](./436%20Find%20Right%20Interval.js) · [Go](./436%20Find%20Right%20Interval.go) · [Rust](./436%20Find%20Right%20Interval.rs)

## 题目描述

<p>给你一个区间数组 <code>intervals</code> ，其中&nbsp;<code>intervals[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> ，且每个&nbsp;<code>start<sub>i</sub></code> 都 <strong>不同</strong> 。</p>

<p>区间 <code>i</code> 的 <strong>右侧区间</strong>&nbsp;是满足 <code>start<sub>j</sub>&nbsp;&gt;= end<sub>i</sub></code>，且 <code>start<sub>j</sub></code> <strong>最小&nbsp;</strong>的区间 <code>j</code>。注意 <code>i</code> 可能等于 <code>j</code> 。</p>

<p>返回一个由每个区间 <code>i</code>&nbsp;对应的 <strong>右侧区间</strong> 下标组成的数组。如果某个区间 <code>i</code> 不存在对应的 <strong>右侧区间</strong> ，则下标 <code>i</code> 处的值设为 <code>-1</code> 。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,2]]
<strong>输出：</strong>[-1]
<strong>解释：</strong>集合中只有一个区间，所以输出-1。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[3,4],[2,3],[1,2]]
<strong>输出：</strong>[-1,0,1]
<strong>解释：</strong>对于 [3,4] ，没有满足条件的“右侧”区间。
对于 [2,3] ，区间[3,4]具有最小的“右”起点;
对于 [1,2] ，区间[2,3]具有最小的“右”起点。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>intervals = [[1,4],[2,3],[3,4]]
<strong>输出：</strong>[-1,2,-1]
<strong>解释：</strong>对于区间 [1,4] 和 [3,4] ，没有满足条件的“右侧”区间。
对于 [2,3] ，区间 [3,4] 有最小的“右”起点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;intervals.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>intervals[i].length == 2</code></li>
	<li><code>-10<sup>6</sup> &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
	<li>每个间隔的起点都 <strong>不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 每个区间要找起点不小于其终点、且起点最小的区间。对每个终点线性扫描是 $O(n^2)$。
>
> 把 $(\textit{start},\textit{index})$ 按起点排序，对每个终点二分第一个 $\textit{start}\ge \textit{end}$。
>
> 排序后起点单调，二分给出「最靠左的合法起点」，下标一并存入以免排序打乱对应关系。

我们可以将区间的起点和下标存入数组 `arr` 中，并按照起点进行排序。然后遍历区间数组，对于每个区间 `[_, ed]`，我们可以使用二分查找找到第一个起点大于等于 `ed` 的区间，即为其右侧区间，如果找到了，我们就将其下标存入答案数组中，否则存入 `-1`。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为区间的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> Each interval wants the leftmost start that is at least its end. A linear scan per end is $O(n^2)$.
>
> Sort $(\textit{start},\textit{index})$ by start and, for every end, binary-search the first start $\ge$ that end.
>
> Sorted starts are monotone, so the first feasible start is the closest one. Storing the original index survives the sort.

We can store the start point and index of each interval into an array `arr`, and sort it by the start point. Then we iterate through the interval array, for each interval `[_, ed]`, we can use binary search to find the first interval whose start point is greater than or equal to `ed`, which is its right-side interval. If found, we store its index into the answer array, otherwise, we store `-1`.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the intervals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间数组 intervals"]) --> A["记录每个区间的 [start, index] 并按 start 升序"]
    A --> B["遍历每个原区间的右端点 end"]
    B --> C["在有序起点数组中二分查找首个 start ≥ end"]
    C --> D{"找到满足条件的起点?"}
    D -->|"是"| E["记录对应的原始下标 index"]
    D -->|"否"| F["记录 -1"]
    E --> B
    F --> B
    B -->|"全部查询完成"| Z(["返回结果下标数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[436 Find Right Interval.js](./436%20Find%20Right%20Interval.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-right-interval/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
var findRightInterval = function (intervals) {
  const starts = intervals.map(([start], i) => [start, i]).sort((a, b) => a[0] - b[0]);
  return intervals.map(([, end]) => {
    let lo = 0, hi = starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid][0] < end) lo = mid + 1; else hi = mid;
    }
    return lo === starts.length ? -1 : starts[lo][1];
  });
};
```

### Go

> 源码：[436 Find Right Interval.go](./436%20Find%20Right%20Interval.go)

```go
// @desc see:https://leetcode.com/problems/find-right-interval/description/

func findRightInterval(intervals [][]int) (ans []int) {
	arr := make([][2]int, len(intervals))
	for i, v := range intervals {
		arr[i] = [2]int{v[0], i}
	}
	sort.Slice(arr, func(i, j int) bool { return arr[i][0] < arr[j][0] })
	for _, e := range intervals {
		j := sort.Search(len(arr), func(i int) bool { return arr[i][0] >= e[1] })
		if j < len(arr) {
			ans = append(ans, arr[j][1])
		} else {
			ans = append(ans, -1)
		}
	}
	return
}
```

### Rust

> 源码：[436 Find Right Interval.rs](./436%20Find%20Right%20Interval.rs)

```rust
// @desc see:https://leetcode.com/problems/find-right-interval/description/

use std::cmp::Reverse;

impl Solution {
    pub fn find_right_interval(intervals: Vec<Vec<i32>>) -> Vec<i32> {
        let n = intervals.len();

        let (mut lefts, mut rights): (Vec<_>, Vec<_>) = (0..)
            .zip(intervals)
            .map(|(i, interval)| {
                let [start, end] = interval.as_slice().try_into().unwrap();

                ((start, i), (end, i))
            })
            .unzip();

        lefts.sort_unstable_by_key(|&(position, _)| Reverse(position));
        rights.sort_unstable_by_key(|&(position, _)| Reverse(position));

        let mut result = vec![0; n];
        let mut prev = -1;
        let mut left_iter = lefts.into_iter();
        let mut right_iter = rights.into_iter();

        let (mut left, mut i) = left_iter.next().unwrap();
        let (mut right, mut j) = right_iter.next().unwrap();

        loop {
            if left < right {
                result[j as usize] = prev;

                if let Some((next_right, next_j)) = right_iter.next() {
                    right = next_right;
                    j = next_j;
                } else {
                    break;
                }
            } else {
                prev = i;

                if let Some((next_left, next_i)) = left_iter.next() {
                    left = next_left;
                    i = next_i;
                } else {
                    break;
                }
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
- 题目来源：[力扣中文 #436](https://leetcode.cn/problems/find-right-interval/description/) · [LeetCode #436](https://leetcode.com/problems/find-right-interval/description/)。
