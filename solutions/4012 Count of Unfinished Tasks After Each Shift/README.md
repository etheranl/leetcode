# [4012. 统计每个班次结束后的未完成任务数 (Count of Unfinished Tasks After Each Shift)](https://leetcode.cn/problems/count-of-unfinished-tasks-after-each-shift/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-unfinished-tasks-after-each-shift/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/description/) | 源码：[JavaScript](./4012%20Count%20of%20Unfinished%20Tasks%20After%20Each%20Shift.js) · [Go](./4012%20Count%20of%20Unfinished%20Tasks%20After%20Each%20Shift.go) · [Rust](./4012%20Count%20of%20Unfinished%20Tasks%20After%20Each%20Shift.rs)

## 题目描述

<p>给你两个整数数组 <code>tasks</code> 和 <code>shifts</code>。</p>

<ul>
	<li><code>tasks[i]</code> 表示完成第 <code>i<sup>th</sup></code> 个任务所需的时间。</li>
	<li><code>shifts[j]</code> 表示第 <code>j<sup>th</sup></code> 个班次可用的时间。</li>
</ul>

<p>任务&nbsp;<strong>必须&nbsp;</strong>按照从左到右的顺序处理。</p>

<ul>
	<li><strong>延续处理：</strong>如果一个任务在当前班次内没有完成，则下一班次会从该任务的<strong>&nbsp;相同进度位置&nbsp;</strong>继续处理。</li>
	<li><strong>重新开始：</strong>如果一个班次内完成了所有任务，则该班次会结束<strong>&nbsp;</strong>。该班次剩余的时间会被<strong>&nbsp;丢弃</strong>，下一班次会重新从第 0 个任务开始。</li>
</ul>

<p>如果一个任务尚未被完全完成，则认为该任务是&nbsp;<strong>未完成&nbsp;</strong>的。这包括当前正在执行中的任务。</p>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[j]</code> 表示第 <code>j<sup>th</sup></code> 个班次结束后剩余的&nbsp;<strong>未完成</strong> 任务数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">tasks = [1,4,4], shifts = [9,1,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,2,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>班次 0：所有任务需要 <code>1 + 4 + 4 = 9</code> 单位时间，因此全部完成。未完成任务数量为 0。</li>
	<li>班次 1：重新从任务 0 开始处理。该班次有 1 单位时间，因此任务 0 完成。未完成任务数量为 2。</li>
	<li>班次 2：从任务 1 的当前位置继续处理。该班次有 4 单位时间，因此任务 1 完成。未完成任务数量为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">tasks = [2,3,4], shifts = [20,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,2,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>班次 0：所有任务需要 <code>2 + 3 + 4 = 9</code> 单位时间，因此全部完成。剩余时间被忽略。未完成任务数量为 0。</li>
	<li>班次 1：重新从任务 0 开始处理。该班次有 4 单位时间，因此任务 0 完成，任务 1 只完成了一部分。未完成任务数量为 2。</li>
	<li>班次 2：从任务 1 的当前位置继续处理。剩余所需时间为 <code>1 + 4 = 5</code>，因此所有任务完成。未完成任务数量为 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">tasks = [4,2], shifts = [3,6,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,0,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>班次 0：该班次有 3 单位时间，因此任务 0 被部分完成，剩余 1 单位工作量。未完成任务数量为 2。</li>
	<li>班次 1：继续处理任务 0。剩余所需时间为 <code>1 + 2 = 3</code>，因此所有任务完成。未完成任务数量为 0。</li>
	<li>班次 2：重新从任务 0 开始处理。该班次有 1 单位时间，因此任务 0 被部分完成。未完成任务数量为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tasks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= shifts.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= tasks[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= shifts[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 二分查找

> **思考**
>
> 班次依次消耗循环任务队列。若每个班次都从当前任务线性向后模拟， $n$ 与 $m$ 相乘可能偏大。
>
> 任务耗时的前缀和单调，剩余工时还能再完成到哪一项可以二分定位。先用前缀和回答「从某任务之后再做若干完整任务」的耗时，再按班次更新当前下标与已做完的部分工时。
>
> 当剩余时间足够清空整段队列时，指针回到队首，该班次结束时未完成数为 $0$。

我们先预处理出任务时间的前缀和数组 $s$，其中 $s[i]$ 表示前 $i$ 个任务所需的总时间。

然后用变量 $i$ 记录当前正在处理的任务下标，用变量 $\textit{cur}$ 记录该任务已经处理的时间，依次模拟每个班次：

- 如果当前班次的时间 $\textit{shifts}[j]$ 小于完成当前任务所需的时间 $\textit{tasks}[i] - \textit{cur}$，说明这个班次只能推进当前任务的一部分，更新 $\textit{cur} \gets \textit{cur} + \textit{shifts}[j]$，未完成任务数为 $m - i$；
- 否则，当前任务会被完成，剩余时间为 $t = \textit{shifts}[j] - (\textit{tasks}[i] - \textit{cur})$。如果 $t \ge s[m] - s[i + 1]$，说明所有任务都能被完成，下一班次重新从任务 $0$ 开始，即 $i \gets 0$， $\textit{cur} \gets 0$，未完成任务数为 $0$；否则，我们在区间 $[i + 1, m]$ 中二分查找最大的下标 $l$，使得 $s[l] - s[i + 1] \le t$，即班次结束时正在处理任务 $l$，且该任务已处理的时间为 $\textit{cur} = t - (s[l] - s[i + 1])$，未完成任务数为 $m - l$。

时间复杂度 $O((m + n) \log m)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是数组 $\textit{tasks}$ 和 $\textit{shifts}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Search

> **Thinking**
>
> Shifts consume a cyclic task queue. Simulating each shift by walking tasks one by one would multiply $n$ by $m$.
>
> Prefix sums of task times are monotone, so the farthest task a leftover budget can finish can be found by binary search. Those prefix sums answer “how much time is needed to finish several whole tasks after the current one,” and each shift then updates the index and the partial time already spent on the current task.
>
> If the leftover time clears the rest of the queue, the pointer returns to the front and that shift ends with zero unfinished tasks.

We first precompute the prefix sum array $s$ of task times, where $s[i]$ represents the total time required for the first $i$ tasks.

Then we use a variable $i$ to record the index of the task currently being processed, and a variable $\textit{cur}$ to record how much time has already been spent on that task. We simulate each shift in order:

- If the current shift time $\textit{shifts}[j]$ is less than the time needed to finish the current task $\textit{tasks}[i] - \textit{cur}$, the shift can only make partial progress on the current task. We update $\textit{cur} \gets \textit{cur} + \textit{shifts}[j]$, and the number of unfinished tasks is $m - i$;
- Otherwise, the current task is finished, and the remaining time is $t = \textit{shifts}[j] - (\textit{tasks}[i] - \textit{cur})$. If $t \ge s[m] - s[i + 1]$, all tasks can be completed, so the next shift restarts from task $0$, i.e., $i \gets 0$, $\textit{cur} \gets 0$, and the number of unfinished tasks is $0$. Otherwise, we binary search in the range $[i + 1, m]$ for the largest index $l$ such that $s[l] - s[i + 1] \le t$, meaning the shift ends while processing task $l$ with $\textit{cur} = t - (s[l] - s[i + 1])$ time already spent on it, and the number of unfinished tasks is $m - l$.

The time complexity is $O((m + n) \log m)$, and the space complexity is $O(m)$, where $m$ and $n$ are the lengths of the arrays $\textit{tasks}$ and $\textit{shifts}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入任务时长 tasks 与班次 shifts"]) --> A["预处理任务耗时前缀和数组 s"]
    A --> B["维护当前任务指针 i 与已耗工时 cur"]
    B --> C["读取下一班次工时并判能否清空剩余任务"]
    C -->|"可清空"| D["指针归零到队首, 未完成数记为 0"]
    C -->|"不可清空"| E["在前缀和 s 上二分定位能完成的最远任务"]
    D --> F{"还有未处理班次?"}
    E --> F
    F -->|"是"| C
    F -->|"否"| Z(["返回各班次结束后未完成数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4012 Count of Unfinished Tasks After Each Shift.js](./4012%20Count%20of%20Unfinished%20Tasks%20After%20Each%20Shift.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/description/
 */

/**
 * @param {number[]} tasks
 * @param {number[]} shifts
 * @return {number[]}
 */
function countTasks(tasks, shifts) {
    const m = tasks.length;
    const n = shifts.length;
    const s = new Array(m + 1).fill(0);
    for(let i = 0; i < m; i++){
        s[i + 1] = s[i] + tasks[i];
    }
    const ans = new Array(n).fill(0);
    let i = 0;
    let cur = 0;
    for(let j = 0; j < n; j++){
        if (shifts[j] < tasks[i] - cur) {
            cur += shifts[j];
            ans[j] = m - i;
        } else {
            const t = shifts[j] - (tasks[i] - cur);
            if (t >= s[m] - s[i + 1]) {
                i = 0;
                cur = 0;
            } else {
                let l = i + 1;
                let r = m;
                while(l < r){
                    const mid = l + r >> 1;
                    if (t < s[mid + 1] - s[i + 1]) {
                        r = mid;
                    } else {
                        l = mid + 1;
                    }
                }
                cur = t - (s[l] - s[i + 1]);
                i = l;
                ans[j] = m - i;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[4012 Count of Unfinished Tasks After Each Shift.go](./4012%20Count%20of%20Unfinished%20Tasks%20After%20Each%20Shift.go)

```go
// @desc see:https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/description/

func countTasks(tasks []int, shifts []int) []int {
	m := len(tasks)
	n := len(shifts)

	s := make([]int64, m+1)
	for i := 0; i < m; i++ {
		s[i+1] = s[i] + int64(tasks[i])
	}

	ans := make([]int, n)

	i := 0
	var cur int64 = 0

	for j := 0; j < n; j++ {
		if int64(shifts[j]) < int64(tasks[i])-cur {
			cur += int64(shifts[j])
			ans[j] = m - i
		} else {
			t := int64(shifts[j]) - (int64(tasks[i]) - cur)

			if t >= s[m]-s[i+1] {
				i = 0
				cur = 0
			} else {
				l, r := i+1, m

				for l < r {
					mid := (l + r) >> 1
					if t < s[mid+1]-s[i+1] {
						r = mid
					} else {
						l = mid + 1
					}
				}

				cur = t - (s[l] - s[i+1])
				i = l
				ans[j] = m - i
			}
		}
	}

	return ans
}
```

### Rust

> 源码：[4012 Count of Unfinished Tasks After Each Shift.rs](./4012%20Count%20of%20Unfinished%20Tasks%20After%20Each%20Shift.rs)

```rust
// @desc see:https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/description/

impl Solution {
    pub fn count_tasks(tasks: Vec<i32>, shifts: Vec<i32>) -> Vec<i32> {
        let m = tasks.len();
        let n = shifts.len();

        let mut s = vec![0i64; m + 1];
        for i in 0..m {
            s[i + 1] = s[i] + tasks[i] as i64;
        }

        let mut ans = vec![0i32; n];

        let mut i = 0usize;
        let mut cur = 0i64;

        for j in 0..n {
            if (shifts[j] as i64) < tasks[i] as i64 - cur {
                cur += shifts[j] as i64;
                ans[j] = (m - i) as i32;
            } else {
                let t = shifts[j] as i64 - (tasks[i] as i64 - cur);

                if t >= s[m] - s[i + 1] {
                    i = 0;
                    cur = 0;
                } else {
                    let mut l = i + 1;
                    let mut r = m;

                    while l < r {
                        let mid = (l + r) >> 1;
                        if t < s[mid + 1] - s[i + 1] {
                            r = mid;
                        } else {
                            l = mid + 1;
                        }
                    }

                    cur = t - (s[l] - s[i + 1]);
                    i = l;
                    ans[j] = (m - i) as i32;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4012](https://leetcode.cn/problems/count-of-unfinished-tasks-after-each-shift/description/) · [LeetCode #4012](https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/description/)。
