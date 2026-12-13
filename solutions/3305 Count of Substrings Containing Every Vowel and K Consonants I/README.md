# [3305. 元音辅音字符串计数 I (Count of Substrings Containing Every Vowel and K Consonants I)](https://leetcode.cn/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/description/) | 源码：[JavaScript](./3305%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20I.js) · [Go](./3305%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20I.go) · [Rust](./3305%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20I.rs)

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
	<li><code>5 &lt;= word.length &lt;= 250</code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
	<li><code>0 &lt;= k &lt;= word.length - 5</code></li>
</ul>

## 解题思路（中文）

### 方法一：问题转换 + 滑动窗口

> **思考**
>
> $|\textit{word}| \le 250$，枚举子串再统计可行；若直接维护「恰含 $k$ 个辅音且五元音齐全」，左右端点会同时受两种约束，窗口单调性不完整。
>
> 将「恰好 $k$ 个辅音」写成「至少 $k$ 个」减去「至少 $k+1$ 个」。后者只含「 $\ge$」型条件，可用滑动窗口：右端推进后，在五元音齐备且辅音不少于阈值时尽量右移左端。
>
> 此时以当前右端为结尾、左端落在 $[0, l)$ 的子串均合法，答案累加 $l$。哈希表只记录五种元音，辅音用计数器 $x$。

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
> With $|\textit{word}| \le 250$, enumerating substrings works, but a window that must contain every vowel and exactly $k$ consonants is not monotone in a single constraint.
>
> We rewrite “exactly $k$ consonants” as $f(k)-f(k+1)$, where $f(t)$ counts substrings with all five vowels and at least $t$ consonants. The “at least” form lets the left pointer advance whenever the window is valid.
>
> Every substring ending at the current right end and starting in $[0, l)$ is then valid, so we add $l$. A map tracks the five vowels; consonants use a separate counter $x$.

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
    S(["输入 word 与 k"]) --> A["问题转换：恰含 k 个辅音等于 f(k) - f(k + 1)"]
    A --> B["定义滑窗 f(lim) 统计全元音且辅音 ≥ lim 的子串数"]
    B --> C["右指针扩展，元音入 Map 计数，辅音递增 x"]
    C --> D{"元音齐 5 种且 x ≥ lim?"}
    D -->|"是"| E["弹出左指针 l 字符，更新 Map 或 x 并右移 l"]
    E --> D
    D -->|"否"| F["ans 累加左边界 l"]
    F --> C
    C --> Z(["返回 f(k) - f(k + 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3305 Count of Substrings Containing Every Vowel and K Consonants I.js](./3305%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/description/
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

> 源码：[3305 Count of Substrings Containing Every Vowel and K Consonants I.go](./3305%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/description/

func countOfSubstrings(word string, k int) int {
	f := func(k int) int {
		var ans int = 0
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
			ans += l
		}
		return ans
	}

	return f(k) - f(k+1)
}
```

### Rust

> 源码：[3305 Count of Substrings Containing Every Vowel and K Consonants I.rs](./3305%20Count%20of%20Substrings%20Containing%20Every%20Vowel%20and%20K%20Consonants%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/description/

impl Solution {
    pub fn count_of_substrings(word: String, k: i32) -> i32 {
        fn f(word: &Vec<char>, k: i32) -> i32 {
            let mut ans = 0;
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
                ans += l as i32;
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
- 题目来源：[力扣中文 #3305](https://leetcode.cn/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/description/) · [LeetCode #3305](https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-i/description/)。
