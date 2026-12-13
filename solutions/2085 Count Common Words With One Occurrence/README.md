# [2085. 统计出现过一次的公共字符串 (Count Common Words With One Occurrence)](https://leetcode.cn/problems/count-common-words-with-one-occurrence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-common-words-with-one-occurrence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-common-words-with-one-occurrence/description/) | 源码：[JavaScript](./2085%20Count%20Common%20Words%20With%20One%20Occurrence.js) · [Go](./2085%20Count%20Common%20Words%20With%20One%20Occurrence.go) · [Rust](./2085%20Count%20Common%20Words%20With%20One%20Occurrence.rs)

## 题目描述

<p>给你两个字符串数组&nbsp;<code>words1</code>&nbsp;和&nbsp;<code>words2</code>&nbsp;，请你返回在两个字符串数组中 <strong>都恰好出现一次</strong>&nbsp;的字符串的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>words1 = ["leetcode","is","amazing","as","is"], words2 = ["amazing","leetcode","is"]
<b>输出：</b>2
<strong>解释：</strong>
- "leetcode" 在两个数组中都恰好出现一次，计入答案。
- "amazing" 在两个数组中都恰好出现一次，计入答案。
- "is" 在两个数组中都出现过，但在 words1 中出现了 2 次，不计入答案。
- "as" 在 words1 中出现了一次，但是在 words2 中没有出现过，不计入答案。
所以，有 2 个字符串在两个数组中都恰好出现了一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>words1 = ["b","bb","bbb"], words2 = ["a","aa","aaa"]
<b>输出：</b>0
<b>解释：</b>没有字符串在两个数组中都恰好出现一次。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>words1 = ["a","ab"], words2 = ["a","a","a","ab"]
<b>输出：</b>1
<b>解释：</b>唯一在两个数组中都出现一次的字符串是 "ab" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words1.length, words2.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words1[i].length, words2[j].length &lt;= 30</code></li>
	<li><code>words1[i]</code> 和&nbsp;<code>words2[j]</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表计数

> **思考**
>
> 要在两个数组中都恰好出现一次的单词。分别计数后，遍历一侧，检查自身与另一侧频次是否均为 $1$。
>
> 线性于两数组长度。

我们可以用两个哈希表 $\textit{cnt1}$ 和 $\textit{cnt2}$ 分别统计两个字符串数组中每个字符串出现的次数，然后遍历其中一个哈希表，如果某个字符串在另一个哈希表中出现了一次，且在当前哈希表中也出现了一次，则答案加一。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是两个字符串数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Counting

> **Thinking**
>
> Count words that occur once in each array. Build two counters and scan one of them, requiring both frequencies to be $1$.
>
> Linear in the two lengths.

We can use two hash tables, $\textit{cnt1}$ and $\textit{cnt2}$, to count the occurrences of each string in the two string arrays respectively. Then, we traverse one of the hash tables. If a string appears once in the other hash table and also appears once in the current hash table, we increment the answer by one.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of the two string arrays respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words1 与 words2"]) --> A["分别统计 words1 与 words2 的词频 cnt1, cnt2"]
    A --> B["遍历 cnt1 中的每个字符串 w"]
    B --> C{"cnt1[w] == 1 且 cnt2[w] == 1?"}
    C -->|"是"| D["公共串计数 ans 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| Z(["返回答案 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2085 Count Common Words With One Occurrence.js](./2085%20Count%20Common%20Words%20With%20One%20Occurrence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-common-words-with-one-occurrence/description/
 */

/**
 * @param {string[]} words1
 * @param {string[]} words2
 * @return {number}
 */
function countWords(words1, words2) {
    const cnt1 = new Map();
    const cnt2 = new Map();
    for (const w of words1){
        cnt1.set(w, (cnt1.get(w) ?? 0) + 1);
    }
    for (const w of words2){
        cnt2.set(w, (cnt2.get(w) ?? 0) + 1);
    }
    let ans = 0;
    for (const [w, v] of cnt1){
        if (v === 1 && cnt2.get(w) === 1) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2085 Count Common Words With One Occurrence.go](./2085%20Count%20Common%20Words%20With%20One%20Occurrence.go)

```go
// @desc see:https://leetcode.com/problems/count-common-words-with-one-occurrence/description/

func countWords(words1 []string, words2 []string) (ans int) {
	cnt1 := map[string]int{}
	cnt2 := map[string]int{}
	for _, w := range words1 {
		cnt1[w]++
	}
	for _, w := range words2 {
		cnt2[w]++
	}
	for w, v := range cnt1 {
		if v == 1 && cnt2[w] == 1 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2085 Count Common Words With One Occurrence.rs](./2085%20Count%20Common%20Words%20With%20One%20Occurrence.rs)

```rust
// @desc see:https://leetcode.com/problems/count-common-words-with-one-occurrence/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn count_words(words1: Vec<String>, words2: Vec<String>) -> i32 {
        let mut states = HashMap::<_, u8>::new();

        for word in words1 {
            states.entry(word).and_modify(|c| *c = 1).or_insert(0);
        }

        let mut result = 0;

        for word in words2 {
            if let Entry::Occupied(mut entry) = states.entry(word) {
                let state = entry.get_mut();

                if *state == 0 {
                    result += 1;
                    *state = 2;
                } else {
                    if *state == 2 {
                        result -= 1;
                    }

                    entry.remove();
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2085](https://leetcode.cn/problems/count-common-words-with-one-occurrence/description/) · [LeetCode #2085](https://leetcode.com/problems/count-common-words-with-one-occurrence/description/)。
