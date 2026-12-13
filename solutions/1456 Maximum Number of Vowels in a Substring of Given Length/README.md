# [1456. 定长子串中元音的最大数目 (Maximum Number of Vowels in a Substring of Given Length)](https://leetcode.cn/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/) | 源码：[JavaScript](./1456%20Maximum%20Number%20of%20Vowels%20in%20a%20Substring%20of%20Given%20Length.js) · [Go](./1456%20Maximum%20Number%20of%20Vowels%20in%20a%20Substring%20of%20Given%20Length.go) · [Rust](./1456%20Maximum%20Number%20of%20Vowels%20in%20a%20Substring%20of%20Given%20Length.rs)

## 题目描述

<p>给你字符串 <code>s</code> 和整数 <code>k</code> 。</p>

<p>请返回字符串 <code>s</code> 中长度为 <code>k</code> 的单个子字符串中可能包含的最大元音字母数。</p>

<p>英文中的 <strong>元音字母 </strong>为（<code>a</code>, <code>e</code>, <code>i</code>, <code>o</code>, <code>u</code>）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;abciiidef&quot;, k = 3
<strong>输出：</strong>3
<strong>解释：</strong>子字符串 &quot;iii&quot; 包含 3 个元音字母。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;aeiou&quot;, k = 2
<strong>输出：</strong>2
<strong>解释：</strong>任意长度为 2 的子字符串都包含 2 个元音字母。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;leetcode&quot;, k = 3
<strong>输出：</strong>2
<strong>解释：</strong>&quot;lee&quot;、&quot;eet&quot; 和 &quot;ode&quot; 都包含 2 个元音字母。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = &quot;rhythms&quot;, k = 4
<strong>输出：</strong>0
<strong>解释：</strong>字符串 s 中不含任何元音字母。
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>s = &quot;tryhard&quot;, k = 4
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 定长 $k$ 的子串中元音最多。 $n\le 10^5$，不能对每个起点重数。先统计前 $k$ 个，再滑窗加减进出字符是否为元音。

我们首先统计前 $k$ 个字符中元音字母的个数，记为 $\textit{cnt}$，初始化答案 $\textit{ans}$ 为 $\textit{cnt}$。

然后我们从 $k$ 开始遍历字符串，每次遍历时，我们将当前字符加入窗口，如果当前字符是元音字母，则 $\textit{cnt}$ 加一；将窗口第一个字符移出窗口，如果移除的字符是元音字母，则 $\textit{cnt}$ 减一。然后，我们更新答案 $\textit{ans} = \max(\textit{ans}, \textit{cnt})$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> We want the most vowels in any length-$k$ window. $n\le 10^5$, so count the first $k$ characters, then add/remove one character as the window slides.

First, we count the number of vowels in the first $k$ characters, denoted as $\textit{cnt}$, and initialize the answer $\textit{ans}$ as $\textit{cnt}$.

Then we start traversing the string from $k$. For each iteration, we add the current character to the window. If the current character is a vowel, we increment $\textit{cnt}$. We remove the first character from the window. If the removed character is a vowel, we decrement $\textit{cnt}$. Then, we update the answer $\textit{ans} = \max(\textit{ans}, \textit{cnt})$.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与窗口长度 k"]) --> A["统计前 k 个字符中元音数量 cnt，初始化 ans = cnt"]
    A --> B["右指针 i 从 k 遍历到 len(s) - 1"]
    B --> C["若滑入字符 s[i] 为元音则 cnt 加 1"]
    C --> D["若滑出字符 s[i - k] 为元音则 cnt 减 1"]
    D --> E["更新最大元音数 ans = max(ans, cnt)"]
    E --> F{"窗口是否滑到串尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1456 Maximum Number of Vowels in a Substring of Given Length.js](./1456%20Maximum%20Number%20of%20Vowels%20in%20a%20Substring%20of%20Given%20Length.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function maxVowels(s, k) {
    const vowels = new Set([
        'a',
        'e',
        'i',
        'o',
        'u'
    ]);
    let cnt = 0;
    for(let i = 0; i < k; i++){
        if (vowels.has(s[i])) {
            cnt++;
        }
    }
    let ans = cnt;
    for(let i = k; i < s.length; i++){
        if (vowels.has(s[i])) {
            cnt++;
        }
        if (vowels.has(s[i - k])) {
            cnt--;
        }
        ans = Math.max(ans, cnt);
    }
    return ans;
}
```

### Go

> 源码：[1456 Maximum Number of Vowels in a Substring of Given Length.go](./1456%20Maximum%20Number%20of%20Vowels%20in%20a%20Substring%20of%20Given%20Length.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/

func maxVowels(s string, k int) int {
	isVowel := func(c byte) bool {
		return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'
	}
	cnt := 0
	for i := 0; i < k; i++ {
		if isVowel(s[i]) {
			cnt++
		}
	}
	ans := cnt
	for i := k; i < len(s); i++ {
		if isVowel(s[i-k]) {
			cnt--
		}
		if isVowel(s[i]) {
			cnt++
		}
		ans = max(ans, cnt)
	}
	return ans
}
```

### Rust

> 源码：[1456 Maximum Number of Vowels in a Substring of Given Length.rs](./1456%20Maximum%20Number%20of%20Vowels%20in%20a%20Substring%20of%20Given%20Length.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/

impl Solution {
    fn is_vowel(c: u8) -> bool {
        matches!(c, b'a' | b'e' | b'i' | b'o' | b'u')
    }

    pub fn max_vowels(s: String, k: i32) -> i32 {
        let (left, right) = s.as_bytes().split_at(k as _);
        let mut count = left.iter().filter(|&&c| Self::is_vowel(c)).count();
        let mut result = count;

        for (old, &new) in s.bytes().zip(right) {
            count -= usize::from(Self::is_vowel(old));
            count += usize::from(Self::is_vowel(new));
            result = result.max(count);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1456](https://leetcode.cn/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/) · [LeetCode #1456](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/description/)。
