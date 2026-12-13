# [967. 连续差相同的数字 (Numbers With Same Consecutive Differences)](https://leetcode.cn/problems/numbers-with-same-consecutive-differences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/numbers-with-same-consecutive-differences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/numbers-with-same-consecutive-differences/description/) | 源码：[JavaScript](./967%20Numbers%20With%20Same%20Consecutive%20Differences.js) · [Go](./967%20Numbers%20With%20Same%20Consecutive%20Differences.go) · [Rust](./967%20Numbers%20With%20Same%20Consecutive%20Differences.rs)

## 题目描述

<p>返回所有长度为 <code>n</code> 且满足其每两个连续位上的数字之间的差的绝对值为 <code>k</code> 的<strong> 非负整数 </strong>。</p>

<p>请注意，<strong>除了 </strong>数字 <code>0</code> 本身之外，答案中的每个数字都 <strong>不能 </strong>有前导零。例如，<code>01</code> 有一个前导零，所以是无效的；但 <code>0</code>&nbsp;是有效的。</p>

<p>你可以按 <strong>任何顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 7
<strong>输出：</strong>[181,292,707,818,929]
<strong>解释：</strong>注意，070 不是一个有效的数字，因为它有前导零。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, k = 1
<strong>输出：</strong>[10,12,21,23,32,34,43,45,54,56,65,67,76,78,87,89,98]</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2, k = 0
<strong>输出：</strong>[11,22,33,44,55,66,77,88,99]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>n = 2, k = 2
<strong>输出：</strong>[13,20,24,31,35,42,46,53,57,64,68,75,79,86,97]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 9</code></li>
	<li><code>0 &lt;= k &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 构造 $n$ 位整数，相邻数位差的绝对值为 $k$。 $n\le 9$，从最高位 $1..9$ 出发 DFS，下一位为 $\textit{last}\pm k$（落在 $0..9$ 内）； $k=0$ 时只走一次以免重复。达到 $n$ 位后收入答案。

我们可以枚举所有长度为 $n$ 的数字的第一个数字，然后使用深度优先搜索的方法，递归地构造所有符合条件的数字。

具体地，我们首先定义一个边界值 $\textit{boundary} = 10^{n-1}$，表示我们需要构造的数字的最小值。然后，我们从 $1$ 到 $9$ 枚举第一个数字，对于每一个数字 $i$，我们递归地构造以 $i$ 为第一个数字的长度为 $n$ 的数字。

时间复杂度 $O(n 2^n|\Sigma|)$，空间复杂度 $O(2^n)$。其中 $|\Sigma|$ 表示数字集合，本题中 $|\Sigma| = 9$。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Build $n$-digit numbers whose adjacent digits differ by $k$. $n\le 9$, so DFS from a leading $1..9$ is enough. The next digit is $\textit{last}\pm k$ inside $0..9$; when $k=0$ take only one branch to avoid duplicates. Collect a number once it has $n$ digits.

We can enumerate the first digit of all numbers of length $n$, and then use the depth-first search method to recursively construct all numbers that meet the conditions.

Specifically, we first define a boundary value $\textit{boundary} = 10^{n-1}$, which represents the minimum value of the number we need to construct. Then, we enumerate the first digit from $1$ to $9$. For each digit $i$, we recursively construct the number of length $n$ with $i$ as the first digit.

The time complexity is $O(n 2^n|\Sigma|)$, and the space complexity is $O(2^n)$, where $|\Sigma|$ represents the set of digits, and in this problem $|\Sigma| = 9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入位数 n 与差值 k"]) --> A["枚举最高位 d = 1..9 启动 DFS"]
    A --> B{"当前数字 x ≥ 10^(n-1)?"}
    B -->|"是"| C["将 x 加入结果列表 ans"]
    B -->|"否"| D["取末位 last = x % 10"]
    D --> E["若 last + k ≤ 9, 递归搜索 10x + last + k"]
    E --> F["若 k 大于 0 且 last - k ≥ 0, 递归 10x + last - k"]
    F --> Z(["所有分支结束后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[967 Numbers With Same Consecutive Differences.js](./967%20Numbers%20With%20Same%20Consecutive%20Differences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/numbers-with-same-consecutive-differences/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var numsSameConsecDiff = function (n, k) {
    const ans = [];
    const boundary = 10 ** (n - 1);
    const dfs = x => {
        if (x >= boundary) {
            ans.push(x);
            return;
        }
        const last = x % 10;
        if (last + k < 10) {
            dfs(x * 10 + last + k);
        }
        if (k > 0 && last - k >= 0) {
            dfs(x * 10 + last - k);
        }
    };
    for (let i = 1; i < 10; i++) {
        dfs(i);
    }
    return ans;
};
```

### Go

> 源码：[967 Numbers With Same Consecutive Differences.go](./967%20Numbers%20With%20Same%20Consecutive%20Differences.go)

```go
// @desc see:https://leetcode.com/problems/numbers-with-same-consecutive-differences/description/

func numsSameConsecDiff(n int, k int) (ans []int) {
	bounary := int(math.Pow10(n - 1))
	var dfs func(int)
	dfs = func(x int) {
		if x >= bounary {
			ans = append(ans, x)
			return
		}
		last := x % 10
		if last+k < 10 {
			dfs(x*10 + last + k)
		}
		if k > 0 && last-k >= 0 {
			dfs(x*10 + last - k)
		}
	}
	for i := 1; i < 10; i++ {
		dfs(i)
	}
	return
}
```

### Rust

> 源码：[967 Numbers With Same Consecutive Differences.rs](./967%20Numbers%20With%20Same%20Consecutive%20Differences.rs)

```rust
// @desc see:https://leetcode.com/problems/numbers-with-same-consecutive-differences/description/

impl Solution {
    fn dfs(base: u32, last_digit: u32, n: u32, k: u32, result: &mut Vec<i32>) {
        if n == 0 {
            result.push(base as _);
        } else {
            if let Some(low) = last_digit.checked_sub(k) {
                Self::dfs(base * 10 + low, low, n - 1, k, result);
            }

            let high = last_digit + k;

            if high < 10 {
                Self::dfs(base * 10 + high, high, n - 1, k, result);
            }
        }
    }

    pub fn nums_same_consec_diff(n: i32, k: i32) -> Vec<i32> {
        let n = n.cast_unsigned();
        let k = k.cast_unsigned();
        let mut result = Vec::new();

        if k == 0 {
            let step = u32::pow(10, n) / 9;
            let mut value = 0;

            result.extend((0..9).map(|_| {
                value += step;

                value as i32
            }));
        } else {
            for i in 1..10 {
                Self::dfs(i, i, n - 1, k, &mut result);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #967](https://leetcode.cn/problems/numbers-with-same-consecutive-differences/description/) · [LeetCode #967](https://leetcode.com/problems/numbers-with-same-consecutive-differences/description/)。
