# [2506. 统计相似字符串对的数目 (Count Pairs Of Similar Strings)](https://leetcode.cn/problems/count-pairs-of-similar-strings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-of-similar-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-of-similar-strings/description/) | 源码：[JavaScript](./2506%20Count%20Pairs%20Of%20Similar%20Strings.js) · [Go](./2506%20Count%20Pairs%20Of%20Similar%20Strings.go) · [Rust](./2506%20Count%20Pairs%20Of%20Similar%20Strings.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串数组 <code>words</code> 。</p>

<p>如果两个字符串由相同的字符组成，则认为这两个字符串 <strong>相似</strong> 。</p>

<ul>
	<li>例如，<code>"abca"</code> 和 <code>"cba"</code> 相似，因为它们都由字符 <code>'a'</code>、<code>'b'</code>、<code>'c'</code> 组成。</li>
	<li>然而，<code>"abacba"</code> 和 <code>"bcfd"</code> 不相似，因为它们不是相同字符组成的。</li>
</ul>

<p>请你找出满足字符串&nbsp;<code>words[i]</code><em> </em>和<em> </em><code>words[j]</code> 相似的下标对<em> </em><code>(i, j)</code><em> </em>，并返回下标对的数目，其中 <code>0 &lt;= i &lt; j &lt;= words.length - 1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["aba","aabb","abcd","bac","aabc"]
<strong>输出：</strong>2
<strong>解释：</strong>共有 2 对满足条件：
- i = 0 且 j = 1 ：words[0] 和 words[1] 只由字符 'a' 和 'b' 组成。 
- i = 3 且 j = 4 ：words[3] 和 words[4] 只由字符 'a'、'b' 和 'c' 。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["aabb","ab","ba"]
<strong>输出：</strong>3
<strong>解释：</strong>共有 3 对满足条件：
- i = 0 且 j = 1 ：words[0] 和 words[1] 只由字符 'a' 和 'b' 组成。 
- i = 0 且 j = 2 ：words[0] 和 words[2] 只由字符 'a' 和 'b' 组成。 
- i = 1 且 j = 2 ：words[1] 和 words[2] 只由字符 'a' 和 'b' 组成。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["nba","cba","dba"]
<strong>输出：</strong>0
<strong>解释：</strong>不存在满足条件的下标对，返回 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 位运算

> **思考**
>
> 两字符串相似当且仅当字母集合相同。两两比较集合在 $n\le 100$ 时可行，但每次构造集合仍有常数开销，且未利用“相同集合即可配对”这一结构。
>
> 字母仅 $26$ 种，可用一个整数位掩码表示集合。遍历时用哈希表统计已出现的掩码个数，当前串与此前同掩码的串都能配对，累加后把自身计入。

对于每个字符串，我们可以将其转换为一个长度为 $26$ 的二进制数，其中第 $i$ 位为 $1$ 表示该字符串中包含第 $i$ 个字母。

如果两个字符串包含相同的字母，则它们的二进制数是相同的，因此，对于每个字符串，我们用哈希表统计其二进制数出现的次数，每一次累加到答案中，再将其二进制数出现的次数加 $1$。

时间复杂度 $O(L)$，空间复杂度 $O(n)$。其中 $L$ 是所有字符串的长度之和，而 $n$ 是字符串的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Bit Manipulation

> **Thinking**
>
> Two strings are similar iff they use the same set of letters. Pairwise set comparison is feasible at $n\le 100$, but building sets repeatedly ignores that equal sets are interchangeable.
>
> Twenty-six letters fit in an integer bitmask. While scanning, a hash map stores how many times each mask has occurred; the current string pairs with every previous one that shares its mask, then increments that count.

For each string, we can convert it into a binary number of length $26$, where the $i$-th bit being $1$ indicates that the string contains the $i$-th letter.

If two strings contain the same letters, their binary numbers are the same. Therefore, for each string, we use a hash table to count the occurrences of its binary number. Each time we add the count to the answer, then increment the count of its binary number by $1$.

The time complexity is $O(L)$, and the space complexity is $O(n)$, where $L$ is the total length of all strings, and $n$ is the number of strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["初始化哈希表 cnt 与配对总数 ans = 0"]
    A --> B["遍历每个字符串 s 计算 26 位字母集合掩码 x"]
    B --> C["累加此前相同掩码的出现次数 cnt.get(x)"]
    C --> D["将当前掩码计数加 1 存入 cnt"]
    D -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回相似字符串对数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2506 Count Pairs Of Similar Strings.js](./2506%20Count%20Pairs%20Of%20Similar%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-of-similar-strings/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function similarPairs(words) {
    let ans = 0;
    const cnt = new Map();
    for (const s of words){
        let x = 0;
        for (const c of s){
            x |= 1 << c.charCodeAt(0) - 97;
        }
        ans += cnt.get(x) || 0;
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[2506 Count Pairs Of Similar Strings.go](./2506%20Count%20Pairs%20Of%20Similar%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-of-similar-strings/description/

func similarPairs(words []string) (ans int) {
	cnt := map[int]int{}
	for _, s := range words {
		x := 0
		for _, c := range s {
			x |= 1 << (c - 'a')
		}
		ans += cnt[x]
		cnt[x]++
	}
	return
}
```

### Rust

> 源码：[2506 Count Pairs Of Similar Strings.rs](./2506%20Count%20Pairs%20Of%20Similar%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-of-similar-strings/description/

use std::collections::HashMap;

impl Solution {
    pub fn similar_pairs(words: Vec<String>) -> i32 {
        let mut ans = 0;
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for s in words {
            let mut x = 0;
            for c in s.chars() {
                x |= 1 << ((c as u8) - b'a');
            }
            ans += cnt.get(&x).unwrap_or(&0);
            *cnt.entry(x).or_insert(0) += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2506](https://leetcode.cn/problems/count-pairs-of-similar-strings/description/) · [LeetCode #2506](https://leetcode.com/problems/count-pairs-of-similar-strings/description/)。
