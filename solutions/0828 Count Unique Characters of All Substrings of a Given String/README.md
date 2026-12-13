# [828. 统计子串中的唯一字符 (Count Unique Characters of All Substrings of a Given String)](https://leetcode.cn/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/) | 源码：[JavaScript](./828%20Count%20Unique%20Characters%20of%20All%20Substrings%20of%20a%20Given%20String.js) · [Go](./828%20Count%20Unique%20Characters%20of%20All%20Substrings%20of%20a%20Given%20String.go) · [Rust](./828%20Count%20Unique%20Characters%20of%20All%20Substrings%20of%20a%20Given%20String.rs)

## 题目描述

<p>我们定义了一个函数 <code>countUniqueChars(s)</code> 来统计字符串 <code>s</code> 中的唯一字符，并返回唯一字符的个数。</p>

<p>例如：<code>s = "LEETCODE"</code> ，则其中 <code>"L"</code>, <code>"T"</code>,<code>"C"</code>,<code>"O"</code>,<code>"D"</code> 都是唯一字符，因为它们只出现一次，所以 <code>countUniqueChars(s) = 5</code> 。</p>

<p>本题将会给你一个字符串 <code>s</code> ，我们需要返回 <code>countUniqueChars(t)</code> 的总和，其中 <code>t</code> 是 <code>s</code> 的子字符串。输入用例保证返回值为&nbsp;32 位整数。</p>

<p>注意，某些子字符串可能是重复的，但你统计时也必须算上这些重复的子字符串（也就是说，你必须统计 <code>s</code> 的所有子字符串中的唯一字符）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入: </strong>s = "ABC"
<strong>输出: </strong>10
<strong>解释:</strong> 所有可能的子串为："A","B","C","AB","BC" 和 "ABC"。
     其中，每一个子串都由独特字符构成。
     所以其长度总和为：1 + 1 + 1 + 2 + 2 + 3 = 10
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入: </strong>s = "ABA"
<strong>输出: </strong>8
<strong>解释: </strong>除了 countUniqueChars("ABA") = 1 之外，其余与示例 1 相同。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "LEETCODE"
<strong>输出：</strong>92
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 只包含大写英文字符</li>
</ul>

## 解题思路（中文）

### 方法一：计算每个字符的贡献

> **思考**
>
> 子串数量达 $O(n^2)$， $n\le 10^5$ 时不能枚举。一个字符在某个子串中「唯一」当且仅当该子串覆盖它、且不覆盖同字母的相邻两次出现。
>
> 对每种字母记下出现下标，两端补哨兵。第 $i$ 次出现可与左侧空档、右侧空档独立组合，贡献为相邻间隔之积。对所有字母求和。

对于字符串 $s$ 的每个字符 $c_i$，当它在某个子字符串中仅出现一次时，它会对这个子字符串统计唯一字符时有贡献。

因此，我们只需要对每个字符 $c_i$，计算有多少子字符串仅包含该字符一次即可。

我们用一个哈希表或者长度为 $26$ 的数组 $d$，按照下标顺序存储每个字符在 $s$ 中所有出现的位置。

对于每个字符 $c_i$，我们遍历 $d[c_i]$ 中的每个位置 $p$，找出左侧相邻的位置 $l$ 和右侧相邻的位置 $r$，那么从位置 $p$ 向左右两边扩散，满足要求的子字符串的数量就是 $(p - l) \times (r - p)$。我们对每个字符都进行这样的操作，累加所有字符的贡献，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Calculate the Contribution of Each Character

> **Thinking**
>
> There are $O(n^2)$ substrings and $n\le 10^5$, so we cannot enumerate them. A character is unique in a substring iff that substring covers this occurrence and neither neighboring occurrence of the same letter.
>
> Record indices of each letter, with sentinels at both ends. The $i$-th occurrence combines freely with the left gap and the right gap, contributing the product of those gaps. Sum over all letters.

For each character $c_i$ in the string $s$, when it appears only once in a substring, it contributes to the count of unique characters in that substring.

Therefore, we only need to calculate for each character $c_i$, how many substrings contain this character only once.

We use a hash table or an array $d$ of length $26$, to store the positions of each character in $s$ in order of index.

For each character $c_i$, we iterate through each position $p$ in $d[c_i]$, find the adjacent positions $l$ on the left and $r$ on the right, then the number of substrings that meet the requirements by expanding from position $p$ to both sides is $(p - l) \times (r - p)$. We perform this operation for each character, add up the contributions of all characters, and get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大写字符串 s"]) --> A["为 26 字母建下标列表并预设首哨兵 -1"]
    A --> B["各列表尾部追加哨兵 n = s.length"]
    B --> C["遍历每个字母的下标数组 pos"]
    C --> D["对第 i 次出现累加 (pos[i]-pos[i-1])×(pos[i+1]-pos[i])"]
    D --> E{"所有字母贡献累加完?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回唯一字符总贡献 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[828 Count Unique Characters of All Substrings of a Given String.js](./828%20Count%20Unique%20Characters%20of%20All%20Substrings%20of%20a%20Given%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function uniqueLetterString(s) {
    const d = Array.from({
        length: 26
    }, ()=>[
            -1
        ]);
    for(let i = 0; i < s.length; ++i){
        d[s.charCodeAt(i) - 'A'.charCodeAt(0)].push(i);
    }
    let ans = 0;
    for (const v of d){
        v.push(s.length);
        for(let i = 1; i < v.length - 1; ++i){
            ans += (v[i] - v[i - 1]) * (v[i + 1] - v[i]);
        }
    }
    return ans;
}
```

### Go

> 源码：[828 Count Unique Characters of All Substrings of a Given String.go](./828%20Count%20Unique%20Characters%20of%20All%20Substrings%20of%20a%20Given%20String.go)

```go
// @desc see:https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/

func uniqueLetterString(s string) (ans int) {
	d := make([][]int, 26)
	for i := range d {
		d[i] = []int{-1}
	}
	for i, c := range s {
		d[c-'A'] = append(d[c-'A'], i)
	}
	for _, v := range d {
		v = append(v, len(s))
		for i := 1; i < len(v)-1; i++ {
			ans += (v[i] - v[i-1]) * (v[i+1] - v[i])
		}
	}
	return
}
```

### Rust

> 源码：[828 Count Unique Characters of All Substrings of a Given String.rs](./828%20Count%20Unique%20Characters%20of%20All%20Substrings%20of%20a%20Given%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/

impl Solution {
    pub fn unique_letter_string(s: String) -> i32 {
        let mut d: Vec<Vec<i32>> = vec![vec![-1; 1]; 26];
        for (i, c) in s.chars().enumerate() {
            d[(c as usize) - ('A' as usize)].push(i as i32);
        }
        let mut ans = 0;
        for v in d.iter_mut() {
            v.push(s.len() as i32);
            for i in 1..v.len() - 1 {
                ans += (v[i] - v[i - 1]) * (v[i + 1] - v[i]);
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #828](https://leetcode.cn/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/) · [LeetCode #828](https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/description/)。
