# [2983. 回文串重新排列查询 (Palindrome Rearrangement Queries)](https://leetcode.cn/problems/palindrome-rearrangement-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-rearrangement-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-rearrangement-queries/description/) | 源码：[JavaScript](./2983%20Palindrome%20Rearrangement%20Queries.js) · [Go](./2983%20Palindrome%20Rearrangement%20Queries.go) · [Rust](./2983%20Palindrome%20Rearrangement%20Queries.rs)

## 题目描述

<p>给你一个长度为 <strong>偶数</strong>&nbsp;<code>n</code>&nbsp;，下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>同时给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [a<sub>i</sub>, b<sub>i</sub>, c<sub>i</sub>, d<sub>i</sub>]</code>&nbsp;。</p>

<p>对于每个查询&nbsp;<code>i</code>&nbsp;，你需要执行以下操作：</p>

<ul>
	<li>将下标在范围&nbsp;<code>0 &lt;= a<sub>i</sub> &lt;= b<sub>i</sub> &lt; n / 2</code>&nbsp;内的&nbsp;<strong>子字符串</strong>&nbsp;<code>s[a<sub>i</sub>:b<sub>i</sub>]</code>&nbsp;中的字符重新排列。</li>
	<li>将下标在范围 <code>n / 2 &lt;= c<sub>i</sub> &lt;= d<sub>i</sub> &lt; n</code>&nbsp;内的 <strong>子字符串</strong>&nbsp;<code>s[c<sub>i</sub>:d<sub>i</sub>]</code>&nbsp;中的字符重新排列。</li>
</ul>

<p>对于每个查询，你的任务是判断执行操作后能否让 <code>s</code>&nbsp;变成一个 <strong>回文串</strong> 。</p>

<p>每个查询与其他查询都是 <strong>独立的</strong>&nbsp;。</p>

<p>请你返回一个下标从 <strong>0</strong>&nbsp;开始的数组<em>&nbsp;</em><code>answer</code>&nbsp;，如果第&nbsp;<code>i</code>&nbsp;个查询执行操作后，可以将&nbsp;<code>s</code>&nbsp;变为一个回文串，那么<em>&nbsp;</em><code>answer[i] =&nbsp;true</code>，否则为<em>&nbsp;</em><code>false</code>&nbsp;。</p>

<ul>
	<li><strong>子字符串</strong>&nbsp;指的是一个字符串中一段连续的字符序列。</li>
	<li><code>s[x:y]</code>&nbsp;表示 <code>s</code>&nbsp;中从下标 <code>x</code>&nbsp;到 <code>y</code>&nbsp;且两个端点 <strong>都包含</strong>&nbsp;的子字符串。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s = "abcabc", queries = [[1,1,3,5],[0,2,5,5]]
<b>输出：</b>[true,true]
<b>解释：</b>这个例子中，有 2 个查询：
第一个查询：
- a<sub>0</sub> = 1, b<sub>0</sub> = 1, c<sub>0</sub> = 3, d<sub>0</sub> = 5
- 你可以重新排列 s[1:1] =&gt; a<em><strong>b</strong></em>cabc 和 s[3:5] =&gt; abc<em><strong>abc</strong></em>&nbsp;。
- 为了让 s 变为回文串，s[3:5] 可以重新排列得到 =&gt; abc<strong><em>cba </em></strong>。
- 现在 s 是一个回文串。所以 answer[0] = true 。
第二个查询：
- a<sub>1</sub> = 0, b<sub>1</sub> = 2, c<sub>1</sub> = 5, d<sub>1</sub> = 5.
- 你可以重新排列 s[0:2] =&gt; <em><strong>abc</strong></em>abc 和 s[5:5] =&gt; abcab<strong><em>c</em></strong>&nbsp;。
- 为了让 s 变为回文串，s[0:2] 可以重新排列得到 =&gt; <em><strong>cba</strong></em>abc 。
- 现在 s 是一个回文串，所以 answer[1] = true 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "abbcdecbba", queries = [[0,2,7,9]]
<b>输出：</b>[false]
<b>解释：</b>这个示例中，只有一个查询。
a<sub>0</sub> = 0, b<sub>0</sub> = 2, c<sub>0</sub> = 7, d<sub>0</sub> = 9.
你可以重新排列 s[0:2] =&gt; <em><strong>abb</strong></em>cdecbba 和 s[7:9] =&gt; abbcdec<em><strong>bba</strong></em>&nbsp;。
无法通过重新排列这些子字符串使 s 变为一个回文串，因为 s[3:6] 不是一个回文串。
所以 answer[0] = false 。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>s = "acbcab", queries = [[1,2,4,5]]
<b>输出：</b>[true]
<strong>解释：</strong>这个示例中，只有一个查询。
a<sub>0</sub> = 1, b<sub>0</sub> = 2, c<sub>0</sub> = 4, d<sub>0</sub> = 5.
你可以重新排列 s[1:2] =&gt; a<em><strong>cb</strong></em>cab 和 s[4:5] =&gt; acbc<strong><em>ab</em></strong>&nbsp;。
为了让 s 变为回文串，s[1:2] 可以重新排列得到 =&gt; a<em><strong>bc</strong></em>cab<code>&nbsp;</code>。
然后 s[4:5] 重新排列得到 abcc<em><strong>ba</strong></em>&nbsp;。
现在 s 是一个回文串，所以 answer[0] = true 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 4</code></li>
	<li><code>a<sub>i</sub> == queries[i][0], b<sub>i</sub> == queries[i][1]</code></li>
	<li><code>c<sub>i</sub> == queries[i][2], d<sub>i</sub> == queries[i][3]</code></li>
	<li><code>0 &lt;= a<sub>i</sub> &lt;= b<sub>i</sub> &lt; n / 2</code></li>
	<li><code>n / 2 &lt;= c<sub>i</sub> &lt;= d<sub>i</sub> &lt; n </code></li>
	<li><code>n</code>&nbsp;是一个偶数。</li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 分类讨论

> **思考**
>
> 每次可重排 $s$ 的两段（左半一段、右半一段），问能否变成回文。询问 $10^5$，必须预处理。把右半反转成 $t$ 后，问题变为：两段可重排的区间能否让 $s$ 与 $t$ 处处相等。
>
> 前缀字符计数比较可重排区间的多重集，前缀不等位数 $\textit{diff}$ 检查不可动区间是否已对齐。按两区间包含、分离、交错分类，减去重叠后再比剩余计数。

我们记字符串 $s$ 的长度为 $n$，那么一半的长度为 $m = \frac{n}{2}$。接下来，我们把字符串 $s$ 分成长度相等的两段，其中第二段反转后得到字符串 $t$，第一段记为 $s$。那么对于每个查询 $[a_i, b_i, c_i, d_i]$，其中 $c_i$ 和 $d_i$ 需要变换为 $n - 1 - d_i$ 和 $n - 1 - c_i$。问题转化为：对于每个查询 $[a_i, b_i, c_i, d_i]$，判断 $s[a_i, b_i]$ 和 $t[c_i, d_i]$ 是否可以通过重新排列，使得字符串 $s$ 和 $t$ 相等。

我们预处理以下信息：

1. 字符串 $s$ 的前缀和数组 $\textit{pre}_1$，其中 $\textit{pre}_1[i][j]$ 表示字符串 $s$ 前 $i$ 个字符中字符 $j$ 的数量；
2. 字符串 $t$ 的前缀和数组 $\textit{pre}_2$，其中 $\textit{pre}_2[i][j]$ 表示字符串 $t$ 前 $i$ 个字符中字符 $j$ 的数量；
3. 字符串 $s$ 和 $t$ 的差异数组 $\textit{diff}$，其中 $\textit{diff}[i]$ 表示字符串 $s$ 和 $t$ 的前 $i$ 个字符中不同的字符数量。

对于每个查询 $[a_i, b_i, c_i, d_i]$，我们不妨假设 $a_i \le c_i$，那么我们需要讨论以下几种情况：

1. 字符串 $s$ 和 $t$ 的前缀子串 $s[..a_i-1]$ 和 $t[..a_i-1]$ 必须相等，并且后缀子串 $s[\max(b_i, d_i)+1..]$ 和 $t[\max(b_i, d_i)..]$ 也必须相等，否则无法通过重新排列使得字符串 $s$ 和 $t$ 相等；
1. 如果 $d_i \le b_i$，说明区间 $[a_i, b_i]$ 包含区间 $[c_i, d_i]$，那么如果 $s[a_i, b_i]$ 和 $t[a_i, b_i]$ 这两个子串包含的字符数量相同，那么就可以通过重新排列使得字符串 $s$ 和 $t$ 相等，否则无法通过重新排列使得字符串 $s$ 和 $t$ 相等；
1. 如果 $b_i < c_i$，说明区间 $[a_i, b_i]$ 和区间 $[c_i, d_i]$ 不相交，那么 $s[b_i+1, c_i-1]$ 和 $t[b_i+1, c_i-1]$ 这两个子串必须相等，并且 $s[a_i, b_i]$ 和 $t[a_i, b_i]$ 这两个子串必须相等，同时 $s[c_i, d_i]$ 和 $t[c_i, d_i]$ 这两个子串必须相等，否则无法通过重新排列使得字符串 $s$ 和 $t$ 相等。
1. 如果 $c_i \le b_i < d_i$，说明区间 $[a_i, b_i]$ 和区间 $[c_i, d_i]$ 相交，那么 $s[a_i, b_i]$ 包含的字符，减去 $t[a_i, c_i-1]$ 包含的字符，必须等于 $t[c_i, d_i]$ 包含的字符，减去 $s[b_i+1, d_i]$ 包含的字符，否则无法通过重新排列使得字符串 $s$ 和 $t$ 相等。

基于上述分析，我们遍历每个查询 $[a_i, b_i, c_i, d_i]$，判断是否满足上述条件即可。

时间复杂度 $O((n + q)|\Sigma|)$，空间复杂度 $O(n|\Sigma|)$。其中 $n$ 和 $q$ 分别是字符串 $s$ 的长度和查询数组 $\textit{queries}$ 的长度；而 $|\Sigma|$ 是字符集的大小，本题中字符集为小写英文字母，因此 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Case Discussion

> **Thinking**
>
> Each query may rearrange one segment in the left half and one in the right half, asking whether $s$ can become a palindrome. With $10^5$ queries this must be offline. Reverse the right half into $t$; the question is whether the two rearrangeable ranges can make $s$ and $t$ identical.
>
> Prefix letter counts compare multisets on those ranges; a prefix mismatch array $\textit{diff}$ checks that frozen positions already match. Cases (containment, disjoint, overlap) subtract the overlap and compare the remainders.

Let's denote the length of string $s$ as $n$, then half of the length is $m = \frac{n}{2}$. Next, we divide string $s$ into two equal-length segments, where the second segment is reversed to get string $t$, and the first segment remains as $s$. For each query $[a_i, b_i, c_i, d_i]$, where $c_i$ and $d_i$ need to be transformed to $n - 1 - d_i$ and $n - 1 - c_i$. The problem is transformed into: for each query $[a_i, b_i, c_i, d_i]$, determine whether $s[a_i, b_i]$ and $t[c_i, d_i]$ can be rearranged to make strings $s$ and $t$ equal.

We preprocess the following information:

1. The prefix sum array $\textit{pre}_1$ of string $s$, where $\textit{pre}_1[i][j]$ represents the quantity of character $j$ in the first $i$ characters of string $s$;
2. The prefix sum array $\textit{pre}_2$ of string $t$, where $\textit{pre}_2[i][j]$ represents the quantity of character $j$ in the first $i$ characters of string $t$;
3. The difference array $\textit{diff}$ of strings $s$ and $t$, where $\textit{diff}[i]$ represents the quantity of different characters in the first $i$ characters of strings $s$ and $t$.

For each query $[a_i, b_i, c_i, d_i]$, let's assume $a_i \le c_i$, then we need to discuss the following cases:

1. The prefix substrings $s[..a_i-1]$ and $t[..a_i-1]$ of strings $s$ and $t$ must be equal, and the suffix substrings $s[\max(b_i, d_i)+1..]$ and $t[\max(b_i, d_i)..]$ must also be equal, otherwise, it is impossible to rearrange to make strings $s$ and $t$ equal;
2. If $d_i \le b_i$, it means the interval $[a_i, b_i]$ contains the interval $[c_i, d_i]$. If the substrings $s[a_i, b_i]$ and $t[a_i, b_i]$ contain the same quantity of characters, then it is possible to rearrange to make strings $s$ and $t$ equal, otherwise, it is impossible;
3. If $b_i < c_i$, it means the intervals $[a_i, b_i]$ and $[c_i, d_i]$ do not intersect. Then the substrings $s[b_i+1, c_i-1]$ and $t[b_i+1, c_i-1]$ must be equal, and the substrings $s[a_i, b_i]$ and $t[a_i, b_i]$ must be equal, and the substrings $s[c_i, d_i]$ and $t[c_i, d_i]$ must be equal, otherwise, it is impossible to rearrange to make strings $s$ and $t$ equal.
4. If $c_i \le b_i < d_i$, it means the intervals $[a_i, b_i]$ and $[c_i, d_i]$ intersect. Then the characters contained in $s[a_i, b_i]$, minus the characters contained in $t[a_i, c_i-1]$, must be equal to the characters contained in $t[c_i, d_i]$, minus the characters contained in $s[b_i+1, d_i]$, otherwise, it is impossible to rearrange to make strings $s$ and $t$ equal.

Based on the above analysis, we iterate through each query $[a_i, b_i, c_i, d_i]$, and determine whether it satisfies the above conditions.

The time complexity is $O((n + q)|\Sigma|)$, and the space complexity is $O(n|\Sigma|)$, where $n$ and $q$ are the lengths of string $s$ and the query array $\textit{queries}$ respectively; and $|\Sigma|$ is the size of the character set. In this problem, the character set is lowercase English letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长 s 与 queries"]) --> A["将 s 右半反转得 t，预处理字符前缀和 pre1/pre2 及不等前缀 diff"]
    A --> B["遍历查询 [a,b,c,d]（映射右半区间到 [c',d']）"]
    B --> C{"两端区间外是否存在不等位?"}
    C -->|"是"| D["当前查询结果记 false"]
    C -->|"否"| E["按分离、包含或交错分类减去重叠后核对多重集计数"]
    D --> F{"所有查询完成?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回布尔结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2983 Palindrome Rearrangement Queries.js](./2983%20Palindrome%20Rearrangement%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-rearrangement-queries/description/
 */

/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {boolean[]}
 */
function canMakePalindromeQueries(s, queries) {
    const n = s.length;
    const m = n >> 1;
    const t = s.slice(m).split('').reverse().join('');
    s = s.slice(0, m);
    const pre1 = Array.from({
        length: m + 1
    }, ()=>Array(26).fill(0));
    const pre2 = Array.from({
        length: m + 1
    }, ()=>Array(26).fill(0));
    const diff = Array(m + 1).fill(0);
    for(let i = 1; i <= m; ++i){
        pre1[i] = [
            ...pre1[i - 1]
        ];
        pre2[i] = [
            ...pre2[i - 1]
        ];
        ++pre1[i][s.charCodeAt(i - 1) - 'a'.charCodeAt(0)];
        ++pre2[i][t.charCodeAt(i - 1) - 'a'.charCodeAt(0)];
        diff[i] = diff[i - 1] + (s[i - 1] === t[i - 1] ? 0 : 1);
    }
    const ans = Array(queries.length).fill(false);
    for(let i = 0; i < queries.length; ++i){
        const q = queries[i];
        const [a, b] = [
            q[0],
            q[1]
        ];
        const [c, d] = [
            n - 1 - q[3],
            n - 1 - q[2]
        ];
        ans[i] = a <= c ? check(pre1, pre2, diff, a, b, c, d) : check(pre2, pre1, diff, c, d, a, b);
    }
    return ans;
}
function check(pre1, pre2, diff, a, b, c, d) {
    if (diff[a] > 0 || diff[diff.length - 1] - diff[Math.max(b, d) + 1] > 0) {
        return false;
    }
    if (d <= b) {
        return arraysEqual(count(pre1, a, b), count(pre2, a, b));
    }
    if (b < c) {
        return diff[c] - diff[b + 1] === 0 && arraysEqual(count(pre1, a, b), count(pre2, a, b)) && arraysEqual(count(pre1, c, d), count(pre2, c, d));
    }
    const cnt1 = sub(count(pre1, a, b), count(pre2, a, c - 1));
    const cnt2 = sub(count(pre2, c, d), count(pre1, b + 1, d));
    return cnt1 !== null && cnt2 !== null && arraysEqual(cnt1, cnt2);
}
function count(pre, i, j) {
    const cnt = new Array(26).fill(0);
    for(let k = 0; k < 26; ++k){
        cnt[k] = pre[j + 1][k] - pre[i][k];
    }
    return cnt;
}
function sub(cnt1, cnt2) {
    const cnt = new Array(26).fill(0);
    for(let i = 0; i < 26; ++i){
        cnt[i] = cnt1[i] - cnt2[i];
        if (cnt[i] < 0) {
            return null;
        }
    }
    return cnt;
}
function arraysEqual(arr1, arr2) {
    return JSON.stringify(arr1) === JSON.stringify(arr2);
}
```

### Go

> 源码：[2983 Palindrome Rearrangement Queries.go](./2983%20Palindrome%20Rearrangement%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/palindrome-rearrangement-queries/description/

func canMakePalindromeQueries(s string, queries [][]int) (ans []bool) {
	n := len(s)
	m := n / 2
	t := reverse(s[m:])
	s = s[:m]

	pre1 := make([][]int, m+1)
	pre2 := make([][]int, m+1)
	diff := make([]int, m+1)
	pre1[0] = make([]int, 26)
	pre2[0] = make([]int, 26)

	for i := 1; i <= m; i++ {
		pre1[i] = slices.Clone(pre1[i-1])
		pre2[i] = slices.Clone(pre2[i-1])
		pre1[i][int(s[i-1]-'a')]++
		pre2[i][int(t[i-1]-'a')]++
		diff[i] = diff[i-1]
		if s[i-1] != t[i-1] {
			diff[i]++
		}
	}
	for _, q := range queries {
		a, b := q[0], q[1]
		c, d := n-1-q[3], n-1-q[2]
		if a <= c {
			ans = append(ans, check(pre1, pre2, diff, a, b, c, d))
		} else {
			ans = append(ans, check(pre2, pre1, diff, c, d, a, b))
		}
	}
	return
}

func check(pre1, pre2 [][]int, diff []int, a, b, c, d int) bool {
	if diff[a] > 0 || diff[len(diff)-1]-diff[max(b, d)+1] > 0 {
		return false
	}

	if d <= b {
		return slices.Equal(count(pre1, a, b), count(pre2, a, b))
	}

	if b < c {
		return diff[c]-diff[b+1] == 0 && slices.Equal(count(pre1, a, b), count(pre2, a, b)) && slices.Equal(count(pre1, c, d), count(pre2, c, d))
	}

	cnt1 := sub(count(pre1, a, b), count(pre2, a, c-1))
	cnt2 := sub(count(pre2, c, d), count(pre1, b+1, d))

	return !slices.Equal(cnt1, []int{}) && !slices.Equal(cnt2, []int{}) && slices.Equal(cnt1, cnt2)
}

func count(pre [][]int, i, j int) []int {
	cnt := make([]int, 26)
	for k := 0; k < 26; k++ {
		cnt[k] = pre[j+1][k] - pre[i][k]
	}
	return cnt
}

func sub(cnt1, cnt2 []int) []int {
	cnt := make([]int, 26)
	for i := 0; i < 26; i++ {
		cnt[i] = cnt1[i] - cnt2[i]
		if cnt[i] < 0 {
			return []int{}
		}
	}
	return cnt
}

func reverse(s string) string {
	runes := []rune(s)
	for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
		runes[i], runes[j] = runes[j], runes[i]
	}
	return string(runes)
}
```

### Rust

> 源码：[2983 Palindrome Rearrangement Queries.rs](./2983%20Palindrome%20Rearrangement%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/palindrome-rearrangement-queries/description/

impl Solution {
    pub fn can_make_palindrome_queries(s: String, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let m = n / 2;
        let s1 = &bytes[..m];
        let t: Vec<u8> = bytes[m..].iter().copied().rev().collect();

        let mut pre1 = vec![[0i32; 26]; m + 1];
        let mut pre2 = vec![[0i32; 26]; m + 1];
        let mut diff = vec![0i32; m + 1];
        for i in 1..=m {
            pre1[i] = pre1[i - 1];
            pre2[i] = pre2[i - 1];
            pre1[i][(s1[i - 1] - b'a') as usize] += 1;
            pre2[i][(t[i - 1] - b'a') as usize] += 1;
            diff[i] = diff[i - 1] + i32::from(s1[i - 1] != t[i - 1]);
        }

        let count_range = |pre: &[[i32; 26]], l: usize, r: usize| -> [i32; 26] {
            let mut cnt = [0i32; 26];
            for k in 0..26 {
                cnt[k] = pre[r][k] - pre[l][k];
            }
            cnt
        };

        let sub = |c1: [i32; 26], c2: [i32; 26]| -> Option<[i32; 26]> {
            let mut cnt = [0i32; 26];
            for i in 0..26 {
                cnt[i] = c1[i] - c2[i];
                if cnt[i] < 0 {
                    return None;
                }
            }
            Some(cnt)
        };

        let check = |pre1: &[[i32; 26]], pre2: &[[i32; 26]], a: usize, b: usize, c: usize, d: usize| -> bool {
            if diff[a] > 0 || diff[m] - diff[b.max(d) + 1] > 0 {
                return false;
            }
            if d <= b {
                return count_range(pre1, a, b + 1) == count_range(pre2, a, b + 1);
            }
            if b < c {
                return diff[c] - diff[b + 1] == 0
                    && count_range(pre1, a, b + 1) == count_range(pre2, a, b + 1)
                    && count_range(pre1, c, d + 1) == count_range(pre2, c, d + 1);
            }
            let cnt1 = sub(count_range(pre1, a, b + 1), count_range(pre2, a, c));
            let cnt2 = sub(count_range(pre2, c, d + 1), count_range(pre1, b + 1, d + 1));
            cnt1.is_some() && cnt1 == cnt2
        };

        queries
            .into_iter()
            .map(|q| {
                let (a, b) = (q[0] as usize, q[1] as usize);
                let (c, d) = (n - 1 - q[3] as usize, n - 1 - q[2] as usize);
                if a <= c {
                    check(&pre1, &pre2, a, b, c, d)
                } else {
                    check(&pre2, &pre1, c, d, a, b)
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2983](https://leetcode.cn/problems/palindrome-rearrangement-queries/description/) · [LeetCode #2983](https://leetcode.com/problems/palindrome-rearrangement-queries/description/)。
