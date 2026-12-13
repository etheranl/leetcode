# [2287. 重排字符形成目标字符串 (Rearrange Characters to Make Target String)](https://leetcode.cn/problems/rearrange-characters-to-make-target-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-characters-to-make-target-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-characters-to-make-target-string/description/) | 源码：[JavaScript](./2287%20Rearrange%20Characters%20to%20Make%20Target%20String.js) · [Go](./2287%20Rearrange%20Characters%20to%20Make%20Target%20String.go) · [Rust](./2287%20Rearrange%20Characters%20to%20Make%20Target%20String.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的字符串 <code>s</code> 和 <code>target</code> 。你可以从 <code>s</code> 取出一些字符并将其重排，得到若干新的字符串。</p>

<p>从 <code>s</code> 中取出字符并重新排列，返回可以形成 <code>target</code> 的 <strong>最大</strong> 副本数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "ilovecodingonleetcode", target = "code"
<strong>输出：</strong>2
<strong>解释：</strong>
对于 "code" 的第 1 个副本，选取下标为 4 、5 、6 和 7 的字符。
对于 "code" 的第 2 个副本，选取下标为 17 、18 、19 和 20 的字符。
形成的字符串分别是 "ecod" 和 "code" ，都可以重排为 "code" 。
可以形成最多 2 个 "code" 的副本，所以返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcba", target = "abc"
<strong>输出：</strong>1
<strong>解释：</strong>
选取下标为 0 、1 和 2 的字符，可以形成 "abc" 的 1 个副本。 
可以形成最多 1 个 "abc" 的副本，所以返回 1 。
注意，尽管下标 3 和 4 分别有额外的 'a' 和 'b' ，但不能重用下标 2 处的 'c' ，所以无法形成 "abc" 的第 2 个副本。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "abbaccaddaeea", target = "aaaaa"
<strong>输出：</strong>1
<strong>解释：</strong>
选取下标为 0 、3 、6 、9 和 12 的字符，可以形成 "aaaaa" 的 1 个副本。
可以形成最多 1 个 "aaaaa" 的副本，所以返回 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>1 &lt;= target.length &lt;= 10</code></li>
	<li><code>s</code> 和 <code>target</code> 由小写英文字母组成</li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与&nbsp;<a href="https://leetcode.cn/problems/maximum-number-of-balloons/">1189. “气球” 的最大数量</a> 相同。</p>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 用 $s$ 中的字母复制 $\textit{target}$ 尽量多次，字母不能重复使用。 $|s|\le 100$，瓶颈是 $\textit{target}$ 中需求最多、相对供给最少的那个字母。
>
> 分别计数后，对 $\textit{target}$ 的每种字母取 $\lfloor \textit{cnt}_1[c]/\textit{cnt}_2[c] \rfloor$ 的最小值。

我们统计字符串 $s$ 和 $\textit{target}$ 中每个字符出现的次数，记为 $\textit{cnt1}$ 和 $\textit{cnt2}$。对于 $\textit{target}$ 中的每个字符，我们计算 $\textit{cnt1}$ 中该字符出现的次数除以 $\textit{cnt2}$ 中该字符出现的次数，取最小值即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 和 $m$ 分别是字符串 $s$ 和 $\textit{target}$ 的长度。而 $|\Sigma|$ 是字符集的大小，本题中 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We copy $\textit{target}$ from letters of $s$ as many times as possible. $|s|\le 100$; the limit is the letter whose supply-to-demand ratio is smallest.
>
> Count both strings and take $\min \lfloor \textit{cnt}_1[c]/\textit{cnt}_2[c] \rfloor$ over letters of $\textit{target}$.

We count the occurrences of each character in the strings $s$ and $\textit{target}$, denoted as $\textit{cnt1}$ and $\textit{cnt2}$. For each character in $\textit{target}$, we calculate the number of times it appears in $\textit{cnt1}$ divided by the number of times it appears in $\textit{cnt2}$, and take the minimum value.

The time complexity is $O(n + m)$, and the space complexity is $O(|\Sigma|)$, where $n$ and $m$ are the lengths of the strings $s$ and $\textit{target}$, respectively. And $|\Sigma|$ is the size of the character set, which is 26 in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 target"]) --> A["分别统计两串字母频次 cnt1 与 cnt2"]
    A --> B["遍历 target 中出现的每个字符 c"]
    B --> C["计算可用份数 floor(cnt1[c] / cnt2[c])"]
    C --> D["取所有需求字符份数的最小值"]
    D --> Z(["返回最多可拼出副本数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2287 Rearrange Characters to Make Target String.js](./2287%20Rearrange%20Characters%20to%20Make%20Target%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-characters-to-make-target-string/description/
 */

/**
 * @param {string} s
 * @param {string} target
 * @return {number}
 */
function rearrangeCharacters(s, target) {
    const idx = (s)=>s.charCodeAt(0) - 97;
    const cnt1 = new Array(26).fill(0);
    const cnt2 = new Array(26).fill(0);
    for (const c of s){
        ++cnt1[idx(c)];
    }
    for (const c of target){
        ++cnt2[idx(c)];
    }
    let ans = 100;
    for(let i = 0; i < 26; ++i){
        if (cnt2[i]) {
            ans = Math.min(ans, Math.floor(cnt1[i] / cnt2[i]));
        }
    }
    return ans;
}
```

### Go

> 源码：[2287 Rearrange Characters to Make Target String.go](./2287%20Rearrange%20Characters%20to%20Make%20Target%20String.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-characters-to-make-target-string/description/

func rearrangeCharacters(s string, target string) int {
	var cnt1, cnt2 [26]int
	for _, c := range s {
		cnt1[c-'a']++
	}
	for _, c := range target {
		cnt2[c-'a']++
	}
	ans := 100
	for i, v := range cnt2 {
		if v > 0 {
			ans = min(ans, cnt1[i]/v)
		}
	}
	return ans
}
```

### Rust

> 源码：[2287 Rearrange Characters to Make Target String.rs](./2287%20Rearrange%20Characters%20to%20Make%20Target%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-characters-to-make-target-string/description/

impl Solution {
    pub fn rearrange_characters(s: String, target: String) -> i32 {
        let mut count1 = [0; 26];
        let mut count2 = [0; 26];
        for c in s.as_bytes() {
            count1[(c - b'a') as usize] += 1;
        }
        for c in target.as_bytes() {
            count2[(c - b'a') as usize] += 1;
        }
        let mut ans = i32::MAX;
        for i in 0..26 {
            if count2[i] != 0 {
                ans = ans.min(count1[i] / count2[i]);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2287](https://leetcode.cn/problems/rearrange-characters-to-make-target-string/description/) · [LeetCode #2287](https://leetcode.com/problems/rearrange-characters-to-make-target-string/description/)。
