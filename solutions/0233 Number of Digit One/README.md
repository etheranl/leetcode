# [233. 数字 1 的个数 (Number of Digit One)](https://leetcode.cn/problems/number-of-digit-one/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-digit-one/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-digit-one/description/) | 源码：[JavaScript](./233%20Number%20of%20Digit%20One.js) · [Go](./233%20Number%20of%20Digit%20One.go) · [Rust](./233%20Number%20of%20Digit%20One.rs)

## 题目描述

<p>给定一个整数 <code>n</code>，计算所有小于等于 <code>n</code> 的非负整数中数字 <code>1</code> 出现的个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 13
<strong>输出：</strong>6
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 0
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 逐个检查 $[1,n]$ 中的每一位，在 $n$ 很大时不可行。 $1$ 的出现次数只与数位及上界有关，适合数位 DP。
>
> 将 $n$ 视为数字串，记忆化搜索 $\textit{dfs}(i,\textit{cnt},\textit{limit})$：从高位填到第 $i$ 位、已出现 $\textit{cnt}$ 个 $1$，并记录是否贴着上界。枚举当前位数字后累加方案。

这道题实际上是求在给定区间 $[l,..r]$ 中，数字中出现 $1$ 个数。个数与数的位数以及每一位上的数字有关。我们可以用数位 DP 的思路来解决这道题。数位 DP 中，数的大小对复杂度的影响很小。

对于区间 $[l,..r]$ 问题，我们一般会将其转化为 $[1,..r]$ 然后再减去 $[1,..l - 1]$ 的问题，即：

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i -  \sum_{i=1}^{l-1} \textit{ans}_i
$$

不过对于本题而言，我们只需要求出区间 $[1,..r]$ 的值即可。

这里我们用记忆化搜索来实现数位 DP。从起点向下搜索，到最底层得到方案数，一层层向上返回答案并累加，最后从搜索起点得到最终的答案。

基本步骤如下：

我们首先将数字 $n$ 转化为字符串 $s$。然后我们设计一个函数 $\textit{dfs}(i, \textit{cnt}, \textit{limit})$，其中：

- 数字 $i$ 表示当前搜索到的位置，我们从高位开始搜索，即 $i = 0$ 表示最高位。
- 数字 $\textit{cnt}$ 表示当前数字中 $1$ 出现的次数。
- 布尔值 $\textit{limit}$ 表示当前是否受到上界的限制。

函数的执行过程如下：

如果 $i$ 超过了数字 $n$ 的长度，说明搜索结束，直接返回 $\textit{cnt}$。如果 $\textit{limit}$ 为真，那么 $up$ 为当前数字的第 $i$ 位，否则 $up = 9$。接下来，我们遍历 $j$ 从 $0$ 到 $up$，对于每一个 $j$：

- 如果 $j$ 等于 $1$，我们将 $\textit{cnt}$ 加一。
- 递归调用 $\textit{dfs}(i + 1, \textit{cnt}, \textit{limit} \land j = up)$。

答案为 $\textit{dfs}(0, 0, \textit{True})$。

时间复杂度 $O(m^2D)$，空间复杂度 $O(m^2)$。其中 $m$ 为数字 $n$ 的长度，而 $D = 10$。

相似题目：

- [357. 统计各位数字都不同的数字个数](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README.md)
- [600. 不含连续 1 的非负整数](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0600.Non-negative%20Integers%20without%20Consecutive%20Ones/README.md)
- [788. 旋转数字](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README.md)
- [902. 最大为 N 的数字组合](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0902.Numbers%20At%20Most%20N%20Given%20Digit%20Set/README.md)
- [1012. 至少有 1 位重复的数字](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1012.Numbers%20With%20Repeated%20Digits/README.md)
- [2376. 统计特殊整数](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2376.Count%20Special%20Integers/README.md)

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> Scanning every integer in $[1,n]$ is impossible for large $n$. The count of digit $1$ depends only on the digits and the upper bound, which is a digit-DP setting.
>
> Treat $n$ as a string and memoize $\textit{dfs}(i,\textit{cnt},\textit{limit})$: position $i$ from the high end, $\textit{cnt}$ ones so far, and whether we still match the prefix of $n$. Enumerate the current digit and add the results.

This problem essentially asks for the number of times the digit $1$ appears in the given range $[l, ..r]$. The count is related to the number of digits and the value of each digit. We can use the concept of Digit DP to solve this problem. In Digit DP, the size of the number has little impact on the complexity.

For the range $[l, ..r]$ problem, we generally convert it to the problem of $[1, ..r]$ and then subtract the result of $[1, ..l - 1]$, i.e.:

$$
\textit{ans} = \sum_{i=1}^{r} \textit{ans}_i -  \sum_{i=1}^{l-1} \textit{ans}_i
$$

However, for this problem, we only need to find the value for the range $[1, ..r]$.

Here, we use memoized search to implement Digit DP. We search from the starting point downwards, and at the lowest level, we get the number of solutions. We then return the answers layer by layer upwards, and finally get the final answer from the starting point of the search.

The basic steps are as follows:

First, we convert the number $n$ to a string $s$. Then we design a function $\textit{dfs}(i, \textit{cnt}, \textit{limit})$, where:

- The digit $i$ represents the current position being searched, starting from the highest digit, i.e., $i = 0$ represents the highest digit.
- The digit $\textit{cnt}$ represents the current count of the digit $1$ in the number.
- The boolean $\textit{limit}$ indicates whether the current number is restricted by the upper bound.

The function executes as follows:

If $i$ exceeds the length of the number $n$, it means the search is over, directly return $\textit{cnt}$. If $\textit{limit}$ is true, $up$ is the $i$-th digit of the current number. Otherwise, $up = 9$. Next, we iterate $j$ from $0$ to $up$. For each $j$:

- If $j$ equals $1$, we increment $\textit{cnt}$ by one.
- Recursively call $\textit{dfs}(i + 1, \textit{cnt}, \textit{limit} \land j = up)$.

The answer is $\textit{dfs}(0, 0, \textit{True})$.

The time complexity is $O(m^2D)$, and the space complexity is $O(m^2)$, where $m$ is the length of the number $n$, and $D = 10$.

Similar Problems:

Here is the translation of the similar problems into English:

- [357. Count Numbers with Unique Digits](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0357.Count%20Numbers%20with%20Unique%20Digits/README_EN.md)
- [600. Non-negative Integers without Consecutive Ones](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0600.Non-negative%20Integers%20without%20Consecutive%20Ones/README_EN.md)
- [788. Rotated Digits](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0788.Rotated%20Digits/README_EN.md)
- [902. Numbers At Most N Given Digit Set](https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0902.Numbers%20At%20Most%20N%20Given%20Digit%20Set/README_EN.md)
- [1012. Numbers with Repeated Digits](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1012.Numbers%20With%20Repeated%20Digits/README_EN.md)
- [2376. Count Special Integers](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2376.Count%20Special%20Integers/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A["将 n 转为数字串 s 并初始化记忆化数组"]
    A --> B["启动数位 DP dfs(i=0, cnt=0, limit=true)"]
    B --> C{"已填完所有数位?"}
    C -->|"是"| D(["返回累计的 1 的个数 cnt"])
    C -->|"否"| E["受 limit 约束枚举当前位数字 d (0..up)"]
    E --> F["递归下一位 dfs(i+1, cnt+(d==1), limit&&(d==up))"]
    F --> G["累加所有分支方案并缓存状态"]
    G --> Z(["返回 dfs(0, 0, true)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[233 Number of Digit One.js](./233%20Number%20of%20Digit%20One.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-digit-one/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countDigitOne = function (n) {
  let count = 0;
  for (let p = 1; p <= n; p *= 10) {
    const high = Math.floor(n / (p * 10)), cur = Math.floor(n / p) % 10, low = n % p;
    count += high * p + (cur > 1 ? p : cur === 1 ? low + 1 : 0);
  }
  return count;
};
```

### Go

> 源码：[233 Number of Digit One.go](./233%20Number%20of%20Digit%20One.go)

```go
// @desc see:https://leetcode.com/problems/number-of-digit-one/description/

func countDigitOne(n int) int {
	s := strconv.Itoa(n)
	m := len(s)
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, m)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, cnt int, limit bool) int
	dfs = func(i, cnt int, limit bool) int {
		if i >= m {
			return cnt
		}
		if !limit && f[i][cnt] != -1 {
			return f[i][cnt]
		}
		up := 9
		if limit {
			up = int(s[i] - '0')
		}
		ans := 0
		for j := 0; j <= up; j++ {
			t := 0
			if j == 1 {
				t = 1
			}
			ans += dfs(i+1, cnt+t, limit && j == up)
		}
		if !limit {
			f[i][cnt] = ans
		}
		return ans
	}
	return dfs(0, 0, true)
}
```

### Rust

> 源码：[233 Number of Digit One.rs](./233%20Number%20of%20Digit%20One.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-digit-one/description/

impl Solution {
    pub fn count_digit_one(n: i32) -> i32 {
        let mut n = i64::from(n);
        let mut result = 0;
        let mut ten_to_the_power = 1;
        let mut base = 0;
        let mut processed = 0;

        while n > 0 {
            let digit = n % 10;

            match digit {
                0 => {}
                1 => result += base + processed + 1,
                _ => result += base * digit + ten_to_the_power,
            }

            processed += ten_to_the_power * digit;
            base = ten_to_the_power + base * 10;
            ten_to_the_power *= 10;
            n /= 10;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #233](https://leetcode.cn/problems/number-of-digit-one/description/) · [LeetCode #233](https://leetcode.com/problems/number-of-digit-one/description/)。
