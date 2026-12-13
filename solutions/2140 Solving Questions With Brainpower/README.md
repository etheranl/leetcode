# [2140. 解决智力问题 (Solving Questions With Brainpower)](https://leetcode.cn/problems/solving-questions-with-brainpower/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/solving-questions-with-brainpower/description/) · [LeetCode 英文题面](https://leetcode.com/problems/solving-questions-with-brainpower/description/) | 源码：[JavaScript](./2140%20Solving%20Questions%20With%20Brainpower.js) · [Go](./2140%20Solving%20Questions%20With%20Brainpower.go) · [Rust](./2140%20Solving%20Questions%20With%20Brainpower.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>questions</code>&nbsp;，其中&nbsp;<code>questions[i] = [points<sub>i</sub>, brainpower<sub>i</sub>]</code>&nbsp;。</p>

<p>这个数组表示一场考试里的一系列题目，你需要 <strong>按顺序</strong>&nbsp;（也就是从问题 <code>0</code><strong>&nbsp;</strong>开始依次解决），针对每个问题选择 <strong>解决</strong>&nbsp;或者 <strong>跳过</strong>&nbsp;操作。解决问题 <code>i</code>&nbsp;将让你 <b>获得</b>&nbsp;&nbsp;<code>points<sub>i</sub></code>&nbsp;的分数，但是你将 <strong>无法</strong>&nbsp;解决接下来的&nbsp;<code>brainpower<sub>i</sub></code>&nbsp;个问题（即只能跳过接下来的 <code>brainpower<sub>i</sub></code><sub>&nbsp;</sub>个问题）。如果你跳过问题&nbsp;<code>i</code>&nbsp;，你可以对下一个问题决定使用哪种操作。</p>

<ul>
	<li>比方说，给你&nbsp;<code>questions = [[3, 2], [4, 3], [4, 4], [2, 5]]</code>&nbsp;：
    <ul>
    	<li>如果问题&nbsp;<code>0</code>&nbsp;被解决了， 那么你可以获得&nbsp;<code>3</code>&nbsp;分，但你不能解决问题&nbsp;<code>1</code> 和&nbsp;<code>2</code>&nbsp;。</li>
    	<li>如果你跳过问题&nbsp;<code>0</code>&nbsp;，且解决问题&nbsp;<code>1</code>&nbsp;，你将获得 <code>4</code> 分但是不能解决问题&nbsp;<code>2</code> 和&nbsp;<code>3</code>&nbsp;。</li>
    </ul>
    </li>
</ul>

<p>请你返回这场考试里你能获得的 <strong>最高</strong>&nbsp;分数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>questions = [[3,2],[4,3],[4,4],[2,5]]
<b>输出：</b>5
<b>解释：</b>解决问题 0 和 3 得到最高分。
- 解决问题 0 ：获得 3 分，但接下来 2 个问题都不能解决。
- 不能解决问题 1 和 2
- 解决问题 3 ：获得 2 分
总得分为：3 + 2 = 5 。没有别的办法获得 5 分或者多于 5 分。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>questions = [[1,1],[2,2],[3,3],[4,4],[5,5]]
<b>输出：</b>7
<b>解释：</b>解决问题 1 和 4 得到最高分。
- 跳过问题 0
- 解决问题 1 ：获得 2 分，但接下来 2 个问题都不能解决。
- 不能解决问题 2 和 3
- 解决问题 4 ：获得 5 分
总得分为：2 + 5 = 7 。没有别的办法获得 7 分或者多于 7 分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= questions.length &lt;= 10<sup>5</sup></code></li>
	<li><code>questions[i].length == 2</code></li>
	<li><code>1 &lt;= points<sub>i</sub>, brainpower<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每题可选做或不做，做则跳过随后 $\textit{brainpower}$ 题。子问题重叠，若对每条路径单独展开则为指数级。 $n\le 10^5$，需线性转移。
>
> 从下标 $i$ 出发的最优分只取决于「做第 $i$ 题后跳到 $i+b+1$」与「跳过到 $i+1$」二者之较大者，可用记忆化搜索。
>
> $\textit{dfs}(i)$ 返回该最优值，答案为 $\textit{dfs}(0)$。

我们设计一个函数 $\textit{dfs}(i)$，表示从第 $i$ 个问题开始解决，能够获得的最高分数。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算方式如下：

- 如果 $i \geq n$，表示已经解决完所有问题，返回 $0$；
- 否则，设第 $i$ 个问题的分数为 $p$，需要跳过的问题数为 $b$，那么 $\textit{dfs}(i) = \max(p + \textit{dfs}(i + b + 1), \textit{dfs}(i + 1))$。

为了避免重复计算，我们可以使用记忆化搜索的方法，用一个数组 $f$ 记录所有已经计算过的 $\textit{dfs}(i)$ 的值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是问题的数量。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> Each question may be solved or skipped; solving it jumps $\textit{brainpower}$ questions ahead. Paths overlap, so a bare search is exponential. With $n\le 10^5$ we need a linear recurrence.
>
> The optimum from index $i$ is the better of solving $i$ and continuing at $i+b+1$, or skipping to $i+1$. Memoized DFS stores that value.
>
> $\textit{dfs}(i)$ is the answer from $i$; we return $\textit{dfs}(0)$.

We design a function $\textit{dfs}(i)$, which represents the maximum score that can be obtained starting from the $i$-th question. The answer is $\textit{dfs}(0)$.

The function $\textit{dfs}(i)$ is calculated as follows:

- If $i \geq n$, it means all questions have been solved, so return $0$;
- Otherwise, let the score of the $i$-th question be $p$, and the number of questions to skip be $b$. Then, $\textit{dfs}(i) = \max(p + \textit{dfs}(i + b + 1), \textit{dfs}(i + 1))$.

To avoid repeated calculations, we can use memoization by storing the values of $\textit{dfs}(i)$ in an array $f$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of questions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 questions (长 n) 与记忆化数组 f"]) --> A["调用 dfs(i): 若 i ≥ n 返回 0, 若已缓存直接返回 f[i]"]
    A --> B["选做当前题: 得分 p + dfs(i + brainpower + 1)"]
    A --> C["跳过当前题: 得分 dfs(i + 1)"]
    B --> D["取二者最大值存入 f[i] 并返回"]
    C --> D
    D --> Z(["从 dfs(0) 启动并返回最高分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2140 Solving Questions With Brainpower.js](./2140%20Solving%20Questions%20With%20Brainpower.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/solving-questions-with-brainpower/description/
 */

/**
 * @param {number[][]} questions
 * @return {number}
 */
function mostPoints(questions) {
    const n = questions.length;
    const f = Array(n).fill(0);
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i] > 0) {
            return f[i];
        }
        const [p, b] = questions[i];
        return f[i] = Math.max(p + dfs(i + b + 1), dfs(i + 1));
    };
    return dfs(0);
}
```

### Go

> 源码：[2140 Solving Questions With Brainpower.go](./2140%20Solving%20Questions%20With%20Brainpower.go)

```go
// @desc see:https://leetcode.com/problems/solving-questions-with-brainpower/description/

func mostPoints(questions [][]int) int64 {
	n := len(questions)
	f := make([]int64, n)
	var dfs func(int) int64
	dfs = func(i int) int64 {
		if i >= n {
			return 0
		}
		if f[i] > 0 {
			return f[i]
		}
		p, b := questions[i][0], questions[i][1]
		f[i] = max(int64(p)+dfs(i+b+1), dfs(i+1))
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[2140 Solving Questions With Brainpower.rs](./2140%20Solving%20Questions%20With%20Brainpower.rs)

```rust
// @desc see:https://leetcode.com/problems/solving-questions-with-brainpower/description/

impl Solution {
    pub fn most_points(questions: Vec<Vec<i32>>) -> i64 {
        let n = questions.len();
        let mut f = vec![-1; n];

        fn dfs(i: usize, questions: &Vec<Vec<i32>>, f: &mut Vec<i64>) -> i64 {
            if i >= questions.len() {
                return 0;
            }
            if f[i] != -1 {
                return f[i];
            }
            let p = questions[i][0] as i64;
            let b = questions[i][1] as usize;
            f[i] = (p + dfs(i + b + 1, questions, f)).max(dfs(i + 1, questions, f));
            f[i]
        }

        dfs(0, &questions, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2140](https://leetcode.cn/problems/solving-questions-with-brainpower/description/) · [LeetCode #2140](https://leetcode.com/problems/solving-questions-with-brainpower/description/)。
