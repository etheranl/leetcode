# [2953. 统计完全子字符串 (Count Complete Substrings)](https://leetcode.cn/problems/count-complete-substrings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-complete-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-complete-substrings/description/) | 源码：[JavaScript](./2953%20Count%20Complete%20Substrings.js) · [Go](./2953%20Count%20Complete%20Substrings.go) · [Rust](./2953%20Count%20Complete%20Substrings.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>word</code>&nbsp;和一个整数 <code>k</code>&nbsp;。</p>

<p>如果&nbsp;<code>word</code>&nbsp;的一个子字符串 <code>s</code>&nbsp;满足以下条件，我们称它是 <strong>完全字符串：</strong></p>

<ul>
	<li><code>s</code>&nbsp;中每个字符 <strong>恰好</strong>&nbsp;出现 <code>k</code>&nbsp;次。</li>
	<li>相邻字符在字母表中的顺序 <strong>至多</strong>&nbsp;相差&nbsp;<code>2</code>&nbsp;。也就是说，<code>s</code>&nbsp;中两个相邻字符&nbsp;<code>c1</code> 和&nbsp;<code>c2</code>&nbsp;，它们在字母表中的位置相差<strong>&nbsp;至多</strong>&nbsp;为 <code>2</code> 。</li>
</ul>

<p>请你返回 <code>word</code>&nbsp;中 <strong>完全</strong>&nbsp;子字符串的数目。</p>

<p><strong>子字符串</strong>&nbsp;指的是一个字符串中一段连续 <strong>非空</strong>&nbsp;的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>word = "igigee", k = 2
<b>输出：</b>3
<b>解释：</b>完全子字符串需要满足每个字符恰好出现 2 次，且相邻字符相差至多为 2 ：<em><strong>igig</strong></em>ee, igig<strong style="font-style: italic;">ee</strong>, <em><strong>igigee</strong>&nbsp;。</em>
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>word = "aaabbbccc", k = 3
<b>输出：</b>6
<b>解释：</b>完全子字符串需要满足每个字符恰好出现 3 次，且相邻字符相差至多为 2 ：<em><strong>aaa</strong></em>bbbccc, aaa<em><strong>bbb</strong></em>ccc, aaabbb<em><strong>ccc</strong></em>, <em><strong>aaabbb</strong></em>ccc, aaa<em><strong>bbbccc</strong></em>, <em><strong>aaabbbccc </strong></em>。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 10<sup>5</sup></code></li>
	<li><code>word</code>&nbsp;只包含小写英文字母。</li>
	<li><code>1 &lt;= k &lt;= word.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举字符种类数 + 滑动窗口

> **思考**
>
> 完全子串要求每种出现的字符恰 $k$ 次，且相邻字符码差不超过 $2$。后一条件把原串切成若干互不跨越的段，答案为各段之和。段内字符种类 $\le 26$，可枚举种类数 $i$，窗口长固定为 $i \cdot k$。
>
> 窗口内用 $\textit{cnt}$ 与 $\textit{freq}$ 维护「出现次数的次数」， $\textit{freq}[k]=i$ 时计入。段与窗口都是线性滑动， $n \le 10^5$。

根据题目描述中的条件 $2$，我们可以发现，一个完全字符串中，相邻两个字符之差不超过 $2$。因此，我们遍历字符串 $\textit{word}$，可以利用双指针把 $\textit{word}$ 分割成若干个子字符串，这些子字符串中的字符种类数不超过 $26$，且相邻字符之差不超过 $2$。接下来，我们只需要在每个子字符串中，统计每个字符都出现 $k$ 次的子字符串的个数即可。

我们定义一个函数 $f(s)$，它的功能是统计字符串 $s$ 中每个字符都出现 $k$ 次的子字符串的个数。由于 $s$ 中的字符种类数不超过 $26$，因此我们可以枚举每个字符种类数 $i$，其中 $1 \le i \le 26$，那么每个字符种类数为 $i$ 的子字符串的长度为 $l = i \times k$。

我们可以用一个数组或哈希表 $\textit{cnt}$ 维护一个长度为 $l$ 的滑动窗口中每个字符出现的次数，用另一个哈希表 $\textit{freq}$ 维护每个次数出现的次数。如果 $\textit{freq}[k] = i$，即有 $i$ 个字符都出现了 $k$ 次，那么我们就找到了一个满足条件的子字符串。我们可以用双指针维护这个滑动窗口，每次移动右指针时，我们将右指针指向的字符出现的次数加一，并更新 $\textit{freq}$ 数组；每次移动左指针时，我们将左指针指向的字符出现的次数减一，并更新 $\textit{freq}$ 数组。在每次移动指针后，我们都判断 $\textit{freq}[k]$ 是否等于 $i$，如果等于则说明我们找到了一个满足条件的子字符串。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $\textit{word}$ 的长度；而 $\Sigma$ 是字符集的大小，本题中字符集为小写英文字母，因此 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Enumerate Character Types + Sliding Window

> **Thinking**
>
> A complete substring uses each of its characters exactly $k$ times and has adjacent codepoints differing by at most $2$. The second rule splits the string into independent pieces; the answer is the sum over pieces. A piece has at most $26$ letters, so enumerate the number of kinds $i$ and slide a window of length $i \cdot k$.
>
> $\textit{cnt}$ and $\textit{freq}$ track how many letters occur how often; increment when $\textit{freq}[k]=i$. Both the split and the windows are linear for $n \le 10^5$.

According to condition 2 in the problem description, we can find that in a complete string, the difference between two adjacent characters does not exceed 2. Therefore, we traverse the string $\textit{word}$, and we can use two pointers to split $\textit{word}$ into several substrings. The number of character types in these substrings does not exceed 26, and the difference between adjacent characters does not exceed 2. Next, we only need to count the number of substrings in each substring where each character appears $k$ times.

We define a function $f(s)$, which is used to count the number of substrings in the string $s$ where each character appears $k$ times. Since the number of character types in $s$ does not exceed 26, we can enumerate each character type $i$, where $1 \le i \le 26$, then the length of the substring with character type $i$ is $l = i \times k$.

We can use an array or hash table $\textit{cnt}$ to maintain the number of times each character appears in a sliding window of length $l$, and use another hash table $\textit{freq}$ to maintain the number of times each frequency appears. If $\textit{freq}[k] = i$, that is, there are $i$ characters that appear $k$ times, then we have found a substring that meets the conditions. We can use two pointers to maintain this sliding window. Each time we move the right pointer, we increase the number of times the character pointed to by the right pointer appears and update the $\textit{freq}$ array; each time we move the left pointer, we decrease the number of times the character pointed to by the left pointer appears and update the $\textit{freq}$ array. After each pointer movement, we judge whether $\textit{freq}[k]$ is equal to $i$. If it is equal, it means that we have found a substring that meets the conditions.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $\textit{word}$; and $\Sigma$ is the size of the character set. In this problem, the character set is lowercase English letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word 与 k"]) --> A["按相邻字符码差 ≤ 2 将 word 切为若干独立段"]
    A --> B["对每段枚举字符种类数 c=1..26，窗口长 l=c×k"]
    B --> C["滑动固定窗口统计 cnt 与频次分布 freq"]
    C --> D{"freq[k] = c?"}
    D -->|"是"| E["ans 加 1"]
    D -->|"否"| F{"段与窗口枚举完毕?"}
    E --> F
    F -->|"否"| C
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2953 Count Complete Substrings.js](./2953%20Count%20Complete%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-complete-substrings/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
function countCompleteSubstrings(word, k) {
    const f = (s)=>{
        const m = s.length;
        let ans = 0;
        for(let i = 1; i <= 26 && i * k <= m; i++){
            const l = i * k;
            const cnt = new Array(26).fill(0);
            for(let j = 0; j < l; j++){
                cnt[s.charCodeAt(j) - 'a'.charCodeAt(0)]++;
            }
            const freq = {};
            for (const x of cnt){
                if (x > 0) {
                    freq[x] = (freq[x] || 0) + 1;
                }
            }
            if (freq[k] === i) {
                ans++;
            }
            for(let j = l; j < m; j++){
                const a = s.charCodeAt(j) - 'a'.charCodeAt(0);
                const b = s.charCodeAt(j - l) - 'a'.charCodeAt(0);
                freq[cnt[a]]--;
                cnt[a]++;
                freq[cnt[a]] = (freq[cnt[a]] || 0) + 1;
                freq[cnt[b]]--;
                cnt[b]--;
                freq[cnt[b]] = (freq[cnt[b]] || 0) + 1;
                if (freq[k] === i) {
                    ans++;
                }
            }
        }
        return ans;
    };
    let n = word.length;
    let ans = 0;
    for(let i = 0; i < n;){
        let j = i + 1;
        while(j < n && Math.abs(word.charCodeAt(j) - word.charCodeAt(j - 1)) <= 2){
            j++;
        }
        ans += f(word.substring(i, j));
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[2953 Count Complete Substrings.go](./2953%20Count%20Complete%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/count-complete-substrings/description/

func countCompleteSubstrings(word string, k int) (ans int) {
	n := len(word)
	f := func(s string) (ans int) {
		m := len(s)
		for i := 1; i <= 26 && i*k <= m; i++ {
			l := i * k
			cnt := [26]int{}
			for j := 0; j < l; j++ {
				cnt[int(s[j]-'a')]++
			}
			freq := map[int]int{}
			for _, x := range cnt {
				if x > 0 {
					freq[x]++
				}
			}
			if freq[k] == i {
				ans++
			}
			for j := l; j < m; j++ {
				a := int(s[j] - 'a')
				b := int(s[j-l] - 'a')
				freq[cnt[a]]--
				cnt[a]++
				freq[cnt[a]]++

				freq[cnt[b]]--
				cnt[b]--
				freq[cnt[b]]++

				if freq[k] == i {
					ans++
				}
			}
		}
		return
	}
	for i := 0; i < n; {
		j := i + 1
		for j < n && abs(int(word[j])-int(word[j-1])) <= 2 {
			j++
		}
		ans += f(word[i:j])
		i = j
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2953 Count Complete Substrings.rs](./2953%20Count%20Complete%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-complete-substrings/description/

impl Solution {
    pub fn count_complete_substrings(word: String, k: i32) -> i32 {
        let k = k as usize;
        let count_segment = |seg: &[u8]| -> i32 {
            let m = seg.len();
            let mut ans = 0i32;
            for i in 1..=26 {
                let l = i * k;
                if l > m {
                    break;
                }
                let mut cnt = [0usize; 26];
                let mut exact_k = 0usize;
                for j in 0..l {
                    let c = (seg[j] - b'a') as usize;
                    if cnt[c] == k {
                        exact_k -= 1;
                    }
                    cnt[c] += 1;
                    if cnt[c] == k {
                        exact_k += 1;
                    }
                }
                if exact_k == i {
                    ans += 1;
                }
                for j in l..m {
                    let a = (seg[j] - b'a') as usize;
                    if cnt[a] == k {
                        exact_k -= 1;
                    }
                    cnt[a] += 1;
                    if cnt[a] == k {
                        exact_k += 1;
                    }

                    let b = (seg[j - l] - b'a') as usize;
                    if cnt[b] == k {
                        exact_k -= 1;
                    }
                    cnt[b] -= 1;
                    if cnt[b] == k {
                        exact_k += 1;
                    }

                    if exact_k == i {
                        ans += 1;
                    }
                }
            }
            ans
        };

        let bytes = word.as_bytes();
        let n = bytes.len();
        let mut ans = 0;
        let mut i = 0;
        while i < n {
            let mut j = i + 1;
            while j < n && (bytes[j] as i32 - bytes[j - 1] as i32).abs() <= 2 {
                j += 1;
            }
            ans += count_segment(&bytes[i..j]);
            i = j;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2953](https://leetcode.cn/problems/count-complete-substrings/description/) · [LeetCode #2953](https://leetcode.com/problems/count-complete-substrings/description/)。
