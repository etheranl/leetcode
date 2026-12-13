# [2844. 生成特殊数字的最少操作 (Minimum Operations to Make a Special Number)](https://leetcode.cn/problems/minimum-operations-to-make-a-special-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-a-special-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-a-special-number/description/) | 源码：[JavaScript](./2844%20Minimum%20Operations%20to%20Make%20a%20Special%20Number.js) · [Go](./2844%20Minimum%20Operations%20to%20Make%20a%20Special%20Number.go) · [Rust](./2844%20Minimum%20Operations%20to%20Make%20a%20Special%20Number.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>num</code> ，表示一个非负整数。</p>

<p>在一次操作中，您可以选择 <code>num</code> 的任意一位数字并将其删除。请注意，如果你删除 <code>num</code> 中的所有数字，则 <code>num</code> 变为 <code>0</code>。</p>

<p>返回最少需要多少次操作可以使 <code>num</code> 变成特殊数字。</p>

<p>如果整数 <code>x</code> 能被 <code>25</code> 整除，则该整数 <code>x</code> 被认为是特殊数字。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = "2245047"
<strong>输出：</strong>2
<strong>解释：</strong>删除数字 num[5] 和 num[6] ，得到数字 "22450" ，可以被 25 整除。
可以证明要使数字变成特殊数字，最少需要删除 2 位数字。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = "2908305"
<strong>输出：</strong>3
<strong>解释：</strong>删除 num[3]、num[4] 和 num[6] ，得到数字 "2900" ，可以被 25 整除。
可以证明要使数字变成特殊数字，最少需要删除 3 位数字。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = "10"
<strong>输出：</strong>1
<strong>解释：</strong>删除 num[0] ，得到数字 "0" ，可以被 25 整除。
可以证明要使数字变成特殊数字，最少需要删除 1 位数字。
</pre>

<p>&nbsp;</p>

<p><strong>提示</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 100</code></li>
	<li><code>num</code> 仅由数字 <code>'0'</code> 到 <code>'9'</code> 组成</li>
	<li><code>num</code> 不含任何前导零</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 能被 $25$ 整除即模 $25$ 为 $0$，允许删除任意位。从左到右决定保留或删除当前位， $\textit{dfs}(i,k)$ 表示处理到第 $i$ 位、当前余数为 $k$ 时的最少删除次数；删则余数不变，留则余数变为 $(k\cdot 10+d)\bmod 25$。

我们注意到，整数 $x$ 要能被 $25$ 整除，即 $x \bmod 25 = 0$。因此，我们可以设计一个函数 $\textit{dfs}(i, k)$，表示从字符串 $\textit{num}$ 的第 $i$ 位开始，且当前数字模 $25$ 的结果为 $k$ 的情况下，要使得数字变成特殊数字，最少需要删除多少位数字。那么答案为 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, k)$ 的执行逻辑如下：

- 如果 $i = n$，即已经处理完字符串 $\textit{num}$ 的所有位，那么如果 $k = 0$，则当前数字可以被 $25$ 整除，返回 $0$，否则返回 $n$；
- 否则，第 $i$ 位可以被删除，此时需要删除一位，即 $\textit{dfs}(i + 1, k) + 1$；第 $i$ 位不删除，那么 $k$ 的值变为 $(k \times 10 + \textit{num}[i]) \bmod 25$，即 $\textit{dfs}(i + 1, (k \times 10 + \textit{num}[i]) \bmod 25)$。取这两者的最小值即可。

为了防止重复计算，我们可以使用记忆化的方法优化时间复杂度。

时间复杂度 $O(25n)$，空间复杂度 $O(25n)$。其中 $n$ 是字符串 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A special number is $0$ modulo $25$, and any digits may be deleted. $\textit{dfs}(i,k)$ is the fewest deletions from index $i$ with current remainder $k$: delete the digit and keep $k$, or keep it and move to $(k\cdot 10+d)\bmod 25$.

We notice that an integer $x$ can be divisible by $25$, i.e., $x \bmod 25 = 0$. Therefore, we can design a function $\textit{dfs}(i, k)$, which represents the minimum number of digits to be deleted to make the number a special number, starting from the $i$th digit of the string $\textit{num}$, and the current number modulo $25$ is $k$. The answer is $\textit{dfs}(0, 0)$.

The execution logic of the function $\textit{dfs}(i, k)$ is as follows:

- If $i = n$, i.e., all digits of the string $\textit{num}$ have been processed, then if $k = 0$, the current number can be divisible by $25$, return $0$, otherwise return $n$;
- Otherwise, the $i$th digit can be deleted, in this case one digit needs to be deleted, i.e., $\textit{dfs}(i + 1, k) + 1$; if the $i$th digit is not deleted, then the value of $k$ becomes $(k \times 10 + \textit{num}[i]) \bmod 25$, i.e., $\textit{dfs}(i + 1, (k \times 10 + \textit{num}[i]) \bmod 25)$. Take the minimum of these two.

To prevent repeated calculations, we can use memoization to optimize the time complexity.

The time complexity is $O(25n)$, and the space complexity is $O(25n)$, where $n$ is the length of the string $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num"]) --> A["定义 dfs(i, k) 为第 i 位起余数为 k 的最少删数"]
    A --> B{"到达末尾 i == n?"}
    B -->|"是"| C["余数 k == 0 返回 0，否则返回 n"]
    B -->|"否"| D["分支一：删除当前位，dfs(i+1, k) + 1"]
    D --> E["分支二：保留当前位，dfs(i+1, (k×10 + d) mod 25)"]
    E --> F["取两分支最小值存入记忆化表 f[i][k]"]
    F --> Z(["返回 dfs(0, 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2844 Minimum Operations to Make a Special Number.js](./2844%20Minimum%20Operations%20to%20Make%20a%20Special%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-special-number/description/
 */

/**
 * @param {string} num
 * @return {number}
 */
function minimumOperations(num) {
    const n = num.length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: 25
        }, ()=>-1));
    const dfs = (i, k)=>{
        if (i === n) {
            return k === 0 ? 0 : n;
        }
        if (f[i][k] !== -1) {
            return f[i][k];
        }
        f[i][k] = dfs(i + 1, k) + 1;
        f[i][k] = Math.min(f[i][k], dfs(i + 1, (k * 10 + Number(num[i])) % 25));
        return f[i][k];
    };
    return dfs(0, 0);
}
```

### Go

> 源码：[2844 Minimum Operations to Make a Special Number.go](./2844%20Minimum%20Operations%20to%20Make%20a%20Special%20Number.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-special-number/description/

func minimumOperations(num string) int {
	n := len(num)
	f := make([][25]int, n)
	for i := range f {
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, k int) int
	dfs = func(i, k int) int {
		if i == n {
			if k == 0 {
				return 0
			}
			return n
		}
		if f[i][k] != -1 {
			return f[i][k]
		}
		f[i][k] = dfs(i+1, k) + 1
		f[i][k] = min(f[i][k], dfs(i+1, (k*10+int(num[i]-'0'))%25))
		return f[i][k]
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[2844 Minimum Operations to Make a Special Number.rs](./2844%20Minimum%20Operations%20to%20Make%20a%20Special%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-special-number/description/

impl Solution {
    pub fn minimum_operations(num: String) -> i32 {
        let n = num.len();
        let bytes = num.as_bytes();

        let mut memo = vec![vec![-1; 25]; n];

        fn dfs(i: usize, k: usize, n: usize, bytes: &[u8], memo: &mut Vec<Vec<i32>>) -> i32 {
            if i == n {
                return if k == 0 { 0 } else { n as i32 };
            }

            if memo[i][k] != -1 {
                return memo[i][k];
            }

            // delete current digit
            let mut res = dfs(i + 1, k, n, bytes, memo) + 1;

            // keep current digit
            let digit = (bytes[i] - b'0') as usize;
            let nk = (k * 10 + digit) % 25;
            res = res.min(dfs(i + 1, nk, n, bytes, memo));

            memo[i][k] = res;
            res
        }

        dfs(0, 0, n, &bytes, &mut memo)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2844](https://leetcode.cn/problems/minimum-operations-to-make-a-special-number/description/) · [LeetCode #2844](https://leetcode.com/problems/minimum-operations-to-make-a-special-number/description/)。
