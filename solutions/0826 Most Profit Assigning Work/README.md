# [826. 安排工作以达到最大收益 (Most Profit Assigning Work)](https://leetcode.cn/problems/most-profit-assigning-work/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/most-profit-assigning-work/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-profit-assigning-work/description/) | 源码：[JavaScript](./826%20Most%20Profit%20Assigning%20Work.js) · [Go](./826%20Most%20Profit%20Assigning%20Work.go) · [Rust](./826%20Most%20Profit%20Assigning%20Work.rs)

## 题目描述

<p>你有 <code>n</code>&nbsp;个工作和 <code>m</code> 个工人。给定三个数组：&nbsp;<code>difficulty</code>,&nbsp;<code>profit</code>&nbsp;和&nbsp;<code>worker</code>&nbsp;，其中:</p>

<ul>
	<li><code>difficulty[i]</code>&nbsp;表示第 <code>i</code> 个工作的难度，<code>profit[i]</code> 表示第 <code>i</code> 个工作的收益。</li>
	<li><code>worker[i]</code> 是第 <code>i</code> 个工人的能力，即该工人只能完成难度小于等于 <code>worker[i]</code> 的工作。</li>
</ul>

<p>每个工人&nbsp;<strong>最多</strong> 只能安排 <strong>一个</strong> 工作，但是一个工作可以 <strong>完成多次</strong> 。</p>

<ul>
	<li>举个例子，如果 3 个工人都尝试完成一份报酬为 <code>$1</code> 的同样工作，那么总收益为 <code>$3</code>&nbsp;。如果一个工人不能完成任何工作，他的收益为 <code>$0</code> 。</li>
</ul>

<p>返回 <em>在把工人分配到工作岗位后，我们所能获得的最大利润&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>difficulty = [2,4,6,8,10], profit = [10,20,30,40,50], worker = [4,5,6,7]
<strong>输出: </strong>100 
<strong>解释: </strong>工人被分配的工作难度是 [4,4,6,6] ，分别获得 [20,20,30,30] 的收益。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> difficulty = [85,47,57], profit = [24,66,99], worker = [40,25,25]
<strong>输出:</strong> 0</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == difficulty.length</code></li>
	<li><code>n == profit.length</code></li>
	<li><code>m == worker.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= difficulty[i], profit[i], worker[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 双指针

> **思考**
>
> 每个工人只能做难度不超过其能力的工作，并取其中利润最大者。 $n,m\le 10^4$，对每个工人扫描全部工作偏慢。
>
> 将工人与工作分别按能力、难度排序后双指针推进：能力单调不减，可维护当前可达的最大利润。每个工人 $O(1)$ 取该最大值。

我们可以将工作按照能力升序排列，然后将工作按照难度升序排列。

然后我们遍历工人，对于每个工人，我们找出他能完成的工作中收益最大的那个，然后将这个收益加到答案中。

时间复杂度 $O(n \log n + m \log m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{profit}$ 和 $\textit{worker}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Two Pointers

> **Thinking**
>
> A worker takes the most profitable job whose difficulty is at most their ability. Scanning every job per worker is slow for $n,m\le 10^4$.
>
> Sort workers by ability and jobs by difficulty, then advance a pointer: ability is monotone, so we can maintain the best profit so far. Each worker reads that maximum in $O(1)$.

We can sort the jobs in ascending order of ability, and then sort the jobs in ascending order of difficulty.

Then we traverse the workers. For each worker, we find the job with the maximum profit that he can complete, and then add this profit to the answer.

The time complexity is $O(n \log n + m \log m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the arrays $\textit{profit}$ and $\textit{worker}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 difficulty, profit, worker"]) --> A["工作按难度升序排列，工人按能力升序排列"]
    A --> B["初始化工作指针 j = 0, 当前最高利润 mx = 0"]
    B --> C["依次遍历每个工人能力 w"]
    C --> D{"jobs[j].diff ≤ w?"}
    D -->|"是"| E["更新 mx = max(mx, jobs[j].profit) 并右移 j"]
    D -->|"否"| F["将当前最大利润 mx 累加到 ans"]
    E --> D
    F --> G{"所有工人分配完毕?"}
    G -->|"否"| C
    G -->|"是"| Z(["返回总收益 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[826 Most Profit Assigning Work.js](./826%20Most%20Profit%20Assigning%20Work.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-profit-assigning-work/description/
 */

/**
 * @param {number[]} difficulty
 * @param {number[]} profit
 * @param {number[]} worker
 * @return {number}
 */
function maxProfitAssignment(difficulty, profit, worker) {
    const n = profit.length;
    worker.sort((a, b)=>a - b);
    const jobs = Array.from({
        length: n
    }, (_, i)=>[
            difficulty[i],
            profit[i]
        ]);
    jobs.sort((a, b)=>a[0] - b[0]);
    let [ans, mx, i] = [
        0,
        0,
        0
    ];
    for (const w of worker){
        while(i < n && jobs[i][0] <= w){
            mx = Math.max(mx, jobs[i++][1]);
        }
        ans += mx;
    }
    return ans;
}
```

### Go

> 源码：[826 Most Profit Assigning Work.go](./826%20Most%20Profit%20Assigning%20Work.go)

```go
// @desc see:https://leetcode.com/problems/most-profit-assigning-work/description/

func maxProfitAssignment(difficulty []int, profit []int, worker []int) (ans int) {
	sort.Ints(worker)
	n := len(profit)
	jobs := make([][2]int, n)
	for i, p := range profit {
		jobs[i] = [2]int{difficulty[i], p}
	}
	sort.Slice(jobs, func(i, j int) bool { return jobs[i][0] < jobs[j][0] })
	mx, i := 0, 0
	for _, w := range worker {
		for ; i < n && jobs[i][0] <= w; i++ {
			mx = max(mx, jobs[i][1])
		}
		ans += mx
	}
	return
}
```

### Rust

> 源码：[826 Most Profit Assigning Work.rs](./826%20Most%20Profit%20Assigning%20Work.rs)

```rust
// @desc see:https://leetcode.com/problems/most-profit-assigning-work/description/

impl Solution {
    pub fn max_profit_assignment(difficulty: Vec<i32>, profit: Vec<i32>, worker: Vec<i32>) -> i32 {
        let mut jobs = difficulty.into_iter().zip(profit).collect::<Vec<_>>();

        jobs.sort_unstable_by_key(|&(d, _)| d);

        let mut worker = worker;

        worker.sort_unstable();

        let mut result = 0;
        let mut jobs_iter = jobs.iter().copied();
        let (mut current_difficulty, mut current_profit) = jobs_iter.next().unwrap();
        let mut max_profit = 0;
        let mut remaining_length = worker.len() as i32;

        for ability in worker {
            while current_difficulty <= ability {
                max_profit = max_profit.max(current_profit);

                if let Some((next_difficulty, next_profit)) = jobs_iter.next() {
                    current_difficulty = next_difficulty;
                    current_profit = next_profit;
                } else {
                    return result + max_profit * remaining_length;
                }
            }

            result += max_profit;
            remaining_length -= 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #826](https://leetcode.cn/problems/most-profit-assigning-work/description/) · [LeetCode #826](https://leetcode.com/problems/most-profit-assigning-work/description/)。
