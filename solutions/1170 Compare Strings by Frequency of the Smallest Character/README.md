# [1170. 比较字符串最小字母出现频次 (Compare Strings by Frequency of the Smallest Character)](https://leetcode.cn/problems/compare-strings-by-frequency-of-the-smallest-character/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/compare-strings-by-frequency-of-the-smallest-character/description/) · [LeetCode 英文题面](https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/description/) | 源码：[JavaScript](./1170%20Compare%20Strings%20by%20Frequency%20of%20the%20Smallest%20Character.js) · [Go](./1170%20Compare%20Strings%20by%20Frequency%20of%20the%20Smallest%20Character.go) · [Rust](./1170%20Compare%20Strings%20by%20Frequency%20of%20the%20Smallest%20Character.rs)

## 题目描述

<p>定义一个函数 <code>f(s)</code>，统计 <code>s</code>  中<strong>（按字典序比较）最小字母的出现频次</strong> ，其中 <code>s</code> 是一个非空字符串。</p>

<p>例如，若 <code>s = "dcce"</code>，那么 <code>f(s) = 2</code>，因为字典序最小字母是 <code>"c"</code>，它出现了 2 次。</p>

<p>现在，给你两个字符串数组待查表 <code>queries</code> 和词汇表 <code>words</code> 。对于每次查询 <code>queries[i]</code> ，需统计 <code>words</code> 中满足 <code>f(queries[i])</code> < <code>f(W)</code> 的<strong> 词的数目</strong> ，<code>W</code> 表示词汇表 <code>words</code> 中的每个词。</p>

<p>请你返回一个整数数组 <code>answer</code> 作为答案，其中每个 <code>answer[i]</code> 是第 <code>i</code> 次查询的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>queries = ["cbd"], words = ["zaaaz"]
<strong>输出：</strong>[1]
<strong>解释：</strong>查询 f("cbd") = 1，而 f("zaaaz") = 3 所以 f("cbd") < f("zaaaz")。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>queries = ["bbb","cc"], words = ["a","aa","aaa","aaaa"]
<strong>输出：</strong>[1,2]
<strong>解释：</strong>第一个查询 f("bbb") < f("aaaa")，第二个查询 f("aaa") 和 f("aaaa") 都 > f("cc")。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= queries.length <= 2000</code></li>
	<li><code>1 <= words.length <= 2000</code></li>
	<li><code>1 <= queries[i].length, words[i].length <= 10</code></li>
	<li><code>queries[i][j]</code>、<code>words[i][j]</code> 都由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 每个查询要数 $\textit{words}$ 中 $f$ 值严格更大的个数。对每个查询扫描全部 $\textit{words}$ 为 $O(qn)$。先把每个 $f(w)$ 算出并排序，查询时二分第一个大于 $f(q)$ 的位置，右侧长度即为答案。 $f$ 只依赖最小字母的次数，对短串线性可求。

我们先按照题目描述，实现函数 $f(s)$，函数返回字符串 $s$ 中按字典序比较最小字母的出现频次。

接下来，我们将 $\textit{words}$ 中的每个字符串 $w$ 都计算出 $f(w)$，并将其排序，存放在数组 $\textit{nums}$ 中。

然后，我们遍历 $\textit{queries}$ 中的每个字符串 $q$，在 $\textit{nums}$ 中二分查找第一个大于 $f(q)$ 的位置 $i$，则 $\textit{nums}$ 中下标 $i$ 及其后面的元素都满足 $f(q) < f(W)$，那么当前查询的答案就是 $n - i$。

时间复杂度 $O((n + q)M)$，空间复杂度 $O(n)$。其中 $n$ 和 $q$ 分别是数组 $\textit{words}$ 和 $\textit{queries}$ 的长度，而 $M$ 是字符串的最大长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> Each query counts how many $\textit{words}$ have a strictly larger $f$. Scanning all words per query is $O(qn)$. Precompute every $f(w)$, sort, and binary-search the first value above $f(q)$; the suffix length is the answer. $f$ is the count of the smallest letter and is linear in a short string.

First, according to the problem description, we implement a function $f(s)$, which returns the frequency of the smallest letter in the string $s$ in lexicographical order.

Next, we calculate $f(w)$ for each string $w$ in $\textit{words}$, sort them, and store them in an array $\textit{nums}$.

Then, we traverse each string $q$ in $\textit{queries}$, and binary search in $\textit{nums}$ for the first position $i$ that is greater than $f(q)$. Then, the elements at index $i$ and after in $\textit{nums}$ all satisfy $f(q) < f(W)$, so the answer to the current query is $n - i$.

The time complexity is $O((n + q)M)$, and the space complexity is $O(n)$, where $n$ and $q$ are the lengths of the arrays $\textit{words}$ and $\textit{queries}$ respectively, and $M$ is the maximum length of the strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 queries 与 words 字符串组"]) --> A["定义 f(s) 计算串中最小字典序字母频次"]
    A --> B["计算所有 word 的 f(w) 并升序排列数组 nums"]
    B --> C["遍历每个查询 q 计算 target = f(q)"]
    C --> D["在有序数组 nums 中二分首个大于 target 的位置"]
    D --> E["用数组尾长减去该下标存入结果"]
    E --> Z(["返回各查询计数列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1170 Compare Strings by Frequency of the Smallest Character.js](./1170%20Compare%20Strings%20by%20Frequency%20of%20the%20Smallest%20Character.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/description/
 */

/**
 * @param {string[]} queries
 * @param {string[]} words
 * @return {number[]}
 */
function numSmallerByFrequency(queries, words) {
    const f = (s)=>{
        const cnt = new Array(26).fill(0);
        for (const c of s){
            cnt[c.charCodeAt(0) - 'a'.charCodeAt(0)]++;
        }
        return cnt.find((x)=>x > 0);
    };
    const nums = words.map(f).sort((a, b)=>a - b);
    const ans = [];
    for (const q of queries){
        const x = f(q);
        let l = 0, r = nums.length;
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        ans.push(nums.length - l);
    }
    return ans;
}
```

### Go

> 源码：[1170 Compare Strings by Frequency of the Smallest Character.go](./1170%20Compare%20Strings%20by%20Frequency%20of%20the%20Smallest%20Character.go)

```go
// @desc see:https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/description/

func numSmallerByFrequency(queries []string, words []string) (ans []int) {
	f := func(s string) int {
		cnt := [26]int{}
		for _, c := range s {
			cnt[c-'a']++
		}
		for _, x := range cnt {
			if x > 0 {
				return x
			}
		}
		return 0
	}
	n := len(words)
	nums := make([]int, n)
	for i, w := range words {
		nums[i] = f(w)
	}
	sort.Ints(nums)
	for _, q := range queries {
		x := f(q)
		ans = append(ans, n-sort.SearchInts(nums, x+1))
	}
	return
}
```

### Rust

> 源码：[1170 Compare Strings by Frequency of the Smallest Character.rs](./1170%20Compare%20Strings%20by%20Frequency%20of%20the%20Smallest%20Character.rs)

```rust
// @desc see:https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/description/

use std::cmp::{Ordering, Reverse};

impl Solution {
    fn f(s: &str) -> u16 {
        let mut min_char = u8::MAX;
        let mut count = 0;

        for c in s.bytes() {
            match c.cmp(&min_char) {
                Ordering::Less => {
                    min_char = c;
                    count = 1;
                }
                Ordering::Equal => count += 1,
                Ordering::Greater => {}
            }
        }

        count
    }

    pub fn num_smaller_by_frequency(queries: Vec<String>, words: Vec<String>) -> Vec<i32> {
        let mut frequencies = words.iter().map(|s| Self::f(s)).collect::<Vec<_>>();

        drop(words);

        frequencies.sort_unstable_by_key(|&value| Reverse(value));

        queries
            .iter()
            .map(|s| frequencies.partition_point(|&value| value > Self::f(s)) as _)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1170](https://leetcode.cn/problems/compare-strings-by-frequency-of-the-smallest-character/description/) · [LeetCode #1170](https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/description/)。
