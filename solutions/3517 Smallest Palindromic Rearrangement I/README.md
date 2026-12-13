# [3517. 最小回文排列 I (Smallest Palindromic Rearrangement I)](https://leetcode.cn/problems/smallest-palindromic-rearrangement-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`计数排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-palindromic-rearrangement-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-palindromic-rearrangement-i/description/) | 源码：[JavaScript](./3517%20Smallest%20Palindromic%20Rearrangement%20I.js) · [Go](./3517%20Smallest%20Palindromic%20Rearrangement%20I.go) · [Rust](./3517%20Smallest%20Palindromic%20Rearrangement%20I.rs)

## 题目描述

<p>给你一个&nbsp;<strong>回文&nbsp;</strong>字符串 <code>s</code>。</p>

<p>返回 <code>s</code> 的按字典序排列的&nbsp;<strong>最小&nbsp;</strong>回文排列。</p>

<p>如果一个字符串从前往后和从后往前读都相同，那么这个字符串是一个&nbsp;<strong>回文 </strong>字符串。</p>

<p><strong>排列&nbsp;</strong>是字符串中所有字符的重排。</p>
如果字符串 <code>a</code> 按字典序小于字符串 <code>b</code>，则表示在第一个不同的位置，<code>a</code> 中的字符比 <code>b</code> 中的对应字符在字母表中更靠前。<br />
如果在前 <code>min(a.length, b.length)</code> 个字符中没有区别，则较短的字符串按字典序更小。

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "z"</span></p>

<p><strong>输出：</strong> <span class="example-io">"z"</span></p>

<p><strong>解释：</strong></p>

<p>仅由一个字符组成的字符串已经是按字典序最小的回文。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "babab"</span></p>

<p><strong>输出：</strong> <span class="example-io">"abbba"</span></p>

<p><strong>解释：</strong></p>

<p>通过重排 <code>"babab"</code> → <code>"abbba"</code>，可以得到按字典序最小的回文。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "daccad"</span></p>

<p><strong>输出：</strong> <span class="example-io">"acddca"</span></p>

<p><strong>解释：</strong></p>

<p>通过重排 <code>"daccad"</code> → <code>"acddca"</code>，可以得到按字典序最小的回文。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
	<li>保证 <code>s</code> 是回文字符串。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> $s$ 已是回文，重排后仍须回文，故只需决定前半部分的字符多重集。统计频次后，每个字符一半排在左侧，至多一个奇数次字符居中，右侧镜像。
>
> 为使字典序最小，左侧应按字母表从小到大放置。一次计数即可构造。

我们首先统计字符串中每个字符的出现次数，记录在哈希表或数组 $\textit{cnt}$ 中。由于字符串是回文字符串，因此每个字符的出现次数要么是偶数次，要么有且仅有一个字符出现奇数次。

接下来，我们从字典序最小的字符开始，依次将每个字符的一半次数添加到结果字符串的前半部分 $t$ 中。如果某个字符出现了奇数次，我们将该字符记录为中间字符 $ch$。最后，我们将 $t$、 $ch$ 和 $t$ 的反转拼接起来，得到最终的按字典序排列的最小回文排列。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $|\Sigma|$ 是字符集的大小，本题中 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> $s$ is already a palindrome, and any rearrangement that stays a palindrome is determined by the multiset of the first half. Put half of each character on the left, at most one odd character in the middle, and mirror the right.
>
> The left half should be filled from `a` to `z` to obtain the lexicographically smallest string.

We first count the occurrence of each character in the string and record it in a hash table or array $\textit{cnt}$. Since the string is a palindrome, the count of each character is either even, or there is exactly one character with an odd count.

Next, starting from the lexicographically smallest character, we sequentially add half of each character's count to the first half of the result string $t$. If a character appears an odd number of times, we record it as the middle character $ch$. Finally, we concatenate $t$, $ch$, and the reverse of $t$ to obtain the final lexicographically smallest palindromic rearrangement.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the character set, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入回文字符串 s"]) --> A["统计 26 个小写字母频次 cnt"]
    A --> B["按 a 到 z 顺序将半数字符加入前半串 t"]
    B --> C["记录唯一奇数频次中心字符 ch"]
    C --> D["拼接 t、ch 与 t 的反转串"]
    D --> Z(["返回字典序最小回文串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3517 Smallest Palindromic Rearrangement I.js](./3517%20Smallest%20Palindromic%20Rearrangement%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-palindromic-rearrangement-i/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function smallestPalindrome(s) {
    const ascii_lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const cnt = new Array(26).fill(0);
    for (const chKey of s){
        cnt[chKey.charCodeAt(0) - 97]++;
    }
    const t = [];
    let ch = '';
    for(let i = 0; i < 26; i++){
        const c = ascii_lowercase[i];
        const v = Math.floor(cnt[i] / 2);
        t.push(c.repeat(v));
        cnt[i] -= v * 2;
        if (cnt[i] === 1) {
            ch = c;
        }
    }
    let ans = t.join('');
    ans = ans + ch + ans.split('').reverse().join('');
    return ans;
}
```

### Go

> 源码：[3517 Smallest Palindromic Rearrangement I.go](./3517%20Smallest%20Palindromic%20Rearrangement%20I.go)

```go
// @desc see:https://leetcode.com/problems/smallest-palindromic-rearrangement-i/description/

func smallestPalindrome(s string) string {
	cnt := make([]int, 26)
	for i := 0; i < len(s); i++ {
		cnt[s[i]-'a']++
	}

	t := make([]byte, 0, len(s)/2)
	var ch byte
	for c := byte('a'); c <= 'z'; c++ {
		v := cnt[c-'a'] / 2
		for i := 0; i < v; i++ {
			t = append(t, c)
		}
		cnt[c-'a'] -= v * 2
		if cnt[c-'a'] == 1 {
			ch = c
		}
	}

	totalLen := len(t) * 2
	if ch != 0 {
		totalLen++
	}
	var sb strings.Builder
	sb.Grow(totalLen)

	sb.Write(t)
	if ch != 0 {
		sb.WriteByte(ch)
	}
	for i := len(t) - 1; i >= 0; i-- {
		sb.WriteByte(t[i])
	}
	return sb.String()
}
```

### Rust

> 源码：[3517 Smallest Palindromic Rearrangement I.rs](./3517%20Smallest%20Palindromic%20Rearrangement%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-palindromic-rearrangement-i/description/

impl Solution {
    pub fn smallest_palindrome(s: String) -> String {
        let mut cnt = vec![0; 26];
        for c in s.bytes() {
            cnt[(c - b'a') as usize] += 1;
        }

        let mut t = String::new();
        let mut ch = String::new();

        for i in 0..26 {
            let v = cnt[i] / 2;
            if v > 0 {
                t.extend(std::iter::repeat((b'a' + i as u8) as char).take(v as usize));
            }
            cnt[i] -= v * 2;
            if cnt[i] == 1 {
                ch.push((b'a' + i as u8) as char);
            }
        }

        let mut ans = t.clone();
        ans.push_str(&ch);

        let rev: String = t.chars().rev().collect();
        ans.push_str(&rev);

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3517](https://leetcode.cn/problems/smallest-palindromic-rearrangement-i/description/) · [LeetCode #3517](https://leetcode.com/problems/smallest-palindromic-rearrangement-i/description/)。
