# [1246. 删除回文子数组 (Palindrome Removal) 🔒](https://leetcode.cn/problems/palindrome-removal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-removal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-removal/description/) | 源码：[JavaScript](./1246%20Palindrome%20Removal.js) · [Go](./1246%20Palindrome%20Removal.go) · [Rust](./1246%20Palindrome%20Removal.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>，每一次操作你都可以选择并删除它的一个 <strong>回文</strong> 子数组&nbsp;<code>arr[i], arr[i+1], ..., arr[j]</code>（ <code>i &lt;= j</code>）。</p>

<p>注意，每当你删除掉一个子数组，右侧元素都会自行向前移动填补空位。</p>

<p>请你计算并返回从数组中删除所有数字所需的最少操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [1,2]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1,3,4,1,5]
<strong>输出：</strong>3
<strong>解释：</strong>先删除 [4]，然后删除 [1,3,1]，最后再删除 [5]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 100</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（区间 DP）

> **思考**
>
> 每次可删一段回文， $n \le 100$，求最少次数。区间删除的最优子结构适合区间 DP： $f[i][j]$ 为清空 $\textit{arr}[i..j]$ 的最少次数。
>
> 两端相等时可与内区间一并删掉；否则枚举拆点 $k$，把区间拆成两段分别删除。按区间长度填表，使更短区间先算完。 $n^3$ 在 $100$ 下可接受。

我们定义 $f[i][j]$ 表示删除下标区间 $[i,..j]$ 内的所有数字所需的最少操作次数。初始时 $f[i][i] = 1$，表示只有一个数字时，需要执行一次删除操作。

对于 $f[i][j]$，如果 $i + 1 = j$，即只有两个数字时，如果 $\textit{arr}[i]=\textit{arr}[j]$，则 $f[i][j] = 1$，否则 $f[i][j] = 2$。

对于超过两个数字的情况，如果 $\textit{arr}[i]=\textit{arr}[j]$，那么 $f[i][j]$ 可以取 $f[i + 1][j - 1]$，或者我们可以在下标范围 $[i,..j-1]$ 范围内枚举 $k$，取 $f[i][k] + f[k + 1][j]$ 的最小值。将最小值赋给 $f[i][j]$。

答案即为 $f[0][n - 1]$。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Interval DP)

> **Thinking**
>
> Each move deletes a palindromic subarray. $n \le 100$. Optimal substructure on intervals suggests DP: $f[i][j]$ is the fewest moves to clear $\textit{arr}[i..j]$.
>
> Equal ends may vanish with the inner interval; otherwise we split at $k$ and clear the two sides separately. Filling by interval length makes shorter intervals ready. $n^3$ is acceptable at $n=100$.

We define $f[i][j]$ as the minimum number of operations required to delete all numbers in the index range $[i,..j]$. Initially, $f[i][i] = 1$, which means that when there is only one number, one deletion operation is needed.

For $f[i][j]$, if $i + 1 = j$, i.e., there are only two numbers, if $\textit{arr}[i]=\textit{arr}[j]$, then $f[i][j] = 1$, otherwise $f[i][j] = 2$.

For the case of more than two numbers, if $\textit{arr}[i]=\textit{arr}[j]$, then $f[i][j]$ can be $f[i + 1][j - 1]$, or we can enumerate $k$ in the index range $[i,..j-1]$, take the minimum value of $f[i][k] + f[k + 1][j]$. Assign the minimum value to $f[i][j]$.

The answer is $f[0][n - 1]$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["初始化区间 DP 表 f[i][i] = 1"]
    A --> B["逆序枚举左端 i，顺序枚举右端 j"]
    B --> C{"arr[i] 等于 arr[j]?"}
    C -->|"是"| D["候选值取内部区间 f[i+1][j-1]（长为 2 时为 1）"]
    C -->|"否"| E["候选值设为无穷大"]
    D --> F["枚举分割点 k 取 min(f[i][k] + f[k+1][j])"]
    E --> F
    F --> Z(["填表结束返回 f[0][n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1246 Palindrome Removal.js](./1246%20Palindrome%20Removal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-removal/description/
 */

function minimumMoves(arr) {
    const n = arr.length;
    const f = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for(let i = 0; i < n; ++i){
        f[i][i] = 1;
    }
    for(let i = n - 2; i >= 0; --i){
        for(let j = i + 1; j < n; ++j){
            if (i + 1 === j) {
                f[i][j] = arr[i] === arr[j] ? 1 : 2;
            } else {
                let t = arr[i] === arr[j] ? f[i + 1][j - 1] : Infinity;
                for(let k = i; k < j; ++k){
                    t = Math.min(t, f[i][k] + f[k + 1][j]);
                }
                f[i][j] = t;
            }
        }
    }
    return f[0][n - 1];
}
```

### Go

> 源码：[1246 Palindrome Removal.go](./1246%20Palindrome%20Removal.go)

```go
// @desc see:https://leetcode.com/problems/palindrome-removal/description/

func minimumMoves(arr []int) int {
	n := len(arr)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		f[i][i] = 1
	}
	for i := n - 2; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			if i+1 == j {
				f[i][j] = 2
				if arr[i] == arr[j] {
					f[i][j] = 1
				}
			} else {
				t := 1 << 30
				if arr[i] == arr[j] {
					t = f[i+1][j-1]
				}
				for k := i; k < j; k++ {
					t = min(t, f[i][k]+f[k+1][j])
				}
				f[i][j] = t
			}
		}
	}
	return f[0][n-1]
}
```

### Rust

> 源码：[1246 Palindrome Removal.rs](./1246%20Palindrome%20Removal.rs)

```rust
// @desc see:https://leetcode.com/problems/palindrome-removal/description/

impl Solution {
    pub fn minimum_moves(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let mut memo = vec![vec![0; n + 1]; n];
        Self::dp(0, n, &mut memo, &arr, n)
    }
    fn dp(start: usize, size: usize, memo: &mut Vec<Vec<i32>>, arr: &[i32], n: usize) -> i32 {
        if size <= 1 {
            1
        } else {
            if memo[start][size] != 0 {
                memo[start][size]
            } else {
                let mut res = std::i32::MAX;
                if arr[start] == arr[start + size - 1] {
                    res = res.min(Self::dp(start + 1, size - 2, memo, arr, n));
                }
                for lsize in 1..size {
                    let rsize = size - lsize;
                    let l = Self::dp(start, lsize, memo, arr, n);
                    let r = Self::dp(start + lsize, rsize, memo, arr, n);
                    res = res.min(l + r);
                }
                memo[start][size] = res;
                res
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1246](https://leetcode.cn/problems/palindrome-removal/description/) · [LeetCode #1246](https://leetcode.com/problems/palindrome-removal/description/)。
