# [1639. 通过给定词典构造目标字符串的方案数 (Number of Ways to Form a Target String Given a Dictionary)](https://leetcode.cn/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/description/) | 源码：[JavaScript](./1639%20Number%20of%20Ways%20to%20Form%20a%20Target%20String%20Given%20a%20Dictionary.js) · [Go](./1639%20Number%20of%20Ways%20to%20Form%20a%20Target%20String%20Given%20a%20Dictionary.go) · [Rust](./1639%20Number%20of%20Ways%20to%20Form%20a%20Target%20String%20Given%20a%20Dictionary.rs)

## 题目描述

<p>给你一个字符串列表 <code>words</code> 和一个目标字符串 <code>target</code> 。<code>words</code> 中所有字符串都 <strong>长度相同</strong>  。</p>

<p>你的目标是使用给定的 <code>words</code> 字符串列表按照下述规则构造 <code>target</code> ：</p>

<ul>
	<li>从左到右依次构造 <code>target</code> 的每一个字符。</li>
	<li>为了得到 <code>target</code> 第 <code>i</code> 个字符（下标从 <strong>0</strong> 开始），当 <code>target[i] = words[j][k]</code> 时，你可以使用 <code>words</code> 列表中第 <code>j</code> 个字符串的第 <code>k</code> 个字符。</li>
	<li>一旦你使用了 <code>words</code> 中第 <code>j</code> 个字符串的第 <code>k</code> 个字符，你不能再使用 <code>words</code> 字符串列表中任意单词的第 <code>x</code> 个字符（<code>x <= k</code>）。也就是说，所有单词下标小于等于 <code>k</code> 的字符都不能再被使用。</li>
	<li>请你重复此过程直到得到目标字符串 <code>target</code> 。</li>
</ul>

<p><strong>请注意</strong>， 在构造目标字符串的过程中，你可以按照上述规定使用 <code>words</code> 列表中 <strong>同一个字符串</strong> 的 <strong>多个字符</strong> 。</p>

<p>请你返回使用 <code>words</code> 构造 <code>target</code> 的方案数。由于答案可能会很大，请对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后返回。</p>

<p>（译者注：此题目求的是有多少个不同的 <code>k</code> 序列，详情请见示例。）</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>words = ["acca","bbbb","caca"], target = "aba"
<b>输出：</b>6
<b>解释：</b>总共有 6 种方法构造目标串。
"aba" -> 下标为 0 ("<strong>a</strong>cca")，下标为 1 ("b<strong>b</strong>bb")，下标为 3 ("cac<strong>a</strong>")
"aba" -> 下标为 0 ("<strong>a</strong>cca")，下标为 2 ("bb<strong>b</strong>b")，下标为 3 ("cac<strong>a</strong>")
"aba" -> 下标为 0 ("<strong>a</strong>cca")，下标为 1 ("b<strong>b</strong>bb")，下标为 3 ("acc<strong>a</strong>")
"aba" -> 下标为 0 ("<strong>a</strong>cca")，下标为 2 ("bb<strong>b</strong>b")，下标为 3 ("acc<strong>a</strong>")
"aba" -> 下标为 1 ("c<strong>a</strong>ca")，下标为 2 ("bb<strong>b</strong>b")，下标为 3 ("acc<strong>a</strong>")
"aba" -> 下标为 1 ("c<strong>a</strong>ca")，下标为 2 ("bb<strong>b</strong>b")，下标为 3 ("cac<strong>a</strong>")
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>words = ["abba","baab"], target = "bab"
<b>输出：</b>4
<b>解释：</b>总共有 4 种不同形成 target 的方法。
"bab" -> 下标为 0 ("<strong>b</strong>aab")，下标为 1 ("b<strong>a</strong>ab")，下标为 2 ("ab<strong>b</strong>a")
"bab" -> 下标为 0 ("<strong>b</strong>aab")，下标为 1 ("b<strong>a</strong>ab")，下标为 3 ("baa<strong>b</strong>")
"bab" -> 下标为 0 ("<strong>b</strong>aab")，下标为 2 ("ba<strong>a</strong>b")，下标为 3 ("baa<strong>b</strong>")
"bab" -> 下标为 1 ("a<strong>b</strong>ba")，下标为 2 ("ba<strong>a</strong>b")，下标为 3 ("baa<strong>b</strong>")
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>words = ["abcd"], target = "abcd"
<b>输出：</b>1
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>words = ["abab","baba","abba","baab"], target = "abba"
<b>输出：</b>16
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= words.length <= 1000</code></li>
	<li><code>1 <= words[i].length <= 1000</code></li>
	<li><code>words</code> 中所有单词长度相同。</li>
	<li><code>1 <= target.length <= 1000</code></li>
	<li><code>words[i]</code> 和 <code>target</code> 都仅包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 记忆化搜索

> **思考**
>
> 各单词等长，同一列的字母可以互换使用，列必须从左到右不降地选取。直接对单词做回溯会重复且超时。
>
> 先统计第 $j$ 列字母 $c$ 的出现次数 $\textit{cnt}[j][c]$，问题化为：匹配 $\textit{target}[i:]$ 且当前列号为 $j$。
>
> 记忆化 $\textit{dfs}(i,j)$：可跳过第 $j$ 列，或用该列匹配 $\textit{target}[i]$ 并乘上计数；边界为 $i$ 走完返回 $1$、 $j$ 走完返回 $0$。

我们注意到，字符串数组 $\textit{words}$ 中的每一个字符串长度都相同，不妨记为 $n$，那么我们可以预处理出一个二维数组 $\textit{cnt}$，其中 $\textit{cnt}[j][c]$ 表示字符串数组 $\textit{words}$ 中第 $j$ 个位置的字符 $c$ 的数量。

接下来，我们设计一个函数 $\textit{dfs}(i, j)$，表示构造 $\textit{target}[i,..]$ 且当前从 $\textit{words}$ 中选取的字符位置为 $j$ 的方案数。那么答案就是 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的计算逻辑如下：

- 如果 $i \geq m$，说明 $\textit{target}$ 中的所有字符都已经被选取，那么方案数为 $1$。
- 如果 $j \geq n$，说明 $\textit{words}$ 中的所有字符都已经被选取，那么方案数为 $0$。
- 否则，我们可以不选择 $\textit{words}$ 中的第 $j$ 个位置的字符，那么方案数为 $\textit{dfs}(i, j + 1)$；或者我们选择 $\textit{words}$ 中的第 $j$ 个位置的字符，那么方案数为 $\textit{dfs}(i + 1, j + 1) \times \textit{cnt}[j][\textit{target}[i] - 'a']$。

最后，我们返回 $\textit{dfs}(0, 0)$ 即可。注意答案的取模操作。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 为字符串 $\textit{target}$ 的长度，而 $n$ 为字符串数组 $\textit{words}$ 中每个字符串的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Memory Search

> **Thinking**
>
> Words share one length, letters in the same column are interchangeable, and columns must be taken left to right. Backtracking over words repeats work.
>
> Count letter $c$ in column $j$ as $\textit{cnt}[j][c]$. The state is “match $\textit{target}[i:]$ starting at column $j$”.
>
> Memoized $\textit{dfs}(i,j)$ either skips column $j$ or uses it for $\textit{target}[i]$ multiplied by the count. Finish $i$ yields $1$; run out of columns yields $0$.

We noticed that the length of each string in the string array $\textit{words}$ is the same, so let's remember $n$, then we can preprocess a two-dimensional array $\textit{cnt}$, where $\textit{cnt}[j][c]$ represents the string array $\textit{words}$ The number of characters $c$ in the $j$-th position of.

Next, we design a function $\textit{dfs}(i, j)$, which represents the number of schemes that construct $\textit{target}[i,..]$ and the currently selected character position from $\textit{words}$ is $j$. Then the answer is $\textit{dfs}(0, 0)$.

The calculation logic of function $\textit{dfs}(i, j)$ is as follows:

- If $i \geq m$, it means that all characters in $\textit{target}$ have been selected, then the number of schemes is $1$.
- If $j \geq n$, it means that all characters in $\textit{words}$ have been selected, then the number of schemes is $0$.
- Otherwise, we can choose not to select the character in the $j$-th position of $\textit{words}$, then the number of schemes is $\textit{dfs}(i, j + 1)$; or we choose the character in the $j$-th position of $\textit{words}$, then the number of schemes is $\textit{dfs}(i + 1, j + 1) \times \textit{cnt}[j][\textit{target}[i] - 'a']$.

Finally, we return $\textit{dfs}(0, 0)$. Note that the answer is taken in modulo operation.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ is the length of the string $\textit{target}$, and $n$ is the length of each string in the string array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长词典 words 与 target"]) --> A["预处理每列 j 各字母出现次数 cnt[j][c]"]
    A --> B["定义 DP f[i][j]: 前 j 列凑出前 i 字符方案数"]
    B --> C["初始化边界 f[0][j] = 1"]
    C --> D["转移跳过第 j 列: f[i][j] += f[i][j-1]"]
    D --> E["转移选用第 j 列: 加上 f[i-1][j-1] * cnt[j][target[i]]"]
    E --> F["每步对 1e9+7 取模直至填表结束"]
    F --> Z(["返回 f[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1639 Number of Ways to Form a Target String Given a Dictionary.js](./1639%20Number%20of%20Ways%20to%20Form%20a%20Target%20String%20Given%20a%20Dictionary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/description/
 */

/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
function numWays(words, target) {
    const m = target.length;
    const n = words[0].length;
    const f = new Array(m + 1).fill(0).map(()=>new Array(n + 1).fill(0));
    const mod = 1e9 + 7;
    for(let j = 0; j <= n; ++j){
        f[0][j] = 1;
    }
    const cnt = new Array(n).fill(0).map(()=>new Array(26).fill(0));
    for (const w of words){
        for(let j = 0; j < n; ++j){
            ++cnt[j][w.charCodeAt(j) - 97];
        }
    }
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            f[i][j] = f[i][j - 1] + f[i - 1][j - 1] * cnt[j - 1][target.charCodeAt(i - 1) - 97];
            f[i][j] %= mod;
        }
    }
    return f[m][n];
}
```

### Go

> 源码：[1639 Number of Ways to Form a Target String Given a Dictionary.go](./1639%20Number%20of%20Ways%20to%20Form%20a%20Target%20String%20Given%20a%20Dictionary.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/description/

func numWays(words []string, target string) int {
	m, n := len(target), len(words[0])
	f := make([][]int, m)
	cnt := make([][26]int, n)
	for _, w := range words {
		for j, c := range w {
			cnt[j][c-'a']++
		}
	}
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	const mod = 1e9 + 7
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i >= m {
			return 1
		}
		if j >= n {
			return 0
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		ans := dfs(i, j+1)
		ans = (ans + dfs(i+1, j+1)*cnt[j][target[i]-'a']) % mod
		f[i][j] = ans
		return ans
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[1639 Number of Ways to Form a Target String Given a Dictionary.rs](./1639%20Number%20of%20Ways%20to%20Form%20a%20Target%20String%20Given%20a%20Dictionary.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/description/

impl Solution {
    pub fn num_ways(words: Vec<String>, target: String) -> i32 {
        // Count characters in each column.

        let word_length = words.first().map_or(0, String::len);
        let mut columns = vec![[0_u16; 26]; word_length].into_boxed_slice();

        for word in words {
            for (counts, c) in columns.iter_mut().zip(word.bytes()) {
                counts[usize::from(c) - usize::from(b'a')] += 1;
            }
        }

        // Dynamic programming.

        let mut cache = vec![0_u32; target.len()].into_boxed_slice();

        for counts in &*columns {
            let mut top_left = 1;

            for (target, c) in cache.iter_mut().zip(target.bytes()) {
                let drop = u64::from(*target);
                let pick = u64::from(top_left) * u64::from(counts[usize::from(c) - usize::from(b'a')]);

                top_left = *target;
                *target = ((drop + pick) % 1_000_000_007) as _;
            }
        }

        *cache.last().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1639](https://leetcode.cn/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/description/) · [LeetCode #1639](https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/description/)。
