# [3709. 设计考试分数记录器 (Design Exam Scores Tracker)](https://leetcode.cn/problems/design-exam-scores-tracker/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`二分查找`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/design-exam-scores-tracker/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-exam-scores-tracker/description/) | 源码：[JavaScript](./3709%20Design%20Exam%20Scores%20Tracker.js) · [Go](./3709%20Design%20Exam%20Scores%20Tracker.go) · [Rust](./3709%20Design%20Exam%20Scores%20Tracker.rs)

## 题目描述

<p>Alice 经常参加考试，并希望跟踪她的分数以及计算特定时间段内的总分数。</p>

<p>请实现 <code>ExamTracker</code> 类：</p>

<ul>
	<li><code>ExamTracker()</code>: 初始化 <code>ExamTracker</code> 对象。</li>
	<li><code>void record(int time, int score)</code>: Alice 在时间 <code>time</code> 参加了一次新考试，获得了分数 <code>score</code>。</li>
	<li><code>long long totalScore(int startTime, int endTime)</code>: 返回一个整数，表示 Alice 在 <code>startTime</code> 和 <code>endTime</code>（两者都包含）之间参加的所有考试的&nbsp;<strong>总&nbsp;</strong>分数。如果在指定时间间隔内 Alice 没有参加任何考试，则返回 0。</li>
</ul>

<p>保证函数调用是按时间顺序进行的。即，</p>

<ul>
	<li>对 <code>record()</code> 的调用将按照&nbsp;<strong>严格递增&nbsp;</strong>的 <code>time</code> 进行。</li>
	<li>Alice 永远不会查询需要未来信息的总分数。也就是说，如果最近一次 <code>record()</code> 调用中的 <code>time = t</code>，那么 <code>totalScore()</code> 总是满足&nbsp;<code>startTime &lt;= endTime &lt;= t</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong><br />
<span class="example-io">["ExamTracker", "record", "totalScore", "record", "totalScore", "totalScore", "totalScore", "totalScore"]<br />
[[], [1, 98], [1, 1], [5, 99], [1, 3], [1, 5], [3, 4], [2, 5]]</span></p>

<p><strong>输出:</strong><br />
<span class="example-io">[null, null, 98, null, 98, 197, 0, 99] </span></p>

<p><strong>解释</strong></p>
ExamTracker examTracker = new ExamTracker();<br />
examTracker.record(1, 98); // Alice 在时间 1 参加了一次新考试，获得了 98 分。<br />
examTracker.totalScore(1, 1); // 在时间 1 和时间 1 之间，Alice 参加了 1 次考试，时间为 1，得分为 98。总分是 98。<br />
examTracker.record(5, 99); // Alice 在时间 5 参加了一次新考试，获得了 99 分。<br />
examTracker.totalScore(1, 3); // 在时间 1 和时间 3 之间，Alice 参加了 1 次考试，时间为 1，得分为 98。总分是 98。<br />
examTracker.totalScore(1, 5); // 在时间 1 和时间 5 之间，Alice 参加了 2 次考试，时间分别为 1 和 5，得分分别为 98 和 99。总分是 <code>98 + 99 = 197</code>。<br />
examTracker.totalScore(3, 4); // 在时间 3 和时间 4 之间，Alice 没有参加任何考试。因此，答案是 0。<br />
examTracker.totalScore(2, 5); // 在时间 2 和时间 5 之间，Alice 参加了 1 次考试，时间为 5，得分为 99。总分是 99。</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= time &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= score &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= startTime &lt;= endTime &lt;= t</code>，其中 <code>t</code> 是最近一次调用 <code>record()</code> 时的 <code>time</code> 值。</li>
	<li>对 <code>record()</code> 的调用将以&nbsp;<strong>严格递增&nbsp;</strong>的 <code>time</code> 进行。</li>
	<li>在 <code>ExamTracker()</code> 之后，第一个函数调用总是 <code>record()</code>。</li>
	<li>对 <code>record()</code> 和 <code>totalScore()</code> 的总调用次数最多为 <code>10<sup>5</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 二分查找

> **思考**
>
> `record` 按时间递增插入，`totalScore` 询问一段时间的分数和。时间有序使得区间和等于前缀和之差；左右端点可用二分在时间数组上定位，插入时同步维护前缀和。

我们用一个数组 $\textit{times}$ 来存储每次考试的时间点，另一个数组 $\textit{pre}$ 来存储前缀和，其中 $\textit{pre}[i]$ 表示前 $i$ 次考试的总分数。对于每次调用 $\texttt{record}(\textit{time}, \textit{score})$，我们将 $\textit{time}$ 添加到 $\textit{times}$ 中，并将 $\textit{pre}$ 的最后一个元素加上 $\textit{score}$ 后添加到 $\textit{pre}$ 中。

对于每次调用 $\texttt{totalScore}(\textit{startTime}, \textit{endTime})$，我们使用二分查找在 $\textit{times}$ 中找到第一个大于等于 $\textit{startTime}$ 的位置 $l$ 和第一个大于 $\textit{endTime}$ 的位置 $r$，然后返回 $\textit{pre}[r-1] - \textit{pre}[l-1]$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(n)$。其中 $n$ 是考试次数。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Search

> **Thinking**
>
> `record` inserts in increasing time and `totalScore` asks for a range sum of scores. Ordered times make a range sum a difference of prefix sums; binary search locates the two ends on the time array, which we keep in lockstep with the prefix array.

We use an array $\textit{times}$ to store the time points of each exam, and another array $\textit{pre}$ to store the prefix sums, where $\textit{pre}[i]$ represents the total score of the first $i$ exams. For each call to $\texttt{record}(\textit{time}, \textit{score})$, we add $\textit{time}$ to $\textit{times}$ and add the last element of $\textit{pre}$ plus $\textit{score}$ to $\textit{pre}$.

For each call to $\texttt{totalScore}(\textit{startTime}, \textit{endTime})$, we use binary search to find the first position $l$ in $\textit{times}$ that is greater than or equal to $\textit{startTime}$ and the first position $r$ that is greater than $\textit{endTime}$, then return $\textit{pre}[r-1] - \textit{pre}[l-1]$.

The time complexity is $O(\log n)$, and the space complexity is $O(n)$, where $n$ is the number of exams.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 times=[0], pre=[0]"]) --> A{"调用接口类型?"}
    A -->|"record"| B["追加 time 至 times, pre 追加 pre[-1]+score"]
    A -->|"totalScore"| C["在 times 上二分定位 startTime 与 endTime + 1"]
    C --> D["返回前缀和差值 pre[r] - pre[l]"]
    B --> Z(["完成记录"])
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3709 Design Exam Scores Tracker.js](./3709%20Design%20Exam%20Scores%20Tracker.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-exam-scores-tracker/description/
 */

class ExamTracker {
    times = [
        0
    ];
    pre = [
        0
    ];
    constructor(){}
    record(time, score) {
        this.times.push(time);
        this.pre.push(this.pre.at(-1) + score);
    }
    totalScore(startTime, endTime) {
        const l = _sortedIndex(this.times, startTime) - 1;
        const r = _sortedIndex(this.times, endTime + 1) - 1;
        return this.pre[r] - this.pre[l];
    }
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[3709 Design Exam Scores Tracker.go](./3709%20Design%20Exam%20Scores%20Tracker.go)

```go
// @desc see:https://leetcode.com/problems/design-exam-scores-tracker/description/

type ExamTracker struct {
	times []int
	pre   []int64
}

func Constructor() ExamTracker {
	return ExamTracker{[]int{0}, []int64{int64(0)}}
}

func (this *ExamTracker) Record(time int, score int) {
	this.times = append(this.times, time)
	this.pre = append(this.pre, this.pre[len(this.pre)-1]+int64(score))
}

func (this *ExamTracker) TotalScore(startTime int, endTime int) int64 {
	l := sort.SearchInts(this.times, startTime) - 1
	r := sort.SearchInts(this.times, endTime+1) - 1
	return this.pre[r] - this.pre[l]
}

/**
 * Your ExamTracker object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Record(time,score);
 * param_2 := obj.TotalScore(startTime,endTime);
 */
```

### Rust

> 源码：[3709 Design Exam Scores Tracker.rs](./3709%20Design%20Exam%20Scores%20Tracker.rs)

```rust
// @desc see:https://leetcode.com/problems/design-exam-scores-tracker/description/

struct ExamTracker {
    times: Vec<i32>,
    pre: Vec<i64>,
}

impl ExamTracker {
    fn new() -> Self {
        Self {
            times: vec![0],
            pre: vec![0],
        }
    }

    fn record(&mut self, time: i32, score: i32) {
        self.times.push(time);
        let last = *self.pre.last().unwrap();
        self.pre.push(last + score as i64);
    }

    fn total_score(&self, start_time: i32, end_time: i32) -> i64 {
        let l = self.times.partition_point(|&t| t < start_time).saturating_sub(1);
        let r = self.times.partition_point(|&t| t <= end_time).saturating_sub(1);
        self.pre[r] - self.pre[l]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3709](https://leetcode.cn/problems/design-exam-scores-tracker/description/) · [LeetCode #3709](https://leetcode.com/problems/design-exam-scores-tracker/description/)。
