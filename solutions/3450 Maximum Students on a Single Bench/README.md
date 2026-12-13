# [3450. 一张长椅上的最多学生 (Maximum Students on a Single Bench) 🔒](https://leetcode.cn/problems/maximum-students-on-a-single-bench/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-students-on-a-single-bench/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-students-on-a-single-bench/description/) | 源码：[JavaScript](./3450%20Maximum%20Students%20on%20a%20Single%20Bench.js) · [Go](./3450%20Maximum%20Students%20on%20a%20Single%20Bench.go) · [Rust](./3450%20Maximum%20Students%20on%20a%20Single%20Bench.rs)

## 题目描述

<p data-pm-slice="1 1 []">给定一个包含学生数据的 2 维数组&nbsp;<code>students</code>，其中&nbsp;<code>students[i] = [student_id, bench_id]</code>&nbsp;表示学生&nbsp;<code>student_id</code>&nbsp;正坐在长椅&nbsp;<code>bench_id</code>&nbsp;上。</p>

<p>返回单个长凳上坐着的不同学生的 <strong>最大</strong> 数量。如果没有学生，返回 0。</p>

<p><strong>注意：</strong>一个学生在输入中可以出现在同一张长椅上多次，但每个长椅上只能计算一次。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>students = [[1,2],[2,2],[3,3],[1,3],[2,3]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>长椅 2&nbsp;上有 2&nbsp;个不同学生：<code>[1, 2]</code>。</li>
	<li>长椅 3&nbsp;上有 3 个不同学生：<code>[1, 2, 3]</code>。</li>
	<li>一张长椅上不同学生的最大数量是 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>students = [[1,1],[2,1],[3,1],[4,2],[5,2]]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>示例：</strong></p>

<ul>
	<li>长椅 1 上有 3 个不同学生：<code>[1, 2, 3]</code>。</li>
	<li>长椅 2 上有 2 个不同学生：<code>[4, 5]</code>。</li>
	<li>一张长椅上不同学生的最大数量是 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>students = [[1,1],[1,1]]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一张长椅上不同学生的最大数量是 1。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>students = []</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于不存在学生，输出为 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= students.length &lt;= 100</code></li>
	<li><code>students[i] = [student_id, bench_id]</code></li>
	<li><code>1 &lt;= student_id &lt;= 100</code></li>
	<li><code>1 &lt;= bench_id &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 同一长椅上同一学生可能出现多次，要的是不同学生数的最大值。数据只有 $100$ 条。
>
> 用集合去重比再排序计数更直接。
>
> 哈希表以椅号为键、学生编号集合为值，取集合大小的最大值；空输入则返回 $0$。

我们用一个哈希表 $d$ 来存储每个长椅上的学生，键为长椅编号，值为一个集合，集合中存储着该长椅上的学生编号。

遍历学生数组 $\textit{students}$，将学生编号和长椅编号存入哈希表 $d$ 中。

最后，我们遍历哈希表 $d$ 的值，取出集合的大小的最大值即为一张长椅上坐着的不同学生的最大数量。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为学生数组 $\textit{students}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A student may appear several times on the same bench; we want the maximum number of distinct students. There are at most $100$ rows.
>
> A set deduplicates more directly than sorting and counting.
>
> A hash map from bench id to a set of student ids, then the maximum set size, or $0$ on empty input.

We use a hash table $d$ to store the students on each bench, where the key is the bench number and the value is a set containing the student IDs on that bench.

Traverse the student array $\textit{students}$ and store the student IDs and bench numbers in the hash table $d$.

Finally, we traverse the values of the hash table $d$ and take the maximum size of the sets, which is the maximum number of different students on a single bench.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the student array $\textit{students}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入学生与长椅二元组列表"]) --> A["初始化哈希表 d 映射 benchId 到学生 Set"]
    A --> B["遍历记录，将 studentId 加入对应长椅 Set 去重"]
    B --> C["遍历哈希表所有 Set，取集合大小最大值"]
    C --> Z(["返回单张长椅最多不同学生数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3450 Maximum Students on a Single Bench.js](./3450%20Maximum%20Students%20on%20a%20Single%20Bench.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-students-on-a-single-bench/description/
 */

function maxStudentsOnBench(students) {
    const d = new Map();
    for (const [studentId, benchId] of students){
        if (!d.has(benchId)) {
            d.set(benchId, new Set());
        }
        d.get(benchId)?.add(studentId);
    }
    let ans = 0;
    for (const s of d.values()){
        ans = Math.max(ans, s.size);
    }
    return ans;
}
```

### Go

> 源码：[3450 Maximum Students on a Single Bench.go](./3450%20Maximum%20Students%20on%20a%20Single%20Bench.go)

```go
// @desc see:https://leetcode.com/problems/maximum-students-on-a-single-bench/description/

func maxStudentsOnBench(students [][]int) (ans int) {
	d := make(map[int]map[int]struct{})
	for _, e := range students {
		studentId, benchId := e[0], e[1]
		if _, exists := d[benchId]; !exists {
			d[benchId] = make(map[int]struct{})
		}
		d[benchId][studentId] = struct{}{}
	}
	for _, s := range d {
		ans = max(ans, len(s))
	}
	return
}
```

### Rust

> 源码：[3450 Maximum Students on a Single Bench.rs](./3450%20Maximum%20Students%20on%20a%20Single%20Bench.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-students-on-a-single-bench/description/

use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn max_students_on_bench(students: Vec<Vec<i32>>) -> i32 {
        let mut d: HashMap<i32, HashSet<i32>> = HashMap::new();
        for e in students {
            let student_id = e[0];
            let bench_id = e[1];
            d.entry(bench_id)
                .or_insert_with(HashSet::new)
                .insert(student_id);
        }
        let mut ans = 0;
        for s in d.values() {
            ans = ans.max(s.len() as i32);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3450](https://leetcode.cn/problems/maximum-students-on-a-single-bench/description/) · [LeetCode #3450](https://leetcode.com/problems/maximum-students-on-a-single-bench/description/)。
