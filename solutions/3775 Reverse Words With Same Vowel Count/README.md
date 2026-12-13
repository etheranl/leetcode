# [3775. 反转元音数相同的单词 (Reverse Words With Same Vowel Count)](https://leetcode.cn/problems/reverse-words-with-same-vowel-count/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-words-with-same-vowel-count/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-words-with-same-vowel-count/description/) | 源码：[JavaScript](./3775%20Reverse%20Words%20With%20Same%20Vowel%20Count.js) · [Go](./3775%20Reverse%20Words%20With%20Same%20Vowel%20Count.go) · [Rust](./3775%20Reverse%20Words%20With%20Same%20Vowel%20Count.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，它由小写的英文单词组成，每个单词之间用一个空格隔开。</p>

<p>请确定<strong>&nbsp;第一个单词</strong>&nbsp;中的元音字母数。然后，对于每个<strong>&nbsp;后续单词&nbsp;</strong>，如果它们的元音字母数与第一个单词相同，则将它们&nbsp;<strong>反转</strong>&nbsp;。其余单词保持不变。</p>

<p>返回处理后的结果字符串。</p>

<p>元音字母包括 <code>'a'</code>, <code>'e'</code>, <code>'i'</code>, <code>'o'</code> 和 <code>'u'</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "cat and mice"</span></p>

<p><strong>输出：</strong> <span class="example-io">"cat dna mice"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个单词 <code>"cat"</code> 包含 1 个元音字母。</li>
	<li><code>"and"</code> 包含 1 个元音字母，因此将其反转为 <code>"dna"</code>。</li>
	<li><code>"mice"</code> 包含 2 个元音字母，因此保持不变。</li>
	<li>最终结果字符串为 <code>"cat dna mice"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "book is nice"</span></p>

<p><strong>输出：</strong> <span class="example-io">"book is ecin"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个单词 <code>"book"</code> 包含 2 个元音字母。</li>
	<li><code>"is"</code> 包含 1 个元音字母，因此保持不变。</li>
	<li><code>"nice"</code> 包含 2 个元音字母，因此将其反转为 <code>"ecin"</code>。</li>
	<li>最终结果字符串为 <code>"book is ecin"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "banana healthy"</span></p>

<p><strong>输出：</strong> <span class="example-io">"banana healthy"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个单词 <code>"banana"</code> 包含 3 个元音字母。</li>
	<li><code>"healthy"</code> 包含 2 个元音字母，因此保持不变。</li>
	<li>最终结果字符串为 <code>"banana healthy"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写的英文字母和空格组成。</li>
	<li><code>s</code> 中的单词由&nbsp;<strong>单个空格&nbsp;</strong>隔开。</li>
	<li><code>s</code> <strong>不</strong>包含前导或尾随空格。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 是否反转只取决于该词元音数是否等于首词。拆成单词后先算首词元音个数，再对后续单词按同一规则决定是否反转并拼回。

我们首先将字符串按照空格拆分成单词列表 $\textit{words}$。然后计算第一个单词中的元音字母数 $\textit{cnt}$。接着遍历后续的每个单词，计算其元音字母数，如果与 $\textit{cnt}$ 相同，则将该单词反转。最后将处理后的单词列表重新拼接成字符串并返回。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A later word is reversed iff it has the same vowel count as the first word. After splitting, we count vowels in the first word and apply that test to every following word before joining.

We first split the string by spaces into a word list $\textit{words}$. Then we calculate the number of vowels $\textit{cnt}$ in the first word. Next, we iterate through each subsequent word, calculate its number of vowels, and if it equals $\textit{cnt}$, reverse the word. Finally, we rejoin the processed word list into a string and return it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子字符串 s"]) --> A["按空白切分为单词列表 words"]
    A --> B["统计首单词 words[0] 的元音字母数 cnt"]
    B --> C{"遍历后续每个单词 w?"}
    C -->|"是"| D{"w 的元音字母数 == cnt?"}
    D -->|"是"| E["将单词 w 反转后追加到结果"]
    E --> C
    D -->|"否"| F["保持原样追加到结果"]
    F --> C
    C -->|"否"| Z(["用空格拼接所有单词并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3775 Reverse Words With Same Vowel Count.js](./3775%20Reverse%20Words%20With%20Same%20Vowel%20Count.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-words-with-same-vowel-count/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function reverseWords(s) {
    const words = s.split(/\s+/);
    const calc = (w)=>{
        let cnt = 0;
        for (const c of w){
            if ('aeiou'.includes(c)) cnt++;
        }
        return cnt;
    };
    const cnt = calc(words[0]);
    const ans = [
        words[0]
    ];
    for(let i = 1; i < words.length; i++){
        let w = words[i];
        if (calc(w) === cnt) {
            w = w.split('').reverse().join('');
        }
        ans.push(w);
    }
    return ans.join(' ');
}
```

### Go

> 源码：[3775 Reverse Words With Same Vowel Count.go](./3775%20Reverse%20Words%20With%20Same%20Vowel%20Count.go)

```go
// @desc see:https://leetcode.com/problems/reverse-words-with-same-vowel-count/description/

func reverseWords(s string) string {
	words := strings.Fields(s)

	calc := func(w string) int {
		cnt := 0
		for _, c := range w {
			switch c {
			case 'a', 'e', 'i', 'o', 'u':
				cnt++
			}
		}
		return cnt
	}

	cnt := calc(words[0])
	var ans []string
	ans = append(ans, words[0])

	for i := 1; i < len(words); i++ {
		w := words[i]
		if calc(w) == cnt {
			b := []rune(w)
			for l, r := 0, len(b)-1; l < r; l, r = l+1, r-1 {
				b[l], b[r] = b[r], b[l]
			}
			w = string(b)
		}
		ans = append(ans, w)
	}

	return strings.Join(ans, " ")
}
```

### Rust

> 源码：[3775 Reverse Words With Same Vowel Count.rs](./3775%20Reverse%20Words%20With%20Same%20Vowel%20Count.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-words-with-same-vowel-count/description/

impl Solution {
    fn count_vowels(s: &[u8]) -> u32 {
        s.iter()
            .filter(|&&c| matches!(c, b'a' | b'e' | b'i' | b'o' | b'u'))
            .count() as _
    }

    pub fn reverse_words(s: String) -> String {
        let mut s = s.into_bytes();
        let mut iter = s.split_mut(|&c| c == b' ');
        let vowels = Self::count_vowels(iter.next().unwrap());

        iter.for_each(|word| {
            if Self::count_vowels(word) == vowels {
                word.reverse();
            }
        });

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3775](https://leetcode.cn/problems/reverse-words-with-same-vowel-count/description/) · [LeetCode #3775](https://leetcode.com/problems/reverse-words-with-same-vowel-count/description/)。
