# [3541. 找到频率最高的元音和辅音 (Find Most Frequent Vowel and Consonant)](https://leetcode.cn/problems/find-most-frequent-vowel-and-consonant/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-most-frequent-vowel-and-consonant/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/description/) | 源码：[JavaScript](./3541%20Find%20Most%20Frequent%20Vowel%20and%20Consonant.js) · [Go](./3541%20Find%20Most%20Frequent%20Vowel%20and%20Consonant.go) · [Rust](./3541%20Find%20Most%20Frequent%20Vowel%20and%20Consonant.rs)

## 题目描述

<p>给你一个由小写英文字母（<code>'a'</code> 到 <code>'z'</code>）组成的字符串 <code>s</code>。你的任务是找出出现频率&nbsp;<strong>最高&nbsp;</strong>的元音（<code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code>、<code>'u'</code> 中的一个）和出现频率<strong>最高</strong>的辅音（除元音以外的所有字母），并返回这两个频数之和。</p>

<p><strong>注意</strong>：如果有多个元音或辅音具有相同的最高频率，可以任选其中一个。如果字符串中没有元音或没有辅音，则其频率视为 0。</p>
一个字母 <code>x</code> 的&nbsp;<strong>频率&nbsp;</strong>是它在字符串中出现的次数。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "successes"</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>元音有：<code>'u'</code> 出现 1 次，<code>'e'</code> 出现 2 次。最大元音频率 = 2。</li>
	<li>辅音有：<code>'s'</code> 出现 4 次，<code>'c'</code> 出现 2 次。最大辅音频率 = 4。</li>
	<li>输出为 <code>2 + 4 = 6</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "aeiaeia"</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>元音有：<code>'a'</code> 出现 3 次，<code>'e'</code> 出现 2 次，<code>'i'</code> 出现 2 次。最大元音频率 = 3。</li>
	<li><code>s</code> 中没有辅音。因此，最大辅音频率 = 0。</li>
	<li>输出为 <code>3 + 0 = 3</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 只包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 所求为出现次数最多的元音频次与最多的辅音频次之和，与具体字母无关。一次计数后分组取最大即可。
>
> 空类的最大频次视为 $0$，相加即答案。

我们先用一个哈希表或者一个长度为 $26$ 的数组 $\textit{cnt}$ 统计每个字母的出现频率。然后我们遍历这个表，找出元音和辅音中出现频率最高的字母，返回它们的频率之和。

我们可以用一个变量 $a$ 记录元音的最大频率，另一个变量 $b$ 记录辅音的最大频率。遍历时，如果当前字母是元音，就更新 $a$；否则就更新 $b$。

最后返回 $a + b$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $|\Sigma|$ 是字母表的大小，这里是 $26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We need the highest vowel frequency plus the highest consonant frequency, independent of which letter achieves it. One counting pass and two running maxima suffice.
>
> Treat a missing class as frequency $0$ and add the two maxima.

We first use a hash table or an array of length $26$, $\textit{cnt}$, to count the frequency of each letter. Then, we iterate through this table to find the most frequent vowel and consonant, and return the sum of their frequencies.

We can use a variable $a$ to record the maximum frequency of vowels and another variable $b$ to record the maximum frequency of consonants. During the iteration, if the current letter is a vowel, we update $a$; otherwise, we update $b$.

Finally, we return $a + b$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the alphabet, which is $26$ in this case.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小写字母字符串 s"]) --> A["统计 26 个字母出现频次 cnt"]
    A --> B["遍历频次表并区分元音与辅音"]
    B --> C["分别维护最大元音频次 a 与辅音频次 b"]
    C --> D["相加计算 a + b"]
    D --> Z(["返回最大频次之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3541 Find Most Frequent Vowel and Consonant.js](./3541%20Find%20Most%20Frequent%20Vowel%20and%20Consonant.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxFreqSum(s) {
    const cnt = Array(26).fill(0);
    for (const c of s){
        ++cnt[c.charCodeAt(0) - 97];
    }
    let [a, b] = [
        0,
        0
    ];
    for(let i = 0; i < 26; ++i){
        const c = String.fromCharCode(i + 97);
        if ('aeiou'.includes(c)) {
            a = Math.max(a, cnt[i]);
        } else {
            b = Math.max(b, cnt[i]);
        }
    }
    return a + b;
}
```

### Go

> 源码：[3541 Find Most Frequent Vowel and Consonant.go](./3541%20Find%20Most%20Frequent%20Vowel%20and%20Consonant.go)

```go
// @desc see:https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/description/

func maxFreqSum(s string) int {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	a, b := 0, 0
	for i := range cnt {
		c := byte(i + 'a')
		if c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' {
			a = max(a, cnt[i])
		} else {
			b = max(b, cnt[i])
		}
	}
	return a + b
}
```

### Rust

> 源码：[3541 Find Most Frequent Vowel and Consonant.rs](./3541%20Find%20Most%20Frequent%20Vowel%20and%20Consonant.rs)

```rust
// @desc see:https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_freq_sum(s: String) -> i32 {
        let mut cnt: HashMap<char, i32> = HashMap::new();
        for c in s.chars() {
            *cnt.entry(c).or_insert(0) += 1;
        }
        let mut a = 0;
        let mut b = 0;
        for (c, v) in cnt {
            if "aeiou".contains(c) {
                a = a.max(v);
            } else {
                b = b.max(v);
            }
        }
        a + b
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3541](https://leetcode.cn/problems/find-most-frequent-vowel-and-consonant/description/) · [LeetCode #3541](https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/description/)。
