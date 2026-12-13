# [3335. 字符串转换后的长度 I (Total Characters in String After Transformations I)](https://leetcode.cn/problems/total-characters-in-string-after-transformations-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`动态规划`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/total-characters-in-string-after-transformations-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-characters-in-string-after-transformations-i/description/) | 源码：[JavaScript](./3335%20Total%20Characters%20in%20String%20After%20Transformations%20I.js) · [Go](./3335%20Total%20Characters%20in%20String%20After%20Transformations%20I.go) · [Rust](./3335%20Total%20Characters%20in%20String%20After%20Transformations%20I.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>t</code>，表示要执行的<strong> 转换 </strong>次数。每次 <strong>转换 </strong>需要根据以下规则替换字符串 <code>s</code> 中的每个字符：</p>

<ul>
	<li>如果字符是 <code>'z'</code>，则将其替换为字符串 <code>"ab"</code>。</li>
	<li>否则，将其替换为字母表中的<strong>下一个</strong>字符。例如，<code>'a'</code> 替换为 <code>'b'</code>，<code>'b'</code> 替换为 <code>'c'</code>，依此类推。</li>
</ul>

<p>返回<strong> 恰好 </strong>执行 <code>t</code> 次转换后得到的字符串的 <strong>长度</strong>。</p>

<p>由于答案可能非常大，返回其对 <code>10<sup>9</sup> + 7</code> 取余的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcyy", t = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>第一次转换 (t = 1)</strong>
    <ul>
    	<li><code>'a'</code> 变为 <code>'b'</code></li>
    	<li><code>'b'</code> 变为 <code>'c'</code></li>
    	<li><code>'c'</code> 变为 <code>'d'</code></li>
    	<li><code>'y'</code> 变为 <code>'z'</code></li>
    	<li><code>'y'</code> 变为 <code>'z'</code></li>
    	<li>第一次转换后的字符串为：<code>"bcdzz"</code></li>
    </ul>
    </li>
    <li><strong>第二次转换 (t = 2)</strong>
    <ul>
    	<li><code>'b'</code> 变为 <code>'c'</code></li>
    	<li><code>'c'</code> 变为 <code>'d'</code></li>
    	<li><code>'d'</code> 变为 <code>'e'</code></li>
    	<li><code>'z'</code> 变为 <code>"ab"</code></li>
    	<li><code>'z'</code> 变为 <code>"ab"</code></li>
    	<li>第二次转换后的字符串为：<code>"cdeabab"</code></li>
    </ul>
    </li>
    <li><strong>最终字符串长度</strong>：字符串为 <code>"cdeabab"</code>，长度为 7 个字符。</li>

</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "azbk", t = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>第一次转换 (t = 1)</strong>
    <ul>
    	<li><code>'a'</code> 变为 <code>'b'</code></li>
    	<li><code>'z'</code> 变为 <code>"ab"</code></li>
    	<li><code>'b'</code> 变为 <code>'c'</code></li>
    	<li><code>'k'</code> 变为 <code>'l'</code></li>
    	<li>第一次转换后的字符串为：<code>"babcl"</code></li>
    </ul>
    </li>
    <li><strong>最终字符串长度</strong>：字符串为 <code>"babcl"</code>，长度为 5 个字符。</li>

</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= t &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 每次把字母后移一位， $\texttt{z}$ 变成 $\texttt{ab}$。 $t \le 10^5$，不能对字符串本身模拟。
>
> 长度只依赖 $26$ 个字母的计数。令 $f[i][j]$ 为 $i$ 次变换后字母 $j$ 的个数： $\texttt{z}$ 贡献给 $\texttt{a}$ 与 $\texttt{b}$，其余由前一字母移来。
>
> 答案为 $f[t]$ 各维之和，并对 $10^9+7$ 取模。

我们定义 $f[i][j]$ 表示经过 $i$ 次转换后，字母表中第 $j$ 个字母的个数。初始时 $f[0][j]$ 为字符串 $s$ 中字母表中第 $j$ 个字母的个数。

每次转换后，字母表中第 $j$ 个字母的个数可以通过以下方式计算：

$$
\begin{align*}
f[i][0] &= f[i - 1][25] \\
f[i][1] &= f[i - 1][0] + f[i - 1][25] \\
f[i][2] &= f[i - 1][1] \\
f[i][3] &= f[i - 1][2] \\
&\vdots \\
f[i][25] &= f[i - 1][24]
\end{align*}
$$

答案为 $f[t][0] + f[t][1] + \ldots + f[t][25]$。

由于答案可能非常大，我们需要对 $10^9 + 7$ 取模。

时间复杂度 $O(t|\Sigma|)$，空间复杂度 $O(t|\Sigma|)$。其中 $|\Sigma|$ 为字母表的大小。

## Solution Explanation (English)

### Solution 1: Recurrence

> **Thinking**
>
> Each step shifts a letter forward, and $\texttt{z}$ becomes $\texttt{ab}$. With $t \le 10^5$ we cannot rewrite the string.
>
> Only the $26$ letter counts matter. $f[i][j]$ is the count of letter $j$ after $i$ steps: $\texttt{z}$ feeds $\texttt{a}$ and $\texttt{b}$, and every other letter comes from the previous one.
>
> The answer is the sum of $f[t]$, taken modulo $10^9+7$.

We define $f[i][j]$ to represent the count of the $j$-th letter in the alphabet after $i$ transformations. Initially, $f[0][j]$ is the count of the $j$-th letter in the string $s$.

After each transformation, the count of the $j$-th letter in the alphabet can be calculated as follows:

$$
\begin{align*}
f[i][0] &= f[i - 1][25] \\
f[i][1] &= f[i - 1][0] + f[i - 1][25] \\
f[i][2] &= f[i - 1][1] \\
f[i][3] &= f[i - 1][2] \\
&\vdots \\
f[i][25] &= f[i - 1][24]
\end{align*}
$$

The answer is $f[t][0] + f[t][1] + \ldots + f[t][25]$.

Since the answer can be very large, we take the result modulo $10^9 + 7$.

The time complexity is $O(t|\Sigma|)$, and the space complexity is $O(t|\Sigma|)$, where $|\Sigma|$ is the size of the alphabet.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与变换次数 t"]) --> A["统计 s 中 26 个字母出现次数存入 f[0]"]
    A --> B["循环变换步数 i = 1..t"]
    B --> C["字母 a 与 b 接收上一轮 z 的计数（b 另加 a 的计数）"]
    C --> D["其余字母 j = 2..25 直接继承 f[i - 1][j - 1]"]
    D --> E["对所有状态值取模 10^9 + 7"]
    E --> B
    B --> Z(["累加 f[t] 全部 26 维计数取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3335 Total Characters in String After Transformations I.js](./3335%20Total%20Characters%20in%20String%20After%20Transformations%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-characters-in-string-after-transformations-i/description/
 */

/**
 * @param {string} s
 * @param {number} t
 * @return {number}
 */
function lengthAfterTransformations(s, t) {
    const mod = 1_000_000_007;
    const f = Array.from({
        length: t + 1
    }, ()=>Array(26).fill(0));
    for (const c of s){
        f[0][c.charCodeAt(0) - 'a'.charCodeAt(0)]++;
    }
    for(let i = 1; i <= t; i++){
        f[i][0] = f[i - 1][25] % mod;
        f[i][1] = (f[i - 1][0] + f[i - 1][25]) % mod;
        for(let j = 2; j < 26; j++){
            f[i][j] = f[i - 1][j - 1] % mod;
        }
    }
    let ans = 0;
    for(let j = 0; j < 26; j++){
        ans = (ans + f[t][j]) % mod;
    }
    return ans;
}
```

### Go

> 源码：[3335 Total Characters in String After Transformations I.go](./3335%20Total%20Characters%20in%20String%20After%20Transformations%20I.go)

```go
// @desc see:https://leetcode.com/problems/total-characters-in-string-after-transformations-i/description/

func lengthAfterTransformations(s string, t int) int {
	const mod = 1_000_000_007
	f := make([][]int, t+1)
	for i := range f {
		f[i] = make([]int, 26)
	}

	for _, c := range s {
		f[0][c-'a']++
	}

	for i := 1; i <= t; i++ {
		f[i][0] = f[i-1][25] % mod
		f[i][1] = (f[i-1][0] + f[i-1][25]) % mod
		for j := 2; j < 26; j++ {
			f[i][j] = f[i-1][j-1] % mod
		}
	}

	ans := 0
	for j := 0; j < 26; j++ {
		ans = (ans + f[t][j]) % mod
	}
	return ans
}
```

### Rust

> 源码：[3335 Total Characters in String After Transformations I.rs](./3335%20Total%20Characters%20in%20String%20After%20Transformations%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/total-characters-in-string-after-transformations-i/description/

impl Solution {
    fn add(mut lhs: u32, rhs: u32) -> u32 {
        const MODULUS: u32 = 1_000_000_007;

        lhs += rhs;

        lhs.checked_sub(MODULUS).unwrap_or(lhs)
    }

    pub fn length_after_transformations(s: String, t: i32) -> i32 {
        let t = t.cast_unsigned() as usize;
        let mut counts = [0_u32; 26];

        for c in s.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        let mut cursor = 0_usize;

        for _ in 0..t {
            let next_cursor = cursor.checked_sub(1).unwrap_or(25);

            counts[cursor] = Self::add(counts[cursor], counts[next_cursor]);
            cursor = next_cursor;
        }

        counts.iter().copied().fold(0, Self::add).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3335](https://leetcode.cn/problems/total-characters-in-string-after-transformations-i/description/) · [LeetCode #3335](https://leetcode.com/problems/total-characters-in-string-after-transformations-i/description/)。
