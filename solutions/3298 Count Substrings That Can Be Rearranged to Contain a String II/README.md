# [3298. 统计重新排列后包含另一个字符串的子字符串数目 II (Count Substrings That Can Be Rearranged to Contain a String II)](https://leetcode.cn/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/description/) | 源码：[JavaScript](./3298%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20II.js) · [Go](./3298%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20II.go) · [Rust](./3298%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20II.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>word1</code> 和&nbsp;<code>word2</code>&nbsp;。</p>

<p>如果一个字符串 <code>x</code>&nbsp;重新排列后，<code>word2</code>&nbsp;是重排字符串的&nbsp;<span data-keyword="string-prefix">前缀</span>&nbsp;，那么我们称字符串&nbsp;<code>x</code>&nbsp;是&nbsp;<strong>合法的</strong>&nbsp;。</p>

<p>请你返回 <code>word1</code>&nbsp;中 <strong>合法</strong>&nbsp;<span data-keyword="substring-nonempty">子字符串</span>&nbsp;的数目。</p>

<p><strong>注意</strong>&nbsp;，这个问题中的内存限制比其他题目要&nbsp;<strong>小</strong>&nbsp;，所以你&nbsp;<strong>必须</strong>&nbsp;实现一个线性复杂度的解法。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word1 = "bcca", word2 = "abc"</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>唯一合法的子字符串是&nbsp;<code>"bcca"</code>&nbsp;，可以重新排列得到&nbsp;<code>"abcc"</code>&nbsp;，<code>"abc"</code>&nbsp;是它的前缀。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word1 = "abcabc", word2 = "abc"</span></p>

<p><span class="example-io"><b>输出：</b>10</span></p>

<p><strong>解释：</strong></p>

<p>除了长度为 1 和 2 的所有子字符串都是合法的。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word1 = "abcabc", word2 = "aaabc"</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>
</div>

<p>&nbsp;</p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>1 &lt;= word1.length &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= word2.length &lt;= 10<sup>4</sup></code></li>
	<li><code>word1</code> 和&nbsp;<code>word2</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 题意与 I 相同，仅数据范围更大，必须沿用线性滑窗而不能枚举子串。覆盖仍由「每种字符数量不少于 $\textit{word2}$」刻画，单调性不变。
>
> 同一套 $\textit{need}$ 与窗口计数：右端纳入、左端在仍覆盖时右移，答案累加当前左端。长度不足时直接 $0$。总时间线性。

题目实际上是求在 $\textit{word1}$ 中，有多少个子串包含了 $\textit{word2}$ 中的所有字符。我们可以使用滑动窗口来处理。

首先，如果 $\textit{word1}$ 的长度小于 $\textit{word2}$ 的长度，那么 $\textit{word1}$ 中不可能包含 $\textit{word2}$ 的所有字符，直接返回 $0$。

接下来，我们用一个哈希表或长度为 $26$ 的数组 $\textit{cnt}$ 来统计 $\textit{word2}$ 中的字符出现的次数。然后，我们用 $\textit{need}$ 来记录还需要多少个字符才能满足条件，初始化为 $\textit{cnt}$ 的长度。

接着，我们用一个滑动窗口 $\textit{win}$ 来记录当前窗口中的字符出现的次数。我们用 $\textit{ans}$ 来记录满足条件的子串的个数，用 $l$ 来记录窗口的左边界。

遍历 $\textit{word1}$ 中的每个字符，对于当前字符 $c$，我们将其加入到 $\textit{win}$ 中，如果 $\textit{win}[c]$ 的值等于 $\textit{cnt}[c]$，那么说明当前窗口中已经包含了 $\textit{word2}$ 中的所有字符之一，那么 $\textit{need}$ 减一。如果 $\textit{need}$ 等于 $0$，说明当前窗口中包含了 $\textit{word2}$ 中的所有字符，我们需要缩小窗口的左边界，直到 $\textit{need}$ 大于 $0$。具体地，如果 $\textit{win}[\textit{word1}[l]]$ 等于 $\textit{cnt}[\textit{word1}[l]]$，那么说明当前窗口中包含了 $\textit{word2}$ 中的所有字符之一，那么缩小窗口的左边界之后，就不满足条件了，所以 $\textit{need}$ 加一，同时 $\textit{win}[\textit{word1}[l]]$ 减一。然后，我们将 $l$ 加一。此时窗口为 $[l, r]$，那么对于任意 $0 \leq l' \lt l$， $[l', r]$ 都是满足条件的子串，一共有 $l$ 个，我们累加到答案中。

遍历完 $\textit{word1}$ 中的所有字符之后，我们就得到了答案。

时间复杂度 $O(n + m)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 和 $m$ 分别是 $\textit{word1}$ 和 $\textit{word2}$ 的长度，而 $\Sigma$ 是字符集，这里是小写字母集合，所以空间复杂度是常数级别的。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Same statement as I with larger limits, so the linear slide stays and substring enumeration does not. Coverage is still “at least as many of every character as $\textit{word2}$”, and it is still monotone.
>
> The same $\textit{need}$ and window counts: extend the right, shrink the left while covered, add the left index. Return $0$ if $\textit{word1}$ is shorter. Linear time.

The problem is essentially to find how many substrings in $\textit{word1}$ contain all the characters in $\textit{word2}$. We can use a sliding window to handle this.

First, if the length of $\textit{word1}$ is less than the length of $\textit{word2}$, then it is impossible for $\textit{word1}$ to contain all the characters of $\textit{word2}$, so we directly return $0$.

Next, we use a hash table or an array of length $26$ called $\textit{cnt}$ to count the occurrences of characters in $\textit{word2}$. Then, we use $\textit{need}$ to record how many more characters are needed to meet the condition, initialized to the length of $\textit{cnt}$.

We then use a sliding window $\textit{win}$ to record the occurrences of characters in the current window. We use $\textit{ans}$ to record the number of substrings that meet the condition, and $l$ to record the left boundary of the window.

We traverse each character in $\textit{word1}$. For the current character $c$, we add it to $\textit{win}$. If the value of $\textit{win}[c]$ equals $\textit{cnt}[c]$, it means the current window already contains one of the characters in $\textit{word2}$, so we decrement $\textit{need}$ by one. If $\textit{need}$ equals $0$, it means the current window contains all the characters in $\textit{word2}$. We need to shrink the left boundary of the window until $\textit{need}$ is greater than $0$. Specifically, if $\textit{win}[\textit{word1}[l]]$ equals $\textit{cnt}[\textit{word1}[l]]$, it means the current window contains one of the characters in $\textit{word2}$. After shrinking the left boundary, it no longer meets the condition, so we increment $\textit{need}$ by one and decrement $\textit{win}[\textit{word1}[l]]$ by one. Then, we increment $l$ by one. At this point, the window is $[l, r]$. For any $0 \leq l' < l$, $[l', r]$ are substrings that meet the condition, and there are $l$ such substrings, which we add to the answer.

After traversing all characters in $\textit{word1}$, we get the answer.

The time complexity is $O(n + m)$, and the space complexity is $O(|\Sigma|)$, where $n$ and $m$ are the lengths of $\textit{word1}$ and $\textit{word2}$, respectively, and $\Sigma$ is the character set. Here, it is the set of lowercase letters, so the space complexity is constant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word1 与 word2"]) --> A{"word1 长度小于 word2?"}
    A -->|"是"| Z1(["直接返回 0"])
    A -->|"否"| B["预处理 word2 字符频次 cnt 与缺失种类 need"]
    B --> C["右端纳入字符，若刚好达标则 need 减 1"]
    C --> D{"need = 0?"}
    D -->|"是"| E["右移左指针 l 缩窗并维护 need"]
    E --> D
    D -->|"否"| F["所有以 [0, l) 开头的子串均合法，ans 累加 l"]
    F --> C
    C --> Z2(["返回合法子串总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3298 Count Substrings That Can Be Rearranged to Contain a String II.js](./3298%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
function validSubstringCount(word1, word2) {
    if (word1.length < word2.length) {
        return 0;
    }
    const cnt = Array(26).fill(0);
    let need = 0;
    for (const c of word2){
        if (++cnt[c.charCodeAt(0) - 97] === 1) {
            ++need;
        }
    }
    const win = Array(26).fill(0);
    let [ans, l] = [
        0,
        0
    ];
    for (const c of word1){
        const i = c.charCodeAt(0) - 97;
        if (++win[i] === cnt[i]) {
            --need;
        }
        while(need === 0){
            const j = word1[l].charCodeAt(0) - 97;
            if (win[j] === cnt[j]) {
                ++need;
            }
            --win[j];
            ++l;
        }
        ans += l;
    }
    return ans;
}
```

### Go

> 源码：[3298 Count Substrings That Can Be Rearranged to Contain a String II.go](./3298%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/description/

func validSubstringCount(word1 string, word2 string) (ans int64) {
	if len(word1) < len(word2) {
		return 0
	}
	cnt := [26]int{}
	need := 0
	for _, c := range word2 {
		cnt[c-'a']++
		if cnt[c-'a'] == 1 {
			need++
		}
	}
	win := [26]int{}
	l := 0
	for _, c := range word1 {
		i := int(c - 'a')
		win[i]++
		if win[i] == cnt[i] {
			need--
		}
		for need == 0 {
			i = int(word1[l] - 'a')
			if win[i] == cnt[i] {
				need++
			}
			win[i]--
			l++
		}
		ans += int64(l)
	}
	return
}
```

### Rust

> 源码：[3298 Count Substrings That Can Be Rearranged to Contain a String II.rs](./3298%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/description/

impl Solution {
    pub fn valid_substring_count(word1: String, word2: String) -> i64 {
        let word1 = word1.into_bytes();
        let word2 = word2.into_bytes();
        let mut counts = [0_i32; 26];

        for c in word2 {
            counts[usize::from(c) - usize::from(b'a')] -= 1;
        }

        let mut start = 0;
        let mut miss = counts.iter().map(|&count| u8::from(count != 0)).sum::<u8>();
        let mut result = 0;

        for &c in &word1 {
            let count = &mut counts[usize::from(c) - usize::from(b'a')];

            *count += 1;
            miss -= u8::from(*count == 0);

            while miss == 0 {
                let count = &mut counts[usize::from(word1[start]) - usize::from(b'a')];

                miss += u8::from(*count == 0);
                *count -= 1;
                start += 1;
            }

            result += start;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3298](https://leetcode.cn/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/description/) · [LeetCode #3298](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/description/)。
