# [3135. 通过添加或删除结尾字符来同化字符串 (Equalize Strings by Adding or Removing Characters at Ends) 🔒](https://leetcode.cn/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`二分查找`、`动态规划`、`滑动窗口`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/) · [LeetCode 英文题面](https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/) | 源码：[JavaScript](./3135%20Equalize%20Strings%20by%20Adding%20or%20Removing%20Characters%20at%20Ends.js) · [Go](./3135%20Equalize%20Strings%20by%20Adding%20or%20Removing%20Characters%20at%20Ends.go) · [Rust](./3135%20Equalize%20Strings%20by%20Adding%20or%20Removing%20Characters%20at%20Ends.rs)

## 题目描述

<p>给定两个字符串&nbsp;<code>initial</code> 和&nbsp;<code>target</code>，你的任务是通过一系列操作改变&nbsp;<code>initial</code>&nbsp;以使它与&nbsp;<code>target</code>&nbsp;相同。</p>

<p>在一次操作中，您只能在&nbsp;<code>initial</code> 字符串开头或结尾添加或删除一个字符。</p>

<p>返回将&nbsp;<code>initial</code>&nbsp;变为&nbsp;<code>target</code>&nbsp;所需的<strong>最小</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">initial = "abcde", target = "cdef"</span></p>

<p><strong>输出：</strong>3</p>

<p><strong>解释：</strong></p>

<p>从&nbsp;<code>initial</code>&nbsp;的开头删除 <code>'a'</code>&nbsp;和&nbsp;<code>'b'</code>&nbsp;并添加&nbsp;<code>'f'</code>&nbsp;到结尾。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">initial = "axxy", target = "yabx"</span></p>

<p><strong>输出：</strong>6</p>

<p><strong>解释：</strong></p>

<table border="1">
	<tbody>
		<tr>
			<th>操作</th>
			<th>结果字符串</th>
		</tr>
		<tr>
			<td>将&nbsp;<code>'y'</code>&nbsp;添加到开头</td>
			<td><code>"yaxxy"</code></td>
		</tr>
		<tr>
			<td>从结尾删除</td>
			<td><code>"yaxx"</code></td>
		</tr>
		<tr>
			<td>从结尾删除</td>
			<td><code>"yax"</code></td>
		</tr>
		<tr>
			<td>从结尾删除</td>
			<td><code>"ya"</code></td>
		</tr>
		<tr>
			<td>将&nbsp;<code>'b'</code>&nbsp;添加到结尾</td>
			<td><code>"yab"</code></td>
		</tr>
		<tr>
			<td>将&nbsp;<code>'x'</code> 添加到结尾</td>
			<td><code>"yabx"</code></td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">initial = "xyz", target = "xyz"</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>不需要任何操作，因为字符串已经相等。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= initial.length, target.length &lt;= 1000</code></li>
	<li><code>initial</code> 和&nbsp;<code>target</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 只能删前缀/后缀或在两端添加，本质上是保留一段公共连续子串。枚举 $\textit{initial}$ 每个子串在 $\textit{target}$ 中查找，时间为 $O(m^2n)$。
>
> 操作次数等于两端丢掉的字符数加上补齐 $\textit{target}$ 其余部分，即 $m+n-2\cdot mx$，其中 $mx$ 为最长公共子串长度。
>
> 经典 DP： $f[i][j]$ 表示以 $\textit{initial}[i-1]$ 与 $\textit{target}[j-1]$ 结尾的公共子串长，相等则由 $f[i-1][j-1]+1$ 转移。取全局最大 $mx$ 即可。

我们不妨假设字符串 $\textit{initial}$ 和 $\textit{target}$ 的长度分别为 $m$ 和 $n$。

根据题目描述，我们只需要求出 $\textit{initial}$ 和 $\textit{target}$ 的最长公共子串的长度 $mx$，那么我们可以从 $\textit{initial}$ 中删除 $m - mx$ 个字符，然后再添加 $n - mx$ 个字符，即可将 $\textit{initial}$ 转换为 $\textit{target}$，因此答案为 $m + n - 2 \times mx$。

我们可以使用动态规划的方法求出 $\textit{initial}$ 和 $\textit{target}$ 的最长公共子串的长度 $mx$。我们定义一个二维数组 $f$，其中 $f[i][j]$ 表示以 `initial[i - 1]` 和 `target[j - 1]` 结尾的最长公共子串的长度。那么我们可以得到状态转移方程：

$$
f[i][j] = \begin{cases}
f[i - 1][j - 1] + 1, & \text{if } \textit{initial}[i - 1] = \textit{target}[j - 1], \\
0, & \text{otherwise}.
\end{cases}
$$

那么 $mx = \max f[i][j]$，最终答案为 $m + n - 2 \times mx$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为字符串 $\textit{initial}$ 和 $\textit{target}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Only prefixes and suffixes may be deleted or appended, so a contiguous common substring must be kept. Testing every substring of $\textit{initial}$ inside $\textit{target}$ is $O(m^2n)$.
>
> The operation count is the discarded prefix/suffix of $\textit{initial}$ plus the missing sides of $\textit{target}$, i.e. $m+n-2\cdot mx$ for the longest common substring length $mx$.
>
> Standard DP: $f[i][j]$ is the common substring ending at $\textit{initial}[i-1]$ and $\textit{target}[j-1]$, extending when the letters match. The answer uses the global maximum $mx$.

Let's assume that the lengths of the strings $\textit{initial}$ and $\textit{target}$ are $m$ and $n$, respectively.

According to the problem description, we only need to find the length $mx$ of the longest common substring of $\textit{initial}$ and $\textit{target}$. Then, we can delete $m - mx$ characters from $\textit{initial}$ and add $n - mx$ characters to transform $\textit{initial}$ into $\textit{target}$. Therefore, the answer is $m + n - 2 \times mx$.

We can use dynamic programming to find the length $mx$ of the longest common substring of $\textit{initial}$ and $\textit{target}$. We define a two-dimensional array $f$, where $f[i][j]$ represents the length of the longest common substring ending with `initial[i - 1]` and `target[j - 1]`. Then, we can get the state transition equation:

$$
f[i][j] = \begin{cases}
f[i - 1][j - 1] + 1, & \text{if } \textit{initial}[i - 1] = \textit{target}[j - 1], \\
0, & \text{otherwise}.
\end{cases}
$$

Then $mx = \max f[i][j]$, and the final answer is $m + n - 2 \times mx$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of the strings $\textit{initial}$ and $\textit{target}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 initial 与 target"]) --> A["建二维 DP 表 f[m+1][n+1] 求最长公共子串"]
    A --> B["双重循环比较 initial[i-1] 与 target[j-1]"]
    B --> C{"字符相等?"}
    C -->|"是"| D["f[i][j] = f[i-1][j-1] + 1 并更新最大长度 mx"]
    C -->|"否"| E["子串连续中断, f[i][j] 保持 0"]
    D --> F["计算保留最长公共串的最少操作 m + n - 2*mx"]
    E --> F
    F --> Z(["返回最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3135 Equalize Strings by Adding or Removing Characters at Ends.js](./3135%20Equalize%20Strings%20by%20Adding%20or%20Removing%20Characters%20at%20Ends.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/
 */

function minOperations(initial, target) {
    const m = initial.length;
    const n = target.length;
    const f = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    let mx = 0;
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            if (initial[i - 1] === target[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
                mx = Math.max(mx, f[i][j]);
            }
        }
    }
    return m + n - 2 * mx;
}
```

### Go

> 源码：[3135 Equalize Strings by Adding or Removing Characters at Ends.go](./3135%20Equalize%20Strings%20by%20Adding%20or%20Removing%20Characters%20at%20Ends.go)

```go
// @desc see:https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/

func minOperations(initial string, target string) int {
	m, n := len(initial), len(target)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	mx := 0
	for i, a := range initial {
		for j, b := range target {
			if a == b {
				f[i+1][j+1] = f[i][j] + 1
				mx = max(mx, f[i+1][j+1])
			}
		}
	}
	return m + n - 2*mx
}
```

### Rust

> 源码：[3135 Equalize Strings by Adding or Removing Characters at Ends.rs](./3135%20Equalize%20Strings%20by%20Adding%20or%20Removing%20Characters%20at%20Ends.rs)

```rust
// @desc see:https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/

impl Solution {
    pub fn min_operations(initial: String, target: String) -> i32 {
        let a = initial.as_bytes();
        let b = target.as_bytes();
        let (m, n) = (a.len(), b.len());
        let mut f = vec![0usize; n + 1];
        let mut mx = 0usize;

        for &ca in a {
            for j in (0..n).rev() {
                if ca == b[j] {
                    f[j + 1] = f[j] + 1;
                    mx = mx.max(f[j + 1]);
                } else {
                    f[j + 1] = 0;
                }
            }
        }
        (m + n - 2 * mx) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3135](https://leetcode.cn/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/) · [LeetCode #3135](https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/description/)。
