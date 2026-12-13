# [2947. 统计美丽子字符串 I (Count Beautiful Substrings I)](https://leetcode.cn/problems/count-beautiful-substrings-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`枚举`、`数论`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-beautiful-substrings-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-beautiful-substrings-i/description/) | 源码：[JavaScript](./2947%20Count%20Beautiful%20Substrings%20I.js) · [Go](./2947%20Count%20Beautiful%20Substrings%20I.go) · [Rust](./2947%20Count%20Beautiful%20Substrings%20I.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个正整数 <code>k</code> 。</p>

<p>用 <code>vowels</code> 和 <code>consonants</code> 分别表示字符串中元音字母和辅音字母的数量。</p>

<p>如果某个字符串满足以下条件，则称其为 <strong>美丽字符串</strong> ：</p>

<ul>
	<li><code>vowels == consonants</code>，即元音字母和辅音字母的数量相等。</li>
	<li><code>(vowels * consonants) % k == 0</code>，即元音字母和辅音字母的数量的乘积能被 <code>k</code> 整除。</li>
</ul>

<p>返回字符串 <code>s</code> 中 <strong>非空美丽子字符串</strong> 的数量。</p>

<p>子字符串是字符串中的一个连续字符序列。</p>

<p>英语中的<strong> 元音字母 </strong>为 <code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code> 和 <code>'u'</code> 。</p>

<p>英语中的<strong> 辅音字母 </strong>为除了元音字母之外的所有字母。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "baeyh", k = 2
<strong>输出：</strong>2
<strong>解释：</strong>字符串 s 中有 2 个美丽子字符串。
- 子字符串 "b<em><strong>aeyh</strong></em>"，vowels = 2（["a","e"]），consonants = 2（["y","h"]）。
可以看出字符串 "aeyh" 是美丽字符串，因为 vowels == consonants 且 vowels * consonants % k == 0 。
- 子字符串 "<em><strong>baey</strong></em>h"，vowels = 2（["a","e"]），consonants = 2（["b","y"]）。
可以看出字符串 "baey" 是美丽字符串，因为 vowels == consonants 且 vowels * consonants % k == 0 。
可以证明字符串 s 中只有 2 个美丽子字符串。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abba", k = 1
<strong>输出：</strong>3
<strong>解释：</strong>字符串 s 中有 3 个美丽子字符串。
- 子字符串 "<strong><em>ab</em></strong>ba"，vowels = 1（["a"]），consonants = 1（["b"]）。
- 子字符串 "ab<strong><em>ba</em></strong>"，vowels = 1（["a"]），consonants = 1（["b"]）。
- 子字符串 "<em><strong>abba</strong></em>"，vowels = 2（["a","a"]），consonants = 2（["b","b"]）。
可以证明字符串 s 中只有 3 个美丽子字符串。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "bcdf", k = 1
<strong>输出：</strong>0
<strong>解释：</strong>字符串 s 中没有美丽子字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 美丽子串元辅音个数相等且乘积能被 $k$ 整除。 $n \le 1000$，枚举左右端点并维护元音计数即可，辅音数为长度减元音。
>
> 每次判断两个条件，总时间 $O(n^2)$。无需前缀哈希。

我们在 $[0, n)$ 范围内枚举子字符串的起始位置 $i$，在 $[i, n)$ 范围内枚举子字符串的结束位置 $j$，统计子字符串 $s[i \dots j]$ 中元音字母和辅音字母的数量，判断其是否为美丽字符串，如果是，则将答案加 $1$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A beautiful substring has equally many vowels and consonants and a product divisible by $k$. $n \le 1000$ lets us enumerate endpoints while counting vowels; consonants are length minus vowels.
>
> Both predicates are $O(1)$ per pair, totaling $O(n^2)$. Prefix hashes are unnecessary.

We enumerate the starting position $i$ of the substring in the range $[0, n)$, and the ending position $j$ in the range $[i, n)$, count the number of vowels and consonants in the substring $s[i \dots j]$, and check whether it is a beautiful substring. If so, we increment the answer by $1$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与整数 k"]) --> A["枚举左端 i，置元音数 v=0"]
    A --> B["枚举右端 j，累加元音 v，辅音 c=j-i+1-v"]
    B --> C{"v = c 且 (v×c) mod k = 0?"}
    C -->|"是"| D["答案 ans 加 1"]
    C -->|"否"| E{"j 或 i 仍有下一位置?"}
    D --> E
    E -->|"是"| B
    E -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2947 Count Beautiful Substrings I.js](./2947%20Count%20Beautiful%20Substrings%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-beautiful-substrings-i/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function beautifulSubstrings(s, k) {
    const n = s.length;
    const vs = Array(26).fill(0);
    for (const c of 'aeiou'){
        vs[c.charCodeAt(0) - 'a'.charCodeAt(0)] = 1;
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let vowels = 0;
        for(let j = i; j < n; ++j){
            vowels += vs[s.charCodeAt(j) - 'a'.charCodeAt(0)];
            const consonants = j - i + 1 - vowels;
            if (vowels === consonants && vowels * consonants % k === 0) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2947 Count Beautiful Substrings I.go](./2947%20Count%20Beautiful%20Substrings%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-beautiful-substrings-i/description/

func beautifulSubstrings(s string, k int) (ans int) {
	n := len(s)
	vs := [26]int{}
	for _, c := range "aeiou" {
		vs[c-'a'] = 1
	}
	for i := 0; i < n; i++ {
		vowels := 0
		for j := i; j < n; j++ {
			vowels += vs[s[j]-'a']
			consonants := j - i + 1 - vowels
			if vowels == consonants && vowels*consonants%k == 0 {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[2947 Count Beautiful Substrings I.rs](./2947%20Count%20Beautiful%20Substrings%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-beautiful-substrings-i/description/

impl Solution {
    pub fn beautiful_substrings(s: String, k: i32) -> i32 {
        let n = s.len();
        let s = s.as_bytes();

        let mut vs = [0; 26];
        for &c in b"aeiou" {
            vs[(c - b'a') as usize] = 1;
        }

        let mut ans = 0;

        for i in 0..n {
            let mut vowels = 0;
            for j in i..n {
                vowels += vs[(s[j] - b'a') as usize];
                let consonants = (j - i + 1) as i32 - vowels;
                if vowels == consonants && (vowels * consonants) % k == 0 {
                    ans += 1;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2947](https://leetcode.cn/problems/count-beautiful-substrings-i/description/) · [LeetCode #2947](https://leetcode.com/problems/count-beautiful-substrings-i/description/)。
