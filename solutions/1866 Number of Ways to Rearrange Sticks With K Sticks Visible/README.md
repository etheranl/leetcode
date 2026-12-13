# [1866. 恰有 K 根木棍可以看到的排列数目 (Number of Ways to Rearrange Sticks With K Sticks Visible)](https://leetcode.cn/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/) | 源码：[JavaScript](./1866%20Number%20of%20Ways%20to%20Rearrange%20Sticks%20With%20K%20Sticks%20Visible.js) · [Go](./1866%20Number%20of%20Ways%20to%20Rearrange%20Sticks%20With%20K%20Sticks%20Visible.go) · [Rust](./1866%20Number%20of%20Ways%20to%20Rearrange%20Sticks%20With%20K%20Sticks%20Visible.rs)

## 题目描述

<p>有 <code>n</code> 根长度互不相同的木棍，长度为从 <code>1</code> 到 <code>n</code> 的整数。请你将这些木棍排成一排，并满足从左侧 <strong>可以看到</strong> <strong>恰好</strong> <code>k</code> 根木棍。从左侧 <strong>可以看到</strong> 木棍的前提是这个木棍的 <strong>左侧</strong> 不存在比它 <strong>更长的</strong> 木棍。</p>

<ul>
	<li>例如，如果木棍排列为 <code>[<em><strong>1</strong></em>,<em><strong>3</strong></em>,2,<em><strong>5</strong></em>,4]</code> ，那么从左侧可以看到的就是长度分别为 <code>1</code>、<code>3</code> 、<code>5</code> 的木棍。</li>
</ul>

<p>给你 <code>n</code> 和 <code>k</code> ，返回符合题目要求的排列 <strong>数目</strong> 。由于答案可能很大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余 </strong>的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 3, k = 2
<strong>输出：</strong>3
<strong>解释：</strong>[<strong><em>1</em></strong>,<strong><em>3</em></strong>,2], [<em><strong>2</strong></em>,<em><strong>3</strong></em>,1] 和 [<em><strong>2</strong></em>,1,<em><strong>3</strong></em>] 是仅有的能满足恰好 2 根木棍可以看到的排列。
可以看到的木棍已经用粗体+斜体标识。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 5, k = 5
<strong>输出：</strong>1
<strong>解释：</strong>[<em><strong>1</strong></em>,<em><strong>2</strong></em>,<em><strong>3</strong></em>,<em><strong>4</strong></em>,<em><strong>5</strong></em>] 是唯一一种能满足全部 5 根木棍可以看到的排列。
可以看到的木棍已经用粗体+斜体标识。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 20, k = 11
<strong>输出：</strong>647427950
<strong>解释：</strong>总共有 647427950 (mod 10<sup>9 </sup>+ 7) 种能满足恰好有 11 根木棍可以看到的排列。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 从左侧能看到 $k$ 根的排列数，看见当且仅当它是到目前为止的最高。 $n\le 1000$，枚举排列不可行。
>
> 设 $f[i][j]$ 为 $i$ 根中恰看见 $j$ 根的方案。最长一根放在末尾则一定看见，前 $i-1$ 根看见 $j-1$ 根；否则末尾是其余 $i-1$ 种高度之一，看见数不变。按此递推到 $f[n][k]$。

我们定义 $f[i][j]$ 表示长度为 $i$ 的排列中，恰有 $j$ 根木棍可以看到的排列数目。初始时 $f[0][0]=1$，其余 $f[i][j]=0$。答案为 $f[n][k]$。

考虑最后一根木棍是否可以看到，如果可以看到，那么它一定是最长的，那么它的前面有 $i - 1$ 根木棍，恰有 $j - 1$ 根木棍可以看到，即 $f[i - 1][j - 1]$；如果最后一根木棍不可以看到，那么它可以是除了最长的木棍之外的任意一根，那么它的前面有 $i - 1$ 根木棍，恰有 $j$ 根木棍可以看到，即 $f[i - 1][j] \times (i - 1)$。

因此，状态转移方程为：

$$
f[i][j] = f[i - 1][j - 1] + f[i - 1][j] \times (i - 1)
$$

最终答案为 $f[n][k]$。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 和 $k$ 分别是题目中给定的两个整数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Count permutations of $n$ sticks where exactly $k$ are visible from the left. A stick is visible iff it is the tallest so far. $n\le 1000$ forbids listing permutations.
>
> Let $f[i][j]$ be the ways among $i$ sticks with $j$ visible. Placing the tallest last always adds a visible stick; otherwise the last height is one of the other $i-1$ values and the visible count stays the same. The recurrence yields $f[n][k]$.

We define $f[i][j]$ to represent the number of permutations of length $i$ in which exactly $j$ sticks can be seen. Initially, $f[0][0]=1$ and the rest $f[i][j]=0$. The answer is $f[n][k]$.

Consider whether the last stick can be seen. If it can be seen, it must be the longest. Then there are $i - 1$ sticks in front of it, and exactly $j - 1$ sticks can be seen, which is $f[i - 1][j - 1]$. If the last stick cannot be seen, it can be any one except the longest stick. Then there are $i - 1$ sticks in front of it, and exactly $j$ sticks can be seen, which is $f[i - 1][j] \times (i - 1)$.

Therefore, the state transition equation is:

$$
f[i][j] = f[i - 1][j - 1] + f[i - 1][j] \times (i - 1)
$$

The final answer is $f[n][k]$.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ and $k$ are the two integers given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 f[0][0] = 1, 其余为 0"]) --> A["外层循环木棍数 i = 1..n"]
    A --> B["内层循环可见数 j = 1..k"]
    B --> C["转移 f[i][j] = (f[i-1][j-1] + (i-1) × f[i-1][j]) % mod"]
    C --> B
    B --> A
    A -->|"DP 完成"| Z(["返回 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1866 Number of Ways to Rearrange Sticks With K Sticks Visible.js](./1866%20Number%20of%20Ways%20to%20Rearrange%20Sticks%20With%20K%20Sticks%20Visible.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function rearrangeSticks(n, k) {
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 1
        }, ()=>0));
    f[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= k; ++j){
            f[i][j] = (f[i - 1][j - 1] + (i - 1) * f[i - 1][j]) % mod;
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[1866 Number of Ways to Rearrange Sticks With K Sticks Visible.go](./1866%20Number%20of%20Ways%20to%20Rearrange%20Sticks%20With%20K%20Sticks%20Visible.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/

func rearrangeSticks(n int, k int) int {
	const mod = 1e9 + 7
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
	}
	f[0][0] = 1
	for i := 1; i <= n; i++ {
		for j := 1; j <= k; j++ {
			f[i][j] = (f[i-1][j-1] + (i-1)*f[i-1][j]) % mod
		}
	}
	return f[n][k]
}
```

### Rust

> 源码：[1866 Number of Ways to Rearrange Sticks With K Sticks Visible.rs](./1866%20Number%20of%20Ways%20to%20Rearrange%20Sticks%20With%20K%20Sticks%20Visible.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/

impl Solution {
    pub fn rearrange_sticks(n: i32, k: i32) -> i32 {
        const MODULUS: u64 = 1_000_000_007;

        let n = n.cast_unsigned();
        let k = k.cast_unsigned();
        let mut cache = vec![0_u64; k as _].into_boxed_slice();

        *cache.last_mut().unwrap() = 1;

        let (first, rest) = cache.split_first_mut().unwrap();

        for x in 1..u64::from(n) {
            let mut target = &mut *first;

            for next in &mut *rest {
                *target = (x * *target + *next) % MODULUS;
                target = next;
            }

            *target = (x * *target) % MODULUS;
        }

        cache[0] as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1866](https://leetcode.cn/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/) · [LeetCode #1866](https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/)。
