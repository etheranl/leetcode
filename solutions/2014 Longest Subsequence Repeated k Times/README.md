# [2014. 重复 K 次的最长子序列 (Longest Subsequence Repeated k Times)](https://leetcode.cn/problems/longest-subsequence-repeated-k-times/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`双指针`、`字符串`、`回溯`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subsequence-repeated-k-times/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subsequence-repeated-k-times/description/) | 源码：[JavaScript](./2014%20Longest%20Subsequence%20Repeated%20k%20Times.js) · [Go](./2014%20Longest%20Subsequence%20Repeated%20k%20Times.go) · [Rust](./2014%20Longest%20Subsequence%20Repeated%20k%20Times.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>s</code> ，和一个整数 <code>k</code> 。请你找出字符串 <code>s</code> 中 <strong>重复</strong> <code>k</code> 次的 <strong>最长子序列</strong> 。</p>

<p><strong>子序列</strong> 是由其他字符串删除某些（或不删除）字符派生而来的一个字符串。</p>

<p>如果&nbsp;<code>seq * k</code> 是 <code>s</code> 的一个子序列，其中 <code>seq * k</code> 表示一个由 <code>seq</code> 串联 <code>k</code>&nbsp;次构造的字符串，那么就称 <code>seq</code><strong> </strong>是字符串 <code>s</code> 中一个 <strong>重复 <code>k</code> 次</strong> 的子序列。</p>

<ul>
	<li>举个例子，<code>"bba"</code> 是字符串 <code>"bababcba"</code> 中的一个重复 <code>2</code> 次的子序列，因为字符串 <code>"bbabba"</code> 是由 <code>"bba"</code> 串联 <code>2</code> 次构造的，而&nbsp;<code>"bbabba"</code> 是字符串 <code>"<em><strong>b</strong></em>a<em><strong>bab</strong></em>c<em><strong>ba</strong></em>"</code> 的一个子序列。</li>
</ul>

<p>返回字符串 <code>s</code> 中 <strong>重复 k 次的最长子序列</strong>&nbsp; 。如果存在多个满足的子序列，则返回 <strong>字典序最大</strong> 的那个。如果不存在这样的子序列，返回一个 <strong>空</strong> 字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="example 1" src="./images/longest-subsequence-repeat-k-times.png" style="width: 457px; height: 99px;" /></p>

<pre>
<strong>输入：</strong>s = "letsleetcode", k = 2
<strong>输出：</strong>"let"
<strong>解释：</strong>存在两个最长子序列重复 2 次：let" 和 "ete" 。
"let" 是其中字典序最大的一个。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "bb", k = 2
<strong>输出：</strong>"b"
<strong>解释：</strong>重复 2 次的最长子序列是 "b" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "ab", k = 2
<strong>输出：</strong>""
<strong>解释：</strong>不存在重复 2 次的最长子序列。返回空字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == s.length</code></li>
	<li><code>2 &lt;= k &lt;= 2000</code></li>
	<li><code>2 &lt;= n &lt; min(2001, k * 8)</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> $n < \min(2001, k \cdot 8)$，重复 $k$ 次的子序列长度至多为 $\lfloor n/k \rfloor \le 7$。字符须至少出现 $k$ 次才可能进入答案。
>
> 在长度受限时，按字典序从短到长扩展候选，比 DFS 更易保证「最后一次成功」即为最长且字典序最大（同长时后扩展的字母更大）。
>
> 队列从空串出发，仅把出现次数 $\ge k$ 的字母按升序追加； $\textit{check}$ 用双指针判断 $t$ 在 $s$ 中能否匹配 $k$ 遍。

我们可以先统计字符串中每个字符出现的次数，然后将出现次数大于等于 $k$ 的字符按从小到大的顺序存入一个列表 $cs$ 中。接下来，我们可以使用 BFS 来枚举所有可能的子序列。

我们定义一个队列 $q$，初始时将空字符串放入队列中。然后，我们从队列中取出一个字符串 $\textit{cur}$，并尝试将每个字符 $c \in cs$ 添加到 $\textit{cur}$ 的末尾，形成一个新的字符串 $\textit{nxt}$。如果 $\textit{nxt}$ 是一个重复 $k$ 次的子序列，我们就将其加入到答案中，并将 $\textit{nxt}$ 放入队列中继续处理。

我们需要一个辅助函数 $\textit{check}(t, k)$ 来判断字符串 $t$ 是否是字符串 $s$ 的一个重复 $k$ 次的子序列。具体地，我们可以使用两个指针来遍历字符串 $s$ 和 $t$，如果在遍历过程中能够找到 $t$ 的所有字符，并且能够重复 $k$ 次，那么就返回 $\textit{true}$，否则返回 $\textit{false}$。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Since $n < \min(2001, k \cdot 8)$, a $k$-repeated subsequence has length at most $\lfloor n/k \rfloor \le 7$. A letter must occur at least $k$ times to appear in the answer.
>
> With short candidates, BFS from short to long makes the last success the longest, and appending letters in order makes it lexicographically largest among that length.
>
> The queue starts from `""` and appends letters with count $\ge k$; $\textit{check}$ matches $t$ in $s$ for $k$ rounds.

We can first count the occurrences of each character in the string, and then store the characters that appear at least $k$ times in a list $cs$ in ascending order. Next, we can use BFS to enumerate all possible subsequences.

We define a queue $q$, initially putting the empty string into the queue. Then, we take out a string $\textit{cur}$ from the queue and try to append each character $c \in cs$ to the end of $\textit{cur}$ to form a new string $\textit{nxt}$. If $\textit{nxt}$ is a subsequence that can be repeated $k$ times, we add it to the answer and put $\textit{nxt}$ back into the queue for further processing.

We need an auxiliary function $\textit{check}(t, k)$ to determine whether the string $t$ is a repeated $k$ times subsequence of string $s$. Specifically, we can use two pointers to traverse $s$ and $t$. If we can find all characters of $t$ in $s$ and repeat this process $k$ times, then return $\textit{true}$; otherwise, return $\textit{false}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 k"]) --> A["筛选出现 ≥ k 次字符升序排列为 cs，队列 q = ['']"]
    A --> B{"队列 q 非空?"}
    B -->|"否"| Z(["返回最后更新的合法子序列 ans"])
    B -->|"是"| C["出队 cur 并枚举追加 cs 中字符得 nxt"]
    C --> D{"双指针 check(nxt) 满足出现 k 次?"}
    D -->|"是"| E["nxt 入队，更新 ans = nxt（长度更长或字典序更大）"]
    D -->|"否"| C
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2014 Longest Subsequence Repeated k Times.js](./2014%20Longest%20Subsequence%20Repeated%20k%20Times.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-repeated-k-times/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function longestSubsequenceRepeatedK(s, k) {
    const check = (t, k)=>{
        let i = 0;
        for (const c of s){
            if (c === t[i]) {
                i++;
                if (i === t.length) {
                    k--;
                    if (k === 0) {
                        return true;
                    }
                    i = 0;
                }
            }
        }
        return false;
    };
    const cnt = new Array(26).fill(0);
    for (const c of s){
        cnt[c.charCodeAt(0) - 97]++;
    }
    const cs = [];
    for(let i = 0; i < 26; ++i){
        if (cnt[i] >= k) {
            cs.push(String.fromCharCode(97 + i));
        }
    }
    const q = [
        ''
    ];
    let ans = '';
    while(q.length > 0){
        const cur = q.shift();
        for (const c of cs){
            const nxt = cur + c;
            if (check(nxt, k)) {
                ans = nxt;
                q.push(nxt);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2014 Longest Subsequence Repeated k Times.go](./2014%20Longest%20Subsequence%20Repeated%20k%20Times.go)

```go
// @desc see:https://leetcode.com/problems/longest-subsequence-repeated-k-times/description/

func longestSubsequenceRepeatedK(s string, k int) string {
	check := func(t string, k int) bool {
		i := 0
		for _, c := range s {
			if byte(c) == t[i] {
				i++
				if i == len(t) {
					k--
					if k == 0 {
						return true
					}
					i = 0
				}
			}
		}
		return false
	}

	cnt := [26]int{}
	for i := 0; i < len(s); i++ {
		cnt[s[i]-'a']++
	}

	cs := []byte{}
	for c := byte('a'); c <= 'z'; c++ {
		if cnt[c-'a'] >= k {
			cs = append(cs, c)
		}
	}

	q := []string{""}
	ans := ""
	for len(q) > 0 {
		cur := q[0]
		q = q[1:]
		for _, c := range cs {
			nxt := cur + string(c)
			if check(nxt, k) {
				ans = nxt
				q = append(q, nxt)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2014 Longest Subsequence Repeated k Times.rs](./2014%20Longest%20Subsequence%20Repeated%20k%20Times.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subsequence-repeated-k-times/description/

use std::collections::VecDeque;

impl Solution {
    fn is_subsequence(s: &[u8], k: u16, pattern: &[u8]) -> bool {
        let mut iter = s.iter();

        (0..k).all(|_| pattern.iter().all(|&lhs| iter.any(|&rhs| lhs == rhs)))
    }

    pub fn longest_subsequence_repeated_k(s: String, k: i32) -> String {
        let k = k as u16;
        let mut counts = [0_u16; 26];

        for c in s.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        let mut candidates = [0_u8; 26];
        let mut i = 0;

        for (c, &count) in (b'a'..).zip(&counts) {
            if count >= k {
                candidates[i] = c;
                i += 1;
            }
        }

        let candidates = &candidates[..i];
        let mut queue = VecDeque::from([[0; 8]]);
        let mut result_bytes = [0; 8];
        let mut length = 0;

        loop {
            for _ in 0..queue.len() {
                let current = queue.pop_front().unwrap();
                let mut current_counts = [0_u8; 26];

                for &c in &current[..length] {
                    current_counts[usize::from(c) - usize::from(b'a')] += 1;
                }

                for &append in candidates {
                    if counts[usize::from(append) - usize::from(b'a')]
                        - u16::from(current_counts[usize::from(append) - usize::from(b'a')])
                        >= k
                    {
                        let mut next = current;

                        next[length] = append;

                        if Self::is_subsequence(s.as_bytes(), k, &next[..=length]) {
                            queue.push_back(next);
                        }
                    }
                }
            }

            if let Some(&front) = queue.back() {
                result_bytes = front;
                length += 1;
            } else {
                break;
            }
        }

        let mut result = s.into_bytes();

        result.truncate(length);
        result.copy_from_slice(&result_bytes[..length]);

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2014](https://leetcode.cn/problems/longest-subsequence-repeated-k-times/description/) · [LeetCode #2014](https://leetcode.com/problems/longest-subsequence-repeated-k-times/description/)。
