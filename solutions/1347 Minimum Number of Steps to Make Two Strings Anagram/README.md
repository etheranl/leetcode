# [1347. 制造字母异位词的最小步骤数 (Minimum Number of Steps to Make Two Strings Anagram)](https://leetcode.cn/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/) | 源码：[JavaScript](./1347%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram.js) · [Go](./1347%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram.go) · [Rust](./1347%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram.rs)

## 题目描述

<p>给你两个长度相等的字符串&nbsp;<code>s</code> 和 <code>t</code>。每一个步骤中，你可以选择将&nbsp;<code>t</code>&nbsp;中的 <strong>任一字符</strong> 替换为 <strong>另一个字符</strong>。</p>

<p>返回使&nbsp;<code>t</code>&nbsp;成为&nbsp;<code>s</code>&nbsp;的字母异位词的最小步骤数。</p>

<p><strong>字母异位词</strong> 指字母相同，但排列不同（也可能相同）的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输出：</strong>s = &quot;bab&quot;, t = &quot;aba&quot;
<strong>输出：</strong>1
<strong>提示：</strong>用 &#39;b&#39; 替换 t 中的第一个 &#39;a&#39;，t = &quot;bba&quot; 是 s 的一个字母异位词。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输出：</strong>s = &quot;leetcode&quot;, t = &quot;practice&quot;
<strong>输出：</strong>5
<strong>提示：</strong>用合适的字符替换 t 中的 &#39;p&#39;, &#39;r&#39;, &#39;a&#39;, &#39;i&#39; 和 &#39;c&#39;，使 t 变成 s 的字母异位词。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输出：</strong>s = &quot;anagram&quot;, t = &quot;mangaar&quot;
<strong>输出：</strong>0
<strong>提示：</strong>&quot;anagram&quot; 和 &quot;mangaar&quot; 本身就是一组字母异位词。 
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输出：</strong>s = &quot;xxyyzz&quot;, t = &quot;xxyyzz&quot;
<strong>输出：</strong>0
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输出：</strong>s = &quot;friend&quot;, t = &quot;family&quot;
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 50000</code></li>
	<li><code>s.length == t.length</code></li>
	<li><code>s</code> 和 <code>t</code>&nbsp;只包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 等长串 $t$ 改成 $s$ 的字母异位词，每次改一个字符。需要改的次数等于 $t$ 相对 $s$ 多出来的字符数。先统计 $s$ 的频次，再扫 $t$：每见到一个字符就减一，减成负数说明该字符在 $t$ 中超额，计入一步。

我们可以使用一个哈希表或者数组 $\textit{cnt}$ 来统计字符串 $s$ 中每个字符出现的次数，然后遍历字符串 $t$，对于每个字符，我们在 $\textit{cnt}$ 中将其出现的次数减一，如果减一后的值小于 $0$，说明这个字符在字符串 $t$ 中出现的次数比在字符串 $s$ 中多，我们需要将这个字符替换掉，将答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(m + n)$，空间复杂度 $O(|\Sigma|)$。其中 $m$ 和 $n$ 分别是字符串 $s$ 和 $t$ 的长度，而 $|\Sigma|$ 是字符集的大小，本题中字符集为小写字母，因此 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Make equal-length $t$ an anagram of $s$ by changing characters. The number of changes is how many extra characters $t$ has versus $s$. Count $s$, then walk $t$: decrementing below zero means that character is in surplus and costs one change.

We can use a hash table or an array $\textit{cnt}$ to count the occurrences of each character in the string $s$. Then, we traverse the string $t$. For each character, we decrement its count in $\textit{cnt}$. If the decremented value is less than $0$, it means that this character appears more times in the string $t$ than in the string $s$. In this case, we need to replace this character and increment the answer by one.

After the traversal, we return the answer.

The time complexity is $O(m + n)$, and the space complexity is $O(|\Sigma|)$, where $m$ and $n$ are the lengths of the strings $s$ and $t$, respectively, and $|\Sigma|$ is the size of the character set. In this problem, the character set consists of lowercase letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长字符串 s 和 t"]) --> A["用长度 26 的数组 cnt 统计 s 各字母频次"]
    A --> B["遍历字符串 t 中每个字符 c"]
    B --> C["将 cnt[c] 减 1"]
    C --> D{"cnt[c] 小于 0?"}
    D -->|"是"| E["说明 t 中该字符超额, ans 加 1"]
    D -->|"否"| F["继续检查下一个字符"]
    E --> Z(["返回最小替换步数 ans"])
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1347 Minimum Number of Steps to Make Two Strings Anagram.js](./1347%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var minSteps = function (s, t) {
    const cnt = Array(26).fill(0);
    for (const c of s) {
        ++cnt[c.charCodeAt(0) - 97];
    }
    let ans = 0;
    for (const c of t) {
        if (--cnt[c.charCodeAt(0) - 97] < 0) {
            ++ans;
        }
    }
    return ans;
};
```

### Go

> 源码：[1347 Minimum Number of Steps to Make Two Strings Anagram.go](./1347%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/

func minSteps(s string, t string) (ans int) {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	for _, c := range t {
		cnt[c-'a']--
		if cnt[c-'a'] < 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1347 Minimum Number of Steps to Make Two Strings Anagram.rs](./1347%20Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/

impl Solution {
    fn count_letters(s: String) -> [u16; 26] {
        let mut result = [0; 26];

        for c in s.into_bytes() {
            result[usize::from(c) - usize::from(b'a')] += 1;
        }

        result
    }

    pub fn min_steps(s: String, t: String) -> i32 {
        let s_counts = Self::count_letters(s);
        let t_counts = Self::count_letters(t);
        let mut result = 0;

        for (&left, &right) in s_counts.iter().zip(&t_counts) {
            result += right.saturating_sub(left);
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1347](https://leetcode.cn/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/) · [LeetCode #1347](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/)。
