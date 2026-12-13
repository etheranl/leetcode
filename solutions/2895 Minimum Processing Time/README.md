# [2895. 最小处理时间 (Minimum Processing Time)](https://leetcode.cn/problems/minimum-processing-time/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-processing-time/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-processing-time/description/) | 源码：[JavaScript](./2895%20Minimum%20Processing%20Time.js) · [Go](./2895%20Minimum%20Processing%20Time.go) · [Rust](./2895%20Minimum%20Processing%20Time.rs)

## 题目描述

<p>你有 <code>n</code> 颗处理器，每颗处理器都有 <code>4</code> 个核心。现有 <code>n * 4</code> 个待执行任务，每个核心只执行 <strong>一次</strong>&nbsp;任务。</p>

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>processorTime</code> ，表示每颗处理器最早空闲时间。另给你一个下标从 <strong>0</strong> 开始的整数数组 <code>tasks</code> ，表示执行每个任务所需的时间。返回所有任务都执行完毕需要的 <strong>最小时间</strong> 。</p>

<p>注意：每个核心独立执行任务。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>processorTime = [8,10], tasks = [2,2,3,1,8,7,4,5]
<strong>输出：</strong>16
<strong>解释：</strong>
最优的方案是将下标为 4, 5, 6, 7 的任务分配给第一颗处理器（最早空闲时间 time = 8），下标为 0, 1, 2, 3 的任务分配给第二颗处理器（最早空闲时间 time = 10）。 
第一颗处理器执行完所有任务需要花费的时间 = max(8 + 8, 8 + 7, 8 + 4, 8 + 5) = 16 。
第二颗处理器执行完所有任务需要花费的时间 = max(10 + 2, 10 + 2, 10 + 3, 10 + 1) = 13 。
因此，可以证明执行完所有任务需要花费的最小时间是 16 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>processorTime = [10,20], tasks = [2,3,1,2,5,8,4,3]
<strong>输出：</strong>23
<strong>解释：</strong>
最优的方案是将下标为 1, 4, 5, 6 的任务分配给第一颗处理器（最早空闲时间 time = 10），下标为 0, 2, 3, 7 的任务分配给第二颗处理器（最早空闲时间 time = 20）。 
第一颗处理器执行完所有任务需要花费的时间 = max(10 + 3, 10 + 5, 10 + 8, 10 + 4) = 18 。 
第二颗处理器执行完所有任务需要花费的时间 = max(20 + 2, 20 + 1, 20 + 2, 20 + 3) = 23 。 
因此，可以证明执行完所有任务需要花费的最小时间是 23 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == processorTime.length &lt;= 25000</code></li>
	<li><code>1 &lt;= tasks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= processorTime[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= tasks[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>tasks.length == 4 * n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每台处理器有四个核心，完成时间取决于空闲时刻与所分配任务中的最长者。将处理器空闲时间升序、任务耗时降序，最早空闲的处理器领取当前最长的四个任务，再取所有完成时间的最大值。

要使得处理完所有任务的时间最小，那么越早处于空闲状态的处理器应该处理耗时最长的 $4$ 个任务。

因此，我们对处理器的空闲时间和任务的耗时分别进行排序，然后依次将耗时最长的 $4$ 个任务分配给空闲时间最早的处理器，计算最大的结束时间即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为任务的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Each processor has four cores; its finish time is its free time plus the longest assigned task. Sort free times ascending and tasks descending, give the four longest remaining tasks to the earliest free processor, and take the maximum finish time.

To minimize the time required to process all tasks, the four tasks with the longest processing time should be assigned to the processors that become idle earliest.

Therefore, we sort the processors by their idle time and sort the tasks by their processing time. Then, we assign the four tasks with the longest processing time to the processor that becomes idle earliest, and calculate the maximum end time.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of tasks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 processorTime 与 tasks"]) --> A["processorTime 升序且 tasks 升序"]
    A --> B["指针 i 指向 tasks 末尾最长任务"]
    B --> C["遍历最早空闲时刻 t"]
    C --> D["更新 ans = max(ans, t + tasks[i])"]
    D --> E["分配 4 个任务并令 i -= 4"]
    E --> F{"处理器遍历完?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回最小总时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2895 Minimum Processing Time.js](./2895%20Minimum%20Processing%20Time.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-processing-time/description/
 */

/**
 * @param {number[]} processorTime
 * @param {number[]} tasks
 * @return {number}
 */
function minProcessingTime(processorTime, tasks) {
    processorTime.sort((a, b)=>a - b);
    tasks.sort((a, b)=>a - b);
    let [ans, i] = [
        0,
        tasks.length - 1
    ];
    for (const t of processorTime){
        ans = Math.max(ans, t + tasks[i]);
        i -= 4;
    }
    return ans;
}
```

### Go

> 源码：[2895 Minimum Processing Time.go](./2895%20Minimum%20Processing%20Time.go)

```go
// @desc see:https://leetcode.com/problems/minimum-processing-time/description/

func minProcessingTime(processorTime []int, tasks []int) (ans int) {
	sort.Ints(processorTime)
	sort.Ints(tasks)
	i := len(tasks) - 1
	for _, t := range processorTime {
		ans = max(ans, t+tasks[i])
		i -= 4
	}
	return
}
```

### Rust

> 源码：[2895 Minimum Processing Time.rs](./2895%20Minimum%20Processing%20Time.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-processing-time/description/

impl Solution {
    pub fn min_processing_time(processor_time: Vec<i32>, tasks: Vec<i32>) -> i32 {
        let mut processor_time = processor_time;
        let mut tasks = tasks;

        processor_time.sort_unstable();
        tasks.sort_unstable();

        processor_time
            .iter()
            .zip(tasks.iter().rev().step_by(4))
            .fold(0, |max, (processor_time, task)| {
                u32::max(max, (processor_time + task).cast_unsigned())
            }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2895](https://leetcode.cn/problems/minimum-processing-time/description/) · [LeetCode #2895](https://leetcode.com/problems/minimum-processing-time/description/)。
