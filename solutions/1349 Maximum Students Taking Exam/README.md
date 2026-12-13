# [1349. 参加考试的最大学生数 (Maximum Students Taking Exam)](https://leetcode.cn/problems/maximum-students-taking-exam/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`、`矩阵`、`最小割`、`二分图`、`最大流`、`图的匹配`、`最大匹配`、`Edmonds–Karp 算法`、`Dinic 算法`、`MPM 算法`、`Push-Relabel 算法`、`网络流`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-students-taking-exam/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-students-taking-exam/description/) | 源码：[JavaScript](./1349%20Maximum%20Students%20Taking%20Exam.js) · [Go](./1349%20Maximum%20Students%20Taking%20Exam.go) · [Rust](./1349%20Maximum%20Students%20Taking%20Exam.rs)

## 题目描述

<p>给你一个&nbsp;<code>m&nbsp;* n</code>&nbsp;的矩阵 <code>seats</code>&nbsp;表示教室中的座位分布。如果座位是坏的（不可用），就用&nbsp;<code>'#'</code>&nbsp;表示；否则，用&nbsp;<code>'.'</code>&nbsp;表示。</p>

<p>学生可以看到左侧、右侧、左上、右上这四个方向上紧邻他的学生的答卷，但是看不到直接坐在他前面或者后面的学生的答卷。请你计算并返回该考场可以容纳的同时参加考试且无法作弊的&nbsp;<strong>最大&nbsp;</strong>学生人数。</p>

<p>学生必须坐在状况良好的座位上。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/image.png" style="height: 197px; width: 339px;" /></p>

<pre>
<strong>输入：</strong>seats = [["#",".","#","#",".","#"],
&nbsp;             [".","#","#","#","#","."],
&nbsp;             ["#",".","#","#",".","#"]]
<strong>输出：</strong>4
<strong>解释：</strong>教师可以让 4 个学生坐在可用的座位上，这样他们就无法在考试中作弊。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>seats = [[".","#"],
&nbsp;             ["#","#"],
&nbsp;             ["#","."],
&nbsp;             ["#","#"],
&nbsp;             [".","#"]]
<strong>输出：</strong>3
<strong>解释：</strong>让所有学生坐在可用的座位上。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>seats = [["#",".","<strong>.</strong>",".","#"],
&nbsp;             ["<strong>.</strong>","#","<strong>.</strong>","#","<strong>.</strong>"],
&nbsp;             ["<strong>.</strong>",".","#",".","<strong>.</strong>"],
&nbsp;             ["<strong>.</strong>","#","<strong>.</strong>","#","<strong>.</strong>"],
&nbsp;             ["#",".","<strong>.</strong>",".","#"]]
<strong>输出：</strong>10
<strong>解释：</strong>让学生坐在第 1、3 和 5 列的可用座位上。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>seats</code>&nbsp;只包含字符&nbsp;<code>'.'&nbsp;和</code><code>'#'</code></li>
	<li><code>m ==&nbsp;seats.length</code></li>
	<li><code>n ==&nbsp;seats[i].length</code></li>
	<li><code>1 &lt;= m &lt;= 8</code></li>
	<li><code>1 &lt;= n &lt;= 8</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 记忆化搜索

> **思考**
>
> 座位 $m,n \le 8$，学生不能左右相邻，也不能与斜前方相邻。按行枚举行内子集， $2^{mn}$ 过大，但一行状态只有 $2^n$ 种。把空座位压成掩码，枚举与空位相容且无左右相邻的 $\textit{mask}$，再从下一行空位中挖掉斜前方被挡住的位置，记忆化 $\textit{dfs}(\textit{seat},i)$ 取最大人数。

我们注意到，每个座位有两种状态：可选和不可选。因此，我们可以使用二进制数来表示每一行的座位状态，其中 $1$ 表示可选，而 $0$ 表示不可选。例如，对于示例 $1$ 中的第一行，我们可以表示为 $010010$。因此，我们将初始座位转换为一个一维数组 $ss$，其中 $ss[i]$ 表示第 $i$ 行的座位状态。

接下来，我们设计一个函数 $\textit{dfs}(\textit{seat}, i)$，表示从第 $i$ 行开始，当前行的座位状态为 $\textit{seat}$，可以容纳的最多学生人数。

我们可以枚举第 $i$ 行的所有选座状态 $\textit{mask}$，并且判断 $\textit{mask}$ 是否满足以下条件：

- 状态 $\textit{mask}$ 不能选择 $\textit{seat}$ 之外的座位；
- 状态 $\textit{mask}$ 不能选择相邻的座位。

如果满足条件，我们求出当前行选择的座位个数 $\textit{cnt}$，如果当前是最后一行，则更新函数的返回值，即 $\textit{ans} = \max(\textit{ans}, \textit{cnt})$。否则，我们继续递归地求解下一行的最大人数，下一行的座位状态 $\textit{nxt} = ss[i + 1]$，并且需要排除当前行已选座位的左右两侧。然后我们递归地求解下一行的最大人数，即 $\textit{ans} = \max(\textit{ans}, \textit{cnt} + \textit{dfs}(\textit{nxt}, i + 1))$。

最后，我们将 $\textit{ans}$ 作为函数的返回值返回。

为了避免重复计算，我们可以使用记忆化搜索，将函数 $\textit{dfs}(\textit{seat}, i)$ 的返回值保存在一个二维数组 $f$ 中，其中 $f[\textit{seat}][i]$ 表示从第 $i$ 行开始，当前行的座位状态为 $\textit{seat}$，可以容纳的最多学生人数。

时间复杂度 $O(4^n nm)$，空间复杂度 $O(2^n m)$。其中 $m$ 和 $n$ 分别为座位的行数和列数。

## Solution Explanation (English)

### Solution 1: State Compression + Memoization Search

> **Thinking**
>
> The grid is at most $8 \times 8$; students cannot sit side by side or diagonally in front. Choosing a subset of all seats is $2^{mn}$, but one row has only $2^n$ masks. Encode empty seats, try masks that fit the empties and have no adjacent bits, then clear diagonally attacked seats on the next row. Memoized $\textit{dfs}(\textit{seat},i)$ stores the best headcount.

We notice that each seat has two states: selectable and non-selectable. Therefore, we can use a binary number to represent the seat state of each row, where $1$ represents selectable, and $0$ represents non-selectable. For example, for the first row in Example 1, we can represent it as $010010$. Therefore, we convert the initial seats into a one-dimensional array $ss$, where $ss[i]$ represents the seat state of the $i$th row.

Next, we design a function $\textit{dfs}(\textit{seat}, i)$, which represents the maximum number of students that can be accommodated starting from the $i$th row, and the seat state of the current row is $\textit{seat}$.

We can enumerate all the seat selection states $\textit{mask}$ of the $i$th row, and judge whether $\textit{mask}$ meets the following conditions:

- The state $\textit{mask}$ cannot select seats outside of $\textit{seat}$;
- The state $\textit{mask}$ cannot select adjacent seats.

If the conditions are met, we calculate the number of seats selected in the current row $\textit{cnt}$. If it is the last row, update the return value of the function, that is, $\textit{ans} = \max(\textit{ans}, \textit{cnt})$. Otherwise, we continue to recursively solve the maximum number of the next row. The seat state of the next row is $\textit{nxt} = ss[i + 1]$, and we need to exclude the left and right sides of the selected seats in the current row. Then we recursively solve the maximum number of the next row, that is, $\textit{ans} = \max(\textit{ans}, \textit{cnt} + \textit{dfs}(\textit{nxt}, i + 1))$.

Finally, we return $\textit{ans}$ as the return value of the function.

To avoid repeated calculations, we can use memoization search to save the return value of the function $\textit{dfs}(\textit{seat}, i)$ in a two-dimensional array $f$, where $f[\textit{seat}][i]$ represents the maximum number of students that can be accommodated starting from the $i$th row, and the seat state of the current row is $\textit{seat}$.

The time complexity is $O(4^n nm)$, and the space complexity is $O(2^n m)$, where $m$ and $n$ are the number of rows and columns of the seats, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入座位矩阵 seats"]) --> A["将每行可用座位压缩为二进制掩码 ss[i]"]
    A --> B["记忆化搜索 dfs(seat, i) 处理第 i 行"]
    B --> C["枚举与当前掩码相容且无左右相邻的 mask"]
    C --> D["屏蔽下一行斜前方座位得到 nextSeat"]
    D --> E["转移取 popcount(mask) + dfs(nextSeat, i+1) 最大值"]
    E --> Z(["返回最多可参加考试的学生数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1349 Maximum Students Taking Exam.js](./1349%20Maximum%20Students%20Taking%20Exam.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-students-taking-exam/description/
 */

/**
 * @param {character[][]} seats
 * @return {number}
 */
function maxStudents(seats) {
    const m = seats.length;
    const n = seats[0].length;
    const ss = Array(m).fill(0);
    const f = Array.from({
        length: 1 << n
    }, ()=>Array(m).fill(-1));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (seats[i][j] === '.') {
                ss[i] |= 1 << j;
            }
        }
    }
    const dfs = (seat, i)=>{
        if (f[seat][i] !== -1) {
            return f[seat][i];
        }
        let ans = 0;
        for(let mask = 0; mask < 1 << n; ++mask){
            if ((seat | mask) !== seat || (mask & mask << 1) !== 0) {
                continue;
            }
            const cnt = mask.toString(2).split('1').length - 1;
            if (i === m - 1) {
                ans = Math.max(ans, cnt);
            } else {
                let nxt = ss[i + 1];
                nxt &= ~(mask >> 1);
                nxt &= ~(mask << 1);
                ans = Math.max(ans, cnt + dfs(nxt, i + 1));
            }
        }
        return f[seat][i] = ans;
    };
    return dfs(ss[0], 0);
}
```

### Go

> 源码：[1349 Maximum Students Taking Exam.go](./1349%20Maximum%20Students%20Taking%20Exam.go)

```go
// @desc see:https://leetcode.com/problems/maximum-students-taking-exam/description/

func maxStudents(seats [][]byte) int {
	m, n := len(seats), len(seats[0])
	ss := make([]int, m)
	f := make([][]int, 1<<n)
	for i, seat := range seats {
		for j, c := range seat {
			if c == '.' {
				ss[i] |= 1 << j
			}
		}
	}
	for i := range f {
		f[i] = make([]int, m)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(int, int) int
	dfs = func(seat, i int) int {
		if f[seat][i] != -1 {
			return f[seat][i]
		}
		ans := 0
		for mask := 0; mask < 1<<n; mask++ {
			if (seat|mask) != seat || (mask&(mask<<1)) != 0 {
				continue
			}
			cnt := bits.OnesCount(uint(mask))
			if i == m-1 {
				ans = max(ans, cnt)
			} else {
				nxt := ss[i+1] & ^(mask >> 1) & ^(mask << 1)
				ans = max(ans, cnt+dfs(nxt, i+1))
			}
		}
		f[seat][i] = ans
		return ans
	}
	return dfs(ss[0], 0)
}
```

### Rust

> 源码：[1349 Maximum Students Taking Exam.rs](./1349%20Maximum%20Students%20Taking%20Exam.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-students-taking-exam/description/

use std::mem;

impl Solution {
    pub fn max_students(seats: Vec<Vec<char>>) -> i32 {
        static VALID_STATES: [u8; 55] = [
            0, 1, 2, 4, 5, 8, 9, 10, 16, 17, 18, 20, 21, 32, 33, 34, 36, 37, 40, 41, 42, 64, 65, 66, 68, 69, 72, 73,
            74, 80, 81, 82, 84, 85, 128, 129, 130, 132, 133, 136, 137, 138, 144, 145, 146, 148, 149, 160, 161, 162,
            164, 165, 168, 169, 170,
        ];

        let columns = seats.first().map_or(0, Vec::len);
        let last_state = 1_u8.checked_shl(columns as _).map_or(u8::MAX, |value| value - 1);
        let states = &VALID_STATES[..VALID_STATES.partition_point(|&value| value <= last_state)];
        let mut cache = [0_u8; 171];
        let mut cache = &mut cache;
        let mut temp = [0_u8; 171];
        let mut temp = &mut temp;

        for row in seats {
            let broken = row
                .into_iter()
                .enumerate()
                .map(|(i, c)| u8::from(c == '#') << i)
                .sum::<u8>();

            for &state in states {
                temp[usize::from(state)] = if state & broken == 0 {
                    let new = state.count_ones() as u8;

                    states
                        .iter()
                        .map(|&prev_state| {
                            if state & ((prev_state << 1) | (prev_state >> 1)) == 0 {
                                cache[usize::from(prev_state)] + new
                            } else {
                                0
                            }
                        })
                        .max()
                        .unwrap_or(0)
                } else {
                    0
                };
            }

            mem::swap(&mut cache, &mut temp);
        }

        i32::from(states.iter().map(|&state| cache[usize::from(state)]).max().unwrap_or(0))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1349](https://leetcode.cn/problems/maximum-students-taking-exam/description/) · [LeetCode #1349](https://leetcode.com/problems/maximum-students-taking-exam/description/)。
