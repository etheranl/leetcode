# [1100. 长度为 K 的无重复字符子串 (Find K-Length Substrings With No Repeated Characters) 🔒](https://leetcode.cn/problems/find-k-length-substrings-with-no-repeated-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-k-length-substrings-with-no-repeated-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/description/) | 源码：[JavaScript](./1100%20Find%20K-Length%20Substrings%20With%20No%20Repeated%20Characters.js) · [Go](./1100%20Find%20K-Length%20Substrings%20With%20No%20Repeated%20Characters.go) · [Rust](./1100%20Find%20K-Length%20Substrings%20With%20No%20Repeated%20Characters.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>，找出所有长度为&nbsp;<code>k</code>&nbsp;且不含重复字符的子串，请你返回全部满足要求的子串的&nbsp;<strong>数目</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "havefunonleetcode", k = 5
<strong>输出：</strong>6
<strong>解释：</strong>
这里有 6 个满足题意的子串，分别是：'havef','avefu','vefun','efuno','etcod','tcode'。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "home", k = 5
<strong>输出：</strong>0
<strong>解释：</strong>
注意：k 可能会大于 s 的长度。在这种情况下，就无法找到任何长度为 k 的子串。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 中的所有字符均为小写英文字母</li>
	<li><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ol>

## 解题思路（中文）

### 方法一：滑动窗口 + 哈希表

> **思考**
>
> 若枚举每个长度为 $k$ 的子串再扫描一遍判断字符是否互异，时间约为 $O(nk)$。在 $n,k\le 10^4$ 时尚可接受，但相邻子串仅相差一头一尾两个字符，重复扫描没有必要。
>
> 为此维护长度为 $k$ 的窗口，并用哈希表记录窗内各字符频次：右端字符入窗、左端字符出窗，频次降为零则删键。表中键的个数恰为 $k$，当且仅当窗口内每个字符出现一次，据此累加答案。

我们维护一个长度为 $k$ 的滑动窗口，用一个哈希表 $\textit{cnt}$ 统计窗口中每个字符的出现次数。

首先，我们将字符串 $s$ 的前 $k$ 个字符加入哈希表 $\textit{cnt}$ 中，并判断 $\textit{cnt}$ 的大小是否等于 $k$，如果等于 $k$，则说明窗口中的字符都不相同，答案 $\textit{ans}$ 加一。

接下来，我们从 $k$ 开始遍历字符串 $s$，每次将 $s[i]$ 加入哈希表 $\textit{cnt}$ 中，同时将 $s[i-k]$ 从哈希表 $\textit{cnt}$ 中减一，如果 $\textit{cnt}[s[i-k]]$ 减一后等于 $0$，则将 $s[i-k]$ 从哈希表 $\textit{cnt}$ 中删除。如果此时哈希表 $\textit{cnt}$ 的大小等于 $k$，则说明窗口中的字符都不相同，答案 $\textit{ans}$ 加一。

最后，返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(\min(k, |\Sigma|))$。其中 $n$ 为字符串 $s$ 的长度；而 $\Sigma$ 为字符集，本题中字符集为小写英文字母，所以 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Sliding Window + Hash Table

> **Thinking**
>
> Checking every substring of length $k$ for uniqueness costs $O(nk)$. With $n,k\le 10^4$ this can pass, yet adjacent windows differ by only one character entering and one leaving.
>
> Maintain a window of length $k$ and a frequency map: add $s[i]$, drop $s[i-k]$, and remove a key when its count hits zero. The map has exactly $k$ keys if and only if every character in the window appears once, so that test increments the answer.

We maintain a sliding window of length $k$, and use a hash table $\textit{cnt}$ to count the occurrences of each character in the window.

First, we add the first $k$ characters of the string $s$ to the hash table $\textit{cnt}$, and check whether the size of $\textit{cnt}$ is equal to $k$. If it is, it means that all characters in the window are different, and the answer $\textit{ans}$ is incremented by one.

Next, we start to traverse the string $s$ from $k$. Each time we add $s[i]$ to the hash table $\textit{cnt}$, and at the same time subtract $s[i-k]$ from the hash table $\textit{cnt}$ by one. If $\textit{cnt}[s[i-k]]$ is equal to $0$ after subtraction, we remove $s[i-k]$ from the hash table $\textit{cnt}$. If the size of the hash table $\textit{cnt}$ is equal to $k$ at this time, it means that all characters in the window are different, and the answer $\textit{ans}$ is incremented by one.

Finally, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(\min(k, |\Sigma|))$, where $n$ is the length of the string $s$; and $\Sigma$ is the character set, in this problem the character set is lowercase English letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 k"]) --> A{"s 长度小于 k?"}
    A -->|"是"| B(["返回 0"])
    A -->|"否"| C["统计前 k 位频次入哈希表 cnt，若表长 == k 则 ans = 1"]
    C --> D["窗口右移：s[i] 入窗加 1，s[i - k] 出窗减 1"]
    D --> E["若出窗字符计数归 0 则从 cnt 删除该键"]
    E --> F{"cnt.size == k?"}
    F -->|"是"| G["ans 加 1"]
    F -->|"否"| D
    G -->|"继续右移"| D
    D -->|"到达末尾"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1100 Find K-Length Substrings With No Repeated Characters.js](./1100%20Find%20K-Length%20Substrings%20With%20No%20Repeated%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/description/
 */

function numKLenSubstrNoRepeats(s, k) {
    const n = s.length;
    if (n < k) {
        return 0;
    }
    const cnt = new Map();
    for(let i = 0; i < k; ++i){
        cnt.set(s[i], (cnt.get(s[i]) ?? 0) + 1);
    }
    let ans = cnt.size === k ? 1 : 0;
    for(let i = k; i < n; ++i){
        cnt.set(s[i], (cnt.get(s[i]) ?? 0) + 1);
        cnt.set(s[i - k], (cnt.get(s[i - k]) ?? 0) - 1);
        if (cnt.get(s[i - k]) === 0) {
            cnt.delete(s[i - k]);
        }
        ans += cnt.size === k ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[1100 Find K-Length Substrings With No Repeated Characters.go](./1100%20Find%20K-Length%20Substrings%20With%20No%20Repeated%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/description/

func numKLenSubstrNoRepeats(s string, k int) (ans int) {
	n := len(s)
	if n < k {
		return
	}
	cnt := map[byte]int{}
	for i := 0; i < k; i++ {
		cnt[s[i]]++
	}
	if len(cnt) == k {
		ans++
	}
	for i := k; i < n; i++ {
		cnt[s[i]]++
		cnt[s[i-k]]--
		if cnt[s[i-k]] == 0 {
			delete(cnt, s[i-k])
		}
		if len(cnt) == k {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1100 Find K-Length Substrings With No Repeated Characters.rs](./1100%20Find%20K-Length%20Substrings%20With%20No%20Repeated%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/description/

use std::collections::HashMap;

impl Solution {
    pub fn num_k_len_substr_no_repeats(s: String, k: i32) -> i32 {
        let k = k as usize;
        if s.len() < k {
            return 0;
        }
        let mut hm: HashMap<char, usize> = HashMap::new();
        let mut res = 0;
        let s: Vec<char> = s.chars().collect();
        let n = s.len();
        for i in 0..n {
            let ci = s[i];
            *hm.entry(ci).or_default() += 1;
            if i >= k {
                let j = i - k;
                let cj = s[j];
                *hm.entry(cj).or_default() -= 1;
            }
            if hm.values().filter(|&v| *v == 1).sum::<usize>() == k {
                res += 1;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1100](https://leetcode.cn/problems/find-k-length-substrings-with-no-repeated-characters/description/) · [LeetCode #1100](https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/description/)。
