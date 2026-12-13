# [2182. 构造限制重复的字符串 (Construct String With Repeat Limit)](https://leetcode.cn/problems/construct-string-with-repeat-limit/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-string-with-repeat-limit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-string-with-repeat-limit/description/) | 源码：[JavaScript](./2182%20Construct%20String%20With%20Repeat%20Limit.js) · [Go](./2182%20Construct%20String%20With%20Repeat%20Limit.go) · [Rust](./2182%20Construct%20String%20With%20Repeat%20Limit.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>repeatLimit</code> ，用 <code>s</code> 中的字符构造一个新字符串 <code>repeatLimitedString</code> ，使任何字母 <strong>连续</strong> 出现的次数都不超过 <code>repeatLimit</code> 次。你不必使用 <code>s</code> 中的全部字符。</p>

<p>返回 <strong>字典序最大的</strong><em> </em><code>repeatLimitedString</code> 。</p>

<p>如果在字符串 <code>a</code> 和 <code>b</code> 不同的第一个位置，字符串 <code>a</code> 中的字母在字母表中出现时间比字符串 <code>b</code> 对应的字母晚，则认为字符串 <code>a</code> 比字符串 <code>b</code> <strong>字典序更大</strong> 。如果字符串中前 <code>min(a.length, b.length)</code> 个字符都相同，那么较长的字符串字典序更大。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "cczazcc", repeatLimit = 3
<strong>输出：</strong>"zzcccac"
<strong>解释：</strong>使用 s 中的所有字符来构造 repeatLimitedString "zzcccac"。
字母 'a' 连续出现至多 1 次。
字母 'c' 连续出现至多 3 次。
字母 'z' 连续出现至多 2 次。
因此，没有字母连续出现超过 repeatLimit 次，字符串是一个有效的 repeatLimitedString 。
该字符串是字典序最大的 repeatLimitedString ，所以返回 "zzcccac" 。
注意，尽管 "zzcccca" 字典序更大，但字母 'c' 连续出现超过 3 次，所以它不是一个有效的 repeatLimitedString 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "aababab", repeatLimit = 2
<strong>输出：</strong>"bbabaa"
<strong>解释：</strong>
使用 s 中的一些字符来构造 repeatLimitedString "bbabaa"。 
字母 'a' 连续出现至多 2 次。 
字母 'b' 连续出现至多 2 次。 
因此，没有字母连续出现超过 repeatLimit 次，字符串是一个有效的 repeatLimitedString 。 
该字符串是字典序最大的 repeatLimitedString ，所以返回 "bbabaa" 。 
注意，尽管 "bbabaaa" 字典序更大，但字母 'a' 连续出现超过 2 次，所以它不是一个有效的 repeatLimitedString 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= repeatLimit &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 要用完尽可能多、字典序尽可能大的字符，且同一字符不能连续超过 $\textit{repeatLimit}$ 次。应优先放当前剩余最多的最大字母，放满限额后再插入一个次大字母隔开。
>
> 计数 $26$ 个字母，从 `z` 向 `a` 扫描；指针 $j$ 指向严格更小且仍有剩余的字母。每次先放 $i$ 至多 $\textit{repeatLimit}$ 个，若 $i$ 仍剩则夹一个 $j$。
>
> $j$ 单调左移，总代价与串长及字母表成线性。

我们先用一个长度为 $26$ 的数组 $\textit{cnt}$ 统计字符串 $s$ 中每个字符出现的次数，然后从大到小枚举字母表的第 $i$ 个字母，每次取出最多 $\min(\textit{cnt}[i], \textit{repeatLimit})$ 个字母 $i$，如果取完后 $\textit{cnt}[i]$ 还大于 $0$，则继续取字母表中第 $j$ 个字母，其中 $j$ 是最大的满足 $j < i$ 且 $\textit{cnt}[j] > 0$ 的下标，直到取完所有字母。

时间复杂度 $O(n + |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符集，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> Use as many characters as possible, greedily large in lexicographic order, without more than $\textit{repeatLimit}$ identical letters in a row. Always emit the current largest remaining letter, and when the cap is hit insert one strictly smaller letter.
>
> Count the $26$ letters and scan from `z` to `a`. Pointer $j$ tracks a smaller letter that still remains. Emit up to $\textit{repeatLimit}$ copies of $i$, then one $j$ if $i$ is leftover.
>
> $j$ only moves left, so the cost is linear in the length and the alphabet.

First, we use an array $\textit{cnt}$ of length $26$ to count the number of occurrences of each character in string $s$. Then, we enumerate the $i$th letter of the alphabet in descending order, each time taking out at most $\min(\textit{cnt}[i], \textit{repeatLimit})$ of letter $i$. If after taking them out $\textit{cnt}[i]$ is still greater than $0$, we continue to take the $j$th letter of the alphabet, where $j$ is the largest index satisfying $j < i$ and $\textit{cnt}[j] > 0$, until all letters are taken.

The time complexity is $O(n + |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of string $s$, and $\Sigma$ is the character set. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 repeatLimit"]) --> A["统计 26 个字母频次 cnt，初始化指针 i = 25"]
    A --> B{"i ≥ 0?"}
    B -->|"否"| Z(["返回拼接结果"])
    B -->|"是"| C["拼接至多 repeatLimit 个字母 i 并扣减 cnt[i]"]
    C --> D{"cnt[i] 仍大于 0?"}
    D -->|"否"| E["i 减 1"]
    E --> B
    D -->|"是"| F{"存在 j 小于 i 且 cnt[j] 大于 0?"}
    F -->|"是"| G["拼接 1 个字母 j，cnt[j] 减 1"]
    G --> C
    F -->|"否"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2182 Construct String With Repeat Limit.js](./2182%20Construct%20String%20With%20Repeat%20Limit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-string-with-repeat-limit/description/
 */

/**
 * @param {string} s
 * @param {number} repeatLimit
 * @return {string}
 */
function repeatLimitedString(s, repeatLimit) {
    const cnt = Array(26).fill(0);
    for (const c of s){
        cnt[c.charCodeAt(0) - 97]++;
    }
    const ans = [];
    for(let i = 25, j = 24; ~i; --i){
        j = Math.min(j, i - 1);
        while(true){
            for(let k = Math.min(cnt[i], repeatLimit); k; --k){
                ans.push(String.fromCharCode(97 + i));
                --cnt[i];
            }
            if (!cnt[i]) {
                break;
            }
            while(j >= 0 && !cnt[j]){
                --j;
            }
            if (j < 0) {
                break;
            }
            ans.push(String.fromCharCode(97 + j));
            --cnt[j];
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[2182 Construct String With Repeat Limit.go](./2182%20Construct%20String%20With%20Repeat%20Limit.go)

```go
// @desc see:https://leetcode.com/problems/construct-string-with-repeat-limit/description/

func repeatLimitedString(s string, repeatLimit int) string {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	var ans []byte
	for i, j := 25, 24; i >= 0; i-- {
		j = min(j, i-1)
		for {
			for k := min(cnt[i], repeatLimit); k > 0; k-- {
				ans = append(ans, byte(i+'a'))
				cnt[i]--
			}
			if cnt[i] == 0 {
				break
			}
			for j >= 0 && cnt[j] == 0 {
				j--
			}
			if j < 0 {
				break
			}
			ans = append(ans, byte(j+'a'))
			cnt[j]--
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[2182 Construct String With Repeat Limit.rs](./2182%20Construct%20String%20With%20Repeat%20Limit.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-string-with-repeat-limit/description/

use std::iter;
use std::num::NonZeroU32;

impl Solution {
    pub fn repeat_limited_string(s: String, repeat_limit: i32) -> String {
        let mut s = s.into_bytes();
        let repeat_limit = NonZeroU32::new(repeat_limit.cast_unsigned()).unwrap();
        let mut counts = [0_u32; 26];

        for &c in &s {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        s.clear();

        let mut i = 25;

        'outer: while let Some(count) = counts.get(i).copied() {
            if count == 0 {
                i = i.wrapping_sub(1);

                continue;
            }

            let mut cycles = count / repeat_limit;
            let mut extra = count % repeat_limit;

            if extra == 0 {
                cycles -= 1;
                extra = repeat_limit.get();
            }

            let mut j = i.wrapping_sub(1);

            for _ in 0..cycles {
                s.extend(iter::repeat_n(b'a' + i as u8, repeat_limit.get() as _));

                loop {
                    if let Some(count_2) = counts.get_mut(j) {
                        if *count_2 == 0 {
                            j = j.wrapping_sub(1);
                        } else {
                            *count_2 -= 1;

                            break;
                        }
                    } else {
                        break 'outer;
                    }
                }

                s.push(b'a' + j as u8);
            }

            s.extend(iter::repeat_n(b'a' + i as u8, extra as _));

            i = j;
        }

        String::from_utf8(s).ok().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2182](https://leetcode.cn/problems/construct-string-with-repeat-limit/description/) · [LeetCode #2182](https://leetcode.com/problems/construct-string-with-repeat-limit/description/)。
