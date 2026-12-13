# [2785. 将字符串中的元音字母排序 (Sort Vowels in a String)](https://leetcode.cn/problems/sort-vowels-in-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-vowels-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-vowels-in-a-string/description/) | 源码：[JavaScript](./2785%20Sort%20Vowels%20in%20a%20String.js) · [Go](./2785%20Sort%20Vowels%20in%20a%20String.go) · [Rust](./2785%20Sort%20Vowels%20in%20a%20String.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>s</code>&nbsp;，将&nbsp;<code>s</code>&nbsp;中的元素重新 <b>排列</b>&nbsp;得到新的字符串&nbsp;<code>t</code>&nbsp;，它满足：</p>

<ul>
	<li>所有辅音字母都在原来的位置上。更正式的，如果满足&nbsp;<code>0 &lt;= i &lt; s.length</code>&nbsp;的下标 <code>i</code>&nbsp;处的&nbsp;<code>s[i]</code>&nbsp;是个辅音字母，那么&nbsp;<code>t[i] = s[i]</code>&nbsp;。</li>
	<li>元音字母都必须以他们的 <strong>ASCII</strong>&nbsp;值按 <strong>非递减</strong>&nbsp;顺序排列。更正式的，对于满足&nbsp;<code>0 &lt;= i &lt; j &lt; s.length</code>&nbsp;的下标 <code>i</code>&nbsp;和 <code>j</code>&nbsp; ，如果&nbsp;<code>s[i]</code> 和&nbsp;<code>s[j]</code>&nbsp;都是元音字母，那么&nbsp;<code>t[i]</code>&nbsp;的 ASCII 值不能大于&nbsp;<code>t[j]</code>&nbsp;的 ASCII 值。</li>
</ul>

<p>请你返回结果字母串。</p>

<p>元音字母为&nbsp;<code>'a'</code>&nbsp;，<code>'e'</code>&nbsp;，<code>'i'</code>&nbsp;，<code>'o'</code>&nbsp;和&nbsp;<code>'u'</code>&nbsp;，它们可能是小写字母也可能是大写字母，辅音字母是除了这 5 个字母以外的所有字母。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "lEetcOde"
<b>输出：</b>"lEOtcede"
<b>解释：</b>'E' ，'O' 和 'e' 是 s 中的元音字母，'l' ，'t' ，'c' 和 'd' 是所有的辅音。将元音字母按照 ASCII 值排序，辅音字母留在原地。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "lYmpH"
<b>输出：</b>"lYmpH"
<b>解释：</b>s 中没有元音字母（s 中都为辅音字母），所以我们返回 "lYmpH" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含英语字母表中的 <strong>大写&nbsp;</strong>和 <strong>小写&nbsp;</strong>字母。</li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 只对元音按 ASCII 排序，辅音位置不动。把整串排序会打乱辅音。
>
> 抽出全部元音排序，再按原串从左到右把元音位依次写回。

我们先将字符串中的所有元音字母存到数组或列表 $vs$ 中，然后我们对 $vs$ 进行排序。

接下来，我们遍历字符串 $s$，保持辅音字母不变，如果是元音字母，则依次按顺序替换为 $vs$ 数组中的字母。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Vowels should be sorted by ASCII while consonants stay put. Sorting the whole string would move consonants.
>
> Extract the vowels, sort them, and write them back into the vowel slots from left to right.

First, we store all the vowels in the string into an array or list $vs$, then we sort $vs$.

Next, we traverse the string $s$, keeping the consonants unchanged. If it is a vowel, we replace it in order with the letters in the $vs$ array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["过滤出 s 中所有元音字母存入数组 vs"]
    A --> B["对元音数组 vs 按 ASCII 升序排序"]
    B --> C["遍历原串 s 的每个字符 c"]
    C --> D{"c 是元音字母?"}
    D -->|"是"| E["写入排序后的 vs[j++]"]
    D -->|"否"| F["保持原辅音字符 c 不变"]
    E --> G["拼接字符，全部处理完返回结果串"]
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2785 Sort Vowels in a String.js](./2785%20Sort%20Vowels%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-vowels-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function sortVowels(s) {
    const vowels = [
        'a',
        'e',
        'i',
        'o',
        'u',
        'A',
        'E',
        'I',
        'O',
        'U'
    ];
    const vs = s.split('').filter((c)=>vowels.includes(c)).sort();
    const ans = [];
    let j = 0;
    for (const c of s){
        ans.push(vowels.includes(c) ? vs[j++] : c);
    }
    return ans.join('');
}
```

### Go

> 源码：[2785 Sort Vowels in a String.go](./2785%20Sort%20Vowels%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/sort-vowels-in-a-string/description/

func sortVowels(s string) string {
	cs := []byte(s)
	vs := []byte{}
	for _, c := range cs {
		d := c | 32
		if d == 'a' || d == 'e' || d == 'i' || d == 'o' || d == 'u' {
			vs = append(vs, c)
		}
	}
	sort.Slice(vs, func(i, j int) bool { return vs[i] < vs[j] })
	j := 0
	for i, c := range cs {
		d := c | 32
		if d == 'a' || d == 'e' || d == 'i' || d == 'o' || d == 'u' {
			cs[i] = vs[j]
			j++
		}
	}
	return string(cs)
}
```

### Rust

> 源码：[2785 Sort Vowels in a String.rs](./2785%20Sort%20Vowels%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-vowels-in-a-string/description/

impl Solution {
    pub fn sort_vowels(s: String) -> String {
        fn is_vowel(c: char) -> bool {
            matches!(c.to_ascii_lowercase(), 'a' | 'e' | 'i' | 'o' | 'u')
        }

        let mut vs: Vec<char> = s.chars().filter(|&c| is_vowel(c)).collect();
        vs.sort_unstable();

        let mut cs: Vec<char> = s.chars().collect();
        let mut j = 0;

        for (i, c) in cs.clone().into_iter().enumerate() {
            if is_vowel(c) {
                cs[i] = vs[j];
                j += 1;
            }
        }

        cs.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2785](https://leetcode.cn/problems/sort-vowels-in-a-string/description/) · [LeetCode #2785](https://leetcode.com/problems/sort-vowels-in-a-string/description/)。
