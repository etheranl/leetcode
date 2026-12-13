# [2559. 统计范围内的元音字符串数 (Count Vowel Strings in Ranges)](https://leetcode.cn/problems/count-vowel-strings-in-ranges/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-vowel-strings-in-ranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-vowel-strings-in-ranges/description/) | 源码：[JavaScript](./2559%20Count%20Vowel%20Strings%20in%20Ranges.js) · [Go](./2559%20Count%20Vowel%20Strings%20in%20Ranges.go) · [Rust](./2559%20Count%20Vowel%20Strings%20in%20Ranges.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串数组 <code>words</code> 以及一个二维整数数组 <code>queries</code> 。</p>

<p>每个查询 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code> 会要求我们统计在 <code>words</code> 中下标在 <code>l<sub>i</sub></code> 到 <code>r<sub>i</sub></code> 范围内（<strong>包含</strong> 这两个值）并且以元音开头和结尾的字符串的数目。</p>

<p>返回一个整数数组，其中数组的第 <code>i</code> 个元素对应第 <code>i</code> 个查询的答案。</p>

<p><strong>注意：</strong>元音字母是 <code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code> 和 <code>'u'</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["aba","bcb","ece","aa","e"], queries = [[0,2],[1,4],[1,1]]
<strong>输出：</strong>[2,3,0]
<strong>解释：</strong>以元音开头和结尾的字符串是 "aba"、"ece"、"aa" 和 "e" 。
查询 [0,2] 结果为 2（字符串 "aba" 和 "ece"）。
查询 [1,4] 结果为 3（字符串 "ece"、"aa"、"e"）。
查询 [1,1] 结果为 0 。
返回结果 [2,3,0] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["a","e","i"], queries = [[0,2],[0,1],[2,2]]
<strong>输出：</strong>[3,2,1]
<strong>解释：</strong>每个字符串都满足这一条件，所以返回 [3,2,1] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 40</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成</li>
	<li><code>sum(words[i].length) &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= queries[j][0] &lt;= queries[j][1] &lt;&nbsp;words.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 二分查找

> **思考**
>
> 若干区间查询：有多少单词首尾都是元音。每次现场判断区间内每个单词， $q$ 与 $n$ 达 $10^5$ 时过慢。
>
> 预处理出所有满足条件的下标，有序存放。一次查询变成“有多少下标落在 $[l,r]$”，两次二分之差即可。

我们可以预处理出所有以元音开头和结尾的字符串的下标，按顺序记录在数组 $\textit{nums}$ 中。

接下来，我们遍历每个查询 $(l, r)$，通过二分查找在 $\textit{nums}$ 中找到第一个大于等于 $l$ 的下标 $i$，以及第一个大于 $r$ 的下标 $j$，那么当前查询的答案就是 $j - i$。

时间复杂度 $O(n + m \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{words}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Binary Search

> **Thinking**
>
> Each query asks how many words in a range start and end with a vowel. Testing every word per query is too slow at $n,q\le 10^5$.
>
> Collect the qualifying indices in order. A query becomes a count of indices inside $[l,r]$, i.e. the difference of two binary searches.

We can preprocess all the indices of the strings that start and end with a vowel, and record them in order in the array $\textit{nums}$.

Next, we iterate through each query $(l, r)$, and use binary search to find the first index $i$ in $\textit{nums}$ that is greater than or equal to $l$, and the first index $j$ that is greater than $r$. Therefore, the answer to the current query is $j - i$.

The time complexity is $O(n + m \log n)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the arrays $\textit{words}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words 与查询数组 queries"]) --> A["构造元音字母集合 {a, e, i, o, u}"]
    A --> B["遍历 words 预处理首尾元音计数前缀和 s"]
    B --> C["遍历每个区间查询 [l, r]"]
    C --> D["O(1) 计算区间内元音单词数 s[r+1] - s[l]"]
    D --> E["将结果存入答案数组"]
    E --> Z(["返回全部区间查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2559 Count Vowel Strings in Ranges.js](./2559%20Count%20Vowel%20Strings%20in%20Ranges.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-vowel-strings-in-ranges/description/
 */

/**
 * @param {string[]} words
 * @param {number[][]} queries
 * @return {number[]}
 */
function vowelStrings(words, queries) {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    const s = new Array(words.length + 1).fill(0);

    words.forEach((w, i) => {
        const x = +(vowels.has(w[0]) && vowels.has(w.at(-1)));
        s[i + 1] = s[i] + x;
    });

    return queries.map(([l, r]) => s[r + 1] - s[l]);
}
```

### Go

> 源码：[2559 Count Vowel Strings in Ranges.go](./2559%20Count%20Vowel%20Strings%20in%20Ranges.go)

```go
// @desc see:https://leetcode.com/problems/count-vowel-strings-in-ranges/description/

func vowelStrings(words []string, queries [][]int) []int {
	vowels := map[byte]bool{'a': true, 'e': true, 'i': true, 'o': true, 'u': true}
	nums := []int{}
	for i, w := range words {
		if vowels[w[0]] && vowels[w[len(w)-1]] {
			nums = append(nums, i)
		}
	}
	ans := make([]int, len(queries))
	for i, q := range queries {
		l, r := q[0], q[1]
		ans[i] = sort.SearchInts(nums, r+1) - sort.SearchInts(nums, l)
	}
	return ans
}
```

### Rust

> 源码：[2559 Count Vowel Strings in Ranges.rs](./2559%20Count%20Vowel%20Strings%20in%20Ranges.rs)

```rust
// @desc see:https://leetcode.com/problems/count-vowel-strings-in-ranges/description/

impl Solution {
    fn is_vowel(c: u8) -> bool {
        matches!(c, b'a' | b'e' | b'i' | b'o' | b'u')
    }

    pub fn vowel_strings(words: Vec<String>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut count = 0;

        let prefix_sums = words
            .into_iter()
            .map(|word| {
                count += u32::from(
                    word.as_bytes().first().copied().is_some_and(Self::is_vowel)
                        && word.as_bytes().last().copied().is_some_and(Self::is_vowel),
                );

                count
            })
            .collect::<Box<_>>();

        queries
            .into_iter()
            .map(|query| {
                let [left, right] = query.try_into().ok().unwrap();

                (prefix_sums[right.cast_unsigned() as usize]
                    - prefix_sums
                        .get((left.cast_unsigned() as usize).wrapping_sub(1))
                        .copied()
                        .unwrap_or(0)) as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2559](https://leetcode.cn/problems/count-vowel-strings-in-ranges/description/) · [LeetCode #2559](https://leetcode.com/problems/count-vowel-strings-in-ranges/description/)。
