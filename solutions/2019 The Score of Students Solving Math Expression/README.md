# [2019. 解出数学表达式的学生分数 (The Score of Students Solving Math Expression)](https://leetcode.cn/problems/the-score-of-students-solving-math-expression/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`记忆化`、`数组`、`哈希表`、`数学`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/the-score-of-students-solving-math-expression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-score-of-students-solving-math-expression/description/) | 源码：[JavaScript](./2019%20The%20Score%20of%20Students%20Solving%20Math%20Expression.js) · [Go](./2019%20The%20Score%20of%20Students%20Solving%20Math%20Expression.go) · [Rust](./2019%20The%20Score%20of%20Students%20Solving%20Math%20Expression.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，它 <strong>只</strong> 包含数字&nbsp;<code>0-9</code>&nbsp;，加法运算符&nbsp;<code>'+'</code>&nbsp;和乘法运算符&nbsp;<code>'*'</code>&nbsp;，这个字符串表示一个&nbsp;<strong>合法</strong>&nbsp;的只含有&nbsp;<strong>个位数</strong><strong>数字</strong>&nbsp;的数学表达式（比方说&nbsp;<code>3+5*2</code>）。有 <code>n</code>&nbsp;位小学生将计算这个数学表达式，并遵循如下 <strong>运算顺序</strong>&nbsp;：</p>

<ol>
	<li>按照 <strong>从左到右</strong>&nbsp;的顺序计算 <strong>乘法</strong>&nbsp;，然后</li>
	<li>按照 <strong>从左到右</strong>&nbsp;的顺序计算 <strong>加法</strong>&nbsp;。</li>
</ol>

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>answers</code>&nbsp;，表示每位学生提交的答案。你的任务是给 <code>answer</code>&nbsp;数组按照如下 <strong>规则</strong>&nbsp;打分：</p>

<ul>
	<li>如果一位学生的答案 <strong>等于</strong>&nbsp;表达式的正确结果，这位学生将得到 <code>5</code>&nbsp;分。</li>
	<li>否则，如果答案由&nbsp;<strong>一处或多处错误的运算顺序</strong>&nbsp;计算得到，那么这位学生能得到 <code>2</code>&nbsp;分。</li>
	<li>否则，这位学生将得到 <code>0</code>&nbsp;分。</li>
</ul>

<p>请你返回所有学生的分数和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/student_solving_math.png" style="width: 678px; height: 109px;" /></p>

<pre>
<b>输入：</b>s = "7+3*1*2", answers = [20,13,42]
<b>输出：</b>7
<b>解释：</b>如上图所示，正确答案为 13 ，因此有一位学生得分为 5 分：[20,<em><strong>13</strong></em>,42] 。
一位学生可能通过错误的运算顺序得到结果 20 ：7+3=10，10*1=10，10*2=20 。所以这位学生得分为 2 分：[<em><strong>20</strong></em>,13,42] 。
所有学生得分分别为：[2,5,0] 。所有得分之和为 2+5+0=7 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "3+5*2", answers = [13,0,10,13,13,16,16]
<b>输出：</b>19
<b>解释：</b>表达式的正确结果为 13 ，所以有 3 位学生得到 5 分：[<em><strong>13</strong></em>,0,10,<em><strong>13</strong></em>,<em><strong>13</strong></em>,16,16] 。
学生可能通过错误的运算顺序得到结果 16 ：3+5=8，8*2=16 。所以两位学生得到 2 分：[13,0,10,13,13,<em><strong>16</strong></em>,<em><strong>16</strong></em>] 。
所有学生得分分别为：[5,0,0,5,5,2,2] 。所有得分之和为 5+0+0+5+5+2+2=19 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = "6+0*1", answers = [12,9,6,4,8,6]
<b>输出：</b>10
<b>解释：</b>表达式的正确结果为 6 。
如果一位学生通过错误的运算顺序计算该表达式，结果仍为 6 。
根据打分规则，运算顺序错误的学生也将得到 5 分（因为他们仍然得到了正确的结果），而不是 2 分。
所有学生得分分别为：[0,0,5,0,0,5] 。所有得分之和为 10 分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 31</code></li>
	<li><code>s</code>&nbsp;表示一个只包含&nbsp;<code>0-9</code>&nbsp;，<code>'+'</code>&nbsp;和&nbsp;<code>'*'</code>&nbsp;的合法表达式。</li>
	<li>表达式中所有整数运算数字都在闭区间&nbsp;<code>[0, 9]</code>&nbsp;以内。</li>
	<li><code>1 &lt;=</code>&nbsp;数学表达式中所有运算符数目（<code>'+'</code> 和&nbsp;<code>'*'</code>）&nbsp;<code>&lt;= 15</code></li>
	<li>测试数据保证正确表达式结果在范围&nbsp;<code>[0, 1000]</code>&nbsp;以内。</li>
	<li>测试用例保证乘法中间步骤中的值永远不会超过 <code>10<sup>9</sup></code>。</li>
	<li><code>n == answers.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= answers[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（区间 DP）

> **思考**
>
> 运算符至多 $15$ 个，错误答案来自不同加乘结合次序。枚举所有加括号方案是卡特兰数级，但区间 DP 可合并出全部可能值。正确答案按「乘优先于加」单独计算。
>
> $f[i][j]$ 为第 $i$ 到 $j$ 个数字能算出的值集合；枚举分界 $k$ 与运算符做加减乘，并丢掉超过 $1000$ 的中间值（评分只关心 $[0,1000]$）。
>
> 对 $\textit{answers}$ 计数：等于正确值得 $5$，否则若落在 $f[0][m-1]$ 中得 $2$。

我们先设计一个函数 $\textit{cal}(s)$，用于计算一个合法的只含有个位数数字的数学表达式的结果。那么正确答案就是 $x = \textit{cal}(s)$。

我们记字符串 $s$ 的长度为 $n$，那么 $s$ 中的数字个数为 $m = \frac{n+1}{2}$。

我们定义 $f[i][j]$ 表示选择 $s$ 中的第 $i$ 个数字到第 $j$ 个数字（下标从 $0$ 开始）这一段数字，计算出的结果可能的取值。初始时 $f[i][i]$ 表示选择第 $i$ 个数字，结果只能是这个数字本身，即 $f[i][i] = \{s[i \times 2]\}$（即第 $i$ 个数字映射到字符串 $s$ 中的下标为 $i \times 2$ 的字符）。

接下来，我们从大到小枚举 $i$，然后从小到大枚举 $j$，我们需要求出区间 $[i, j]$ 所有数字运算的结果可能的取值。我们在区间 $[i, j]$ 中枚举分界点 $k$，那么 $f[i][j]$ 可以由 $f[i][k]$ 和 $f[k+1][j]$ 通过运算符 $s[k \times 2 + 1]$ 得到。因此我们可以得到如下状态转移方程：

$$
f[i][j] = \begin{cases}
\{s[i \times 2]\}, & i = j \\
\bigcup\limits_{k=i}^{j-1} \{f[i][k] \otimes f[k+1][j]\}, & i < j
\end{cases}
$$

其中 $\otimes$ 表示运算符，即 $s[k \times 2 + 1]$。

那么字符串 $s$ 所有数字运算的结果可能的取值就是 $f[0][m-1]$。

最后，我们统计答案。我们用一个数组 $\textit{cnt}$ 统计答案数组 $\textit{answers}$ 中每个答案出现的次数。如果答案等于 $x$，那么这个学生得到 $5$ 分，否则如果答案在 $f[0][m-1]$ 中，那么这个学生得到 $2$ 分。遍历 $\textit{cnt}$，统计答案即可。

时间复杂度 $O(n^3M^2)$，空间复杂度 $O(n^2M^2)$。其中 $M$ 是答案可能的最大值，而 $n$ 是字符串 $s$ 的长度中数字的个数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Interval DP)

> **Thinking**
>
> At most $15$ operators; wrong answers come from different associations. Parenthesis enumeration is Catalan-sized, but interval DP unions all values. The true answer uses standard precedence separately.
>
> $f[i][j]$ is the set of values of digits $i..j$; split at $k$ and apply the operator, dropping results $>1000$.
>
> Count $\textit{answers}$: $5$ if exact, else $2$ if the value lies in $f[0][m-1]$.

First, we design a function $\textit{cal}(s)$ to calculate the result of a valid mathematical expression that only contains single-digit numbers. The correct answer is $x = \textit{cal}(s)$.

Let the length of the string $s$ be $n$, then the number of digits in $s$ is $m = \frac{n+1}{2}$.

We define $f[i][j]$ as the possible values of the result calculated by selecting the digits from the $i$-th to the $j$-th in $s$ (index starts from $0$). Initially, $f[i][i]$ represents the selection of the $i$-th digit, and the result can only be this digit itself, i.e., $f[i][i] = \{s[i \times 2]\}$ (the $i$-th digit maps to the character at index $i \times 2$ in the string $s$).

Next, we enumerate $i$ from large to small, and then enumerate $j$ from small to large. We need to find out the possible values of the results of the operation of all digits in the interval $[i, j]$. We enumerate the boundary point $k$ in the interval $[i, j]$, then $f[i][j]$ can be obtained from $f[i][k]$ and $f[k+1][j]$ through the operator $s[k \times 2 + 1]$. Therefore, we can get the following state transition equation:

$$
f[i][j] = \begin{cases}
\{s[i \times 2]\}, & i = j \\
\bigcup\limits_{k=i}^{j-1} \{f[i][k] \otimes f[k+1][j]\}, & i < j
\end{cases}
$$

Where $\otimes$ represents the operator, i.e., $s[k \times 2 + 1]$.

The possible values of the results of all digit operations in the string $s$ are $f[0][m-1]$.

Finally, we count the answer. We use an array $\textit{cnt}$ to count the number of times each answer appears in the answer array $\textit{answers}$. If the answer is equal to $x$, then this student gets $5$ points, otherwise if the answer is in $f[0][m-1]$, then this student gets $2$ points. Traverse $\textit{cnt}$ to count the answer.

The time complexity is $O(n^3M^2)$, and the space complexity is $O(n^2M^2)$, where $M$ is the maximum possible value of the answer, and $n$ is the number of digits in the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入表达式 s 与学生答案 answers"]) --> A["按先乘后加计算唯一正确值 ans0"]
    A --> B["初始化区间 DP 表 dp[i][j] 存第 i 到 j 位数字的可达值集合"]
    B --> C["按区间长度从短到长枚举子区间 [i, j] 与分割点 k"]
    C --> D["合并左右集合，仅保留 ≤ 1000 的加乘计算结果到 dp[i][j]"]
    D --> C
    C -->|"区间 DP 完成"| E["遍历每位学生答案 x"]
    E --> F["x == ans0 得 5 分，否则在 dp[0][m-1] 中得 2 分"]
    F --> Z(["累加所有学生得分并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2019 The Score of Students Solving Math Expression.js](./2019%20The%20Score%20of%20Students%20Solving%20Math%20Expression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-score-of-students-solving-math-expression/description/
 */

/**
 * @param {string} s
 * @param {number[]} answers
 * @return {number}
 */
function scoreOfStudents(s, answers) {
    const n = s.length;
    const cal = (s)=>{
        let res = 0;
        let pre = s.charCodeAt(0) - '0'.charCodeAt(0);
        for(let i = 1; i < s.length; i += 2){
            const cur = s.charCodeAt(i + 1) - '0'.charCodeAt(0);
            if (s[i] === '+') {
                res += pre;
                pre = cur;
            } else {
                pre *= cur;
            }
        }
        res += pre;
        return res;
    };
    const x = cal(s);
    const m = n + 1 >> 1;
    const f = Array(m).fill(0).map(()=>Array(m).fill(0).map(()=>new Set()));
    for(let i = 0; i < m; ++i){
        f[i][i].add(s[i << 1].charCodeAt(0) - '0'.charCodeAt(0));
    }
    for(let i = m - 1; i >= 0; --i){
        for(let j = i; j < m; ++j){
            for(let k = i; k < j; ++k){
                for (const l of f[i][k]){
                    for (const r of f[k + 1][j]){
                        const op = s[(k << 1) + 1];
                        if (op === '+' && l + r <= 1000) {
                            f[i][j].add(l + r);
                        } else if (op === '*' && l * r <= 1000) {
                            f[i][j].add(l * r);
                        }
                    }
                }
            }
        }
    }
    const cnt = Array(1001).fill(0);
    for (const v of answers){
        ++cnt[v];
    }
    let ans = cnt[x] * 5;
    for(let i = 0; i <= 1000; ++i){
        if (i !== x && f[0][m - 1].has(i)) {
            ans += cnt[i] << 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[2019 The Score of Students Solving Math Expression.go](./2019%20The%20Score%20of%20Students%20Solving%20Math%20Expression.go)

```go
// @desc see:https://leetcode.com/problems/the-score-of-students-solving-math-expression/description/

func scoreOfStudents(s string, answers []int) int {
	n := len(s)
	x := cal(s)
	m := (n + 1) >> 1
	f := make([][]map[int]bool, m)
	for i := range f {
		f[i] = make([]map[int]bool, m)
		for j := range f[i] {
			f[i][j] = make(map[int]bool)
		}
		f[i][i][int(s[i<<1]-'0')] = true
	}
	for i := m - 1; i >= 0; i-- {
		for j := i; j < m; j++ {
			for k := i; k < j; k++ {
				for l := range f[i][k] {
					for r := range f[k+1][j] {
						op := s[k<<1|1]
						if op == '+' && l+r <= 1000 {
							f[i][j][l+r] = true
						} else if op == '*' && l*r <= 1000 {
							f[i][j][l*r] = true
						}
					}
				}
			}
		}
	}
	cnt := [1001]int{}
	for _, v := range answers {
		cnt[v]++
	}
	ans := cnt[x] * 5
	for k, v := range cnt {
		if k != x && f[0][m-1][k] {
			ans += v << 1
		}
	}
	return ans
}

func cal(s string) int {
	res, pre := 0, int(s[0]-'0')
	for i := 1; i < len(s); i += 2 {
		cur := int(s[i+1] - '0')
		if s[i] == '+' {
			res += pre
			pre = cur
		} else {
			pre *= cur
		}
	}
	res += pre
	return res
}
```

### Rust

> 源码：[2019 The Score of Students Solving Math Expression.rs](./2019%20The%20Score%20of%20Students%20Solving%20Math%20Expression.rs)

```rust
// @desc see:https://leetcode.com/problems/the-score-of-students-solving-math-expression/description/

impl Solution {
    fn evaluate(s: &[u8]) -> u16 {
        let (&first, rest) = s.split_first().unwrap();
        let mut result = 0;
        let mut term = u16::from(first - b'0');

        for &[operator, rhs] in rest.as_chunks::<2>().0 {
            let rhs = u16::from(rhs) - u16::from(b'0');

            if operator == b'+' {
                result += term;
                term = rhs;
            } else {
                term *= rhs;
            }
        }

        result + term
    }

    pub fn score_of_students(s: String, answers: Vec<i32>) -> i32 {
        let s = s.as_bytes();
        let n = s.len() / 2 + 1;
        let correct_answer = Self::evaluate(s);
        let mut cache = vec![Vec::new(); n * n];
        let mut values_set = [false; 1001];

        for (&c, values) in s.iter().step_by(2).zip(&mut cache) {
            values.push(u16::from(c - b'0'));
        }

        for operators in 1..n {
            for start in 0..n - operators {
                let mut values = Vec::new();

                for left_operators in 0..operators {
                    let left = &*cache[n * left_operators + start];
                    let right = &*cache[n * (operators - 1 - left_operators) + start + left_operators + 1];

                    if s[(start + left_operators) * 2 + 1] == b'+' {
                        for &lhs in left {
                            for &rhs in right {
                                let x = lhs + rhs;

                                if let Some(state @ false) = values_set.get_mut(usize::from(x)) {
                                    *state = true;
                                    values.push(x);
                                }
                            }
                        }
                    } else {
                        for &lhs in left {
                            for &rhs in right {
                                if let Some(x) = lhs.checked_mul(rhs)
                                    && let Some(state @ false) = values_set.get_mut(usize::from(x))
                                {
                                    *state = true;
                                    values.push(x);
                                }
                            }
                        }
                    }
                }

                for &value in &values {
                    values_set[usize::from(value)] = false;
                }

                cache[n * operators + start] = values;
            }
        }

        for &value in &cache[n * (n - 1)] {
            values_set[usize::from(value)] = true;
        }

        drop(cache);

        answers
            .iter()
            .map(|&answer| {
                let answer = answer as u16;

                if answer == correct_answer {
                    5
                } else if values_set[usize::from(answer)] {
                    2
                } else {
                    0
                }
            })
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2019](https://leetcode.cn/problems/the-score-of-students-solving-math-expression/description/) · [LeetCode #2019](https://leetcode.com/problems/the-score-of-students-solving-math-expression/description/)。
