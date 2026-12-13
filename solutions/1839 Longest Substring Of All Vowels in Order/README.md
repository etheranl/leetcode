# [1839. 所有元音按顺序排布的最长子字符串 (Longest Substring Of All Vowels in Order)](https://leetcode.cn/problems/longest-substring-of-all-vowels-in-order/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-substring-of-all-vowels-in-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/description/) | 源码：[JavaScript](./1839%20Longest%20Substring%20Of%20All%20Vowels%20in%20Order.js) · [Go](./1839%20Longest%20Substring%20Of%20All%20Vowels%20in%20Order.go) · [Rust](./1839%20Longest%20Substring%20Of%20All%20Vowels%20in%20Order.rs)

## 题目描述

<p>当一个字符串满足如下条件时，我们称它是 <b>美丽的</b> ：</p>

<ul>
	<li>所有 5 个英文元音字母（<code>'a'</code> ，<code>'e'</code> ，<code>'i'</code> ，<code>'o'</code> ，<code>'u'</code>）都必须 <strong>至少</strong> 出现一次。</li>
	<li>这些元音字母的顺序都必须按照 <strong>字典序</strong> 升序排布（也就是说所有的 <code>'a'</code> 都在 <code>'e'</code> 前面，所有的 <code>'e'</code> 都在 <code>'i'</code> 前面，以此类推）</li>
</ul>

<p>比方说，字符串 <code>"aeiou"</code> 和 <code>"aaaaaaeiiiioou"</code> 都是 <strong>美丽的</strong> ，但是 <code>"uaeio"</code> ，<code>"aeoiu"</code> 和 <code>"aaaeeeooo"</code> <strong>不是美丽的</strong> 。</p>

<p>给你一个只包含英文元音字母的字符串 <code>word</code> ，请你返回 <code>word</code> 中 <strong>最长美丽子字符串的长度</strong> 。如果不存在这样的子字符串，请返回 <code>0</code> 。</p>

<p><strong>子字符串</strong> 是字符串中一个连续的字符序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>word = "aeiaaio<strong>aaaaeiiiiouuu</strong>ooaauuaeiu"
<b>输出：</b>13
<b>解释：</b>最长子字符串是 "aaaaeiiiiouuu" ，长度为 13 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>word = "aeeeiiiioooauuu<strong>aeiou</strong>"
<b>输出：</b>5
<b>解释：</b>最长子字符串是 "aeiou" ，长度为 5 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>word = "a"
<b>输出：</b>0
<b>解释：</b>没有美丽子字符串，所以返回 0 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= word.length <= 5 * 10<sup>5</sup></code></li>
	<li><code>word</code> 只包含字符 <code>'a'</code>，<code>'e'</code>，<code>'i'</code>，<code>'o'</code> 和 <code>'u'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 模拟

> **思考**
>
> 美丽子串必须按 $a,e,i,o,u$ 的顺序各至少出现一次，且中间不能回退。暴力枚举左右端再检查， $n\le 10^5$ 不可行。
>
> 先把相同字母的连续段压成 $(\text{字母},\text{长度})$。美丽串恰好对应连续五段且字母拼成 $\textit{aeiou}$，其长度之和即为候选。线性扫描这些段即可。

我们可以先将字符串 `word` 做个转化，比如对于 `word="aaaeiouu"`，我们可以将其转化为数据项 `('a', 3)`, `('e', 1)`, `('i', 1)`, `('o', 1)`, `('u', 2)`，存放在数组 `arr` 中。其中每个数据项的第一个元素表示元音字母，第二个元素表示该元音字母连续出现的次数。这部分转化可以通过双指针来实现。

接下来，我们遍历数组 `arr`，每次取相邻的 $5$ 个数据项，判断这些数据项中的元音字母是否分别为 `'a'`, `'e'`, `'i'`, `'o'`, `'u'`，如果是，则计算这 $5$ 个数据项中元音字母的总次数，即为当前的美丽子字符串的长度，更新答案的最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers + Simulation

> **Thinking**
>
> A beautiful substring must contain $a,e,i,o,u$ in order, each at least once, with no regression. Checking every interval is $O(n^2)$ and too slow for $n\le 10^5$.
>
> Compress equal-letter runs into $(\textit{letter},\textit{length})$ pairs. A beautiful string is exactly five consecutive runs spelling $\textit{aeiou}$; their length sum is a candidate. One scan over the runs is enough.

We can first transform the string `word`. For example, for `word="aaaeiouu"`, we can transform it into data items `('a', 3)`, `('e', 1)`, `('i', 1)`, `('o', 1)`, `('u', 2)` and store them in an array `arr`. Each data item's first element represents a vowel, and the second element represents the number of times the vowel appears consecutively. This transformation can be implemented using two pointers.

Next, we traverse the array `arr`, each time taking $5$ adjacent data items, and judge whether the vowels in these data items are `'a'`, `'e'`, `'i'`, `'o'`, `'u'` respectively. If so, calculate the total number of times the vowels appear in these $5$ data items, which is the length of the current beautiful substring, and update the maximum value of the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 start = 0, vowelCount = 1, ans = 0"]) --> A["从 i = 1 遍历字符串 word"]
    A --> B{"word[i] 与 word[i-1] 大小?"}
    B -->|"小于(回退)"| C["重置 start = i, vowelCount = 1"]
    B -->|"大于(递增)"| D["元音段数 vowelCount++"]
    C --> E{"vowelCount = 5?"}
    D --> E
    B -->|"相等"| E
    E -->|"是"| F["更新 ans = max(ans, i - start + 1)"]
    E -->|"否"| A
    F --> A
    A -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1839 Longest Substring Of All Vowels in Order.js](./1839%20Longest%20Substring%20Of%20All%20Vowels%20in%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
var longestBeautifulSubstring = function(word) {
  let result = 0;
  let start = 0;
  let vowelCount = 1;

  for (let i = 1; i < word.length; i++) {
    if (word[i] < word[i - 1]) {
      start = i;
      vowelCount = 1;
    } else if (word[i] > word[i - 1]) {
      vowelCount++;
    }

    if (vowelCount === 5) {
      result = Math.max(result, i - start + 1);
    }
  }

  return result;
};
```

### Go

> 源码：[1839 Longest Substring Of All Vowels in Order.go](./1839%20Longest%20Substring%20Of%20All%20Vowels%20in%20Order.go)

```go
// @desc see:https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/description/

func longestBeautifulSubstring(word string) (ans int) {
	arr := []pair{}
	n := len(word)
	for i := 0; i < n; {
		j := i
		for j < n && word[j] == word[i] {
			j++
		}
		arr = append(arr, pair{word[i], j - i})
		i = j
	}
	for i := 0; i < len(arr)-4; i++ {
		a, b, c, d, e := arr[i], arr[i+1], arr[i+2], arr[i+3], arr[i+4]
		if a.c == 'a' && b.c == 'e' && c.c == 'i' && d.c == 'o' && e.c == 'u' {
			ans = max(ans, a.v+b.v+c.v+d.v+e.v)
		}
	}
	return
}

type pair struct {
	c byte
	v int
}
```

### Rust

> 源码：[1839 Longest Substring Of All Vowels in Order.rs](./1839%20Longest%20Substring%20Of%20All%20Vowels%20in%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/description/

impl Solution {
    pub fn longest_beautiful_substring(word: String) -> i32 {
        let mut result = 0;
        let mut iter = word.bytes();

        'outer: while let Some(c) = iter.next() {
            if c != b'a' {
                continue;
            }

            // Start.

            'start: loop {
                let mut length = 1;

                // a.

                loop {
                    match iter.next() {
                        None => break 'outer,
                        Some(b'a') => length += 1,
                        Some(b'e') => break,
                        Some(_) => continue 'outer,
                    }
                }

                length += 1;

                // e.

                loop {
                    match iter.next() {
                        None => break 'outer,
                        Some(b'a') => continue 'start,
                        Some(b'e') => length += 1,
                        Some(b'i') => break,
                        Some(_) => continue 'outer,
                    }
                }

                length += 1;

                // i.

                loop {
                    match iter.next() {
                        None => break 'outer,
                        Some(b'a') => continue 'start,
                        Some(b'i') => length += 1,
                        Some(b'o') => break,
                        Some(_) => continue 'outer,
                    }
                }

                length += 1;

                // o.

                loop {
                    match iter.next() {
                        None => break 'outer,
                        Some(b'a') => continue 'start,
                        Some(b'o') => length += 1,
                        Some(b'u') => break,
                        Some(_) => continue 'outer,
                    }
                }

                length += 1;

                // u.

                loop {
                    match iter.next() {
                        None => {
                            result = result.max(length);

                            break 'outer;
                        }
                        Some(b'a') => {
                            result = result.max(length);

                            continue 'start;
                        }
                        Some(b'u') => length += 1,
                        Some(_) => {
                            result = result.max(length);

                            continue 'outer;
                        }
                    }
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
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1839](https://leetcode.cn/problems/longest-substring-of-all-vowels-in-order/description/) · [LeetCode #1839](https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/description/)。
