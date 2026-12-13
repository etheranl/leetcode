# [552. 学生出勤记录 II (Student Attendance Record II)](https://leetcode.cn/problems/student-attendance-record-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/student-attendance-record-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/student-attendance-record-ii/description/) | 源码：[JavaScript](./552%20Student%20Attendance%20Record%20II.js) · [Go](./552%20Student%20Attendance%20Record%20II.go) · [Rust](./552%20Student%20Attendance%20Record%20II.rs)

## 题目描述

可以用字符串表示一个学生的出勤记录，其中的每个字符用来标记当天的出勤情况（缺勤、迟到、到场）。记录中只含下面三种字符：
<ul>
	<li><code>'A'</code>：Absent，缺勤</li>
	<li><code>'L'</code>：Late，迟到</li>
	<li><code>'P'</code>：Present，到场</li>
</ul>

<p>如果学生能够 <strong>同时</strong> 满足下面两个条件，则可以获得出勤奖励：</p>

<ul>
	<li>按 <strong>总出勤</strong> 计，学生缺勤（<code>'A'</code>）<strong>严格</strong> 少于两天。</li>
	<li>学生 <strong>不会</strong> 存在 <strong>连续</strong> 3 天或 <strong>连续</strong> 3 天以上的迟到（<code>'L'</code>）记录。</li>
</ul>

<p>给你一个整数 <code>n</code> ，表示出勤记录的长度（次数）。请你返回记录长度为 <code>n</code> 时，可能获得出勤奖励的记录情况 <strong>数量</strong> 。答案可能很大，所以返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>8
<strong>解释：
</strong>有 8 种长度为 2 的记录将被视为可奖励：
"PP" , "AP", "PA", "LP", "PL", "AL", "LA", "LL" 
只有"AA"不会被视为可奖励，因为缺勤次数为 2 次（需要少于 2 次）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 10101
<strong>输出：</strong>183236316
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 长度为 $n$ 的合法串要限制缺勤次数与连续迟到。直接枚举 $3^n$ 种串不可行， $n$ 可达 $10^5$。
>
> 缺勤只用过 $0$ 次或 $1$ 次，连续迟到只有 $0,1,2$ 三档，六个状态就够了。若从第 $0$ 天递归到第 $n$ 天，调用栈深度为 $n$，在上限处会溢出。
>
> 因此从最后一天倒着填。 $f(j,k)$ 表示已缺勤 $j$ 次、当前连续迟到 $k$ 次时，把剩余记录填完的方案数。没有剩余天数时方案数为 $1$。往前一天可以放 `P`（连续迟到清零）、在 $j=0$ 时放一次 `A`，或在 $k<2$ 时放 `L`。答案是 $f(0,0)$，对 $10^9+7$ 取模。

设 $f(j, k)$ 表示已经缺勤 $j$ 次、当前连续迟到 $k$ 次时，把尚未填写的出勤记录全部填完的方案数。没有剩余天数时， $f(j, k) = 1$。答案是倒推 $n$ 天之后的 $f(0, 0)$。

从最后一天往前推。对于每一个状态 $(j, k)$，新的方案数是三种选择之和：

- 到场：连续迟到清零，对应 $f(j, 0)$；
- 若 $j = 0$，可以缺勤一次，对应 $f(1, 0)$；
- 若 $k \lt 2$，可以迟到，对应 $f(j, k + 1)$。

每一天都用新数组接住结果，避免覆盖仍要读取的旧状态。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为出勤记录的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A valid length-$n$ record limits absences and consecutive lates. Enumerating $3^n$ strings is impossible for $n$ up to $10^5$.
>
> Six numbers are enough: absences used ($0$ or $1$) and the current late streak ($0$, $1$, or $2$). A top-down search still chains $n$ calls and overflows the stack on the largest $n$.
>
> So we walk the days backward. $f(j,k)$ is the number of ways to finish the remaining days with $j$ absences already used and late streak $k$. After the last day that value is $1$. One day earlier, place `P` (streak returns to $0$), an `A` when $j=0$, or an `L` when $k<2$. The answer is $f(0,0)$ modulo $10^9+7$.

Let $f(j,k)$ be the number of ways to fill every remaining day when $j$ absences are already used and the current late streak is $k$. With no days left, $f(j,k)=1$. The answer is $f(0,0)$ after $n$ backward steps.

Each step replaces the table by the three choices:

- present, which resets the streak: $f(j,0)$;
- absent, only when $j=0$: $f(1,0)$;
- late, only when $k<2$: $f(j,k+1)$.

Write the new values into a fresh table so the previous day is not overwritten. Take every sum modulo $10^9+7$.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入天数 n"]) --> A["定义 6 状态 dp[a*3 + l] 表示缺勤 a 次且连迟 l 次"]
    A --> B["初始化 dp = [1, 0, 0, 0, 0, 0], 迭代 n 天"]
    B --> C["当天选 P: 转移至 next[a*3 + 0]"]
    C --> D["当天选 A (若 a == 0): 转移至 next[1*3 + 0]"]
    D --> E["当天选 L (若 l 小于 2): 转移至 next[a*3 + l + 1]"]
    E --> F(["全部取模 1e9+7, 最终累加 6 状态返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[552 Student Attendance Record II.js](./552%20Student%20Attendance%20Record%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/student-attendance-record-ii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var checkRecord = function (n) {
  const MOD = 1000000007;
  let dp = [1, 0, 0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    const next = new Array(6).fill(0);
    for (let a = 0; a < 2; a++) {
      for (let l = 0; l < 3; l++) {
        const cur = dp[a * 3 + l];
        if (!cur) continue;
        next[a * 3] = (next[a * 3] + cur) % MOD;
        if (l < 2) next[a * 3 + l + 1] = (next[a * 3 + l + 1] + cur) % MOD;
        if (a === 0) next[3] = (next[3] + cur) % MOD;
      }
    }
    dp = next;
  }
  return dp.reduce((a, b) => (a + b) % MOD, 0);
};
```

### Go

> 源码：[552 Student Attendance Record II.go](./552%20Student%20Attendance%20Record%20II.go)

```go
// @desc see:https://leetcode.com/problems/student-attendance-record-ii/description/

func checkRecord(n int) int {
	const mod = int(1e9 + 7)
	f := [2][3]int{{1, 1, 1}, {1, 1, 1}}
	for i := 0; i < n; i++ {
		var g [2][3]int
		for j := 0; j < 2; j++ {
			for k := 0; k < 3; k++ {
				ans := f[j][0]
				if j == 0 {
					ans = (ans + f[1][0]) % mod
				}
				if k < 2 {
					ans = (ans + f[j][k+1]) % mod
				}
				g[j][k] = ans % mod
			}
		}
		f = g
	}
	return f[0][0]
}
```

### Rust

> 源码：[552 Student Attendance Record II.rs](./552%20Student%20Attendance%20Record%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/student-attendance-record-ii/description/

use std::ops::Add;

#[derive(Clone, Copy)]
struct WrappingNum(i32);

impl Add for WrappingNum {
    type Output = Self;

    fn add(self, rhs: Self) -> Self::Output {
        let modulus = 1_000_000_007;
        let value = self.0 + rhs.0;

        Self(if value < modulus { value } else { value - modulus })
    }
}

impl Solution {
    pub fn check_record(n: i32) -> i32 {
        let mut a0l0 = WrappingNum(1);
        let mut a0l1 = WrappingNum(0);
        let mut a0l2 = WrappingNum(0);
        let mut a1l0 = WrappingNum(0);
        let mut a1l1 = WrappingNum(0);
        let mut a1l2 = WrappingNum(0);

        for _ in 0..n {
            let next_a0l0 = a0l0 + a0l1 + a0l2;
            let next_a0l1 = a0l0;
            let next_a0l2 = a0l1;
            let next_a1l0 = a0l0 + a0l1 + a0l2 + a1l0 + a1l1 + a1l2;
            let next_a1l1 = a1l0;
            let next_a1l2 = a1l1;

            a0l0 = next_a0l0;
            a0l1 = next_a0l1;
            a0l2 = next_a0l2;
            a1l0 = next_a1l0;
            a1l1 = next_a1l1;
            a1l2 = next_a1l2;
        }

        (a0l0 + a0l1 + a0l2 + a1l0 + a1l1 + a1l2).0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #552](https://leetcode.cn/problems/student-attendance-record-ii/description/) · [LeetCode #552](https://leetcode.com/problems/student-attendance-record-ii/description/)。
