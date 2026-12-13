# [3616. 学生替换人数 (Number of Student Replacements) 🔒](https://leetcode.cn/problems/number-of-student-replacements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-student-replacements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-student-replacements/description/) | 源码：[JavaScript](./3616%20Number%20of%20Student%20Replacements.js) · [Go](./3616%20Number%20of%20Student%20Replacements.go) · [Rust](./3616%20Number%20of%20Student%20Replacements.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>ranks</code>，其中&nbsp;<code>ranks[i]</code>&nbsp;表示第 <code>i</code> 个 <strong>按顺序</strong> 到达的学生排名。数字越低表示排名 <strong>越好</strong>。</p>

<p>最初，默认 <strong>选中</strong> 第一个学生。</p>

<p>当一名排名 <strong>严格</strong> 更好的学生到来时，会发生 <strong>替换</strong>，并 <strong>取代</strong> 当前的选择。</p>

<p>返回替换的总数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>ranks = [4,1,2]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个&nbsp;<code>ranks[0] = 4</code>&nbsp;的学生最初被选中。</li>
	<li>第二个学生&nbsp;<code>ranks[1] = 1</code> 比当前选择更好，因此发生替换。</li>
	<li>第三名学生排名更差，因此没有发生替换。</li>
	<li>因此，替换的人数为 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>ranks = [2,2,3]</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个&nbsp;<code>ranks[0] = 2</code> 的学生最初被选中。</li>
	<li>两个&nbsp;<code>ranks[1] = 2</code> 或&nbsp;<code>ranks[2] = 3</code> 都不如当前选择好。</li>
	<li>因此，替换的人数为 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= ranks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= ranks[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 替换发生当且仅当出现严格更优（更小）的排名。只需维护当前选中的排名 $\textit{cur}$，初值为第一位学生。
>
> 从左到右扫描，若 $x<\textit{cur}$ 则更新 $\textit{cur}$ 并计数加一。 $n\le 10^5$，一次遍历即可，不必记录历史列表。

我们用一个变量 $\textit{cur}$ 来记录当前选中的学生的排名。遍历数组 $\textit{ranks}$，如果遇到一个排名更好的学生（即 $\textit{ranks}[i] < \textit{cur}$），则更新 $\textit{cur}$ 并将答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是学生的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A replacement occurs exactly when a strictly better (smaller) rank appears. Keep the current chosen rank $\textit{cur}$, initialized to the first student.
>
> Scan left to right; if $x<\textit{cur}$, update $\textit{cur}$ and increment the answer. $n\le 10^5$ allows a single pass; the history of ranks is unnecessary.

We use a variable $\textit{cur}$ to record the rank of the currently selected student. We iterate through the array $\textit{ranks}$, and if we encounter a student with a better rank (i.e., $\textit{ranks}[i] < \textit{cur}$), we update $\textit{cur}$ and increment the answer by one.

After the iteration, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of students.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入学生排名数组 ranks"]) --> A["初始化当前选中排名 cur = ranks[0] 与次数 ans = 0"]
    A --> B["从左到右扫描每个排名 x"]
    B --> C{"x 严格小于 cur?"}
    C -->|"是"| D["更新 cur = x 并将 ans 加一"]
    C -->|"否"| E{"是否到达数组末尾?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["返回替换总次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3616 Number of Student Replacements.js](./3616%20Number%20of%20Student%20Replacements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-student-replacements/description/
 */

function totalReplacements(ranks) {
    let [ans, cur] = [
        0,
        ranks[0]
    ];
    for (const x of ranks){
        if (x < cur) {
            cur = x;
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3616 Number of Student Replacements.go](./3616%20Number%20of%20Student%20Replacements.go)

```go
// @desc see:https://leetcode.com/problems/number-of-student-replacements/description/

func totalReplacements(ranks []int) (ans int) {
	cur := ranks[0]
	for _, x := range ranks {
		if x < cur {
			cur = x
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3616 Number of Student Replacements.rs](./3616%20Number%20of%20Student%20Replacements.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-student-replacements/description/

impl Solution {
    pub fn total_replacements(ranks: Vec<i32>) -> i32 {
        let mut cur = ranks[0];
        let mut ans = 0;
        for x in ranks {
            if x < cur {
                cur = x;
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3616](https://leetcode.cn/problems/number-of-student-replacements/description/) · [LeetCode #3616](https://leetcode.com/problems/number-of-student-replacements/description/)。
