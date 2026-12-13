# [3085. 成为 K 特殊字符串需要删除的最少字符数 (Minimum Deletions to Make String K-Special)](https://leetcode.cn/problems/minimum-deletions-to-make-string-k-special/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-deletions-to-make-string-k-special/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/description/) | 源码：[JavaScript](./3085%20Minimum%20Deletions%20to%20Make%20String%20K-Special.js) · [Go](./3085%20Minimum%20Deletions%20to%20Make%20String%20K-Special.go) · [Rust](./3085%20Minimum%20Deletions%20to%20Make%20String%20K-Special.rs)

## 题目描述

<p>给你一个字符串 <code>word</code> 和一个整数 <code>k</code>。</p>

<p>如果&nbsp;<code>|freq(word[i]) - freq(word[j])| &lt;= k</code> 对于字符串中所有下标 <code>i</code> 和 <code>j</code>&nbsp; 都成立，则认为 <code>word</code> 是 <strong>k 特殊字符串</strong>。</p>

<p>此处，<code>freq(x)</code> 表示字符 <code>x</code> 在 <code>word</code> 中的<span data-keyword="frequency-letter">出现频率</span>，而 <code>|y|</code> 表示 <code>y</code> 的绝对值。</p>

<p>返回使 <code>word</code> 成为 <strong>k 特殊字符串</strong> 需要删除的字符的最小数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">word = "aabcaba", k = 0</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">3</span></p>

<p><strong>解释：</strong>可以删除 <code>2</code> 个 <code>"a"</code> 和 <code>1</code> 个 <code>"c"</code> 使 <code>word</code> 成为 <code>0</code> 特殊字符串。<code>word</code> 变为 <code>"baba"</code>，此时 <code>freq('a') == freq('b') == 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">word = "dabdcbdcdcd", k = 2</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">2</span></p>

<p><strong>解释：</strong>可以删除 <code>1</code> 个 <code>"a"</code> 和 <code>1</code> 个 <code>"d"</code> 使 <code>word</code> 成为 <code>2</code> 特殊字符串。<code>word</code> 变为 <code>"bdcbdcdcd"</code>，此时 <code>freq('b') == 2</code>，<code>freq('c') == 3</code>，<code>freq('d') == 4</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">word = "aaabaaa", k = 2</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">1</span></p>

<p><strong>解释：</strong>可以删除<strong> </strong>1 个 <code>"b"</code> 使 <code>word</code> 成为 <code>2</code>特殊字符串。因此，<code>word</code> 变为 <code>"aaaaaa"</code>，此时每个字母的频率都是 <code>6</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 任意两字符频次之差不超过 $k$。只能删字符， $n \le 10^5$，字母仅 $26$ 种。
>
> 保留下来的频次落在某个区间 $[v,v+k]$。低于 $v$ 的字母整类删除，高于 $v+k$ 的删到 $v+k$。
>
> 枚举最小保留频次 $v$，对 $26$ 个计数求和式取最小。

我们可以先统计字符串中每个字符的出现次数，将所有次数放入数组 $\textit{nums}$ 中，由于题目中字符串只包含小写字母，所以数组 $\textit{nums}$ 的长度不会超过 $26$。

接下来，我们可以枚举在 $[0,..n]$ 的范围内枚举 $K$ 特殊字符串中的字符最小频率 $v$，然后用一个函数 $f(v)$ 来计算将所有字符的频率调整为 $v$ 的最小删除次数，最后取所有 $f(v)$ 的最小值即为答案。

函数 $f(v)$ 的计算方法如下：

遍历数组 $\textit{nums}$ 中的每个元素 $x$，如果 $x \lt v$，则说明我们需要将出现次数为 $x$ 的字符全部删除，删除次数为 $x$；如果 $x \gt v + k$，则说明我们需要将出现次数为 $x$ 的字符全部调整为 $v + k$，删除次数为 $x - v - k$。累加所有删除次数即为 $f(v)$ 的值。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串长度；而 $|\Sigma|$ 为字符集大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> Every remaining pair of frequencies may differ by at most $k$. We may only delete, $n \le 10^5$, and there are $26$ letters.
>
> Kept frequencies lie in some interval $[v,v+k]$. Letters below $v$ are deleted entirely; those above $v+k$ are cut down to $v+k$.
>
> We enumerate the smallest kept frequency $v$ and take the minimum of that sum over the $26$ counts.

First, we can count the occurrence of each character in the string and put all the counts into an array $\textit{nums}$. Since the string only contains lowercase letters, the length of the array $\textit{nums}$ will not exceed $26$.

Next, we can enumerate the minimum frequency $v$ of characters in the $K$ special strings within the range $[0,..n]$, and then use a function $f(v)$ to calculate the minimum number of deletions to adjust the frequency of all characters to $v$. The minimum value of all $f(v)$ is the answer.

The calculation method of function $f(v)$ is as follows:

Traverse each element $x$ in the array $\textit{nums}$. If $x < v$, it means that we need to delete all characters with a frequency of $x$, and the number of deletions is $x$. If $x > v + k$, it means that we need to adjust all characters with a frequency of $x$ to $v + k$, and the number of deletions is $x - v - k$. The sum of all deletion counts is the value of $f(v)$.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word 与整数 k"]) --> A["统计非零字母频次放入数组 nums"]
    A --> B["枚举最小保留频次 v"]
    B --> C["遍历 nums 中频次 x"]
    C --> D{"x 与 [v, v+k] 关系?"}
    D -->|"x 小于 v"| E["整类删除累加 x"]
    D -->|"x 大于 v+k"| F["截断保留累加 x-v-k"]
    D -->|"区间内"| G["无需删除"]
    E --> Z(["取各 v 删除和的最小值返回"])
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3085 Minimum Deletions to Make String K-Special.js](./3085%20Minimum%20Deletions%20to%20Make%20String%20K-Special.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
function minimumDeletions(word, k) {
    const freq = Array(26).fill(0);
    for (const ch of word){
        ++freq[ch.charCodeAt(0) - 97];
    }
    const nums = freq.filter((x)=>x > 0);
    const f = (v)=>{
        let ans = 0;
        for (const x of nums){
            if (x < v) {
                ans += x;
            } else if (x > v + k) {
                ans += x - v - k;
            }
        }
        return ans;
    };
    return Math.min(...Array.from({
        length: word.length + 1
    }, (_, i)=>f(i)));
}
```

### Go

> 源码：[3085 Minimum Deletions to Make String K-Special.go](./3085%20Minimum%20Deletions%20to%20Make%20String%20K-Special.go)

```go
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/description/

func minimumDeletions(word string, k int) int {
	freq := [26]int{}
	for _, c := range word {
		freq[c-'a']++
	}
	nums := []int{}
	for _, v := range freq {
		if v > 0 {
			nums = append(nums, v)
		}
	}
	f := func(v int) int {
		ans := 0
		for _, x := range nums {
			if x < v {
				ans += x
			} else if x > v+k {
				ans += x - v - k
			}
		}
		return ans
	}
	ans := len(word)
	for i := 0; i <= len(word); i++ {
		ans = min(ans, f(i))
	}
	return ans
}
```

### Rust

> 源码：[3085 Minimum Deletions to Make String K-Special.rs](./3085%20Minimum%20Deletions%20to%20Make%20String%20K-Special.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/description/

impl Solution {
    pub fn minimum_deletions(word: String, k: i32) -> i32 {
        let mut freq = [0; 26];
        for c in word.chars() {
            freq[(c as u8 - b'a') as usize] += 1;
        }
        let mut nums = vec![];
        for &v in freq.iter() {
            if v > 0 {
                nums.push(v);
            }
        }
        let n = word.len() as i32;
        let mut ans = n;
        for i in 0..=n {
            let mut cur = 0;
            for &x in nums.iter() {
                if x < i {
                    cur += x;
                } else if x > i + k {
                    cur += x - i - k;
                }
            }
            ans = ans.min(cur);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3085](https://leetcode.cn/problems/minimum-deletions-to-make-string-k-special/description/) · [LeetCode #3085](https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/description/)。
