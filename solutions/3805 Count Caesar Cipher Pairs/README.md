# [3805. 统计凯撒加密对数目 (Count Caesar Cipher Pairs)](https://leetcode.cn/problems/count-caesar-cipher-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-caesar-cipher-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-caesar-cipher-pairs/description/) | 源码：[JavaScript](./3805%20Count%20Caesar%20Cipher%20Pairs.js) · [Go](./3805%20Count%20Caesar%20Cipher%20Pairs.go) · [Rust](./3805%20Count%20Caesar%20Cipher%20Pairs.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个字符串组成的数组 <code>words</code>。每个字符串的长度均为 <code>m</code> 且仅包含小写英文字母。</p>

<p>如果我们可以通过执行以下操作任意次数（可能为零次）使得两个字符串 <code>s</code> 和 <code>t</code> 变得 <strong>相等</strong>，则称这两个字符串是 <strong>相似</strong> 的。</p>

<ul>
	<li>选择 <code>s</code> 或 <code>t</code> 。</li>
	<li>将所选字符串中的 <strong>每个</strong> 字母替换为字母表中的下一个字母（循环替换）。<code>'z'</code> 之后的下一个字母是 <code>'a'</code>。</li>
</ul>

<p>计算满足以下条件的下标对 <code>(i, j)</code> 的数量：</p>

<ul>
	<li><code>i &lt; j</code></li>
	<li><code>words[i]</code> 和 <code>words[j]</code> 是 <strong>相似</strong> 的。</li>
</ul>

<p>返回一个整数，表示此类下标对的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["fusion","layout"]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>words[0] = "fusion"</code> 和 <code>words[1] = "layout"</code> 是相似的，因为我们可以对 <code>"fusion"</code> 执行 6 次操作。字符串 <code>"fusion"</code> 的变化如下。</p>

<ul>
	<li><code>"fusion"</code></li>
	<li><code>"gvtjpo"</code></li>
	<li><code>"hwukqp"</code></li>
	<li><code>"ixvlrq"</code></li>
	<li><code>"jywmsr"</code></li>
	<li><code>"kzxnts"</code></li>
	<li><code>"layout"</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["ab","aa","za","aa"]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><code>words[0] = "ab"</code> 和 <code>words[2] = "za"</code> 是相似的。<code>words[1] = "aa"</code> 和 <code>words[3] = "aa"</code> 是相似的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m == words[i].length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= n * m &lt;= 10<sup>5</sup></code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：字符串转换 + 计数

> **思考**
>
> 相似指两串可通过整体循环移位对齐。 $n \cdot m \le 10^5$，两两比较移位次数不可行。
>
> 同一相似类中的串只差一个公共偏移。把每串平移到首字符固定为 $\texttt{z}$，则同类映射到同一规范串。
>
> 因此对每个单词做一次规范化并计数，同类内部的配对数为 $\binom{v}{2}$。
>
> 哈希表按规范串聚合后，对出现次数求和组合数即可。

我们可以将每个字符串转换为一个统一的形式，具体做法是将字符串的第一个字符转换为 `'z'`，然后将字符串中的其他字符按照相同的偏移量进行转换。这样，所有相似的字符串都会被转换为相同的形式。我们使用一个哈希表 $\textit{cnt}$ 来记录每个转换后的字符串出现的次数。

最后，我们遍历哈希表，计算每个字符串出现次数 $v$ 的组合数 $\frac{v(v-1)}{2}$，将其累加到答案中。

时间复杂度 $O(nm)$，空间复杂度 $O(nm)$。其中 $n$ 是字符串数组的长度，而 $m$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: String Transformation + Counting

> **Thinking**
>
> Two strings are similar if a cyclic Caesar shift can make them equal. $n \cdot m \le 10^5$ forbids pairwise shift checks.
>
> Strings in one class differ by a common offset. Translating each so its first letter becomes $\texttt{z}$ sends a class to one canonical string.
>
> We normalize every word once and count; pairs inside a class contribute $\binom{v}{2}$.
>
> A hash map keyed by the canonical form, then summing those binomials, is enough.

We can transform each string into a unified form. Specifically, we convert the first character of the string to `'z'`, and then transform the other characters in the string with the same offset. This way, all similar strings will be transformed into the same form. We use a hash table $\textit{cnt}$ to record the number of occurrences of each transformed string.

Finally, we iterate through the hash table, calculate the combination number $\frac{v(v-1)}{2}$ for each string's occurrence count $v$, and add it to the answer.

The time complexity is $O(nm)$, and the space complexity is $O(nm)$, where $n$ is the length of the string array and $m$ is the length of the strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["初始化规范串频次表 cnt"]
    A --> B["遍历单词并计算首字母平移到 z 的偏移量 k"]
    B --> C["将单词其余字母统一循环右移 k 位生成规范串"]
    C --> D["在 cnt 中累加该规范串次数"]
    D --> E["遍历各频次 v 累加组合数 v*(v-1)/2"]
    E --> Z(["返回凯撒加密对总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3805 Count Caesar Cipher Pairs.js](./3805%20Count%20Caesar%20Cipher%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-caesar-cipher-pairs/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function countPairs(words) {
    const cnt = new Map();
    let ans = 0;
    for (const s of words){
        const t = s.split('');
        const k = 'z'.charCodeAt(0) - t[0].charCodeAt(0);
        for(let i = 1; i < t.length; i++){
            t[i] = String.fromCharCode(97 + (t[i].charCodeAt(0) - 97 + k) % 26);
        }
        t[0] = 'z';
        const key = t.join('');
        cnt.set(key, (cnt.get(key) || 0) + 1);
    }
    for (const v of cnt.values()){
        ans += v * (v - 1) / 2;
    }
    return ans;
}
```

### Go

> 源码：[3805 Count Caesar Cipher Pairs.go](./3805%20Count%20Caesar%20Cipher%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/count-caesar-cipher-pairs/description/

func countPairs(words []string) int64 {
	cnt := make(map[string]int)
	var ans int64 = 0
	for _, s := range words {
		t := []rune(s)
		k := 'z' - t[0]
		for i := 1; i < len(t); i++ {
			t[i] = 'a' + (t[i]-'a'+k)%26
		}
		t[0] = 'z'
		key := string(t)
		cnt[key]++
	}
	for _, v := range cnt {
		ans += int64(v) * int64(v-1) / 2
	}
	return ans
}
```

### Rust

> 源码：[3805 Count Caesar Cipher Pairs.rs](./3805%20Count%20Caesar%20Cipher%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/count-caesar-cipher-pairs/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_pairs(words: Vec<String>) -> i64 {
        let mut cnt: HashMap<Vec<u8>, i64> = HashMap::new();
        for s in words {
            let mut t = s.into_bytes();
            let k = b'z' - t[0];
            for ch in t.iter_mut().skip(1) {
                *ch = b'a' + (*ch - b'a' + k) % 26;
            }
            t[0] = b'z';
            *cnt.entry(t).or_insert(0) += 1;
        }
        cnt.into_values().map(|v| v * (v - 1) / 2).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3805](https://leetcode.cn/problems/count-caesar-cipher-pairs/description/) · [LeetCode #3805](https://leetcode.com/problems/count-caesar-cipher-pairs/description/)。
