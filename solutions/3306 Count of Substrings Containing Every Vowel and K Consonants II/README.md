# [3306. 元音辅音字符串计数 II (Count of Substrings Containing Every Vowel and K Consonants II)](https://leetcode.cn/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/description/) | 源码：[JavaScript](./3306%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20II.js) · [Go](./3306%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20II.go) · [Rust](./3306%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20II.rs)

## 题目描述

<p>给你一个字符串 <code>word</code> 和一个 <strong>非负 </strong>整数 <code>k</code>。</p>

<p>返回 <code>word</code> 的 <span data-keyword="substring-nonempty">子字符串</span> 中，每个元音字母（<code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code>、<code>'u'</code>）<strong>至少</strong> 出现一次，并且 <strong>恰好 </strong>包含 <code>k</code> 个辅音字母的子字符串的总数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "aeioqq", k = 1</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>不存在包含所有元音字母的子字符串。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "aeiou", k = 0</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>唯一一个包含所有元音字母且不含辅音字母的子字符串是 <code>word[0..4]</code>，即 <code>"aeiou"</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "ieaouqqieaouqq", k = 1</span></p>

<p><strong>输出：</strong>3</p>

<p><strong>解释：</strong></p>

<p>包含所有元音字母并且恰好含有一个辅音字母的子字符串有：</p>

<ul>
	<li><code>word[0..5]</code>，即 <code>"ieaouq"</code>。</li>
	<li><code>word[6..11]</code>，即 <code>"qieaou"</code>。</li>
	<li><code>word[7..12]</code>，即 <code>"ieaouq"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>5 &lt;= word.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
	<li><code>0 &lt;= k &lt;= word.length - 5</code></li>
</ul>

## 解题思路（中文）

### 方法一：问题转换 + 滑动窗口

> **思考**
>
> 题意与上一题相同，但 $n \le 2 \times 10^5$，枚举子串不再可行，必须保持线性扫描。
>
> 仍将恰好 $k$ 个辅音拆成 $f(k)-f(k+1)$。两种阈值都是单调条件，一次滑动窗口即可。
>
> 窗口内用哈希表维护五种元音、用 $x$ 维护辅音个数，与 I 的实现一致，复杂度降为 $O(n)$。

我们可以转换为求以下两个问题：

1. 求每个元音字母至少出现一次，且至少包含 $k$ 个辅音字母的子字符串的总数 $f(k)$；
2. 求每个元音字母至少出现一次，且至少包含 $k + 1$ 个辅音字母的子字符串的总数 $f(k + 1)$。

那么答案就是 $f(k) - f(k + 1)$。

因此，我们设计一个函数 $f(k)$，用于统计每个元音字母至少出现一次，且至少包含 $k$ 个辅音字母的子字符串的总数。

我们可以用一个哈希表 $\textit{cnt}$ 统计每个元音字母的出现次数，用一个变量 $\textit{ans}$ 统计答案，用一个变量 $l$ 记录滑动窗口的左边界，用一个变量 $x$ 记录当前窗口中辅音字母的个数。

遍历字符串，如果当前字符是元音字母，则将其加入哈希表 $\textit{cnt}$ 中，否则将 $x$ 加一。如果此时 $x \ge k$ 且哈希表 $\textit{cnt}$ 的大小为 $5$，说明当前窗口满足条件，我们循环移动左边界，直到窗口不满足条件。此时，以右边界 $r$ 为结尾、且左边界在 $[0,.. l - 1]$ 范围内的子字符串都满足条件，一共有 $l$ 个。我们将 $l$ 加到答案中。继续遍历字符串，直到遍历结束，我们就得到了 $f(k)$。

最后，我们返回 $f(k) - f(k + 1)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Problem Transformation + Sliding Window

> **Thinking**
>
> The problem matches part I, but $n \le 2 \times 10^5$, so enumerating substrings is no longer viable.
>
> We still express “exactly $k$ consonants” as $f(k)-f(k+1)$. Both thresholds are monotone, so a sliding window stays linear.
>
> A map of the five vowels and a consonant counter $x$ are the same as in part I; the total cost is $O(n)$.

We can transform the problem into solving the following two subproblems:

1. Find the total number of substrings where each vowel appears at least once and contains at least $k$ consonants, denoted as $f(k)$;
2. Find the total number of substrings where each vowel appears at least once and contains at least $k + 1$ consonants, denoted as $f(k + 1)$.

Then the answer is $f(k) - f(k + 1)$.

Therefore, we design a function $f(k)$ to count the total number of substrings where each vowel appears at least once and contains at least $k$ consonants.

We can use a hash table $\textit{cnt}$ to count the occurrences of each vowel, a variable $\textit{ans}$ to store the answer, a variable $l$ to record the left boundary of the sliding window, and a variable $x$ to record the number of consonants in the current window.

Traverse the string. If the current character is a vowel, add it to the hash table $\textit{cnt}$; otherwise, increment $x$ by one. If $x \ge k$ and the size of the hash table $\textit{cnt}$ is $5$, it means the current window meets the conditions. We then move the left boundary in a loop until the window no longer meets the conditions. At this point, all substrings ending at the right boundary $r$ and with the left boundary in the range $[0, .. l - 1]$ meet the conditions, totaling $l$ substrings. We add $l$ to the answer. Continue traversing the string until the end, and we get $f(k)$.

Finally, we return $f(k) - f(k + 1)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word 与 k"]) --> A["拆分为求至少 k 辅音 f(k) 减至少 k+1 辅音 f(k+1)"]
    A --> B["f(lim) 内用哈希表维护五元音频次，变量 x 记辅音数"]
    B --> C["右端遍历 word 更新元音表或 x"]
    C --> D{"Map 大小等于 5 且 x ≥ lim?"}
    D -->|"是"| E["右移左端 l 缩小窗口直至条件打破"]
    E --> D
    D -->|"否"| F["当前左端 [0, l) 皆合法，ans += l"]
    F --> C
    C --> Z(["返回 f(k) - f(k + 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3306 Count of Substrings Containing Every Vowel and K Consonants II.js](./3306%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
function countOfSubstrings(word, k) {
    const f = (k)=>{
        let ans = 0;
        let l = 0, x = 0;
        const cnt = new Map();
        const vowel = (c)=>{
            return c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u';
        };
        for (const c of word){
            if (vowel(c)) {
                cnt.set(c, (cnt.get(c) || 0) + 1);
            } else {
                x++;
            }
            while(x >= k && cnt.size === 5){
                const d = word[l++];
                if (vowel(d)) {
                    cnt.set(d, cnt.get(d) - 1);
                    if (cnt.get(d) === 0) {
                        cnt.delete(d);
                    }
                } else {
                    x--;
                }
            }
            ans += l;
        }
        return ans;
    };
    return f(k) - f(k + 1);
}
```

### Go

> 源码：[3306 Count of Substrings Containing Every Vowel and K Consonants II.go](./3306%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/description/

func countOfSubstrings(word string, k int) int64 {
	f := func(k int) int64 {
		var ans int64 = 0
		l, x := 0, 0
		cnt := make(map[rune]int)
		vowel := func(c rune) bool {
			return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'
		}
		for _, c := range word {
			if vowel(c) {
				cnt[c]++
			} else {
				x++
			}
			for x >= k && len(cnt) == 5 {
				d := rune(word[l])
				l++
				if vowel(d) {
					cnt[d]--
					if cnt[d] == 0 {
						delete(cnt, d)
					}
				} else {
					x--
				}
			}
			ans += int64(l)
		}
		return ans
	}

	return f(k) - f(k+1)
}
```

### Rust

> 源码：[3306 Count of Substrings Containing Every Vowel and K Consonants II.rs](./3306%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/description/

impl Solution {
    pub fn count_of_substrings(word: String, k: i32) -> i64 {
        fn f(word: &Vec<char>, k: i32) -> i64 {
            let mut ans = 0_i64;
            let mut l = 0;
            let mut x = 0;
            let mut cnt = std::collections::HashMap::new();

            let is_vowel = |c: char| matches!(c, 'a' | 'e' | 'i' | 'o' | 'u');

            for (r, &c) in word.iter().enumerate() {
                if is_vowel(c) {
                    *cnt.entry(c).or_insert(0) += 1;
                } else {
                    x += 1;
                }

                while x >= k && cnt.len() == 5 {
                    let d = word[l];
                    l += 1;
                    if is_vowel(d) {
                        let count = cnt.entry(d).or_insert(0);
                        *count -= 1;
                        if *count == 0 {
                            cnt.remove(&d);
                        }
                    } else {
                        x -= 1;
                    }
                }
                ans += l as i64;
            }
            ans
        }

        let chars: Vec<char> = word.chars().collect();
        f(&chars, k) - f(&chars, k + 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3306](https://leetcode.cn/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/description/) · [LeetCode #3306](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/description/)。
