# [1947. 最大兼容性评分和 (Maximum Compatibility Score Sum)](https://leetcode.cn/problems/maximum-compatibility-score-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`、`匈牙利算法`、`二分图`、`图的匹配`、`最小费用流`、`SSP 算法`、`完美匹配`、`网络流`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-compatibility-score-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-compatibility-score-sum/description/) | 源码：[JavaScript](./1947%20Maximum%20Compatibility%20Score%20Sum.js) · [Go](./1947%20Maximum%20Compatibility%20Score%20Sum.go) · [Rust](./1947%20Maximum%20Compatibility%20Score%20Sum.rs)

## 题目描述

<p>有一份由 <code>n</code> 个问题组成的调查问卷，每个问题的答案要么是 <code>0</code>（no，否），要么是 <code>1</code>（yes，是）。</p>

<p>这份调查问卷被分发给 <code>m</code> 名学生和 <code>m</code> 名导师，学生和导师的编号都是从 <code>0</code> 到 <code>m - 1</code> 。学生的答案用一个二维整数数组 <code>students</code> 表示，其中 <code>students[i]</code> 是一个整数数组，包含第 <code>i</code> 名学生对调查问卷给出的答案（<strong>下标从 0 开始</strong>）。导师的答案用一个二维整数数组 <code>mentors</code> 表示，其中 <code>mentors[j]</code> 是一个整数数组，包含第 <code>j</code> 名导师对调查问卷给出的答案（<strong>下标从 0 开始</strong>）。</p>

<p>每个学生都会被分配给 <strong>一名</strong> 导师，而每位导师也会分配到 <strong>一名</strong> 学生。配对的学生与导师之间的兼容性评分等于学生和导师答案相同的次数。</p>

<ul>
	<li>例如，学生答案为<code>[1, <strong><em>0</em></strong>, <strong><em>1</em></strong>]</code> 而导师答案为 <code>[0, <strong><em>0</em></strong>, <strong><em>1</em></strong>]</code> ，那么他们的兼容性评分为 2 ，因为只有第二个和第三个答案相同。</li>
</ul>

<p>请你找出最优的学生与导师的配对方案，以 <strong>最大程度上</strong> 提高 <strong>兼容性评分和</strong> 。</p>

<p>给你 <code>students</code> 和 <code>mentors</code> ，返回可以得到的<em> </em><strong>最大兼容性评分和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>students = [[1,1,0],[1,0,1],[0,0,1]], mentors = [[1,0,0],[0,0,1],[1,1,0]]
<strong>输出：</strong>8
<strong>解释：</strong>按下述方式分配学生和导师：
- 学生 0 分配给导师 2 ，兼容性评分为 3 。
- 学生 1 分配给导师 0 ，兼容性评分为 2 。
- 学生 2 分配给导师 1 ，兼容性评分为 3 。
最大兼容性评分和为 3 + 2 + 3 = 8 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>students = [[0,0],[0,0],[0,0]], mentors = [[1,1],[1,1],[1,1]]
<strong>输出：</strong>0
<strong>解释：</strong>任意学生与导师配对的兼容性评分都是 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == students.length == mentors.length</code></li>
	<li><code>n == students[i].length == mentors[j].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 8</code></li>
	<li><code>students[i][k]</code> 为 <code>0</code> 或 <code>1</code></li>
	<li><code>mentors[j][k]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 回溯

> **思考**
>
> 学生与导师一一匹配，最大化答案之和。 $m\le 8$，全排列 $8!$ 可接受，不必费用流。
>
> 先算每对学生与导师的相同题数 $g[i][j]$，再回溯分配未使用的导师，记录最大和。
>
> $\textit{vis}$ 避免重复占用，搜完 $m$ 个学生即更新答案。

我们可以先预处理出每个学生 $i$ 和导师 $j$ 之间的兼容性评分 $g[i][j]$，然后使用回溯算法求解。

定义一个函数 $\textit{dfs}(i, s)$，其中 $i$ 表示当前处理到第 $i$ 个学生， $s$ 表示当前的兼容性评分和。

在 $\textit{dfs}(i, s)$ 中，如果 $i \geq m$，表示所有学生都已经分配完毕，此时更新答案为 $\max(\textit{ans}, s)$。否则，我们枚举第 $i$ 个学生可以分配给哪个导师，然后递归处理下一个学生。过程中，我们用一个数组 $\textit{vis}$ 记录哪些导师已经被分配过，以避免重复分配。

我们调用 $\textit{dfs}(0, 0)$ 即可得到最大的兼容性评分和。

时间复杂度 $O(m!)$，空间复杂度 $O(m^2)$。其中 $m$ 为学生和导师的数量。

## Solution Explanation (English)

### Solution 1: Preprocessing + Backtracking

> **Thinking**
>
> Students and mentors form a bijection maximizing the sum of scores. $m\le 8$ so $8!$ permutations are fine.
>
> Precompute the number of equal answers $g[i][j]$, then backtrack over unused mentors and keep the best sum.
>
> A $\textit{vis}$ array prevents double booking; finishing $m$ students updates the answer.

We can first preprocess the compatibility score $g[i][j]$ between each student $i$ and mentor $j$, and then use a backtracking algorithm to solve the problem.

Define a function $\textit{dfs}(i, s)$, where $i$ represents the current student being processed, and $s$ represents the current sum of compatibility scores.

In $\textit{dfs}(i, s)$, if $i \geq m$, it means all students have been assigned, and we update the answer to $\max(\textit{ans}, s)$. Otherwise, we enumerate which mentor the $i$-th student can be assigned to, and then recursively process the next student. During the process, we use an array $\textit{vis}$ to record which mentors have already been assigned to avoid duplicate assignments.

We call $\textit{dfs}(0, 0)$ to get the maximum compatibility score sum.

The time complexity is $O(m!)$, and the space complexity is $O(m^2)$, where $m$ is the number of students and mentors.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 students 与 mentors 问卷"]) --> A["预处理得分矩阵 g[i][j]: 学生 i 与导师 j 相同答案数"]
    A --> B["初始化访问标记 vis[m]=false，启动回溯 dfs(i, sum)"]
    B --> C{"i 等于学生总数 m?"}
    C -->|"是"| D["更新最大兼容性总分 ans = max(ans, sum)"]
    C -->|"否"| E["枚举未访问的导师 j，标记 vis[j]=true 并递归 dfs(i+1, sum+g[i][j])"]
    E --> F["回溯撤销标记 vis[j]=false"]
    D --> Z(["所有分支搜索完毕，返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1947 Maximum Compatibility Score Sum.js](./1947%20Maximum%20Compatibility%20Score%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-compatibility-score-sum/description/
 */

/**
 * @param {number[][]} students
 * @param {number[][]} mentors
 * @return {number}
 */
var maxCompatibilitySum = function (students, mentors) {
    let ans = 0;
    const m = students.length;
    const vis = Array(m).fill(false);
    const g = Array.from({ length: m }, () => Array(m).fill(0));

    for (let i = 0; i < m; ++i) {
        for (let j = 0; j < m; ++j) {
            for (let k = 0; k < students[i].length; ++k) {
                if (students[i][k] === mentors[j][k]) {
                    g[i][j]++;
                }
            }
        }
    }

    const dfs = function (i, s) {
        if (i >= m) {
            ans = Math.max(ans, s);
            return;
        }
        for (let j = 0; j < m; ++j) {
            if (!vis[j]) {
                vis[j] = true;
                dfs(i + 1, s + g[i][j]);
                vis[j] = false;
            }
        }
    };

    dfs(0, 0);
    return ans;
};
```

### Go

> 源码：[1947 Maximum Compatibility Score Sum.go](./1947%20Maximum%20Compatibility%20Score%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/maximum-compatibility-score-sum/description/

func maxCompatibilitySum(students [][]int, mentors [][]int) (ans int) {
	m, n := len(students), len(students[0])
	g := make([][]int, m)
	vis := make([]bool, m)
	for i, x := range students {
		g[i] = make([]int, m)
		for j, y := range mentors {
			for k := 0; k < n; k++ {
				if x[k] == y[k] {
					g[i][j]++
				}
			}
		}
	}
	var dfs func(int, int)
	dfs = func(i, s int) {
		if i == m {
			ans = max(ans, s)
			return
		}
		for j := 0; j < m; j++ {
			if !vis[j] {
				vis[j] = true
				dfs(i+1, s+g[i][j])
				vis[j] = false
			}
		}
	}
	dfs(0, 0)
	return
}
```

### Rust

> 源码：[1947 Maximum Compatibility Score Sum.rs](./1947%20Maximum%20Compatibility%20Score%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-compatibility-score-sum/description/

impl Solution {
    pub fn max_compatibility_sum(students: Vec<Vec<i32>>, mentors: Vec<Vec<i32>>) -> i32 {
        let mut ans = 0;
        let m = students.len();
        let mut vis = vec![false; m];
        let mut g = vec![vec![0; m]; m];

        for i in 0..m {
            for j in 0..m {
                for k in 0..students[i].len() {
                    if students[i][k] == mentors[j][k] {
                        g[i][j] += 1;
                    }
                }
            }
        }

        fn dfs(i: usize, s: i32, m: usize, g: &Vec<Vec<i32>>, vis: &mut Vec<bool>, ans: &mut i32) {
            if i >= m {
                *ans = (*ans).max(s);
                return;
            }
            for j in 0..m {
                if !vis[j] {
                    vis[j] = true;
                    dfs(i + 1, s + g[i][j], m, g, vis, ans);
                    vis[j] = false;
                }
            }
        }

        dfs(0, 0, m, &g, &mut vis, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1947](https://leetcode.cn/problems/maximum-compatibility-score-sum/description/) · [LeetCode #1947](https://leetcode.com/problems/maximum-compatibility-score-sum/description/)。
