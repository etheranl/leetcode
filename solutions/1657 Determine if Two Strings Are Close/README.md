# [1657. 确定两个字符串是否接近 (Determine if Two Strings Are Close)](https://leetcode.cn/problems/determine-if-two-strings-are-close/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-if-two-strings-are-close/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-if-two-strings-are-close/description/) | 源码：[JavaScript](./1657%20Determine%20if%20Two%20Strings%20Are%20Close.js) · [Go](./1657%20Determine%20if%20Two%20Strings%20Are%20Close.go) · [Rust](./1657%20Determine%20if%20Two%20Strings%20Are%20Close.rs)

## 题目描述

<p>如果可以使用以下操作从一个字符串得到另一个字符串，则认为两个字符串 <strong>接近</strong> ：</p>

<ul>
	<li>操作 1：交换任意两个 <strong>现有</strong> 字符。
    <ul>
    	<li>例如，<code>a<u>b</u>cd<u>e</u> -&gt; a<u>e</u>cd<u>b</u></code></li>
    </ul>
    </li>
    <li>操作 2：将一个 <strong>现有</strong> 字符的每次出现转换为另一个 <strong>现有</strong> 字符，并对另一个字符执行相同的操作。
    <ul>
    	<li>例如，<code><u>aa</u>c<u>abb</u> -&gt; <u>bb</u>c<u>baa</u></code>（所有 <code>a</code> 转化为 <code>b</code> ，而所有的 <code>b</code> 转换为 <code>a</code> ）</li>
    </ul>
    </li>
</ul>

<p>你可以根据需要对任意一个字符串多次使用这两种操作。</p>

<p>给你两个字符串，<code>word1</code> 和 <code>word2</code> 。如果<em> </em><code>word1</code><em> </em>和<em> </em><code>word2</code><em> </em><strong>接近 </strong>，就返回 <code>true</code> ；否则，返回<em> </em><code>false</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word1 = "abc", word2 = "bca"
<strong>输出：</strong>true
<strong>解释：</strong>2 次操作从 word1 获得 word2 。
执行操作 1："a<u>bc</u>" -&gt; "a<u>cb</u>"
执行操作 1："<u>a</u>c<u>b</u>" -&gt; "<u>b</u>c<u>a</u>"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word1 = "a", word2 = "aa"
<strong>输出：</strong>false
<strong>解释：</strong>不管执行多少次操作，都无法从 word1 得到 word2 ，反之亦然。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>word1 = "cabbba", word2 = "abbccc"
<strong>输出：</strong>true
<strong>解释：</strong>3 次操作从 word1 获得 word2 。
执行操作 1："ca<u>b</u>bb<u>a</u>" -&gt; "ca<u>a</u>bb<u>b</u>"
执行操作 2：<code>"</code><u>c</u>aa<u>bbb</u>" -&gt; "<u>b</u>aa<u>ccc</u>"
执行操作 2："<u>baa</u>ccc" -&gt; "<u>abb</u>ccc"
</pre>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word1.length, word2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>word1</code> 和 <code>word2</code> 仅包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 排序

> **思考**
>
> 操作一交换任意两字符，操作二把某种字母整体改成另一种。前者不改变字母集合与频次数组的多重集合，后者在字母集合不变时可以重排频次。
>
> 因此两串接近当且仅当字母种类相同，且频次排序后相等。
>
> 各做一次计数，比较键集合与排序后的值列表。

根据题目描述，两个字符串接近，需要同时满足以下两个条件：

1. 字符串 `word1` 和 `word2` 包含的字母种类必须相同；
1. 将字符串 `word1` 和 `word2` 的所有字符出现次数排序，得到的两个数组必须相同。

因此，我们可以先用数组或哈希表分别统计 `word1` 和 `word2` 中每种字母出现的次数，然后比较两者是否相同，不相同则提前返回 `false`。

否则，我们将对应的次数排序，然后依次比较对应位置的两个次数是否相同，不同则返回 `false`。

遍历结束，返回 `true`。

时间复杂度 $O(m + n + C \log C)$，空间复杂度 $O(C)$。其中 $m$ 和 $n$ 分别为字符串 $\textit{word1}$ 和 $\textit{word2}$ 的长度，而 $C$ 是字母种类。本题中 $C=26$。

## Solution Explanation (English)

### Solution 1: Counting + Sorting

> **Thinking**
>
> Swapping two characters and renaming one letter globally preserve the set of letters and the multiset of frequencies (the latter up to permuting values among those letters).
>
> Hence the strings are close iff they use the same letters and their frequency lists match after sorting.
>
> Count both strings and compare key sets plus sorted value lists.

According to the problem description, two strings are close if they meet the following two conditions simultaneously:

1. The strings `word1` and `word2` must contain the same types of letters.
2. The arrays obtained by sorting the counts of all characters in `word1` and `word2` must be the same.

Therefore, we can first use an array or hash table to count the occurrences of each letter in `word1` and `word2` respectively, and then compare whether they are the same. If they are not the same, return `false` early.

Otherwise, we sort the corresponding counts, and then compare whether the counts at the corresponding positions are the same. If they are not the same, return `false`.

At the end of the traversal, return `true`.

The time complexity is $O(m + n + C \log C)$, and the space complexity is $O(C)$, where $m$ and $n$ are the lengths of the strings $\textit{word1}$ and $\textit{word2}$ respectively, and $C$ is the number of letter types. In this problem, $C=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word1 与 word2"]) --> A["分别统计长 26 频次数组 cnt1 与 cnt2"]
    A --> B{"两串包含的非零字母种类集合是否完全相同?"}
    B -->|"否"| C(["返回 false"])
    B -->|"是"| D["将 cnt1 与 cnt2 各自排序"]
    D --> E{"排序后的两频次数组是否逐位相等?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1657 Determine if Two Strings Are Close.js](./1657%20Determine%20if%20Two%20Strings%20Are%20Close.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-if-two-strings-are-close/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
function closeStrings(word1, word2) {
    const cnt1 = Array(26).fill(0);
    const cnt2 = Array(26).fill(0);
    for (const c of word1){
        ++cnt1[c.charCodeAt(0) - 'a'.charCodeAt(0)];
    }
    for (const c of word2){
        ++cnt2[c.charCodeAt(0) - 'a'.charCodeAt(0)];
    }
    for(let i = 0; i < 26; ++i){
        if (cnt1[i] === 0 !== (cnt2[i] === 0)) {
            return false;
        }
    }
    cnt1.sort((a, b)=>a - b);
    cnt2.sort((a, b)=>a - b);
    return cnt1.join('.') === cnt2.join('.');
}
```

### Go

> 源码：[1657 Determine if Two Strings Are Close.go](./1657%20Determine%20if%20Two%20Strings%20Are%20Close.go)

```go
// @desc see:https://leetcode.com/problems/determine-if-two-strings-are-close/description/

func closeStrings(word1 string, word2 string) bool {
	cnt1 := make([]int, 26)
	cnt2 := make([]int, 26)
	for _, c := range word1 {
		cnt1[c-'a']++
	}
	for _, c := range word2 {
		cnt2[c-'a']++
	}
	if !slices.EqualFunc(cnt1, cnt2, func(v1, v2 int) bool { return (v1 == 0) == (v2 == 0) }) {
		return false
	}
	sort.Ints(cnt1)
	sort.Ints(cnt2)
	return slices.Equal(cnt1, cnt2)
}
```

### Rust

> 源码：[1657 Determine if Two Strings Are Close.rs](./1657%20Determine%20if%20Two%20Strings%20Are%20Close.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-if-two-strings-are-close/description/

impl Solution {
    pub fn close_strings(word1: String, word2: String) -> bool {
        let mut cnt1 = vec![0; 26];
        let mut cnt2 = vec![0; 26];
        for c in word1.chars() {
            cnt1[((c as u8) - b'a') as usize] += 1;
        }
        for c in word2.chars() {
            cnt2[((c as u8) - b'a') as usize] += 1;
        }
        for i in 0..26 {
            if (cnt1[i] == 0) != (cnt2[i] == 0) {
                return false;
            }
        }
        cnt1.sort();
        cnt2.sort();
        cnt1 == cnt2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1657](https://leetcode.cn/problems/determine-if-two-strings-are-close/description/) · [LeetCode #1657](https://leetcode.com/problems/determine-if-two-strings-are-close/description/)。
