# [451. 根据字符出现频率排序 (Sort Characters By Frequency)](https://leetcode.cn/problems/sort-characters-by-frequency/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`桶排序`、`计数`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-characters-by-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-characters-by-frequency/description/) | 源码：[JavaScript](./451%20Sort%20Characters%20By%20Frequency.js) · [Go](./451%20Sort%20Characters%20By%20Frequency.go) · [Rust](./451%20Sort%20Characters%20By%20Frequency.rs)

## 题目描述

<p>给定一个字符串 <code>s</code> ，根据字符出现的 <strong>频率</strong> 对其进行 <strong>降序排序</strong> 。一个字符出现的 <strong>频率</strong> 是它出现在字符串中的次数。</p>

<p>返回 <em>已排序的字符串&nbsp;</em>。如果有多个答案，返回其中任何一个。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入: </strong>s = "tree"
<strong>输出: </strong>"eert"
<strong>解释: </strong>'e'出现两次，'r'和't'都只出现一次。
因此'e'必须出现在'r'和't'之前。此外，"eetr"也是一个有效的答案。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入: </strong>s = "cccaaa"
<strong>输出: </strong>"cccaaa"
<strong>解释: </strong>'c'和'a'都出现三次。此外，"aaaccc"也是有效的答案。
注意"cacaca"是不正确的，因为相同的字母必须放在一起。
</pre>

<p><strong class="example">示例 3:</strong></p>

<pre>
<strong>输入: </strong>s = "Aabb"
<strong>输出: </strong>"bbAa"
<strong>解释: </strong>此外，"bbaA"也是一个有效的答案，但"Aabb"是不正确的。
注意'A'和'a'被认为是两种不同的字符。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;由大小写英文字母和数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 按出现次数降序重排字符，相同次数的相对次序任意。计数后若用桶按次数收集，需要次数上界；字符种类很少，直接排序键值对即可。
>
> 哈希表统计频次，按次数降序排序，再把字符重复 $v$ 次拼接。
>
> 排序对象是不同字符而不是整个串，复杂度随字符集而非 $n\log n$ 的全串排序。

我们用哈希表 $\textit{cnt}$ 统计字符串 $s$ 中每个字符出现的次数，然后将 $\textit{cnt}$ 中的键值对按照出现次数降序排序，最后按照排序后的顺序拼接字符串即可。

时间复杂度 $O(n + k \log k)$，空间复杂度 $O(n + k)$。其中 $n$ 为字符串 $s$ 的长度，而 $k$ 为不同字符的个数。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> Characters must be rewritten in decreasing frequency; ties may break arbitrarily. A bucket per count needs a bound on the count; the alphabet is small, so sorting the key–value pairs is enough.
>
> Count with a hash map, sort by frequency descending, and repeat each character $v$ times.
>
> We sort distinct characters, not the whole string, so the log factor follows the alphabet size.

We use a hash table $\textit{cnt}$ to count the occurrences of each character in the string $s$. Then, we sort the key-value pairs in $\textit{cnt}$ in descending order by the number of occurrences. Finally, we concatenate the characters according to the sorted order.

The time complexity is $O(n + k \log k)$, and the space complexity is $O(n + k)$, where $n$ is the length of the string $s$, and $k$ is the number of distinct characters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["用哈希表 count 统计每个字符出现频次"]
    A --> B["提取全部 (字符, 频次) 键值对"]
    B --> C["按频次从高到低降序排序"]
    C --> D["依次将每个字符重复 freq 次拼接成新串"]
    D --> Z(["返回重排后的字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[451 Sort Characters By Frequency.js](./451%20Sort%20Characters%20By%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-characters-by-frequency/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function (s) {
  const count = new Map();
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1]).map(([ch, freq]) => ch.repeat(freq)).join('');
};
```

### Go

> 源码：[451 Sort Characters By Frequency.go](./451%20Sort%20Characters%20By%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/sort-characters-by-frequency/description/

func frequencySort(s string) string {
	cnt := map[byte]int{}
	for i := range s {
		cnt[s[i]]++
	}
	cs := make([]byte, 0, len(s))
	for c := range cnt {
		cs = append(cs, c)
	}
	sort.Slice(cs, func(i, j int) bool { return cnt[cs[i]] > cnt[cs[j]] })
	ans := make([]byte, 0, len(s))
	for _, c := range cs {
		ans = append(ans, bytes.Repeat([]byte{c}, cnt[c])...)
	}
	return string(ans)
}
```

### Rust

> 源码：[451 Sort Characters By Frequency.rs](./451%20Sort%20Characters%20By%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-characters-by-frequency/description/

use std::collections::HashMap;
impl Solution {
    pub fn frequency_sort(s: String) -> String {
        let mut cnt = HashMap::new();
        for c in s.chars() {
            cnt.insert(c, cnt.get(&c).unwrap_or(&0) + 1);
        }
        let mut cs = cnt.into_iter().collect::<Vec<(char, i32)>>();
        cs.sort_unstable_by(|(_, a), (_, b)| b.cmp(&a));
        cs.into_iter()
            .map(|(c, v)| vec![c; v as usize].into_iter().collect::<String>())
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #451](https://leetcode.cn/problems/sort-characters-by-frequency/description/) · [LeetCode #451](https://leetcode.com/problems/sort-characters-by-frequency/description/)。
