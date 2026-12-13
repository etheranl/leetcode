# [2358. 分组的最大数量 (Maximum Number of Groups Entering a Competition)](https://leetcode.cn/problems/maximum-number-of-groups-entering-a-competition/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-groups-entering-a-competition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/description/) | 源码：[JavaScript](./2358%20Maximum%20Number%20of%20Groups%20Entering%20a%20Competition.js) · [Go](./2358%20Maximum%20Number%20of%20Groups%20Entering%20a%20Competition.go) · [Rust](./2358%20Maximum%20Number%20of%20Groups%20Entering%20a%20Competition.rs)

## 题目描述

<p>给你一个正整数数组 <code>grades</code> ，表示大学中一些学生的成绩。你打算将 <strong>所有</strong> 学生分为一些 <strong>有序</strong> 的非空分组，其中分组间的顺序满足以下全部条件：</p>

<ul>
	<li>第 <code>i</code> 个分组中的学生总成绩 <strong>小于</strong> 第 <code>(i + 1)</code> 个分组中的学生总成绩，对所有组均成立（除了最后一组）。</li>
	<li>第 <code>i</code> 个分组中的学生总数 <strong>小于</strong> 第 <code>(i + 1)</code> 个分组中的学生总数，对所有组均成立（除了最后一组）。</li>
</ul>

<p>返回可以形成的 <strong>最大</strong> 组数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>grades = [10,6,12,7,3,5]
<strong>输出：</strong>3
<strong>解释：</strong>下面是形成 3 个分组的一种可行方法：
- 第 1 个分组的学生成绩为 grades = [12] ，总成绩：12 ，学生数：1
- 第 2 个分组的学生成绩为 grades = [6,7] ，总成绩：6 + 7 = 13 ，学生数：2
- 第 3 个分组的学生成绩为 grades = [10,3,5] ，总成绩：10 + 3 + 5 = 18 ，学生数：3 
可以证明无法形成超过 3 个分组。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>grades = [8,8]
<strong>输出：</strong>1
<strong>解释：</strong>只能形成 1 个分组，因为如果要形成 2 个分组的话，会导致每个分组中的学生数目相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grades.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grades[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 二分查找

> **思考**
>
> 组的人数须严格递增，分数和也须严格递增。 $n \le 10^5$，不能搜索分组。将成绩排序后依次分配 $1,2,\ldots,k$ 人，分数和自动递增。
>
> 人数约束成为 $\frac{k(k+1)}{2}\le n$。对 $k$ 二分（实现上对 $x^2+x$ 相对 $2n$ 做 $\textit{bisect}$）得到最大可行组数。

我们观察题目中的条件，第 $i$ 组的学生人数要小于第 $i+1$ 组的学生人数，且第 $i$ 组的学生总成绩要小于第 $i+1$ 组的学生总成绩，我们只需要将学生按照成绩从小到大排序，然后每一组依次分配 $1$, $2$, ..., $k$ 个学生即可。如果最后一组的学生人数不足 $k$ 个，那么我们可以将这些学生分配到前面的最后一组中。

因此，我们要找到最大的 $k$，使得 $\frac{(1 + k) \times k}{2} \leq n$，其中 $n$ 为学生的总人数。我们可以使用二分查找来求解。

我们定义二分查找的左边界为 $l = 1$，右边界为 $r = n$，每一次二分查找的中点为 $\textit{mid} = \lfloor \frac{l + r + 1}{2} \rfloor$，如果 $(1 + \textit{mid}) \times \textit{mid} \gt 2 \times n$，则说明 $\textit{mid}$ 太大，我们需要将右边界缩小至 $\textit{mid} - 1$，否则我们需要将左边界增大至 $\textit{mid}$。

最后，我们将 $l$ 作为答案返回即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为学生的总人数。

## Solution Explanation (English)

### Solution 1: Greedy + Binary Search

> **Thinking**
>
> Group sizes and score sums must both strictly increase. $n \le 10^5$ rules out searching partitions. After sorting grades, sizes $1,2,\ldots,k$ automatically increase the sums.
>
> Only $\frac{k(k+1)}{2}\le n$ remains. Binary-search $k$ (via $\textit{bisect}$ on $x^2+x$ versus $2n$) for the largest feasible count.

Observing the conditions in the problem, the number of students in the $i$-th group must be less than that in the $(i+1)$-th group, and the total score of students in the $i$-th group must be less than that in the $(i+1)$-th group. We only need to sort the students by their scores in ascending order, and then assign $1$, $2$, ..., $k$ students to each group in order. If the last group does not have enough students for $k$, we can distribute these students to the previous last group.

Therefore, we need to find the largest $k$ such that $\frac{(1 + k) \times k}{2} \leq n$, where $n$ is the total number of students. We can use binary search to solve this.

We define the left boundary of binary search as $l = 1$ and the right boundary as $r = n$. Each time, the midpoint is $\textit{mid} = \lfloor \frac{l + r + 1}{2} \rfloor$. If $(1 + \textit{mid}) \times \textit{mid} \gt 2 \times n$, it means $\textit{mid}$ is too large, so we shrink the right boundary to $\textit{mid} - 1$; otherwise, we increase the left boundary to $\textit{mid}$.

Finally, we return $l$ as the answer.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the total number of students.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 grades, 取长度 n"]) --> A["排序后按 1..k 人分组即可自动满足分数递增"]
    A --> B["初始化二分区间 l = 1, r = n"]
    B --> C{"l 小于 r?"}
    C -->|"是"| D["取上中点 mid, 判断 mid*(mid+1) 是否大于 2n"]
    D -->|"大于 2n"| E["收缩右界 r = mid - 1"]
    D -->|"≤ 2n"| F["提升左界 l = mid"]
    E --> C
    F --> C
    C -->|"否"| Z(["返回最大分组数 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2358 Maximum Number of Groups Entering a Competition.js](./2358%20Maximum%20Number%20of%20Groups%20Entering%20a%20Competition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/description/
 */

/**
 * @param {number[]} grades
 * @return {number}
 */
function maximumGroups(grades) {
    const n = grades.length;
    let l = 1;
    let r = n;
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (mid * mid + mid > n * 2) {
            r = mid - 1;
        } else {
            l = mid;
        }
    }
    return l;
}
```

### Go

> 源码：[2358 Maximum Number of Groups Entering a Competition.go](./2358%20Maximum%20Number%20of%20Groups%20Entering%20a%20Competition.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/description/

func maximumGroups(grades []int) int {
	n := len(grades)
	return sort.Search(n, func(k int) bool {
		k++
		return k*k+k > n*2
	})
}
```

### Rust

> 源码：[2358 Maximum Number of Groups Entering a Competition.rs](./2358%20Maximum%20Number%20of%20Groups%20Entering%20a%20Competition.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/description/

impl Solution {
    pub fn maximum_groups(grades: Vec<i32>) -> i32 {
        let n = grades.len() as i64;
        let (mut l, mut r) = (0i64, n);
        while l < r {
            let mid = (l + r + 1) / 2;
            if mid * mid + mid > 2 * n {
                r = mid - 1;
            } else {
                l = mid;
            }
        }
        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2358](https://leetcode.cn/problems/maximum-number-of-groups-entering-a-competition/description/) · [LeetCode #2358](https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/description/)。
