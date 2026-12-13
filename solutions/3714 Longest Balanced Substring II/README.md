# [3714. 最长的平衡子串 II (Longest Balanced Substring II)](https://leetcode.cn/problems/longest-balanced-substring-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-balanced-substring-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-balanced-substring-ii/description/) | 源码：[JavaScript](./3714%20Longest%20Balanced%20Substring%20II.js) · [Go](./3714%20Longest%20Balanced%20Substring%20II.go) · [Rust](./3714%20Longest%20Balanced%20Substring%20II.rs)

## 题目描述

<p>给你一个只包含字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 的字符串 <code>s</code>。</p>

<p>如果一个 <strong>子串</strong> 中所有 <strong>不同</strong> 字符出现的次数都 <strong>相同</strong>，则称该子串为 <strong>平衡</strong>&nbsp;子串。</p>

<p>请返回 <code>s</code> 的 <strong>最长平衡子串&nbsp;</strong>的&nbsp;<strong>长度&nbsp;</strong>。</p>

<p><strong>子串</strong> 是字符串中连续的、<strong>非空</strong> 的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abbac"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>最长的平衡子串是 <code>"abba"</code>，因为不同字符 <code>'a'</code> 和 <code>'b'</code> 都恰好出现了 2 次。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabcc"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>最长的平衡子串是 <code>"abc"</code>，因为不同字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code> 都恰好出现了 1 次。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aba"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>最长的平衡子串之一是 <code>"ab"</code>，因为不同字符 <code>'a'</code> 和 <code>'b'</code> 都恰好出现了 1 次。另一个最长的平衡子串是 <code>"ba"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅包含字符 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 前缀和 + 哈希表

> **思考**
>
> 字符集只有 $\{a,b,c\}$ 且 $n\le 10^5$，上一题的平方枚举不再适用。平衡子串按出现种类分成一段、两段与三段：单种即最长连续段；两种在去掉第三种后化为差分为 $0$ 的最长区间；三种则用二维差分 $(c_a-c_b,c_b-c_c)$ 首次出现的位置。

答案分为以下三种情况：

1. 平衡子串中只有一种字符，例如 `"aaa"`。
2. 平衡子串中有两种字符，例如 `"aabb"`。
3. 平衡子串中有三种字符，例如 `"abc"`。

我们分别定义三个函数 $\textit{calc1}(s)$, $\textit{calc2}(s, a, b)$ 和 $\textit{calc3}(s)$ 来计算上述三种情况的最长平衡子串长度，最后返回三者的最大值。

对于 $\textit{calc1}(s)$，我们只需要遍历字符串 $s$，统计每个连续字符的长度，取最大值即可。

对于 $\textit{calc2}(s, a, b)$，我们可以使用前缀和和哈希表来计算最长的平衡子串长度。具体来说，我们维护一个变量 $d$ 来表示当前子串中字符 $a$ 的数量减去字符 $b$ 的数量，并使用一个哈希表来记录每个 $d$ 值第一次出现的位置。当我们再次遇到相同的 $d$ 值时，说明从上一次出现的位置到当前位置的子串中字符 $a$ 和字符 $b$ 的数量相等，即该子串是平衡的，我们更新答案。

对于 $\textit{calc3}(s)$，我们同样使用前缀和和哈希表来计算最长的平衡子串长度。我们定义一个数组 $\textit{cnt}$ 来记录字符 $a$, $b$ 和 $c$ 的数量，并使用一个哈希表来记录每个 $(\textit{cnt}[a] - \textit{cnt}[b], \textit{cnt}[b] - \textit{cnt}[c])$ 值第一次出现的位置。当我们再次遇到相同的值时，说明从上一次出现的位置到当前位置的子串中字符 $a$， $b$ 和 $c$ 的数量相等，即该子串是平衡的，我们更新答案。

最后，我们分别计算 $\textit{calc1}(s)$, $\textit{calc2}(s, 'a', 'b')$, $\textit{calc2}(s, 'b', 'c')$, $\textit{calc2}(s, 'a', 'c')$ 和 $\textit{calc3}(s)$ 的值，返回它们的最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Prefix Sum + Hash Table

> **Thinking**
>
> The alphabet is only $\{a,b,c\}$ and $n\le 10^5$, so the quadratic scan of the previous problem no longer fits. Balanced substrings fall into one, two, or three distinct letters: a single letter is a longest run; two letters reduce to a zero difference after dropping the third; three letters use the first occurrence of the pair $(c_a-c_b,c_b-c_c)$.

The answer is divided into the following three cases:

1. Balanced substring with only one character, such as `"aaa"`.
2. Balanced substring with two characters, such as `"aabb"`.
3. Balanced substring with three characters, such as `"abc"`.

We define three functions $\textit{calc1}(s)$, $\textit{calc2}(s, a, b)$, and $\textit{calc3}(s)$ to calculate the longest balanced substring length for the above three cases respectively, and finally return the maximum of the three.

For $\textit{calc1}(s)$, we only need to traverse the string $s$, count the length of each consecutive character, and take the maximum value.

For $\textit{calc2}(s, a, b)$, we can use prefix sum and hash table to calculate the longest balanced substring length. Specifically, we maintain a variable $d$ to represent the number of character $a$ minus the number of character $b$ in the current substring, and use a hash table to record the first occurrence position of each $d$ value. When we encounter the same $d$ value again, it means that the number of character $a$ and character $b$ in the substring from the last occurrence position to the current position are equal, i.e., the substring is balanced, and we update the answer.

For $\textit{calc3}(s)$, we also use prefix sum and hash table to calculate the longest balanced substring length. We define an array $\textit{cnt}$ to record the counts of characters $a$, $b$, and $c$, and use a hash table to record the first occurrence position of each $(\textit{cnt}[a] - \textit{cnt}[b], \textit{cnt}[b] - \textit{cnt}[c])$ value. When we encounter the same value again, it means that the counts of characters $a$, $b$, and $c$ in the substring from the last occurrence position to the current position are equal, i.e., the substring is balanced, and we update the answer.

Finally, we calculate the values of $\textit{calc1}(s)$, $\textit{calc2}(s, 'a', 'b')$, $\textit{calc2}(s, 'b', 'c')$, $\textit{calc2}(s, 'a', 'c')$, and $\textit{calc3}(s)$ respectively, and return their maximum value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入仅含 a b c 的串 s"]) --> A["calc1: 统计单字符最长连续段"]
    A --> B["calc2: 忽略第三字符，哈希记前缀差求双字符段"]
    B --> C["calc3: 用 (ca-cb, cb-cc) 首次位置求三字符段"]
    C --> D["取三类情况结果的最大值"]
    D --> Z(["返回最长平衡子串长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3714 Longest Balanced Substring II.js](./3714%20Longest%20Balanced%20Substring%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-balanced-substring-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function longestBalanced(s) {
    const x = calc1(s);
    const y = Math.max(calc2(s, 'a', 'b'), calc2(s, 'b', 'c'), calc2(s, 'a', 'c'));
    const z = calc3(s);
    return Math.max(x, y, z);
}
function calc1(s) {
    let res = 0;
    const n = s.length;
    let i = 0;
    while(i < n){
        let j = i + 1;
        while(j < n && s[j] === s[i])j++;
        res = Math.max(res, j - i);
        i = j;
    }
    return res;
}
function calc2(s, a, b) {
    let res = 0;
    const n = s.length;
    let i = 0;
    while(i < n){
        while(i < n && s[i] !== a && s[i] !== b)i++;
        const pos = new Map();
        pos.set(0, i - 1);
        let d = 0;
        while(i < n && (s[i] === a || s[i] === b)){
            d += s[i] === a ? 1 : -1;
            const prev = pos.get(d);
            if (prev !== undefined) {
                res = Math.max(res, i - prev);
            } else {
                pos.set(d, i);
            }
            i++;
        }
    }
    return res;
}
function calc3(s) {
    const pos = new Map();
    pos.set(key(0, 0), -1);
    const cnt = [
        0,
        0,
        0
    ];
    let res = 0;
    for(let i = 0; i < s.length; i++){
        const c = s.charCodeAt(i) - 97;
        cnt[c]++;
        const x = cnt[0] - cnt[1];
        const y = cnt[1] - cnt[2];
        const k = key(x, y);
        const prev = pos.get(k);
        if (prev !== undefined) {
            res = Math.max(res, i - prev);
        } else {
            pos.set(k, i);
        }
    }
    return res;
}
function key(x, y) {
    return x + '#' + y;
}
```

### Go

> 源码：[3714 Longest Balanced Substring II.go](./3714%20Longest%20Balanced%20Substring%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-balanced-substring-ii/description/

func longestBalanced(s string) int {
	x := calc1(s)
	y := max(calc2(s, 'a', 'b'), calc2(s, 'b', 'c'), calc2(s, 'a', 'c'))
	z := calc3(s)
	return max(x, max(y, z))
}

func calc1(s string) int {
	res := 0
	n := len(s)
	i := 0
	for i < n {
		j := i + 1
		for j < n && s[j] == s[i] {
			j++
		}
		if j-i > res {
			res = j - i
		}
		i = j
	}
	return res
}

func calc2(s string, a, b byte) int {
	res := 0
	n := len(s)
	i := 0
	for i < n {
		for i < n && s[i] != a && s[i] != b {
			i++
		}
		pos := map[int]int{0: i - 1}
		d := 0
		for i < n && (s[i] == a || s[i] == b) {
			if s[i] == a {
				d++
			} else {
				d--
			}
			if prev, ok := pos[d]; ok {
				if i-prev > res {
					res = i - prev
				}
			} else {
				pos[d] = i
			}
			i++
		}
	}
	return res
}

type key struct {
	x, y int
}

func calc3(s string) int {
	pos := make(map[key]int)
	pos[key{0, 0}] = -1

	cnt := [3]int{}
	res := 0

	for i := 0; i < len(s); i++ {
		c := s[i]
		cnt[c-'a']++
		x := cnt[0] - cnt[1]
		y := cnt[1] - cnt[2]
		k := key{x, y}

		if j, ok := pos[k]; ok {
			if i-j > res {
				res = i - j
			}
		} else {
			pos[k] = i
		}
	}
	return res
}
```

### Rust

> 源码：[3714 Longest Balanced Substring II.rs](./3714%20Longest%20Balanced%20Substring%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-balanced-substring-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_balanced(s: String) -> i32 {
        let x = Self::calc1(&s);
        let y = Self::calc2(&s, 'a', 'b')
            .max(Self::calc2(&s, 'b', 'c'))
            .max(Self::calc2(&s, 'a', 'c'));
        let z = Self::calc3(&s);
        x.max(y).max(z)
    }

    fn calc1(s: &str) -> i32 {
        let bytes = s.as_bytes();
        let mut res = 0i32;
        let mut i = 0usize;
        let n = bytes.len();

        while i < n {
            let mut j = i + 1;
            while j < n && bytes[j] == bytes[i] {
                j += 1;
            }
            res = res.max((j - i) as i32);
            i = j;
        }
        res
    }

    fn calc2(s: &str, a: char, b: char) -> i32 {
        let bytes = s.as_bytes();
        let a = a as u8;
        let b = b as u8;

        let mut res = 0i32;
        let mut i = 0usize;
        let n = bytes.len();

        while i < n {
            while i < n && bytes[i] != a && bytes[i] != b {
                i += 1;
            }

            let mut pos: HashMap<i32, i32> = HashMap::new();
            pos.insert(0, i as i32 - 1);

            let mut d = 0i32;
            while i < n && (bytes[i] == a || bytes[i] == b) {
                if bytes[i] == a {
                    d += 1;
                } else {
                    d -= 1;
                }

                if let Some(&pre) = pos.get(&d) {
                    res = res.max(i as i32 - pre);
                } else {
                    pos.insert(d, i as i32);
                }
                i += 1;
            }
        }

        res
    }

    fn f(x: i32, y: i32) -> i64 {
        (((x + 100000) as i64) << 20) | ((y + 100000) as i64)
    }

    fn calc3(s: &str) -> i32 {
        let mut pos: HashMap<i64, i32> = HashMap::new();
        pos.insert(Self::f(0, 0), -1);

        let mut cnt = [0i32; 3];
        let mut res = 0i32;

        for (i, c) in s.bytes().enumerate() {
            cnt[(c - b'a') as usize] += 1;

            let x = cnt[0] - cnt[1];
            let y = cnt[1] - cnt[2];
            let k = Self::f(x, y);

            if let Some(&pre) = pos.get(&k) {
                res = res.max(i as i32 - pre);
            } else {
                pos.insert(k, i as i32);
            }
        }

        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3714](https://leetcode.cn/problems/longest-balanced-substring-ii/description/) · [LeetCode #3714](https://leetcode.com/problems/longest-balanced-substring-ii/description/)。
