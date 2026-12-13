# [1542. 找出最长的超赞子字符串 (Find Longest Awesome Substring)](https://leetcode.cn/problems/find-longest-awesome-substring/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-longest-awesome-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-longest-awesome-substring/description/) | 源码：[JavaScript](./1542%20Find%20Longest%20Awesome%20Substring.js) · [Go](./1542%20Find%20Longest%20Awesome%20Substring.go) · [Rust](./1542%20Find%20Longest%20Awesome%20Substring.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 。请返回 <code>s</code> 中最长的 <strong>超赞子字符串</strong> 的长度。</p>

<p>「超赞子字符串」需满足满足下述两个条件：</p>

<ul>
	<li>该字符串是 <code>s</code> 的一个非空子字符串</li>
	<li>进行任意次数的字符交换后，该字符串可以变成一个回文字符串</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;3242415&quot;
<strong>输出：</strong>5
<strong>解释：</strong>&quot;24241&quot; 是最长的超赞子字符串，交换其中的字符后，可以得到回文 &quot;24142&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;12345678&quot;
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;213123&quot;
<strong>输出：</strong>6
<strong>解释：</strong>&quot;213123&quot; 是最长的超赞子字符串，交换其中的字符后，可以得到回文 &quot;231132&quot;
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = &quot;00&quot;
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
	<li><code>s</code> 仅由数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 前缀和思想

> **思考**
>
> 超赞子串重排后能成回文，即最多一个数字出现奇数次。 $n\le 10^5$，不能枚举子串再统计。数字只有 $0$– $9$，奇偶可用 $10$ 位掩码表示。
>
> 前缀掩码 $st$ 记录每种数字的奇偶。子串 $s[j+1..i]$ 合法，当且仅当 $st_i$ 与 $st_j$ 至多一位不同。哈希表记下每种掩码首次出现的位置：相等掩码给出全偶数段，翻转一位后命中则给出恰一个奇数。取最长即可。

根据题目描述，“超赞子字符串”中的字符可以通过交换得到回文字符串，因此，“超赞子字符串”中最多有一个数字字符出现奇数次，其余数字字符出现偶数次。

我们可以用一个整数 $st$ 来表示当前前缀字符串中数字字符出现的奇偶性，其中 $st$ 的第 $i$ 位表示数字字符 $i$ 出现的奇偶性，即 $st$ 的第 $i$ 位为 $1$ 表示数字字符 $i$ 出现奇数次，为 $0$ 表示数字字符 $i$ 出现偶数次。

而如果子字符串 $s[j,..i]$ 是“超赞字符串”，那么前缀字符串 $s[0,..i]$ 的状态 $st$ 与前缀字符串 $s[0,..j-1]$ 的状态 $st'$ 的二进制位中，最多只有一位不同。这是因为，二进制位不同，表示奇偶性不同，而奇偶性不同，就意味着子字符串 $s[j,..i]$ 中该数字出现的次数为奇数次。

所以，我们可以用哈希表或数组记录所有状态 $st$ 第一次出现的位置。若当前前缀字符串的状态 $st$ 在哈希表中已经存在，那么说明当前前缀字符串的状态 $st$ 与前缀字符串 $s[0,..j-1]$ 的状态 $st'$ 的二进制位中，所有位都相同，即子字符串 $s[j,..i]$ 是“超赞字符串”，更新答案的最大值。或者，我们可以枚举每一位，将当前前缀字符串的状态 $st$ 的第 $i$ 位取反，即 $st \oplus 2^i$，然后判断 $st \oplus 2^i$ 是否在哈希表中，若在，那么说明当前前缀字符串的状态 $st$ 与前缀字符串 $s[0,..j-1]$ 的状态 $st' \oplus 2^i$ 的二进制位中，只有第 $i$ 位不同，即子字符串 $s[j,..i]$ 是“超赞字符串”，更新答案的最大值。

最后，返回答案即可。

时间复杂度 $O(n \times C)$，空间复杂度 $O(2^C)$。其中 $n$ 和 $C$ 分别为字符串 $s$ 的长度和数字字符的种类数。

## Solution Explanation (English)

### Solution 1: State Compression + Prefix Sum

> **Thinking**
>
> An awesome substring can be rearranged into a palindrome, so at most one digit has an odd count. $n\le 10^5$ rules out enumerating substrings. Ten digits fit in a 10-bit parity mask.
>
> The prefix mask $st$ stores each digit's parity. $s[j+1..i]$ is awesome iff $st_i$ and $st_j$ differ in at most one bit. A map records the first index of every mask: the same mask yields an all-even segment, and flipping one bit yields exactly one odd digit. Keep the longest such interval.

According to the problem description, the characters in the "super awesome substring" can be swapped to obtain a palindrome string. Therefore, there is at most one digit character in the "super awesome substring" that appears an odd number of times, and the rest of the digit characters appear an even number of times.

We can use an integer $st$ to represent the parity of the digit characters in the current prefix string, where the $i$-th bit of $st$ represents the parity of the digit character $i$, i.e., the $i$-th bit of $st$ is $1$ means that the digit character $i$ appears an odd number of times, and $0$ means that the digit character $i$ appears an even number of times.

If the substring $s[j,..i]$ is a "super awesome string", then the state $st$ of the prefix string $s[0,..i]$ and the state $st'$ of the prefix string $s[0,..j-1]$ differ by at most one bit in binary. This is because, if the binary bits are different, it means that the parity is different, and if the parity is different, it means that the number of times the digit appears in the substring $s[j,..i]$ is odd.

So, we can use a hash table or array to record the first occurrence of all states $st$. If the state $st$ of the current prefix string already exists in the hash table, it means that all bits in the binary of the state $st$ of the current prefix string and the state $st'$ of the prefix string $s[0,..j-1]$ are the same, i.e., the substring $s[j,..i]$ is a "super awesome string", and we update the maximum value of the answer. Or, we can enumerate each bit, flip the $i$-th bit of the state $st$ of the current prefix string, i.e., $st \oplus 2^i$, and then check whether $st \oplus 2^i$ is in the hash table. If it is, it means that only the $i$-th bit in the binary of the state $st$ of the current prefix string and the state $st' \oplus 2^i$ of the prefix string $s[0,..j-1]$ is different, i.e., the substring $s[j,..i]$ is a "super awesome string", and we update the maximum value of the answer.

Finally, return the answer.

The time complexity is $O(n \times C)$, and the space complexity is $O(2^C)$, where $n$ and $C$ are the length of the string $s$ and the number of types of digit characters, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s"]) --> A["初始化 d[0..1023] = -1，d[0] = 0，st = 0"]
    A --> B["遍历 s[i-1]，异或更新奇偶掩码 st"]
    B --> C{"d[st] ≥ 0?"}
    C -->|"是"| D["用 i - d[st] 更新最长长度 ans"]
    C -->|"否"| E["记录首次位置 d[st] = i"]
    D --> F["枚举翻转 st 的某 1 位，若存在则更新 ans"]
    E --> F
    F -->|"继续下一位"| B
    F -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1542 Find Longest Awesome Substring.js](./1542%20Find%20Longest%20Awesome%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-longest-awesome-substring/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function longestAwesome(s) {
    const d = Array(1024).fill(-1);
    let [st, ans] = [
        0,
        1
    ];
    d[0] = 0;
    for(let i = 1; i <= s.length; ++i){
        const v = s.charCodeAt(i - 1) - '0'.charCodeAt(0);
        st ^= 1 << v;
        if (d[st] >= 0) {
            ans = Math.max(ans, i - d[st]);
        } else {
            d[st] = i;
        }
        for(let v = 0; v < 10; ++v){
            if (d[st ^ 1 << v] >= 0) {
                ans = Math.max(ans, i - d[st ^ 1 << v]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1542 Find Longest Awesome Substring.go](./1542%20Find%20Longest%20Awesome%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/find-longest-awesome-substring/description/

func longestAwesome(s string) int {
	d := [1024]int{}
	d[0] = 1
	st, ans := 0, 1
	for i, c := range s {
		i += 2
		st ^= 1 << (c - '0')
		if d[st] > 0 {
			ans = max(ans, i-d[st])
		} else {
			d[st] = i
		}
		for v := 0; v < 10; v++ {
			if d[st^(1<<v)] > 0 {
				ans = max(ans, i-d[st^(1<<v)])
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1542 Find Longest Awesome Substring.rs](./1542%20Find%20Longest%20Awesome%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/find-longest-awesome-substring/description/

impl Solution {
    pub fn longest_awesome(s: String) -> i32 {
        let mut cache = [u32::MAX; 1024];

        cache[0] = 0;

        let mut result = 0;
        let mut state = 0;

        for (i, c) in (1..).zip(s.bytes()) {
            state ^= 1 << (c - b'0');
            state &= (1 << 10) - 1; // Skip bound checking.

            // We only process odd lengths here.

            let mut prev_index = u32::MAX;

            for j in 0..10 {
                prev_index = prev_index.min(cache[state ^ (1 << j)]);
            }

            // The previous index is guaranteed to exist.

            result = result.max(i - prev_index);

            // Update state index.

            let index = &mut cache[state];

            *index = (*index).min(i);
        }

        // Even length case.

        result += u32::from(state == 0);

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1542](https://leetcode.cn/problems/find-longest-awesome-substring/description/) · [LeetCode #1542](https://leetcode.com/problems/find-longest-awesome-substring/description/)。
