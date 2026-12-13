# [2606. 找到最大开销的子字符串 (Find the Substring With Maximum Cost)](https://leetcode.cn/problems/find-the-substring-with-maximum-cost/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-substring-with-maximum-cost/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-substring-with-maximum-cost/description/) | 源码：[JavaScript](./2606%20Find%20the%20Substring%20With%20Maximum%20Cost.js) · [Go](./2606%20Find%20the%20Substring%20With%20Maximum%20Cost.go) · [Rust](./2606%20Find%20the%20Substring%20With%20Maximum%20Cost.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，一个字符&nbsp;<strong>互不相同</strong>&nbsp;的字符串&nbsp;<code>chars</code>&nbsp;和一个长度与 <code>chars</code>&nbsp;相同的整数数组&nbsp;<code>vals</code>&nbsp;。</p>

<p><strong>子字符串的开销</strong>&nbsp;是一个子字符串中所有字符对应价值之和。空字符串的开销是 <code>0</code>&nbsp;。</p>

<p><strong>字符的价值</strong>&nbsp;定义如下：</p>

<ul>
	<li>如果字符不在字符串&nbsp;<code>chars</code>&nbsp;中，那么它的价值是它在字母表中的位置（下标从 <strong>1</strong>&nbsp;开始）。
    <ul>
    	<li>比方说，<code>'a'</code>&nbsp;的价值为&nbsp;<code>1</code>&nbsp;，<code>'b'</code>&nbsp;的价值为&nbsp;<code>2</code>&nbsp;，以此类推，<code>'z'</code>&nbsp;的价值为&nbsp;<code>26</code>&nbsp;。</li>
    </ul>
    </li>
    <li>否则，如果这个字符在 <code>chars</code>&nbsp;中的位置为 <code>i</code>&nbsp;，那么它的价值就是&nbsp;<code>vals[i]</code>&nbsp;。</li>

</ul>

<p>请你返回字符串 <code>s</code>&nbsp;的所有子字符串中的最大开销。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "adaa", chars = "d", vals = [-1000]
<b>输出：</b>2
<b>解释：</b>字符 "a" 和 "d" 的价值分别为 1 和 -1000 。
最大开销子字符串是 "aa" ，它的开销为 1 + 1 = 2 。
2 是最大开销。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "abc", chars = "abc", vals = [-1,-1,-1]
<b>输出：</b>0
<b>解释：</b>字符 "a" ，"b" 和 "c" 的价值分别为 -1 ，-1 和 -1 。
最大开销子字符串是 "" ，它的开销为 0 。
0 是最大开销。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
	<li><code>1 &lt;= chars.length &lt;= 26</code></li>
	<li><code>chars</code>&nbsp;只包含小写英文字母，且 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>vals.length == chars.length</code></li>
	<li><code>-1000 &lt;= vals[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 维护前缀和的最小值

> **思考**
>
> 子串开销是区间价值和，空串开销为 $0$。若枚举左右端点再求和， $n \le 10^5$ 不可行。
>
> 固定右端后，最大开销等于当前前缀和减去历史上的最小前缀和（含空前缀 $0$）。因此扫一遍维护前缀和 $\textit{tot}$ 及其最小值 $mi$，用 $\textit{tot}-mi$ 更新答案。
>
> 字符价值先放入哈希表，未出现的字母取默认序号。

我们根据题目描述，遍历字符串 $s$ 的每个字符 $c$，求出其对应的价值 $v$，然后更新当前的前缀和 $\textit{tot}=\textit{tot}+v$，那么以 $c$ 结尾的最大开销子字符串的开销为 $\textit{tot}$ 减去前缀和的最小值 $mi$，即 $\textit{tot}-mi$，我们更新答案 $\textit{ans}=\max(\textit{ans},\textit{tot}-mi)$，并维护前缀和的最小值 $mi=\min(mi,\textit{tot})$。

遍历结束后返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $s$ 的长度；而 $C$ 为字符集的大小，本题中 $C=26$。

## Solution Explanation (English)

### Solution 1: Prefix sum + Maintain the minimum prefix sum

> **Thinking**
>
> A substring cost is a range sum of values; the empty string costs $0$. Enumerating both ends is too slow for $n \le 10^5$.
>
> For a fixed right end, the best cost is the current prefix sum minus the smallest prefix seen so far (including the empty prefix $0$). One scan keeps the running sum $\textit{tot}$ and its minimum $mi$, and updates the answer with $\textit{tot}-mi$.
>
> Values go into a map; letters not listed use their default alphabet index.

According to the description of the problem, we traverse each character $c$ in the string $s$, obtain its corresponding value $v$, and then update the current prefix sum $\textit{tot}=\textit{tot}+v$. Then, the cost of the maximum cost substring ending with $c$ is $\textit{tot}$ minus the minimum prefix sum $mi$, that is, $\textit{tot}-mi$. We update the answer $\textit{ans}=\max(\textit{ans},\textit{tot}-mi)$ and maintain the minimum prefix sum $mi=\min(mi,\textit{tot})$.

After the traversal is over, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $s$; and $C$ is the size of the character set, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, chars, vals"]) --> A["建立 26 字母价值表 d (默认 1..26)"]
    A --> B["初始化前缀和 tot=0, 历史最小 mi=0, ans=0"]
    B --> C["遍历字符 c 并累加 tot += d[c]"]
    C --> D["更新最大开销 ans = max(ans, tot - mi)"]
    D --> E["更新历史最小前缀 mi = min(mi, tot)"]
    E -->|"未到串尾"| C
    E -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2606 Find the Substring With Maximum Cost.js](./2606%20Find%20the%20Substring%20With%20Maximum%20Cost.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-substring-with-maximum-cost/description/
 */

/**
 * @param {string} s
 * @param {string} chars
 * @param {number[]} vals
 * @return {number}
 */
function maximumCostSubstring(s, chars, vals) {
    const d = Array.from({
        length: 26
    }, (_, i)=>i + 1);
    for(let i = 0; i < chars.length; ++i){
        d[chars.charCodeAt(i) - 97] = vals[i];
    }
    let ans = 0;
    let tot = 0;
    let mi = 0;
    for (const c of s){
        tot += d[c.charCodeAt(0) - 97];
        ans = Math.max(ans, tot - mi);
        mi = Math.min(mi, tot);
    }
    return ans;
}
```

### Go

> 源码：[2606 Find the Substring With Maximum Cost.go](./2606%20Find%20the%20Substring%20With%20Maximum%20Cost.go)

```go
// @desc see:https://leetcode.com/problems/find-the-substring-with-maximum-cost/description/

func maximumCostSubstring(s string, chars string, vals []int) (ans int) {
	d := [26]int{}
	for i := range d {
		d[i] = i + 1
	}
	for i, c := range chars {
		d[c-'a'] = vals[i]
	}
	tot, mi := 0, 0
	for _, c := range s {
		v := d[c-'a']
		tot += v
		ans = max(ans, tot-mi)
		mi = min(mi, tot)
	}
	return
}
```

### Rust

> 源码：[2606 Find the Substring With Maximum Cost.rs](./2606%20Find%20the%20Substring%20With%20Maximum%20Cost.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-substring-with-maximum-cost/description/

use std::array;

impl Solution {
    pub fn maximum_cost_substring(s: String, chars: String, vals: Vec<i32>) -> i32 {
        let mut map = array::from_fn::<_, 26, _>(|i| i as i32 + 1);

        chars
            .into_bytes()
            .into_iter()
            .zip(vals)
            .for_each(|(c, val)| map[usize::from(c) - usize::from(b'a')] = val);

        let mut result = 0;
        let mut min_sum = 0;
        let mut sum = 0;

        for c in s.bytes() {
            sum += map[usize::from(c) - usize::from(b'a')];
            min_sum = min_sum.min(sum);
            result = result.max((sum - min_sum).cast_unsigned());
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2606](https://leetcode.cn/problems/find-the-substring-with-maximum-cost/description/) · [LeetCode #2606](https://leetcode.com/problems/find-the-substring-with-maximum-cost/description/)。
