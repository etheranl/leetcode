# [2512. 奖励最顶尖的 K 名学生 (Reward Top K Students)](https://leetcode.cn/problems/reward-top-k-students/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/reward-top-k-students/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reward-top-k-students/description/) | 源码：[JavaScript](./2512%20Reward%20Top%20K%20Students.js) · [Go](./2512%20Reward%20Top%20K%20Students.go) · [Rust](./2512%20Reward%20Top%20K%20Students.rs)

## 题目描述

<p>给你两个字符串数组&nbsp;<code>positive_feedback</code> 和&nbsp;<code>negative_feedback</code>&nbsp;，分别包含表示正面的和负面的词汇。<strong>不会</strong>&nbsp;有单词同时是正面的和负面的。</p>

<p>一开始，每位学生分数为&nbsp;<code>0</code>&nbsp;。每个正面的单词会给学生的分数 <strong>加&nbsp;</strong><code>3</code>&nbsp;分，每个负面的词会给学生的分数 <strong>减&nbsp;</strong>&nbsp;<code>1</code>&nbsp;分。</p>

<p>给你&nbsp;<code>n</code>&nbsp;个学生的评语，用一个下标从 <strong>0</strong>&nbsp;开始的字符串数组&nbsp;<code>report</code>&nbsp;和一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>student_id</code>&nbsp;表示，其中&nbsp;<code>student_id[i]</code>&nbsp;表示这名学生的 ID ，这名学生的评语是&nbsp;<code>report[i]</code>&nbsp;。每名学生的 ID <strong>互不相同</strong>。</p>

<p>给你一个整数&nbsp;<code>k</code>&nbsp;，请你返回按照得分&nbsp;<strong>从高到低</strong>&nbsp;最顶尖的<em>&nbsp;</em><code>k</code>&nbsp;名学生。如果有多名学生分数相同，ID 越小排名越前。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>positive_feedback = ["smart","brilliant","studious"], negative_feedback = ["not"], report = ["this student is studious","the student is smart"], student_id = [1,2], k = 2
<b>输出：</b>[1,2]
<b>解释：</b>
两名学生都有 1 个正面词汇，都得到 3 分，学生 1 的 ID 更小所以排名更前。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>positive_feedback = ["smart","brilliant","studious"], negative_feedback = ["not"], report = ["this student is not studious","the student is smart"], student_id = [1,2], k = 2
<b>输出：</b>[2,1]
<b>解释：</b>
- ID 为 1 的学生有 1 个正面词汇和 1 个负面词汇，所以得分为 3-1=2 分。
- ID 为 2 的学生有 1 个正面词汇，得分为 3 分。
学生 2 分数更高，所以返回 [2,1] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= positive_feedback.length, negative_feedback.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= positive_feedback[i].length, negative_feedback[j].length &lt;= 100</code></li>
	<li><code>positive_feedback[i]</code> 和&nbsp;<code>negative_feedback[j]</code>&nbsp;都只包含小写英文字母。</li>
	<li><code>positive_feedback</code> 和&nbsp;<code>negative_feedback</code>&nbsp;中不会有相同单词。</li>
	<li><code>n == report.length == student_id.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>report[i]</code>&nbsp;只包含小写英文字母和空格&nbsp;<code>' '</code>&nbsp;。</li>
	<li><code>report[i]</code>&nbsp;中连续单词之间有单个空格隔开。</li>
	<li><code>1 &lt;= report[i].length &lt;= 100</code></li>
	<li><code>1 &lt;= student_id[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>student_id[i]</code>&nbsp;的值 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 每名学生的得分由报告中正面词 $+3$、负面词 $-1$ 累加得到，再按得分降序、编号升序取前 $k$ 名。若每次在词表中线性查找，词表与报告长度乘积在约束下偏大。
>
> 把正、负词放入集合后， $O(1)$ 判断每个单词。将 $(\textit{score},id)$ 收集起来按 $(-\textit{score},id)$ 排序，截取前 $k$ 个编号即可。

我们可以将正面的单词存入哈希表 $ps$ 中，将负面的单词存入哈希表 $ns$ 中。

然后遍历 $\textit{report}$，对于每个学生，我们将其得分存入数组 $\textit{arr}$ 中，数组中的每个元素为一个二元组 $(t, \textit{sid})$，其中 $t$ 表示学生的得分，而 $\textit{sid}$ 表示学生的 ID。

最后我们对数组 $\textit{arr}$ 按照得分从高到低排序，如果得分相同则按照 ID 从小到大排序，然后取出前 $k$ 个学生的 ID 即可。

时间复杂度 $O(n \log n + (|ps| + |ns| + n)|s|)$，空间复杂度 $O((|ps|+|ns|)|s| + n)$。其中 $n$ 为学生数量， $|ps|$ 和 $|ns|$ 分别为正面和负面单词的数量， $|s|$ 为单词的平均长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> A student's score adds $+3$ for each positive word and $-1$ for each negative word in the report; the top $k$ are those with higher score, then smaller id. Linear lookup in the word lists on every token multiplies list size by report length.
>
> Store both word lists in sets so each token is classified in $O(1)$. Collect $(\textit{score},id)$, sort by $(-\textit{score},id)$, and take the first $k$ ids.

We can store the positive words in a hash table $ps$ and the negative words in a hash table $ns$.

Then, we traverse the $\textit{report}$ and for each student, we store their score in an array $\textit{arr}$, where each element is a tuple $(t, \textit{sid})$, where $t$ represents the student's score and $\textit{sid}$ represents the student's ID.

Finally, we sort the array $\textit{arr}$ in descending order by score, and if the scores are the same, we sort by ID in ascending order. Then, we take the IDs of the top $k$ students.

The time complexity is $O(n \log n + (|ps| + |ns| + n)|s|)$, and the space complexity is $O((|ps|+|ns|)|s| + n)$, where $n$ is the number of students, $|ps|$ and $|ns|$ are the number of positive and negative words, respectively, and $|s|$ is the average length of a word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正负词表、report、student_id、k"]) --> A["将正面与负面词表分别存入哈希集合"]
    A --> B["遍历每位学生的报告并按空格分词"]
    B --> C["查集合累计得分（正面 +3、负面 -1）并记录 (score, id)"]
    C --> D["按 score 降序、student_id 升序排序"]
    D --> E["截取前 k 名学生的 id"]
    E --> Z(["返回获奖学生列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2512 Reward Top K Students.js](./2512%20Reward%20Top%20K%20Students.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reward-top-k-students/description/
 */

/**
 * @param {string[]} positive_feedback
 * @param {string[]} negative_feedback
 * @param {string[]} report
 * @param {number[]} student_id
 * @param {number} k
 * @return {number[]}
 */
function topStudents(positive_feedback, negative_feedback, report, student_id, k) {
    const n = student_id.length;
    const map = new Map();
    const ps = new Set(positive_feedback);
    const ns = new Set(negative_feedback);
    for(let i = 0; i < n; i++){
        map.set(student_id[i], report[i].split(' ').reduce((r, s)=>{
            if (ps.has(s)) {
                return r + 3;
            }
            if (ns.has(s)) {
                return r - 1;
            }
            return r;
        }, 0));
    }
    return [
        ...map.entries()
    ].sort((a, b)=>{
        if (a[1] === b[1]) {
            return a[0] - b[0];
        }
        return b[1] - a[1];
    }).map((v)=>v[0]).slice(0, k);
}
```

### Go

> 源码：[2512 Reward Top K Students.go](./2512%20Reward%20Top%20K%20Students.go)

```go
// @desc see:https://leetcode.com/problems/reward-top-k-students/description/

func topStudents(positive_feedback []string, negative_feedback []string, report []string, student_id []int, k int) (ans []int) {
	ps := map[string]bool{}
	ns := map[string]bool{}
	for _, s := range positive_feedback {
		ps[s] = true
	}
	for _, s := range negative_feedback {
		ns[s] = true
	}
	arr := [][2]int{}
	for i, sid := range student_id {
		t := 0
		for _, w := range strings.Split(report[i], " ") {
			if ps[w] {
				t += 3
			} else if ns[w] {
				t -= 1
			}
		}
		arr = append(arr, [2]int{t, sid})
	}
	sort.Slice(arr, func(i, j int) bool { return arr[i][0] > arr[j][0] || (arr[i][0] == arr[j][0] && arr[i][1] < arr[j][1]) })
	for _, v := range arr[:k] {
		ans = append(ans, v[1])
	}
	return
}
```

### Rust

> 源码：[2512 Reward Top K Students.rs](./2512%20Reward%20Top%20K%20Students.rs)

```rust
// @desc see:https://leetcode.com/problems/reward-top-k-students/description/

use std::collections::{HashMap, HashSet};
impl Solution {
    pub fn top_students(
        positive_feedback: Vec<String>,
        negative_feedback: Vec<String>,
        report: Vec<String>,
        student_id: Vec<i32>,
        k: i32,
    ) -> Vec<i32> {
        let n = student_id.len();
        let ps = positive_feedback.iter().collect::<HashSet<&String>>();
        let ns = negative_feedback.iter().collect::<HashSet<&String>>();
        let mut map = HashMap::new();
        for i in 0..n {
            let id = student_id[i];
            let mut count = 0;
            for s in report[i].split(' ') {
                let s = &s.to_string();
                if ps.contains(s) {
                    count += 3;
                } else if ns.contains(s) {
                    count -= 1;
                }
            }
            map.insert(id, count);
        }
        let mut t = map.into_iter().collect::<Vec<(i32, i32)>>();
        t.sort_by(|a, b| {
            if a.1 == b.1 {
                return a.0.cmp(&b.0);
            }
            b.1.cmp(&a.1)
        });
        t.iter().map(|v| v.0).collect::<Vec<i32>>()[0..k as usize].to_vec()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2512](https://leetcode.cn/problems/reward-top-k-students/description/) · [LeetCode #2512](https://leetcode.com/problems/reward-top-k-students/description/)。
