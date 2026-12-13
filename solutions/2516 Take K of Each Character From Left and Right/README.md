# [2516. 每种字符至少取 K 个 (Take K of Each Character From Left and Right)](https://leetcode.cn/problems/take-k-of-each-character-from-left-and-right/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/take-k-of-each-character-from-left-and-right/description/) · [LeetCode 英文题面](https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/description/) | 源码：[JavaScript](./2516%20Take%20K%20of%20Each%20Character%20From%20Left%20and%20Right.js) · [Go](./2516%20Take%20K%20of%20Each%20Character%20From%20Left%20and%20Right.go) · [Rust](./2516%20Take%20K%20of%20Each%20Character%20From%20Left%20and%20Right.rs)

## 题目描述

<p>给你一个由字符 <code>'a'</code>、<code>'b'</code>、<code>'c'</code> 组成的字符串 <code>s</code> 和一个非负整数 <code>k</code> 。每分钟，你可以选择取走 <code>s</code> <strong>最左侧</strong> 还是 <strong>最右侧</strong> 的那个字符。</p>

<p>你必须取走每种字符 <strong>至少</strong> <code>k</code> 个，返回需要的 <strong>最少</strong> 分钟数；如果无法取到，则返回<em> </em><code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aabaaaacaabc", k = 2
<strong>输出：</strong>8
<strong>解释：</strong>
从 s 的左侧取三个字符，现在共取到两个字符 'a' 、一个字符 'b' 。
从 s 的右侧取五个字符，现在共取到四个字符 'a' 、两个字符 'b' 和两个字符 'c' 。
共需要 3 + 5 = 8 分钟。
可以证明需要的最少分钟数是 8 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "a", k = 1
<strong>输出：</strong>-1
<strong>解释：</strong>无法取到一个字符 'b' 或者 'c'，所以返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由字母 <code>'a'</code>、<code>'b'</code>、<code>'c'</code> 组成</li>
	<li><code>0 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 每次只能从当前串的左端或右端取走一个字符，要使 $a,b,c$ 各至少取到 $k$ 个，并最小化取走次数。枚举左右各取多少在 $n\le 10^5$ 下为平方级。
>
> 取走的是一段前缀加一段后缀，留下的是中间一个窗口。等价于在剩余字符中每种仍不少于 $k$ 的前提下最大化窗口。先统计全串频次，不足则无解；再滑动窗口扩大右端、在某种字符不足 $k$ 时收缩左端，最长合法窗口对应最少取走长度。

我们先用哈希表或者一个长度为 $3$ 的数组 $\textit{cnt}$ 统计字符串 $s$ 中每个字符的个数，如果有字符的个数小于 $k$ 个，则无法取到，提前返回 $-1$。

题目要我们在字符串左侧以及右侧取走字符，最终取到的每种字符的个数都不少于 $k$ 个。我们不妨反着考虑问题，取走中间某个窗口大小的字符串，使得剩下的两侧字符串中，每种字符的个数都不少于 $k$ 个。

因此，我们维护一个滑动窗口，用指针 $j$ 和 $i$ 分别表示窗口的左右边界，窗口内的字符串是我们要取走的。我们每一次移动右边界 $i$，将对应的字符 $s[i]$ 加入到窗口中（也即取走一个字符 $s[i]$），此时如果 $\textit{cnt}[s[i]]$ 个数小于 $k$，那么我们循环移动左边界 $j$，直到 $\textit{cnt}[s[i]]$ 个数不小于 $k$ 为止。此时的窗口大小为 $i - j + 1$，更新最大窗口。

最终的答案就是字符串 $s$ 的长度减去最大窗口的大小。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Characters may be taken only from the current left or right end. We need at least $k$ of each of $a,b,c$ and want the fewest takes. Enumerating prefix and suffix lengths is quadratic at $n\le 10^5$.
>
> What is taken is a prefix plus a suffix, so the remainder is a middle window. Equivalently, maximize a window such that every letter still occurs at least $k$ times outside it. If the global counts are already short, there is no answer. Otherwise slide the window: extend the right end and shrink the left whenever some count falls below $k$. The longest valid window yields the fewest deletions.

First, we use a hash table or an array of length $3$, denoted as $\textit{cnt}$, to count the number of each character in string $s$. If any character appears less than $k$ times, it cannot be obtained, so we return $-1$ in advance.

The problem asks us to remove characters from the left and right sides of the string, so that the number of each remaining character is not less than $k$. We can consider the problem in reverse: remove a substring of certain size in the middle, so that in the remaining string on both sides, the number of each character is not less than $k$.

Therefore, we maintain a sliding window, with pointers $j$ and $i$ representing the left and right boundaries of the window, respectively. The string within the window is what we want to remove. Each time we move the right boundary $i$, we add the corresponding character $s[i]$ to the window (i.e., remove one character $s[i]$). If the count of $\textit{cnt}[s[i]]$ is less than $k$, then we move the left boundary $j$ in a loop until the count of $\textit{cnt}[s[i]]$ is not less than $k$. The size of the window at this time is $i - j + 1$, and we update the maximum window size.

The final answer is the length of string $s$ minus the size of the maximum window.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与整数 k"]) --> A["统计全串 a、b、c 总频次存入 cnt"]
    A --> B{"任一字符总数小于 k?"}
    B -->|"是"| C(["无法取够 k 个，返回 -1"])
    B -->|"否"| D["滑动窗口右移纳入字符并扣减外部剩余计数 cnt"]
    D --> E{"窗口外某种字符计数小于 k?"}
    E -->|"是"| F["左端右移收缩窗口并恢复计数"]
    E -->|"否"| G["更新最长合法留存窗口 mx"]
    F --> E
    G -->|"继续右移"| D
    D -->|"扫描结束"| Z(["返回最少取走长度 n - mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2516 Take K of Each Character From Left and Right.js](./2516%20Take%20K%20of%20Each%20Character%20From%20Left%20and%20Right.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function takeCharacters(s, k) {
    const idx = (c)=>c.charCodeAt(0) - 97;
    const cnt = Array(3).fill(0);
    for (const c of s){
        ++cnt[idx(c)];
    }
    if (cnt.some((v)=>v < k)) {
        return -1;
    }
    const n = s.length;
    let [mx, j] = [
        0,
        0
    ];
    for(let i = 0; i < n; ++i){
        const c = idx(s[i]);
        --cnt[c];
        while(cnt[c] < k){
            ++cnt[idx(s[j++])];
        }
        mx = Math.max(mx, i - j + 1);
    }
    return n - mx;
}
```

### Go

> 源码：[2516 Take K of Each Character From Left and Right.go](./2516%20Take%20K%20of%20Each%20Character%20From%20Left%20and%20Right.go)

```go
// @desc see:https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/description/

func takeCharacters(s string, k int) int {
	cnt := [3]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	for _, x := range cnt {
		if x < k {
			return -1
		}
	}
	mx, j := 0, 0
	for i, c := range s {
		c -= 'a'
		for cnt[c]--; cnt[c] < k; j++ {
			cnt[s[j]-'a']++
		}
		mx = max(mx, i-j+1)
	}
	return len(s) - mx
}
```

### Rust

> 源码：[2516 Take K of Each Character From Left and Right.rs](./2516%20Take%20K%20of%20Each%20Character%20From%20Left%20and%20Right.rs)

```rust
// @desc see:https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/description/

use std::collections::HashMap;

impl Solution {
    pub fn take_characters(s: String, k: i32) -> i32 {
        let mut cnt: HashMap<char, i32> = HashMap::new();
        for c in s.chars() {
            *cnt.entry(c).or_insert(0) += 1;
        }

        if "abc".chars().any(|c| cnt.get(&c).unwrap_or(&0) < &k) {
            return -1;
        }

        let mut mx = 0i32;
        let mut j = 0;
        let mut cs = s.chars().collect::<Vec<char>>();
        for i in 0..cs.len() {
            let c = cs[i];
            *cnt.get_mut(&c).unwrap() -= 1;
            while cnt.get(&c).unwrap() < &k {
                *cnt.get_mut(&cs[j]).unwrap() += 1;
                j += 1;
            }
            mx = mx.max(i as i32 - j as i32 + 1);
        }
        cs.len() as i32 - mx
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2516](https://leetcode.cn/problems/take-k-of-each-character-from-left-and-right/description/) · [LeetCode #2516](https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/description/)。
