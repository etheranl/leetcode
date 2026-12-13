# [60. 排列序列 (Permutation Sequence)](https://leetcode.cn/problems/permutation-sequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/permutation-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/permutation-sequence/description/) | 源码：[JavaScript](./60%20Permutation%20Sequence.js) · [Go](./60%20Permutation%20Sequence.go) · [Rust](./60%20Permutation%20Sequence.rs)

## 题目描述

<p>给出集合 <code>[1,2,3,...,n]</code>，其所有元素共有 <code>n!</code> 种排列。</p>

<p>按大小顺序列出所有排列情况，并一一标记，当 <code>n = 3</code> 时, 所有排列如下：</p>

<ol>
	<li><code>"123"</code></li>
	<li><code>"132"</code></li>
	<li><code>"213"</code></li>
	<li><code>"231"</code></li>
	<li><code>"312"</code></li>
	<li><code>"321"</code></li>
</ol>

<p>给定 <code>n</code> 和 <code>k</code>，返回第 <code>k</code> 个排列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 3
<strong>输出：</strong>"213"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4, k = 9
<strong>输出：</strong>"2314"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 1
<strong>输出：</strong>"123"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 9</code></li>
	<li><code>1 <= k <= n!</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 第 $k$ 个排列不必先列出前面的 $k-1$ 个。若生成全部 $n!$ 种排列再按下标取值， $n \le 9$ 时可以枚举完，但其余排列都用不上。
>
> 确定某一位后，剩余数字的排列恰好占 $(n-i-1)!$ 种。用 $k$ 与这个块大小比较，即可知道当前位应取第几个尚未使用的数字，并一次性跳过整块。
>
> 为此从左到右填每一位，用阶乘定位、用 $\textit{vis}$ 记录已用数字，时间 $O(n^2)$。

我们知道，集合 $[1,2,..n]$ 一共有 $n!$ 种排列，如果我们确定首位，那剩余位能组成的排列数量为 $(n-1)!$。

因此，我们枚举每一位 $i$，如果此时 $k$ 大于当前位置确定后的排列数量，那么我们可以直接减去这个数量；否则，说明我们找到了当前位置的数。

对于每一位 $i$，其中 $0 \leq i \lt n$，剩余位能组成的排列数量为 $(n-i-1)!$，我们记为 $\textit{fact}$。过程中已使用的数记录在 $\textit{vis}$ 中。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The first idea is to generate all $n!$ permutations and pick the $k$-th. $n \le 9$, so $9!$ would pass, but we never need the other permutations.
>
> The waste is listing then selecting. After the first digit is fixed, the rest form $(n-1)!$ permutations; comparing $k$ with that block size tells us which unused number goes here.
>
> So we enumerate each position left to right, skip whole blocks with factorials, and mark used numbers in $\textit{vis}$. Time $O(n^2)$.

We know that the set $[1,2,..n]$ has a total of $n!$ permutations. If we determine the first digit, the number of permutations that the remaining digits can form is $(n-1)!$.

Therefore, we enumerate each digit $i$. If $k$ is greater than the number of permutations after the current position is determined, then we can directly subtract this number; otherwise, it means that we have found the number at the current position.

For each digit $i$, where $0 \leq i < n$, the number of permutations that the remaining digits can form is $(n-i-1)!$, which we denote as $\textit{fact}$. The numbers used in the process are recorded in $\textit{vis}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与序号 k"]) --> A["预处理阶乘表 fact 与数字表 digits, 令 k--"]
    A --> B["从高位向低位循环 i = n..1"]
    B --> C["计算块索引 idx = k / fact[i-1] 取整"]
    C --> D["取出并移除 digits[idx] 拼入结果"]
    D --> E["更新余数 k %= fact[i-1]"]
    E --> B
    B -->|"全部 n 位确定"| Z(["返回第 k 个排列字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[60 Permutation Sequence.js](./60%20Permutation%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/permutation-sequence/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getPermutation = function (n, k) {
  const digits = [], fact = [1];
  for (let i = 1; i <= n; i++) {
    digits.push(i);
    fact[i] = fact[i - 1] * i;
  }
  k--;
  let result = '';
  for (let i = n; i >= 1; i--) {
    const idx = Math.floor(k / fact[i - 1]);
    k %= fact[i - 1];
    result += digits.splice(idx, 1)[0];
  }
  return result;
};
```

### Go

> 源码：[60 Permutation Sequence.go](./60%20Permutation%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/permutation-sequence/description/

func getPermutation(n int, k int) string {
	ans := make([]byte, n)
	vis := make([]bool, n+1)
	for i := 0; i < n; i++ {
		fact := 1
		for j := 1; j < n-i; j++ {
			fact *= j
		}
		for j := 1; j <= n; j++ {
			if !vis[j] {
				if k > fact {
					k -= fact
				} else {
					ans[i] = byte('0' + j)
					vis[j] = true
					break
				}
			}
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[60 Permutation Sequence.rs](./60%20Permutation%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/permutation-sequence/description/

impl Solution {
    pub fn get_permutation(n: i32, k: i32) -> String {
        let mut k = k;
        let mut ans = String::new();
        let mut fact = vec![1; n as usize];
        for i in 1..n as usize {
            fact[i] = fact[i - 1] * (i as i32);
        }
        let mut vis = vec![false; n as usize + 1];

        for i in 0..n as usize {
            let cnt = fact[(n as usize) - i - 1];
            for j in 1..=n {
                if vis[j as usize] {
                    continue;
                }
                if k > cnt {
                    k -= cnt;
                } else {
                    ans.push_str(&j.to_string());
                    vis[j as usize] = true;
                    break;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #60](https://leetcode.cn/problems/permutation-sequence/description/) · [LeetCode #60](https://leetcode.com/problems/permutation-sequence/description/)。
