# [3838. 带权单词映射 (Weighted Word Mapping)](https://leetcode.cn/problems/weighted-word-mapping/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/weighted-word-mapping/description/) · [LeetCode 英文题面](https://leetcode.com/problems/weighted-word-mapping/description/) | 源码：[JavaScript](./3838%20Weighted%20Word%20Mapping.js) · [Go](./3838%20Weighted%20Word%20Mapping.go) · [Rust](./3838%20Weighted%20Word%20Mapping.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>，其中每个字符串表示一个由小写英文字母组成的单词。</p>

<p>同时给你一个长度为 26 的整数数组 <code>weights</code>，其中 <code>weights[i]</code> 表示第 <code>i</code> 个小写英文字母的权重。</p>

<p>单词的 <strong>权重</strong> 定义为其所有字符权重的 <strong>总和</strong>。</p>

<p>对于每个单词，将其权重对 26 取模，并将结果按字母倒序映射到一个小写英文字母（<code>0 -&gt; 'z', 1 -&gt; 'y', ..., 25 -&gt; 'a'</code>）。</p>

<p>返回一个由所有单词映射后的字符按顺序连接而成的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["abcd","def","xyz"], weights = [5,3,12,14,1,2,3,2,10,6,6,9,7,8,7,10,8,9,6,9,9,8,3,7,7,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">"rij"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>"abcd"</code> 的权重是 <code>5 + 3 + 12 + 14 = 34</code>。对 26 取模的结果是 <code>34 % 26 = 8</code>，映射为 <code>'r'</code>。</li>
	<li><code>"def"</code> 的权重是 <code>14 + 1 + 2 = 17</code>。对 26 取模的结果是 <code>17 % 26 = 17</code>，映射为 <code>'i'</code>。</li>
	<li><code>"xyz"</code> 的权重是 <code>7 + 7 + 2 = 16</code>。对&nbsp;26 取模的结果是 <code>16 % 26 = 16</code>，映射为 <code>'j'</code>。</li>
</ul>

<p>因此，连接映射字符后形成的字符串是 <code>"rij"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["a","b","c"], weights = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">"yyy"</span></p>

<p><strong>解释：</strong></p>

<p>每个单词的权重均为 1。对 26 取模的结果是 <code>1 % 26 = 1</code>，映射为 <code>'y'</code>。</p>

<p>因此，连接映射字符后形成的字符串是 <code>"yyy"</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["abcd"], weights = [7,5,3,4,3,5,4,9,4,2,2,7,10,2,5,10,6,1,2,2,4,1,3,4,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">"g"</span></p>

<p><strong>解释：</strong></p>

<p><code>"abcd"</code> 的权重是 <code>7 + 5 + 3 + 4 = 19</code>。对 26 取模的结果是 <code>19 % 26 = 19</code>，映射为 <code>'g'</code>。</p>

<p>因此，连接映射字符后形成的字符串是 <code>"g"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>weights.length == 26</code></li>
	<li><code>1 &lt;= weights[i] &lt;= 100</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每个单词的权为字符权之和，再对 $26$ 取模并按倒序字母映射。单词总长短，按定义模拟即可。
>
> 映射与其他单词无关，不必预处理全局结构。
>
> 对每个单词累加 $\textit{weights}[c-'a']$，取 $s \bmod 26$，再映到 $\texttt{z}$ 起倒数第 $s\bmod 26$ 个字母。
>
> 按输入顺序拼接映射字符。

我们遍历 $\textit{words}$ 中的每个单词 $w$，计算其权重 $s$，即单词中每个字符的权重之和。然后计算 $s$ 对 26 取模的结果，并将结果映射到一个小写英文字母上，最后连接所有映射后的字符并返回。

时间复杂度 $O(L)$，空间复杂度 $O(W)$。其中 $L$ 是 $\textit{words}$ 中所有单词的长度之和，而 $W$ 是 $\textit{words}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A word's weight is the sum of letter weights, then taken modulo $26$ and mapped backward through the alphabet. Total length is small, so we follow the definition.
>
> Words do not interact, so no global structure is required.
>
> Sum $\textit{weights}[c-'a']$ for each word, reduce modulo $26$, and map to the letter $s\bmod 26$ steps back from $\texttt{z}$.
>
> Concatenate the mapped letters in input order.

We iterate through each word $w$ in $\textit{words}$, calculate its weight $s$, which is the sum of the weights of all characters in the word. Then we calculate $s$ modulo 26, map the result to a lowercase English letter, and finally concatenate all the mapped characters and return.

The time complexity is $O(L)$, and the space complexity is $O(W)$, where $L$ is the sum of the lengths of all words in $\textit{words}$, and $W$ is the length of $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words 与字母权重 weights"]) --> A["初始化映射结果列表 ans"]
    A --> B["遍历每个单词 w 累加字符权对 26 取模得 s"]
    B --> C["按倒序字母映射为 char(97 + 25 - s)"]
    C --> D["将映射字符追加到 ans"]
    D --> B
    B -->|"全部单词处理完毕"| Z(["拼接返回结果字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3838 Weighted Word Mapping.js](./3838%20Weighted%20Word%20Mapping.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/weighted-word-mapping/description/
 */

/**
 * @param {string[]} words
 * @param {number[]} weights
 * @return {string}
 */
function mapWordWeights(words, weights) {
    const ans = [];
    for (const w of words){
        let s = 0;
        for (const c of w){
            s = (s + weights[c.charCodeAt(0) - 97]) % 26;
        }
        ans.push(String.fromCharCode(97 + (25 - s)));
    }
    return ans.join('');
}
```

### Go

> 源码：[3838 Weighted Word Mapping.go](./3838%20Weighted%20Word%20Mapping.go)

```go
// @desc see:https://leetcode.com/problems/weighted-word-mapping/description/

func mapWordWeights(words []string, weights []int) string {
	ans := make([]byte, 0, len(words))
	for _, w := range words {
		s := 0
		for i := 0; i < len(w); i++ {
			s = (s + weights[int(w[i]-'a')]) % 26
		}
		ans = append(ans, byte('a'+(25-s)))
	}
	return string(ans)
}
```

### Rust

> 源码：[3838 Weighted Word Mapping.rs](./3838%20Weighted%20Word%20Mapping.rs)

```rust
// @desc see:https://leetcode.com/problems/weighted-word-mapping/description/

impl Solution {
    pub fn map_word_weights(words: Vec<String>, weights: Vec<i32>) -> String {
        let weights = <[_; 26]>::try_from(&*weights).unwrap();

        String::from_utf8(
            words
                .into_iter()
                .map(|word| {
                    b'a' + 25
                        - (word
                            .bytes()
                            .map(|c| weights[usize::from(c) - usize::from(b'a')])
                            .sum::<i32>()
                            .cast_unsigned()
                            % 26) as u8
                })
                .collect::<Vec<u8>>(),
        )
        .unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3838](https://leetcode.cn/problems/weighted-word-mapping/description/) · [LeetCode #3838](https://leetcode.com/problems/weighted-word-mapping/description/)。
