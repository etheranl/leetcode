# [820. 单词的压缩编码 (Short Encoding of Words)](https://leetcode.cn/problems/short-encoding-of-words/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/short-encoding-of-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/short-encoding-of-words/description/) | 源码：[JavaScript](./820%20Short%20Encoding%20of%20Words.js) · [Go](./820%20Short%20Encoding%20of%20Words.go) · [Rust](./820%20Short%20Encoding%20of%20Words.rs)

## 题目描述

<p>单词数组 <code>words</code> 的 <strong>有效编码</strong> 由任意助记字符串 <code>s</code> 和下标数组 <code>indices</code> 组成，且满足：</p>

<ul>
	<li><code>words.length == indices.length</code></li>
	<li>助记字符串 <code>s</code> 以 <code>'#'</code> 字符结尾</li>
	<li>对于每个下标 <code>indices[i]</code> ，<code>s</code> 的一个从 <code>indices[i]</code> 开始、到下一个 <code>'#'</code> 字符结束（但不包括 <code>'#'</code>）的 <strong>子字符串</strong> 恰好与 <code>words[i]</code> 相等</li>
</ul>

<p>给你一个单词数组 <code>words</code> ，返回成功对 <code>words</code> 进行编码的最小助记字符串 <code>s</code> 的长度 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["time", "me", "bell"]
<strong>输出：</strong>10
<strong>解释：</strong>一组有效编码为 s = <code>"time#bell#" 和 indices = [0, 2, 5</code>] 。
words[0] = "time" ，s 开始于 indices[0] = 0 到下一个 '#' 结束的子字符串，如加粗部分所示 "<strong>time</strong>#bell#"
words[1] = "me" ，s 开始于 indices[1] = 2 到下一个 '#' 结束的子字符串，如加粗部分所示 "ti<strong>me</strong>#bell#"
words[2] = "bell" ，s 开始于 indices[2] = 5 到下一个 '#' 结束的子字符串，如加粗部分所示 "time#<strong>bell</strong>#"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["t"]
<strong>输出：</strong>2
<strong>解释：</strong>一组有效编码为 s = "t#" 和 indices = [0] 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= words.length <= 2000</code></li>
	<li><code>1 <= words[i].length <= 7</code></li>
	<li><code>words[i]</code> 仅由小写字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 编码是若干单词加 `#` 的拼接，较短词若是较长词的后缀则可被其编码覆盖。直接对每对单词做后缀判断在规模上偏冗余。
>
> 把单词倒序插入 Trie，公共后缀会落在同一条路径上。只有叶子对应的单词需要单独编码，长度贡献为单词长加一；非叶子已被更长单词覆盖。

题目大意：充分利用重叠的后缀，使有效编码尽可能短。

判断当前单词是否是其他单词的后缀，若是，就不用写入助记字符串中，否则需要写入并且加上一个 # 后缀。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The encoding concatenates words with `#`. A shorter word that is a suffix of a longer one is already covered. Pairwise suffix checks waste work.
>
> Insert the reversed words into a trie so shared suffixes share a path. Only leaves need their own encoding (length plus one); internal nodes are covered by a longer word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["初始化倒序字典树 Trie 根节点"]
    A --> B["将每个单词逆序插入 Trie 树中"]
    B --> C["遍历 Trie 的所有叶子节点"]
    C --> D["累加各叶子节点对应单词长度 + 1 (#)"]
    D --> Z(["返回最短压缩编码长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[820 Short Encoding of Words.js](./820%20Short%20Encoding%20of%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/short-encoding-of-words/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
var minimumLengthEncoding = function(words) {
  const uniqueWords = [...new Set(words)];
  const wordSet = new Set(uniqueWords);

  for (const word of uniqueWords) {
    for (let i = 1; i < word.length; i++) {
      const suffix = word.slice(i);
      wordSet.delete(suffix);
    }
  }

  let result = 0;
  for (const word of wordSet) {
    result += word.length + 1;
  }

  return result;
};
```

### Go

> 源码：[820 Short Encoding of Words.go](./820%20Short%20Encoding%20of%20Words.go)

```go
// @desc see:https://leetcode.com/problems/short-encoding-of-words/description/

type trie struct {
	children [26]*trie
}

func minimumLengthEncoding(words []string) int {
	root := new(trie)
	for _, w := range words {
		cur := root
		for i := len(w) - 1; i >= 0; i-- {
			if cur.children[w[i]-'a'] == nil {
				cur.children[w[i]-'a'] = new(trie)
			}
			cur = cur.children[w[i]-'a']
		}
	}
	return dfs(root, 1)
}

func dfs(cur *trie, l int) int {
	isLeaf, ans := true, 0
	for i := 0; i < 26; i++ {
		if cur.children[i] != nil {
			isLeaf = false
			ans += dfs(cur.children[i], l+1)
		}
	}
	if isLeaf {
		ans += l
	}
	return ans
}
```

### Rust

> 源码：[820 Short Encoding of Words.rs](./820%20Short%20Encoding%20of%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/short-encoding-of-words/description/

use std::mem;

#[derive(Default)]
struct Node {
    children: [Option<Box<Self>>; 26],
    has_children: bool,
}

impl Solution {
    pub fn minimum_length_encoding(words: Vec<String>) -> i32 {
        let mut root = Node::default();
        let mut result = 1;

        for word in &words {
            let mut iter = word.bytes().rev();
            let mut node = &mut root;
            let mut i = 2;

            for c in &mut iter {
                let child_slot = &mut node.children[usize::from(c) - usize::from(b'a')];
                let old_has_children = mem::replace(&mut node.has_children, true);

                if let Some(child) = child_slot {
                    node = child;
                    i += 1;
                } else {
                    node = child_slot.get_or_insert_with(Box::default);
                    result += if old_has_children { i } else { 1 };

                    break;
                }
            }

            for c in iter {
                node.has_children = true;
                node = node.children[usize::from(c) - usize::from(b'a')].get_or_insert_with(Box::default);
                result += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #820](https://leetcode.cn/problems/short-encoding-of-words/description/) · [LeetCode #820](https://leetcode.com/problems/short-encoding-of-words/description/)。
