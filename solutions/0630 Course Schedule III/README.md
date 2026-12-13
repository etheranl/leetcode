# [630. 课程表 III (Course Schedule III)](https://leetcode.cn/problems/course-schedule-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/course-schedule-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/course-schedule-iii/description/) | 源码：[JavaScript](./630%20Course%20Schedule%20III.js) · [Go](./630%20Course%20Schedule%20III.go) · [Rust](./630%20Course%20Schedule%20III.rs)

## 题目描述

<p>这里有 <code>n</code> 门不同的在线课程，按从 <code>1</code> 到 <code>n</code>&nbsp;编号。给你一个数组 <code>courses</code> ，其中 <code>courses[i] = [duration<sub>i</sub>, lastDay<sub>i</sub>]</code> 表示第 <code>i</code> 门课将会 <strong>持续</strong> 上 <code>duration<sub>i</sub></code> 天课，并且必须在不晚于 <code>lastDay<sub>i</sub></code> 的时候完成。</p>

<p>你的学期从第 <code>1</code> 天开始。且不能同时修读两门及两门以上的课程。</p>

<p>返回你最多可以修读的课程数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>courses = [[100, 200], [200, 1300], [1000, 1250], [2000, 3200]]
<strong>输出：</strong>3
<strong>解释：</strong>
这里一共有 4 门课程，但是你最多可以修 3 门：
首先，修第 1 门课，耗费 100 天，在第 100 天完成，在第 101 天开始下门课。
第二，修第 3 门课，耗费 1000 天，在第 1100 天完成，在第 1101 天开始下门课程。
第三，修第 2 门课，耗时 200 天，在第 1300 天完成。
第 4 门课现在不能修，因为将会在第 3300 天完成它，这已经超出了关闭日期。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>courses = [[1,2]]
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>courses = [[3,2],[4,3]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= courses.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= duration<sub>i</sub>, lastDay<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（大根堆）

> **思考**
>
> 每门课有时长与截止日期，求最多能上几门。按组合搜索在课程数 $n\le 10^4$ 时不可行。
>
> 按截止时间排序后尽量都上；若当前总时长超过截止，就丢掉已选中时长最大的一门（大根堆），为后面更紧的课腾出时间。堆中剩余即最优门数。

我们可以按照课程的结束时间进行升序排序，每次选择结束时间最早的课程进行上课。

如果已选择的课程的总时间 $s$ 超过了当前课程的结束时间 $\textit{last}$，那么我们就将此前选择的课程中耗时最长的课程去掉，直到能够满足当前课程的结束时间为止。这里我们使用一个优先队列（大根堆） $pq$ 来维护当前已经选择的课程的耗时，每次我们都从优先队列中取出耗时最长的课程进行去除。

最后，优先队列中的元素个数即为我们能够选择的课程数目。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是课程数目。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Max-Heap)

> **Thinking**
>
> Each course has a duration and a deadline; searching subsets is impossible for $n\le 10^4$.
>
> Sort by deadline and take every course. If the running time exceeds the deadline, drop the longest taken course (max-heap) to free room for later tighter ones. The heap size is the answer.

We can sort the courses in ascending order by their end time, and each time select the course with the earliest deadline to take.

If the total time $s$ of the selected courses exceeds the end time $\textit{last}$ of the current course, we remove the course with the longest duration from the previously selected courses, until the constraint of the current course's end time is satisfied. Here we use a priority queue (max-heap) $pq$ to maintain the durations of the currently selected courses, and each time we pop the course with the longest duration from the priority queue to remove it.

Finally, the number of elements in the priority queue is the maximum number of courses we can take.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of courses.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入课程数组 courses"]) --> A["按截止时间 last 升序排序课程"]
    A --> B["初始化总耗时 s = 0 与大根堆 pq"]
    B --> C["遍历课程 [duration, last], 入堆并将 s += duration"]
    C --> D{"s 大于 last?"}
    D -->|"是"| E["弹出堆顶最大耗时并从 s 减去"]
    E --> D
    D -->|"否"| C
    C --> Z(["遍历结束返回堆大小 pq.size()"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[630 Course Schedule III.js](./630%20Course%20Schedule%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/course-schedule-iii/description/
 */

/**
 * @param {number[][]} courses
 * @return {number}
 */
function scheduleCourse(courses) {
    courses.sort((a, b)=>a[1] - b[1]);
    const pq = new _PQ((a, b) => b - a);
    let s = 0;
    for (const [duration, last] of courses){
        pq.enqueue(duration);
        s += duration;
        while(s > last){
            s -= pq.dequeue();
        }
    }
    return pq.size();
}

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[630 Course Schedule III.go](./630%20Course%20Schedule%20III.go)

```go
// @desc see:https://leetcode.com/problems/course-schedule-iii/description/

func scheduleCourse(courses [][]int) int {
	sort.Slice(courses, func(i, j int) bool { return courses[i][1] < courses[j][1] })
	pq := &hp{}
	s := 0
	for _, e := range courses {
		duration, last := e[0], e[1]
		s += duration
		pq.push(duration)
		for s > last {
			s -= pq.pop()
		}
	}
	return pq.Len()
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
func (h *hp) push(v int) { heap.Push(h, v) }
func (h *hp) pop() int   { return heap.Pop(h).(int) }
```

### Rust

> 源码：[630 Course Schedule III.rs](./630%20Course%20Schedule%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/course-schedule-iii/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn schedule_course(courses: Vec<Vec<i32>>) -> i32 {
        let mut courses = courses
            .iter()
            .map(|course| {
                let [duration, deadline] = course.as_slice().try_into().unwrap();

                (duration as u16, deadline as u16)
            })
            .collect::<Vec<_>>();

        courses.sort_unstable_by_key(|&(_, deadline)| deadline);

        let mut queue = BinaryHeap::with_capacity(courses.len());
        let mut time = 0;

        for (duration, deadline) in courses {
            let new_time = time + duration;

            if new_time <= deadline {
                time = new_time;
                queue.push(duration);
            } else if let Some(mut top) = queue.peek_mut()
                && *top > duration
            {
                time -= *top - duration;
                *top = duration;
            }
        }

        queue.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #630](https://leetcode.cn/problems/course-schedule-iii/description/) · [LeetCode #630](https://leetcode.com/problems/course-schedule-iii/description/)。
