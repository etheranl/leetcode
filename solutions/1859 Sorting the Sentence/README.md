# [1859. 将句子排序 (Sorting the Sentence)](https://leetcode.cn/problems/sorting-the-sentence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`冒泡排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sorting-the-sentence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sorting-the-sentence/description/) | 源码：[JavaScript](./1859%20Sorting%20the%20Sentence.js) · [Go](./1859%20Sorting%20the%20Sentence.go) · [Rust](./1859%20Sorting%20the%20Sentence.rs)

## 题目描述

<p>一个 <strong>句子</strong> 指的是一个序列的单词用单个空格连接起来，且开头和结尾没有任何空格。每个单词都只包含小写或大写英文字母。</p>

<p>我们可以给一个句子添加 <strong>从 1 开始的单词位置索引 </strong>，并且将句子中所有单词 <strong>打乱顺序</strong> 。</p>

<ul>
	<li>比方说，句子 <code>"This is a sentence"</code> 可以被打乱顺序得到 <code>"sentence4 a3 is2 This1"</code> 或者 <code>"is2 sentence4 This1 a3"</code> 。</li>
</ul>

<p>给你一个 <strong>打乱顺序</strong> 的句子 <code>s</code> ，它包含的单词不超过 <code>9</code> 个，请你重新构造并得到原本顺序的句子。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "is2 sentence4 This1 a3"
<b>输出：</b>"This is a sentence"
<b>解释：</b>将 s 中的单词按照初始位置排序，得到 "This1 is2 a3 sentence4" ，然后删除数字。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "Myself2 Me1 I4 and3"
<b>输出：</b>"Me Myself and I"
<b>解释：</b>将 s 中的单词按照初始位置排序，得到 "Me1 Myself2 and3 I4" ，然后删除数字。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= s.length <= 200</code></li>
	<li><code>s</code> 只包含小写和大写英文字母、空格以及从 <code>1</code> 到 <code>9</code> 的数字。</li>
	<li><code>s</code> 中单词数目为 <code>1</code> 到 <code>9</code> 个。</li>
	<li><code>s</code> 中的单词由单个空格分隔。</li>
	<li><code>s</code> 不包含任何前导或者后缀空格。</li>
</ul>

## 解题思路（中文）

### 方法一：字符串分割

> **思考**
>
> 打乱后的单词末尾带有原位置编号，需要还原句子。编号范围与单词数一致，一次放置即可。
>
> 按空格切开后，用末位数字减一作为下标写入数组，去掉数字再按序拼接。

我们先将字符串 $s$ 按照空格分割，得到字符串数组 $ws$，然后遍历数组 $ws$，将每个单词的最后一个字符减去字符 '1'，得到的结果作为单词的索引，将单词的前缀作为单词的内容，最后将单词按照索引顺序拼接起来即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: String Splitting

> **Thinking**
>
> Shuffled words carry their original index as a trailing digit. The indices form a permutation of $1..n$, so one placement suffices.
>
> Split on spaces, write each word (without the digit) to index $\textit{digit}-1$, then join in order.

First, we split the string $s$ by spaces to get the array of strings $ws$. Then, we iterate through the array $ws$, subtracting the character '1' from the last character of each word to get the result as the index of the word. We take the prefix of the word as the content of the word. Finally, we concatenate the words in index order.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["按空格将句子 s 切分为单词数组 ws"]) --> A["遍历每个单词 w"]
    A --> B["提取末位数字减 1 作为原索引 idx"]
    B --> C["去掉末位数字后存入 ans[idx]"]
    C --> A
    A -->|"遍历结束"| Z(["用空格拼接 ans 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1859 Sorting the Sentence.js](./1859%20Sorting%20the%20Sentence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sorting-the-sentence/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var sortSentence = function (s) {
    const ws = s.split(' ');
    const ans = Array(ws.length);
    for (const w of ws) {
        ans[w.charCodeAt(w.length - 1) - '1'.charCodeAt(0)] = w.slice(0, -1);
    }
    return ans.join(' ');
};
```

### Go

> 源码：[1859 Sorting the Sentence.go](./1859%20Sorting%20the%20Sentence.go)

```go
// @desc see:https://leetcode.com/problems/sorting-the-sentence/description/

func sortSentence(s string) string {
	ws := strings.Split(s, " ")
	ans := make([]string, len(ws))
	for _, w := range ws {
		ans[w[len(w)-1]-'1'] = w[:len(w)-1]
	}
	return strings.Join(ans, " ")
}
```

### Rust

> 源码：[1859 Sorting the Sentence.rs](./1859%20Sorting%20the%20Sentence.rs)

```rust
// @desc see:https://leetcode.com/problems/sorting-the-sentence/description/

impl Solution {
    pub fn sort_sentence(s: String) -> String {
        let mut words = [""; 9];

        for word in s.split(' ') {
            let cut = word.len() - 1;
            let index = usize::from(word.as_bytes()[cut]) - usize::from(b'0') - 1;
            let word = &word[..cut];

            words[index] = word;
        }

        let mut result = String::with_capacity(s.len());

        result.push_str(words[0]);

        for &word in &words[1..] {
            if word.is_empty() {
                break;
            }

            result.push(' ');
            result.push_str(word);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1859](https://leetcode.cn/problems/sorting-the-sentence/description/) · [LeetCode #1859](https://leetcode.com/problems/sorting-the-sentence/description/)。
