# [791. 自定义字符串排序 (Custom Sort String)](https://leetcode.cn/problems/custom-sort-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/custom-sort-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/custom-sort-string/description/) | 源码：[JavaScript](./791%20Custom%20Sort%20String.js) · [Go](./791%20Custom%20Sort%20String.go) · [Rust](./791%20Custom%20Sort%20String.rs)

## 题目描述

<p>给定两个字符串 <code>order</code> 和 <code>s</code> 。<code>order</code> 的所有字母都是 <strong>唯一</strong> 的，并且预先按照一些自定义的顺序排序。</p>

<p>对 <code>s</code> 的字符进行置换，使其与排序的&nbsp;<code>order</code>&nbsp;相匹配。更具体地说，如果在&nbsp;<code>order</code>&nbsp;中的字符 <code>x</code> 出现字符 <code>y</code> 之前，那么在排列后的字符串中， <code>x</code>&nbsp;也应该出现在 <code>y</code> 之前。</p>

<p>返回 <em>满足这个性质的 <code>s</code> 的任意一种排列&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io"> order = "cba", s = "abcd" </span></p>

<p><strong>输出：</strong> <span class="example-io"> "cbad" </span></p>

<p><strong>解释：</strong> <code>"a"</code>，<code>"b"</code>，<code>"c"</code>&nbsp;在&nbsp;<code>order</code>&nbsp;中出现，所以&nbsp;<code>"a"</code>，<code>"b"</code>，<code>"c"</code>&nbsp;的顺序应该是&nbsp;<code>"c"</code>，<code>"b"</code>，和&nbsp;<code>"a"</code>。</p>

<p>由于&nbsp;<code>"d"</code>&nbsp;没有在&nbsp;<code>order</code>&nbsp;中出现，它可以在返回字符串的任意位置。<code>"dcba"</code>，<code>"cdba"</code>，<code>"cbda"</code>&nbsp;也是合法的输出。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io"> order = "bcafg", s = "abcd" </span></p>

<p><strong>输出：</strong> <span class="example-io"> "bcad" </span></p>

<p><strong>解释：</strong><code>order</code><strong>&nbsp;</strong>中的字符 <code>"b"</code>、<code>"c"</code> 和 <code>"a"</code> 决定了 <code>s</code> 中字符的顺序。<code>s</code> 中的字符 <code>"d"</code>&nbsp;没有出现在&nbsp;<code>order</code> 中，因此其位置是可变的。</p>

<p>按照&nbsp;<code>order</code>&nbsp;中的出现顺序，<code>"b"</code>、<code>"c"</code> 和 <code>"a"</code> 应该按 <code>"b"</code>、<code>"c"</code>、<code>"a"</code> 的顺序排列。<code>"d"</code> 可以放在任何位置，因为它不受顺序限制。输出 <code>"bcad"</code> 正确遵循了这一规则。其他排列如 <code>"dbca"</code> 或 <code>"bcda"</code> 也是合法的，只要 <code>"b"</code>、<code>"c"</code>、<code>"a"</code> 的顺序保持不变。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= order.length &lt;= 26</code></li>
	<li><code>1 &lt;= s.length &lt;= 200</code></li>
	<li><code>order</code>&nbsp;和&nbsp;<code>s</code>&nbsp;由小写英文字母组成</li>
	<li><code>order</code>&nbsp;中的所有字符都 <strong>不同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> $s$ 要按 $\textit{order}$ 中的相对顺序重排，未出现的字符顺序任意。直接按 $\textit{order}$ 下标当键排序即可。
>
> 不在 $\textit{order}$ 中的键取 $0$，会聚在前面，仍满足「相对顺序」的要求。

一种比较直接的思路是，用哈希表或数组 $d$ 记录字符串 $\textit{order}$ 中每个字符的位置，然后对字符串 $s$ 中每个字符按照其在 $d$ 中的位置进行排序。如果某个字符不在 $d$ 中，我们可以将其位置置为 $0$。

时间复杂度 $O(m + n \log n)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{order}$ 和 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Reorder $s$ by the relative order in $\textit{order}$. Sorting by the index in $\textit{order}$ does that.
>
> Missing letters get key $0$ and gather at the front, which is allowed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 order 与 s"]) --> A["初始化字符权重数组 d 为 order.length"]
    A --> B["遍历 order 记录每个字符次序 d[c] = i"]
    B --> C["将字符串 s 拆为字符按 d[c] 升序排序"]
    C --> Z(["拼接字符数组并返回结果串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[791 Custom Sort String.js](./791%20Custom%20Sort%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/custom-sort-string/description/
 */

/**
 * @param {string} order
 * @param {string} s
 * @return {string}
 */
function customSortString(order, s) {
    const toIndex = (c)=>c.charCodeAt(0) - 'a'.charCodeAt(0);
    const n = order.length;
    const d = new Array(26).fill(n);
    for(let i = 0; i < n; i++){
        d[toIndex(order[i])] = i;
    }
    return [
        ...s
    ].sort((a, b)=>d[toIndex(a)] - d[toIndex(b)]).join('');
}
```

### Go

> 源码：[791 Custom Sort String.go](./791%20Custom%20Sort%20String.go)

```go
// @desc see:https://leetcode.com/problems/custom-sort-string/description/

func customSortString(order string, s string) string {
	d := [26]int{}
	for i := range order {
		d[order[i]-'a'] = i
	}
	cs := []byte(s)
	sort.Slice(cs, func(i, j int) bool { return d[cs[i]-'a'] < d[cs[j]-'a'] })
	return string(cs)
}
```

### Rust

> 源码：[791 Custom Sort String.rs](./791%20Custom%20Sort%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/custom-sort-string/description/

impl Solution {
    pub fn custom_sort_string(order: String, s: String) -> String {
        let n = order.len();
        let mut d = [n; 26];
        for (i, c) in order.as_bytes().iter().enumerate() {
            d[(c - b'a') as usize] = i;
        }
        let mut ans = s.chars().collect::<Vec<_>>();
        ans.sort_by(|&a, &b| {
            d[((a as u8) - ('a' as u8)) as usize].cmp(&d[((b as u8) - ('a' as u8)) as usize])
        });
        ans.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #791](https://leetcode.cn/problems/custom-sort-string/description/) · [LeetCode #791](https://leetcode.com/problems/custom-sort-string/description/)。
