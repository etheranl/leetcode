# [1002. 查找共用字符 (Find Common Characters)](https://leetcode.cn/problems/find-common-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-common-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-common-characters/description/) | 源码：[JavaScript](./1002%20Find%20Common%20Characters.js) · [Go](./1002%20Find%20Common%20Characters.go) · [Rust](./1002%20Find%20Common%20Characters.rs)

## 题目描述

给你一个字符串数组 <code>words</code> ，请你找出所有在 <code>words</code> 的每个字符串中都出现的共用字符（<strong>包括重复字符</strong>），并以数组形式返回。你可以按 <strong>任意顺序</strong> 返回答案。
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["bella","label","roller"]
<strong>输出：</strong>["e","l","l"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["cool","lock","cook"]
<strong>输出：</strong>["c","o"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 对每个字符扫描全部单词可以统计公共出现次数， $n$ 与串长均不超过 $100$，时间足够。重复扫描同一字符集会做许多无用比较。
>
> 一个字符能进入答案的次数，等于它在所有单词中出现次数的最小值，即各单词字母多重集合的交。
>
> 为此先统计第一个单词的频次，再与其余单词逐个取 $\min$，最后按频次展开即可，字符集大小为 $26$，额外空间为常数。

我们用一个长度为 $26$ 的数组 $\textit{cnt}$ 记录每个字符在所有字符串中出现的最小次数，最后遍历 $\textit{cnt}$ 数组，将出现次数大于 $0$ 的字符加入答案即可。

时间复杂度 $O(n \sum w_i)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串数组 $\textit{words}$ 的长度，而 $w_i$ 为字符串数组 $\textit{words}$ 中第 $i$ 个字符串的长度，另外 $|\Sigma|$ 为字符集的大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Scanning every word for each letter is feasible: both the number of words and their lengths are at most $100$. Repeatedly walking the same alphabet still wastes comparisons.
>
> A letter appears in the answer as many times as its minimum frequency over all words — the intersection of the multisets.
>
> We therefore count the first word, take a pointwise $\min$ with every later word, and expand the counts. The alphabet has size $26$, so extra space is constant.

We use an array $\textit{cnt}$ of length $26$ to record the minimum number of times each character appears in all strings. Finally, we traverse the $\textit{cnt}$ array and add characters with a count greater than $0$ to the answer.

The time complexity is $O(n \sum w_i)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string array $\textit{words}$, $w_i$ is the length of the $i$-th string in the array $\textit{words}$, and $|\Sigma|$ is the size of the character set, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词列表 words"]) --> A["初始化长度 26 的最小频次数组 cnt 为极大值"]
    A --> B["遍历每个单词 w"]
    B --> C["统计 w 中 26 个字母频次到 t"]
    C --> D["逐字母更新 cnt[i] = min(cnt[i], t[i])"]
    D --> B
    B -->|"遍历结束"| E["按 cnt[i] 次数展开对应字符"]
    E --> Z(["返回共用字符列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1002 Find Common Characters.js](./1002%20Find%20Common%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-common-characters/description/
 */

/**
 * @param {string[]} words
 * @return {string[]}
 */
function commonChars(words) {
    const cnt = Array(26).fill(20000);
    const aCode = 'a'.charCodeAt(0);
    for (const w of words){
        const t = Array(26).fill(0);
        for (const c of w){
            t[c.charCodeAt(0) - aCode]++;
        }
        for(let i = 0; i < 26; i++){
            cnt[i] = Math.min(cnt[i], t[i]);
        }
    }
    const ans = [];
    for(let i = 0; i < 26; i++){
        cnt[i] && ans.push(...String.fromCharCode(i + aCode).repeat(cnt[i]));
    }
    return ans;
}
```

### Go

> 源码：[1002 Find Common Characters.go](./1002%20Find%20Common%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/find-common-characters/description/

func commonChars(words []string) (ans []string) {
	cnt := make([]int, 26)
	for i := range cnt {
		cnt[i] = 20000
	}
	for _, w := range words {
		t := make([]int, 26)
		for _, c := range w {
			t[c-'a']++
		}
		for i := 0; i < 26; i++ {
			cnt[i] = min(cnt[i], t[i])
		}
	}
	for i := 0; i < 26; i++ {
		for j := 0; j < cnt[i]; j++ {
			ans = append(ans, string('a'+rune(i)))
		}
	}
	return ans
}
```

### Rust

> 源码：[1002 Find Common Characters.rs](./1002%20Find%20Common%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/find-common-characters/description/

impl Solution {
    pub fn common_chars(words: Vec<String>) -> Vec<String> {
        let mut counts = [u8::MAX; 26];

        for word in &words {
            let mut buffer = [u8::MIN; 26];

            for c in word.bytes() {
                buffer[usize::from(c) - usize::from(b'a')] += 1;
            }

            for (target, &count) in counts.iter_mut().zip(&buffer) {
                *target = (*target).min(count);
            }
        }

        let mut result = Vec::with_capacity(usize::from(counts.iter().sum::<u8>()));

        for (c, count) in (b'a'..).zip(counts) {
            for _ in 0..count {
                result.push(char::from(c).to_string());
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
- 题目来源：[力扣中文 #1002](https://leetcode.cn/problems/find-common-characters/description/) · [LeetCode #1002](https://leetcode.com/problems/find-common-characters/description/)。
