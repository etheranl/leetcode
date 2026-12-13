# [3297. 统计重新排列后包含另一个字符串的子字符串数目 I (Count Substrings That Can Be Rearranged to Contain a String I)](https://leetcode.cn/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/description/) | 源码：[JavaScript](./3297%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20I.js) · [Go](./3297%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20I.go) · [Rust](./3297%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20I.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>word1</code> 和&nbsp;<code>word2</code>&nbsp;。</p>

<p>如果一个字符串 <code>x</code>&nbsp;重新排列后，<code>word2</code>&nbsp;是重排字符串的&nbsp;<span data-keyword="string-prefix">前缀</span>&nbsp;，那么我们称字符串&nbsp;<code>x</code>&nbsp;是&nbsp;<strong>合法的</strong>&nbsp;。</p>

<p>请你返回 <code>word1</code>&nbsp;中 <strong>合法</strong>&nbsp;<span data-keyword="substring-nonempty">子字符串</span>&nbsp;的数目。</p>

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
	<li><code>1 &lt;= word1.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= word2.length &lt;= 10<sup>4</sup></code></li>
	<li><code>word1</code> 和&nbsp;<code>word2</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 子串重排后能覆盖 $\textit{word2}$ 的全部字符，即子串是 $\textit{word2}$ 的超多重集合。枚举子串再比较计数在长串上过慢。覆盖关系对窗口单调：一旦满足，再加右端仍满足，缩左端会找到最短覆盖。
>
> 维护 $\textit{need}$ 种尚未满足的字符。右端纳入使某字符刚好达标则 $\textit{need}$ 减一； $\textit{need}=0$ 时尽量右移左端。此时左端左侧每一个起点与当前右端都能覆盖，答案加上左端下标。一次滑窗。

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
> A substring can be rearranged to contain $\textit{word2}$ iff it is a supermultiset of $\textit{word2}$. Comparing counts on every substring is too slow on a long string. Coverage is monotone: a valid window stays valid when the right end grows, and shrinking the left finds the shortest cover.
>
> Track how many character types are still missing. The right end may decrement that count; while it is $0$, move the left. Every start to the left of that left end paired with the current right is valid, so add the left index. One slide.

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
    A -->|"否"| B["统计 word2 字符需求表 cnt 与种类数 need"]
    B --> C["右指针扩展，纳入字符并更新 win 与 need"]
    C --> D{"need = 0 窗口已完全覆盖?"}
    D -->|"是"| E["弹出左指针字符并右移 l，同步更新 need"]
    E --> D
    D -->|"否"| F["ans 累加当前左指针下标 l"]
    F --> C
    C --> Z2(["遍历完毕返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3297 Count Substrings That Can Be Rearranged to Contain a String I.js](./3297%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/description/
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

> 源码：[3297 Count Substrings That Can Be Rearranged to Contain a String I.go](./3297%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/description/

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

> 源码：[3297 Count Substrings That Can Be Rearranged to Contain a String I.rs](./3297%20Count%20Substrings%20That%20Can%20Be%20Rearranged%20to%20Contain%20a%20String%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/description/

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
- 题目来源：[力扣中文 #3297](https://leetcode.cn/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/description/) · [LeetCode #3297](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/description/)。
