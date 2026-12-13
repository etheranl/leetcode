# [2589. 完成所有任务的最少时间 (Minimum Time to Complete All Tasks)](https://leetcode.cn/problems/minimum-time-to-complete-all-tasks/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-complete-all-tasks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-complete-all-tasks/description/) | 源码：[JavaScript](./2589%20Minimum%20Time%20to%20Complete%20All%20Tasks.js) · [Go](./2589%20Minimum%20Time%20to%20Complete%20All%20Tasks.go) · [Rust](./2589%20Minimum%20Time%20to%20Complete%20All%20Tasks.rs)

## 题目描述

<p>你有一台电脑，它可以 <strong>同时</strong>&nbsp;运行无数个任务。给你一个二维整数数组&nbsp;<code>tasks</code>&nbsp;，其中&nbsp;<code>tasks[i] = [start<sub>i</sub>, end<sub>i</sub>, duration<sub>i</sub>]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个任务需要在 <strong>闭区间</strong>&nbsp;时间段&nbsp;<code>[start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;内运行&nbsp;<code>duration<sub>i</sub></code>&nbsp;个整数时间点（但不需要连续）。</p>

<p>当电脑需要运行任务时，你可以打开电脑，如果空闲时，你可以将电脑关闭。</p>

<p>请你返回完成所有任务的情况下，电脑最少需要运行多少秒。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>tasks = [[2,3,1],[4,5,1],[1,5,2]]
<b>输出：</b>2
<b>解释：</b>
- 第一个任务在闭区间 [2, 2] 运行。
- 第二个任务在闭区间 [5, 5] 运行。
- 第三个任务在闭区间 [2, 2] 和 [5, 5] 运行。
电脑总共运行 2 个整数时间点。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>tasks = [[1,3,2],[2,5,3],[5,6,2]]
<b>输出：</b>4
<b>解释：</b>
- 第一个任务在闭区间 [2, 3] 运行
- 第二个任务在闭区间 [2, 3] 和 [5, 5] 运行。
- 第三个任务在闭区间 [5, 6] 运行。
电脑总共运行 4 个整数时间点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tasks.length &lt;= 2000</code></li>
	<li><code>tasks[i].length == 3</code></li>
	<li><code>1 &lt;= start<sub>i</sub>, end<sub>i</sub> &lt;= 2000</code></li>
	<li><code>1 &lt;= duration<sub>i</sub> &lt;= end<sub>i</sub> - start<sub>i</sub> + 1 </code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每个任务须在闭区间内占用 $\textit{duration}$ 个整点，电脑同时只跑一个任务，求最少开机时长。时间轴只有 $2000$，但任务组合很多。
>
> 按结束时间排序后，尽量占用区间最右端尚未使用的时刻，这些点更可能被后续更晚结束的任务共享。先扣除区间内已占用的点，再从右往左补足差额。

我们观察发现，题目相当于在每一个区间 $[\textit{start},..,\textit{end}]$ 中，选择 $\textit{duration}$ 个整数时间点，使得总共选择的整数时间点最少。

因此，我们可以先对 $\textit{tasks}$ 按照结束时间 $\textit{end}$ 从小到大排序。然后贪心地进行选择，对于每一个任务，我们从结束时间 $\textit{end}$ 开始，从后往前选择尽可能靠后的点，这样这些点更有可能被后面的任务重复利用。

我们在实现上，可以用一个长度为 $2010$ 的数组 $\textit{vis}$ 记录每个时间点是否被选择过。然后对于每一个任务，我们先统计 $[\textit{start},..,\textit{end}]$ 区间内已经被选择过的点的个数 $\textit{cnt}$，然后从后往前选择 $\textit{duration} - \textit{cnt}$ 个点，同时记录选择的点的个数 $\textit{ans}$ 以及更新 $\textit{vis}$ 数组。

最后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n + nm)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别为 $\textit{tasks}$ 的长度和 $\textit{vis}$ 数组的长度。本题中 $m = 2010$。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Each task needs $\textit{duration}$ integer times inside its closed interval, and the computer runs one task at a time. The timeline is only $2000$ long, but the assignments are many.
>
> Sort by end time and occupy the rightmost still-free instants, which later tasks are more likely to reuse. Subtract already taken points in the interval, then fill the remainder from the right.

We observe that the problem is equivalent to selecting $\textit{duration}$ integer time points in each interval $[\textit{start},..,\textit{end}]$, so that the total number of selected integer time points is minimized.

Therefore, we can first sort $\textit{tasks}$ in ascending order of end time $\textit{end}$. Then we greedily make selections. For each task, we start from the end time $\textit{end}$ and choose the points as late as possible from back to front. This way, these points are more likely to be reused by later tasks.

In our implementation, we can use an array $\textit{vis}$ of length $2010$ to record whether each time point has been selected. Then for each task, we first count the number of points $\textit{cnt}$ that have been selected in the interval $[\textit{start},..,\textit{end}]$, and then select $\textit{duration} - \textit{cnt}$ points from back to front, while recording the number of selected points $\textit{ans}$ and updating the $\textit{vis}$ array.

Finally, we return $\textit{ans}$.

The time complexity is $O(n \log n + nm)$, and the space complexity is $O(m)$, where $n$ and $m$ are the lengths of $\textit{tasks}$ and $\textit{vis}$ array, respectively. In this problem, $m = 2010$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务区间列表 tasks [start, end, duration]"]) --> A["按任务结束时间 end 升序排序"]
    A --> B["遍历每个任务，统计 [start, end] 内已开机时刻"]
    B --> C["从所需 duration 扣除已覆盖的运行时间"]
    C --> D{"剩余需开机时长大于 0?"}
    D -->|"是"| E["从 end 向 start 倒序寻找空闲时刻并开机标记"]
    E --> F["总开机时长 ans 加 1，剩余需求减 1"]
    F --> D
    D -->|"否"| B
    B --> Z(["所有任务完成后返回最少开机时长 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2589 Minimum Time to Complete All Tasks.js](./2589%20Minimum%20Time%20to%20Complete%20All%20Tasks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-complete-all-tasks/description/
 */

/**
 * @param {number[][]} tasks
 * @return {number}
 */
function findMinimumTime(tasks) {
    tasks.sort((a, b)=>a[1] - b[1]);
    const vis = Array(2010).fill(0);
    let ans = 0;
    for (let [start, end, duration] of tasks){
        for(let i = start; i <= end; ++i){
            duration -= vis[i];
        }
        for(let i = end; i >= start && duration > 0; --i){
            if (vis[i] === 0) {
                --duration;
                ans += vis[i] = 1;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2589 Minimum Time to Complete All Tasks.go](./2589%20Minimum%20Time%20to%20Complete%20All%20Tasks.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-complete-all-tasks/description/

func findMinimumTime(tasks [][]int) (ans int) {
	sort.Slice(tasks, func(i, j int) bool { return tasks[i][1] < tasks[j][1] })
	vis := [2010]int{}
	for _, task := range tasks {
		start, end, duration := task[0], task[1], task[2]
		for _, x := range vis[start : end+1] {
			duration -= x
		}
		for i := end; i >= start && duration > 0; i-- {
			if vis[i] == 0 {
				vis[i] = 1
				duration--
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[2589 Minimum Time to Complete All Tasks.rs](./2589%20Minimum%20Time%20to%20Complete%20All%20Tasks.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-complete-all-tasks/description/

impl Solution {
    pub fn find_minimum_time(tasks: Vec<Vec<i32>>) -> i32 {
        let mut tasks = tasks;
        tasks.sort_by(|a, b| a[1].cmp(&b[1]));
        let mut vis = vec![0; 2010];
        let mut ans = 0;

        for task in tasks {
            let start = task[0] as usize;
            let end = task[1] as usize;
            let mut duration = task[2] - vis[start..=end].iter().sum::<i32>();
            let mut i = end;

            while i >= start && duration > 0 {
                if vis[i] == 0 {
                    duration -= 1;
                    vis[i] = 1;
                    ans += 1;
                }
                i -= 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2589](https://leetcode.cn/problems/minimum-time-to-complete-all-tasks/description/) · [LeetCode #2589](https://leetcode.com/problems/minimum-time-to-complete-all-tasks/description/)。
