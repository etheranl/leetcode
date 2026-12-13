# [616. 给字符串添加加粗标签 (Add Bold Tag in String) 🔒](https://leetcode.cn/problems/add-bold-tag-in-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`、`字符串匹配`、`AC 自动机`
>
> [力扣中文题面](https://leetcode.cn/problems/add-bold-tag-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-bold-tag-in-string/description/) | 源码：[JavaScript](./616%20Add%20Bold%20Tag%20in%20String.js) · [Go](./616%20Add%20Bold%20Tag%20in%20String.go) · [Rust](./616%20Add%20Bold%20Tag%20in%20String.rs)

## 题目描述

<p>给定字符串 <code>s</code> 和字符串数组 <code>words</code>。</p>

<p>对于 <code>s</code> 内部的子字符串，若其存在于 <code>words</code> 数组中， 则通过添加闭合的粗体标签<meta charset="UTF-8" />&nbsp;<code>&lt;b&gt;</code>&nbsp;和&nbsp;<code>&lt;/b&gt;</code>&nbsp;进行加粗标记。</p>

<ul>
	<li>如果两个这样的子字符串重叠，你应该仅使用一对闭合的粗体标签将它们包围起来。</li>
	<li>如果被粗体标签包围的两个子字符串是连续的，你应该将它们合并。</li>
</ul>

<p>返回添加加粗标签后的字符串 <code>s</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> s = "abcxyz123", words = ["abc","123"]
<strong>输出：</strong>"&lt;b&gt;abc&lt;/b&gt;xyz&lt;b&gt;123&lt;/b&gt;"
<strong>解释：</strong>两个单词字符串是 s 的子字符串，如下所示: "abcxyz123"。
我们在每个子字符串之前添加&lt;b&gt;，在每个子字符串之后添加&lt;/b&gt;。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aaabbb", words = ["aa","b"]
<strong>输出：</strong>"&lt;b&gt;aaabbb&lt;/b&gt;"
<strong>解释：</strong>
"aa"作为子字符串出现了两次: "<u>aa</u>abbb" 和 "a<u>aa</u>bbb"。
"b"作为子字符串出现了三次: "aaa<u>b</u>bb"、"aaab<u>b</u>b" 和 "aaabb<u>b</u>"。
我们在每个子字符串之前添加&lt;b&gt;，在每个子字符串之后添加&lt;/b&gt;: "&lt;b&gt;a&lt;b&gt;a&lt;/b&gt;a&lt;/b&gt;&lt;b&gt;b&lt;/b&gt;&lt;b&gt;b&lt;/b&gt;&lt;b&gt;b&lt;/b&gt;"。
由于前两个&lt;b&gt;重叠，把它们合并得到: "&lt;b&gt;aaa&lt;/b&gt;&lt;b&gt;b&lt;/b&gt;&lt;b&gt;b&lt;/b&gt;&lt;b&gt;b&lt;/b&gt;"。
由于现在这四个&lt;b&gt;是连续的，把它们合并得到: "&lt;b&gt;aaabbb&lt;/b&gt;"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>0 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 1000</code></li>
	<li><code>s</code> 和 <code>words[i]</code> 由英文字母和数字组成</li>
	<li><code>words</code> 中的所有值 <strong>互不相同</strong></li>
</ul>

<p>&nbsp;</p>

<p><strong>注：</strong>此题与「758 - 字符串中的加粗单词」相同 - <a href="https://leetcode.cn/problems/bold-words-in-string">https://leetcode.cn/problems/bold-words-in-string</a></p>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：前缀树 + 区间合并

> **思考**
>
> 单词集合要在 $s$ 中标出所有出现区间并加粗，区间可能重叠。对每个词做朴素匹配是 $O(|s|\sum|w|)$，且合并区间还要另写一遍。
>
> 把单词插入字典树，从每个起点沿树走可一次扫出该起点的全部结束位置。得到区间后按左端合并，再与原文拼接 `<b>`。

相似题目：

- [1065. 字符串的索引对](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1065.Index%20Pairs%20of%20a%20String/README.md)
- [758. 字符串中的加粗单词](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0758.Bold%20Words%20in%20String/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every occurrence of a word in $s$ must be wrapped, and intervals may overlap. Naive matching per word repeats work and still needs a merge pass.
>
> Insert words into a trie and walk from every start index to collect end positions. Merge overlapping intervals, then splice `<b>` around them.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与词表 words"]) --> A["在 s 中搜索每个词收集所有加粗区间 [start, end]"]
    A --> B["将区间按左端点升序排序"]
    B --> C["合并重叠或相邻的区间"]
    C --> D["按合并后区间在首尾拼接加粗标签与原串切片"]
    D --> Z(["返回添加标签后的字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[616 Add Bold Tag in String.js](./616%20Add%20Bold%20Tag%20in%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-bold-tag-in-string/description/
 */

/**
 * @param {string} s
 * @param {string[]} words
 * @return {string}
 */
var addBoldTag = function(s, words) {
  const boldIntervals = [];

  for (const word of words) {
    let start = s.indexOf(word);
    while (start !== -1) {
      boldIntervals.push([start, start + word.length]);
      start = s.indexOf(word, start + 1);
    }
  }

  if (!boldIntervals.length) return s;

  boldIntervals.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const mergedIntervals = [];
  let [currentStart, currentEnd] = boldIntervals[0];

  for (let i = 1; i < boldIntervals.length; i++) {
    const [nextStart, nextEnd] = boldIntervals[i];
    if (nextStart <= currentEnd) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      mergedIntervals.push([currentStart, currentEnd]);
      [currentStart, currentEnd] = [nextStart, nextEnd];
    }
  }
  mergedIntervals.push([currentStart, currentEnd]);

  let result = '';
  let lastEnd = 0;
  for (const [start, end] of mergedIntervals) {
    result += s.slice(lastEnd, start) + '<b>' + s.slice(start, end) + '</b>';
    lastEnd = end;
  }

  result += s.slice(lastEnd);

  return result;
};
```

### Go

> 源码：[616 Add Bold Tag in String.go](./616%20Add%20Bold%20Tag%20in%20String.go)

```go
// @desc see:https://leetcode.com/problems/add-bold-tag-in-string/description/

type Trie struct {
	children [128]*Trie
	isEnd    bool
}

func newTrie() *Trie {
	return &Trie{}
}

func (this *Trie) insert(word string) {
	node := this
	for _, c := range word {
		if node.children[c] == nil {
			node.children[c] = newTrie()
		}
		node = node.children[c]
	}
	node.isEnd = true
}

func addBoldTag(s string, words []string) string {
	trie := newTrie()
	for _, w := range words {
		trie.insert(w)
	}
	n := len(s)
	var pairs [][]int
	for i := range s {
		node := trie
		for j := i; j < n; j++ {
			if node.children[s[j]] == nil {
				break
			}
			node = node.children[s[j]]
			if node.isEnd {
				pairs = append(pairs, []int{i, j})
			}
		}
	}
	if len(pairs) == 0 {
		return s
	}
	var t [][]int
	st, ed := pairs[0][0], pairs[0][1]
	for i := 1; i < len(pairs); i++ {
		a, b := pairs[i][0], pairs[i][1]
		if ed+1 < a {
			t = append(t, []int{st, ed})
			st, ed = a, b
		} else {
			ed = max(ed, b)
		}
	}
	t = append(t, []int{st, ed})
	var ans strings.Builder
	i, j := 0, 0
	for i < n {
		if j == len(t) {
			ans.WriteString(s[i:])
			break
		}
		st, ed = t[j][0], t[j][1]
		if i < st {
			ans.WriteString(s[i:st])
		}
		ans.WriteString("<b>")
		ans.WriteString(s[st : ed+1])
		ans.WriteString("</b>")
		i = ed + 1
		j++
	}
	return ans.String()
}
```

### Rust

> 源码：[616 Add Bold Tag in String.rs](./616%20Add%20Bold%20Tag%20in%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/add-bold-tag-in-string/description/

impl Solution {
    pub fn add_bold_tag(s: String, dict: Vec<String>) -> String {
        let n = s.len();
        let mut tag: Vec<bool> = vec![false; n];
        for p in dict {
            let mut start = 0;
            let m = p.len();
            while let Some(offset) = s[start..].find(&p) {
                for i in 0..m {
                    tag[start + offset + i] = true;
                }
                start += offset + 1;
            }
        }
        let s: Vec<char> = s.chars().collect();
        let mut res = "".to_string();
        let mut in_tag = false;
        for i in 0..n {
            if in_tag != tag[i] {
                res += if in_tag { "</b>" } else { "<b>" };
                in_tag = !in_tag;
            }
            res.push(s[i]);
        }
        if in_tag {
            res += "</b>";
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #616](https://leetcode.cn/problems/add-bold-tag-in-string/description/) · [LeetCode #616](https://leetcode.com/problems/add-bold-tag-in-string/description/)。
