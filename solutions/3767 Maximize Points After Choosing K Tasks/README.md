# [3767. 选择 K 个任务的最大总分数 (Maximize Points After Choosing K Tasks)](https://leetcode.cn/problems/maximize-points-after-choosing-k-tasks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-points-after-choosing-k-tasks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/description/) | 源码：[JavaScript](./3767%20Maximize%20Points%20After%20Choosing%20K%20Tasks.js) · [Go](./3767%20Maximize%20Points%20After%20Choosing%20K%20Tasks.go) · [Rust](./3767%20Maximize%20Points%20After%20Choosing%20K%20Tasks.rs)

## 题目描述

<p>给你两个整数数组 <code>technique1</code> 和 <code>technique2</code>，长度均为 <code>n</code>，其中 <code>n</code> 代表需要完成的任务数量。</p>

<ul>
	<li>如果第 <code>i</code> 个任务使用技巧 1 完成，你将获得 <code>technique1[i]</code> 分。</li>
	<li>如果使用技巧 2 完成，你将获得 <code>technique2[i]</code> 分。</li>
</ul>

<p>此外给你一个整数 <code>k</code>，表示 <strong>必须</strong> 使用技巧 1 完成的 <strong>最少</strong> 任务数量。</p>

<p>你 <strong>必须</strong> 使用技巧 1 完成 <strong>至少</strong> <code>k</code> 个任务（不需要是前 <code>k</code> 个任务）。</p>

<p>剩余的任务可以使用 <strong>任一</strong> 技巧完成。</p>

<p>返回一个整数，表示你能获得的 <strong>最大总分数</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">technique1 = [5,2,10], technique2 = [10,3,8], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">22</span></p>

<p><strong>解释：</strong></p>

<p>我们必须使用 <code>technique1</code> 完成至少 <code>k = 2</code> 个任务。</p>

<p>选择 <code>technique1[1]</code> 和 <code>technique1[2]</code>（使用技巧 1 完成），以及 <code>technique2[0]</code>（使用技巧 2 完成），可以获得最大分数：<code>2 + 10 + 10 = 22</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">technique1 = [10,20,30], technique2 = [5,15,25], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">60</span></p>

<p><strong>解释：</strong></p>

<p>我们必须使用 <code>technique1</code> 完成至少 <code>k = 2</code> 个任务。</p>

<p>选择所有任务都使用技巧 1 完成，可以获得最大分数：<code>10 + 20 + 30 = 60</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">technique1 = [1,2,3], technique2 = [4,5,6], k = 0</span></p>

<p><strong>输出：</strong><span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p>由于 <code>k = 0</code>，我们不需要选择任何使用 <code>technique1</code> 的任务。</p>

<p>选择所有任务都使用技巧 2 完成，可以获得最大分数：<code>4 + 5 + 6 = 15</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == technique1.length == technique2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= technique1[i], technique2[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 至少 $k$ 个任务必须用技巧 $1$，其余可任选。先全部记到技巧 $2$，再按 $\textit{technique1}-\textit{technique2}$ 从大到小强制换成技巧 $1$ 共 $k$ 个，之后差额仍为正的也换过去。

我们可以先将所有任务都分配给技巧 2，因此初始总分数为 $\sum_{i=0}^{n-1} \textit{technique2}[i]$。

然后，我们计算每个任务如果改为使用技巧 1 完成所能增加的分数，记为 $\textit{diff}[i] = \textit{technique1}[i] - \textit{technique2}[i]$。我们将其按照从大到小排序，得到任务索引的排序数组 $\textit{idx}$。

接下来，我们选择前 $k$ 个任务使用技巧 1 完成，并将它们的分数差值加到总分数中。对于剩余的任务，如果某个任务使用技巧 1 完成能够增加分数（即 $\textit{diff}[i] \geq 0$），我们也将其选择为使用技巧 1 完成。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是任务的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> At least $k$ tasks must use technique $1$; the rest may use either. Assign every task to technique $2$ first, then force the $k$ largest differences $\textit{technique1}-\textit{technique2}$ onto technique $1$, and also switch any remaining nonnegative difference.

We can first assign all tasks to technique 2, so the initial total score is $\sum_{i=0}^{n-1} \textit{technique2}[i]$.

Then, we calculate the score increase for each task if it were completed using technique 1 instead, denoted as $\textit{diff}[i] = \textit{technique1}[i] - \textit{technique2}[i]$. We sort this in descending order to obtain a sorted array of task indices $\textit{idx}$.

Next, we select the first $k$ tasks to be completed using technique 1 and add their score differences to the total score. For the remaining tasks, if a task can increase the score by using technique 1 (i.e., $\textit{diff}[i] \geq 0$), we also choose to complete it using technique 1.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of tasks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 technique1, technique2 与 k"]) --> A["计算各任务差值 diff = t1[i] - t2[i]"]
    A --> B["按 diff 从大到小排序下标数组 idx"]
    B --> C["前 k 个强制用技巧 1，累加 t1[idx[i]]"]
    C --> D["剩余任务若 diff 大于 0 选技巧 1，否则选技巧 2"]
    D --> Z(["返回最大总分数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3767 Maximize Points After Choosing K Tasks.js](./3767%20Maximize%20Points%20After%20Choosing%20K%20Tasks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/description/
 */

/**
 * @param {number[]} technique1
 * @param {number[]} technique2
 * @param {number} k
 * @return {number}
 */
function maxPoints(technique1, technique2, k) {
    const n = technique1.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>technique1[j] - technique2[j] - (technique1[i] - technique2[i]));
    let ans = technique2.reduce((sum, x)=>sum + x, 0);
    for(let i = 0; i < k; i++){
        const index = idx[i];
        ans -= technique2[index];
        ans += technique1[index];
    }
    for(let i = k; i < n; i++){
        const index = idx[i];
        if (technique1[index] >= technique2[index]) {
            ans -= technique2[index];
            ans += technique1[index];
        }
    }
    return ans;
}
```

### Go

> 源码：[3767 Maximize Points After Choosing K Tasks.go](./3767%20Maximize%20Points%20After%20Choosing%20K%20Tasks.go)

```go
// @desc see:https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/description/

func maxPoints(technique1 []int, technique2 []int, k int) int64 {
	n := len(technique1)
	idx := make([]int, n)
	for i := 0; i < n; i++ {
		idx[i] = i
	}

	sort.Slice(idx, func(i, j int) bool {
		return technique1[idx[j]]-technique2[idx[j]] < technique1[idx[i]]-technique2[idx[i]]
	})

	var ans int64
	for _, x := range technique2 {
		ans += int64(x)
	}

	for i := 0; i < k; i++ {
		index := idx[i]
		ans -= int64(technique2[index])
		ans += int64(technique1[index])
	}

	for i := k; i < n; i++ {
		index := idx[i]
		if technique1[index] >= technique2[index] {
			ans -= int64(technique2[index])
			ans += int64(technique1[index])
		}
	}

	return ans
}
```

### Rust

> 源码：[3767 Maximize Points After Choosing K Tasks.rs](./3767%20Maximize%20Points%20After%20Choosing%20K%20Tasks.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/description/

impl Solution {
    pub fn max_points(technique1: Vec<i32>, technique2: Vec<i32>, k: i32) -> i64 {
        let n = technique1.len();
        let mut idx: Vec<usize> = (0..n).collect();
        idx.sort_unstable_by_key(|&i| {
            std::cmp::Reverse(technique1[i] as i64 - technique2[i] as i64)
        });

        let mut ans: i64 = technique2.iter().map(|&x| x as i64).sum();
        let k = k as usize;
        for &i in &idx[..k] {
            ans += technique1[i] as i64 - technique2[i] as i64;
        }
        for &i in &idx[k..] {
            if technique1[i] >= technique2[i] {
                ans += technique1[i] as i64 - technique2[i] as i64;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3767](https://leetcode.cn/problems/maximize-points-after-choosing-k-tasks/description/) · [LeetCode #3767](https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/description/)。
