# [2955. 同端子串的数量 (Number of Same-End Substrings) 🔒](https://leetcode.cn/problems/number-of-same-end-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-same-end-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-same-end-substrings/description/) | 源码：[JavaScript](./2955%20Number%20of%20Same-End%20Substrings.js) · [Go](./2955%20Number%20of%20Same-End%20Substrings.go) · [Rust](./2955%20Number%20of%20Same-End%20Substrings.rs)

## 题目描述

<p>给定一个 <strong>下标从0开始</strong>&nbsp;的字符串 <code>s</code>，以及一个二维整数数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code> 表示 <code>s</code> 中从索引 <code>l<sub>i</sub></code> 开始到索引 <code>r<sub>i</sub></code> 结束的子串（<strong>包括两端</strong>），即 <code>s[l<sub>i</sub>..r<sub>i</sub>]</code>。</p>

<p>返回一个数组 <code>ans</code>，其中 <code>ans[i]</code> 是 <code>queries[i]</code> 的 <strong>同端</strong> 子串的数量。</p>

<p>如果一个&nbsp;<strong>下标从0开始 </strong>且长度为 <code>n</code> 的字符串 <code>t</code> 两端的字符相同，即 <code>t[0] == t[n - 1]</code>，则该字符串被称为 <strong>同端</strong>。</p>

<p><strong>子串</strong> 是一个字符串中连续的非空字符序列。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>s = "abcaab", queries = [[0,0],[1,4],[2,5],[0,5]]
<b>输出：</b>[1,5,5,10]
<b>解释：</b>每个查询的同端子串如下：
第一个查询：s[0..0] 是 "a"，有 1 个同端子串："<strong><u>a</u></strong>"。
第二个查询：s[1..4] 是 "bcaa"，有 5 个同端子串："<strong><u>b</u></strong>caa", "b<strong><u>c</u></strong>aa", "bc<strong><u>a</u></strong>a", "bca<strong><u>a</u></strong>", "bc<strong><u>aa</u></strong>"。
第三个查询：s[2..5] 是 "caab"，有 5 个同端子串："<strong><u>c</u></strong>aab", "c<strong><u>a</u></strong>ab", "ca<strong><u>a</u></strong>b", "caa<strong><u>b</u></strong>", "c<strong><u>aa</u></strong>b"。
第四个查询：s[0..5] 是 "abcaab"，有 10 个同端子串："<strong><u>a</u></strong>bcaab", "a<strong><u>b</u></strong>caab", "ab<strong><u>c</u></strong>aab", "abc<strong><u>a</u></strong>ab", "abca<strong><u>a</u></strong>b", "abcaa<strong><u>b</u></strong>", "abc<strong><u>aa</u></strong>b", "<strong><u>abca</u></strong>ab", "<strong><u>abcaa</u></strong>b", "a<strong><u>bcaab</u></strong>"。</pre>

<p><b>示例 2：</b></p>

<pre>
<b>输入：</b>s = "abcd", queries = [[0,3]]
<b>输出：</b>[4]
<b>解释：</b>唯一的查询是 s[0..3]，它有 4 个同端子串："<strong><u>a</u></strong>bcd", "a<strong><u>b</u></strong>cd", "ab<strong><u>c</u></strong>d", "abc<strong><u>d</u></strong>"。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>s</code> 仅包含小写英文字母。</li>
	<li><code>1 &lt;= queries.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举

> **思考**
>
> 同尾子串由区间内某字母的任意两次出现（含单字符）构成。询问多达与 $n$ 相当，不能每次重新扫描。对每个出现过的字母建前缀计数，区间内次数 $x$ 贡献 $x + C(x,2)$，即 $x(x+1)/2$，实现里写成先加区间长度再加 $C(x,2)$。
>
> 字母集合取 $\textit{set}(s)$，避免对未出现字母建 $26$ 张表。每个询问枚举实际出现的字母。

我们可以预处理出每个字母的前缀和，记录在数组 $\textit{cnt}$ 中，其中 $\textit{cnt}[i][j]$ 表示第 $i$ 个字母在前 $j$ 个字符中出现的次数。这样，对于每个区间 $[l, r]$，我们可以枚举区间中的每个字母 $c$，利用前缀和数组快速计算出 $c$ 在区间中出现的次数 $x$，我们任取其中两个，即可组成一个同尾子串，子串数为 $C_x^2=\frac{x(x-1)}{2}$，加上区间中每个字母可以单独组成同尾子串的情况，一共有 $r - l + 1$ 个字母。因此，对于每个查询 $[l, r]$，满足条件的同尾子串数为 $r - l + 1 + \sum_{c \in \Sigma} \frac{x_c(x_c-1)}{2}$，其中 $x_c$ 表示字母 $c$ 在区间 $[l, r]$ 中出现的次数。

时间复杂度 $O((n + m)|\Sigma|)$，空间复杂度 $O(n|\Sigma|)$。其中 $n$ 和 $m$ 分别为字符串 $s$ 的长度和查询数，而 $\Sigma$ 表示字符串 $s$ 中出现的字母集合，本题中 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Enumeration

> **Thinking**
>
> A same-end substring is any pair of occurrences of one letter in the range (including singles). There are as many queries as $n$, so each query cannot rescan. Prefix counts per letter turn a range frequency $x$ into $x + C(x,2)$, implemented as the interval length plus $C(x,2)$.
>
> $cs=\textit{set}(s)$ avoids allocating empty alphabets. Each query only walks letters that actually occur.

We can preprocess the prefix sum for each letter and record it in the array $\textit{cnt}$, where $\textit{cnt}[i][j]$ represents the number of times the $i$-th letter appears in the first $j$ characters. In this way, for each interval $[l, r]$, we can enumerate each letter $c$ in the interval, quickly calculate the number of times $c$ appears in the interval $x$ using the prefix sum array. We can arbitrarily choose two of them to form a tail-equal substring, the number of substrings is $C_x^2=\frac{x(x-1)}{2}$, plus the situation where each letter in the interval can form a tail-equal substring alone, there are $r - l + 1$ letters in total. Therefore, for each query $[l, r]$, the number of tail-equal substrings that meet the conditions is $r - l + 1 + \sum_{c \in \Sigma} \frac{x_c(x_c-1)}{2}$, where $x_c$ represents the number of times the letter $c$ appears in the interval $[l, r]$.

The time complexity is $O((n + m)|\Sigma|)$, and the space complexity is $O(n|\Sigma|)$, where $n$ and $m$ are the lengths of the string $s$ and the number of queries, respectively, and $\Sigma$ represents the set of letters appearing in the string $s$, in this problem $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 queries"]) --> A["预处理 26 个字母的前缀计数表 cnt"]
    A --> B["遍历查询 [l, r]，初始化当前答案 t=0"]
    B --> C["枚举字母 c，求区间次数 x = cnt[c][r+1]-cnt[c][l]"]
    C --> D["t 累加同端贡献 x×(x+1)/2"]
    D --> E{"查询全部处理完?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回全部查询结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2955 Number of Same-End Substrings.js](./2955%20Number%20of%20Same-End%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-same-end-substrings/description/
 */

function sameEndSubstringCount(s, queries) {
    const n = s.length;
    const cnt = Array.from({
        length: 26
    }, ()=>Array(n + 1).fill(0));
    for(let j = 1; j <= n; j++){
        for(let i = 0; i < 26; i++){
            cnt[i][j] = cnt[i][j - 1];
        }
        cnt[s.charCodeAt(j - 1) - 'a'.charCodeAt(0)][j]++;
    }
    const ans = [];
    for (const [l, r] of queries){
        ans.push(r - l + 1);
        for(let i = 0; i < 26; i++){
            const x = cnt[i][r + 1] - cnt[i][l];
            ans[ans.length - 1] += x * (x - 1) / 2;
        }
    }
    return ans;
}
```

### Go

> 源码：[2955 Number of Same-End Substrings.go](./2955%20Number%20of%20Same-End%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/number-of-same-end-substrings/description/

func sameEndSubstringCount(s string, queries [][]int) []int {
	n := len(s)
	cnt := make([][]int, 26)
	for i := 0; i < 26; i++ {
		cnt[i] = make([]int, n+1)
	}

	for j := 1; j <= n; j++ {
		for i := 0; i < 26; i++ {
			cnt[i][j] = cnt[i][j-1]
		}
		cnt[s[j-1]-'a'][j]++
	}

	var ans []int
	for _, q := range queries {
		l, r := q[0], q[1]
		ans = append(ans, r-l+1)
		for i := 0; i < 26; i++ {
			x := cnt[i][r+1] - cnt[i][l]
			ans[len(ans)-1] += x * (x - 1) / 2
		}
	}

	return ans
}
```

### Rust

> 源码：[2955 Number of Same-End Substrings.rs](./2955%20Number%20of%20Same-End%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-same-end-substrings/description/

impl Solution {
    pub fn same_end_substring_count(s: String, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = s.len();
        let mut cnt: Vec<Vec<i32>> = vec![vec![0; n + 1]; 26];
        for j in 1..=n {
            for i in 0..26 {
                cnt[i][j] = cnt[i][j - 1];
            }
            cnt[(s.as_bytes()[j - 1] as usize) - (b'a' as usize)][j] += 1;
        }
        let mut ans: Vec<i32> = Vec::new();
        for q in queries.iter() {
            let l = q[0] as usize;
            let r = q[1] as usize;
            let mut t = (r - l + 1) as i32;
            for i in 0..26 {
                let x = cnt[i][r + 1] - cnt[i][l];
                t += (x * (x - 1)) / 2;
            }
            ans.push(t);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2955](https://leetcode.cn/problems/number-of-same-end-substrings/description/) · [LeetCode #2955](https://leetcode.com/problems/number-of-same-end-substrings/description/)。
