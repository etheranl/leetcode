# [527. 单词缩写 (Word Abbreviation) 🔒](https://leetcode.cn/problems/word-abbreviation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`字典树`、`数组`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/word-abbreviation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-abbreviation/description/) | 源码：[JavaScript](./527%20Word%20Abbreviation.js) · [Go](./527%20Word%20Abbreviation.go) · [Rust](./527%20Word%20Abbreviation.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code> ，该数组由 <strong>互不相同</strong> 的若干字符串组成，请你找出并返回每个单词的 <strong>最小缩写</strong> 。</p>

<p>生成缩写的规则如下<strong>：</strong></p>

<ol>
	<li>初始缩写由起始字母+省略字母的数量+结尾字母组成。</li>
	<li>若存在冲突，亦即多于一个单词有同样的缩写，则使用更长的前缀代替首字母，直到从单词到缩写的映射唯一。换而言之，最终的缩写必须只能映射到一个单词。</li>
	<li>若缩写并不比原单词更短，则保留原样。</li>
</ol>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> words = ["like", "god", "internal", "me", "internet", "interval", "intension", "face", "intrusion"]
<strong>输出:</strong> ["l2e","god","internal","me","i6t","interval","inte4n","f2e","intr4n"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["aa","aaa"]
<strong>输出：</strong>["aa","aaa"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 400</code></li>
	<li><code>2 &lt;= words[i].length &lt;= 400</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
	<li><code>words</code> 中的所有字符串 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：分组字典树

> **思考**
>
> 缩写形如「首字母 + 中间长度 + 尾字母」，冲突时要加长前缀直到唯一。对每对单词比较前缀在 $n \le 400$ 时尚可，但要反复求最长公共前缀。
>
> 只有长度与尾字母都相同的单词才会缩写冲突，故按 $(|w|, w[-1])$ 分组。组内插入字典树并在节点上计数；查询时走到计数为 $1$ 的深度就是可区分前缀长度。短于「缩写所能节省」时退回原词。

我们注意到，如果两个单词的缩写相同，那么它们的首尾字母一定相同，并且它们的长度一定相同。因此，我们可以将所有的单词按照长度以及末尾字母进行分组，对于每组单词，我们使用字典树存储这组单词的信息。

字典树的每个节点结构如下：

- `children`：长度为 $26$ 的数组，表示该节点的所有子节点。
- `cnt`：表示经过该节点的单词数量。

对于每个单词，我们将其插入到字典树中，同时记录每个节点的 `cnt` 值。

在查询时，我们从根节点开始，对于当前的字母，如果其对应的子节点的 `cnt` 值为 $1$，那么我们就找到了唯一的缩写，我们返回当前前缀的长度即可。否则，我们继续向下遍历。遍历结束后，如果我们没有找到唯一的缩写，那么我们返回原单词的长度。在得到所有单词的前缀长度后，我们判断单词的缩写是否比原单词更短，如果是，那么我们将其加入答案中，否则我们将原单词加入答案中。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为所有单词的长度和。

## Solution Explanation (English)

### Solution 1: Grouped Trie

> **Thinking**
>
> An abbreviation is first letter + middle count + last letter; collisions need a longer prefix. Pairwise LCP is possible for $n \le 400$ but repeats the same prefix work.
>
> Only words that share length and last letter can collide, so group by $(|w|, w[-1])$. Insert each group into a trie that stores visit counts; the first unique node is the distinguishing prefix. Fall back to the original word when the abbreviation is not shorter.

We notice that if two words have the same abbreviation, their first and last letters must be the same, and their lengths must be the same. Therefore, we can group all words by length and last letter, and use a trie to store the information of each group of words.

The structure of each node in the trie is as follows:

- `children`: An array of length $26$, representing all child nodes of this node.
- `cnt`: The number of words passing through this node.

For each word, we insert it into the trie and record the `cnt` value of each node.

When querying, we start from the root node. For the current letter, if the `cnt` value of its corresponding child node is $1$, then we have found the unique abbreviation, and we return the length of the current prefix. Otherwise, we continue to traverse downwards. After the traversal, if we have not found a unique abbreviation, then we return the length of the original word. After getting the prefix lengths of all words, we check whether the abbreviation of the word is shorter than the original word. If it is, then we add it to the answer, otherwise we add the original word to the answer.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the sum of the lengths of all words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["按 (单词长度, 末字母) 分组构建各自字典树 Trie"]
    A --> B["将组内单词插入 Trie 并在沿途节点累加频次 cnt"]
    B --> C["在 Trie 中查询每个单词, 找到首个 cnt == 1 的前缀深度 p"]
    C --> D{"缩写后长度是否严格小于原词长度?"}
    D -->|"是"| E["生成缩写 前缀[0..p) + 省略长度 + 尾字母"]
    D -->|"否"| F["保留原单词"]
    E --> Z(["返回最终缩写数组"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[527 Word Abbreviation.js](./527%20Word%20Abbreviation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-abbreviation/description/
 */

class Trie {
    children = Array(26);
    cnt = 0;
    insert(w) {
        let node = this;
        for (const c of w){
            const idx = c.charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node.children[idx]) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
            node.cnt++;
        }
    }
    search(w) {
        let node = this;
        let ans = 0;
        for (const c of w){
            ans++;
            const idx = c.charCodeAt(0) - 'a'.charCodeAt(0);
            node = node.children[idx];
            if (node.cnt === 1) {
                return ans;
            }
        }
        return w.length;
    }
}
function wordsAbbreviation(words) {
    const tries = new Map();
    for (const w of words){
        const key = `${w.length}-${w.charCodeAt(w.length - 1) - 'a'.charCodeAt(0)}`;
        if (!tries.get(key)) {
            tries.set(key, new Trie());
        }
        tries.get(key).insert(w);
    }
    const ans = [];
    for (const w of words){
        const m = w.length;
        const key = `${m}-${w.charCodeAt(m - 1) - 'a'.charCodeAt(0)}`;
        const cnt = tries.get(key).search(w);
        ans.push(cnt + 2 >= m ? w : w.substring(0, cnt) + (m - cnt - 1) + w.substring(m - 1));
    }
    return ans;
}
```

### Go

> 源码：[527 Word Abbreviation.go](./527%20Word%20Abbreviation.go)

```go
// @desc see:https://leetcode.com/problems/word-abbreviation/description/

type Trie struct {
	children [26]*Trie
	cnt      int
}

func (t *Trie) insert(w string) {
	node := t
	for _, c := range w {
		idx := c - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &Trie{}
		}
		node = node.children[idx]
		node.cnt++
	}
}

func (t *Trie) search(w string) int {
	node := t
	ans := 0
	for _, c := range w {
		ans++
		idx := c - 'a'
		node = node.children[idx]
		if node.cnt == 1 {
			return ans
		}
	}
	return len(w)
}

func wordsAbbreviation(words []string) (ans []string) {
	tries := make(map[[2]int]*Trie)
	for _, w := range words {
		key := [2]int{len(w), int(w[len(w)-1] - 'a')}
		_, exists := tries[key]
		if !exists {
			tries[key] = &Trie{}
		}
		tries[key].insert(w)
	}

	for _, w := range words {
		m := len(w)
		key := [2]int{m, int(w[m-1] - 'a')}
		cnt := tries[key].search(w)
		if cnt+2 >= m {
			ans = append(ans, w)
		} else {
			abbr := w[:cnt] + fmt.Sprintf("%d", m-cnt-1) + w[m-1:]
			ans = append(ans, abbr)
		}
	}
	return
}
```

### Rust

> 源码：[527 Word Abbreviation.rs](./527%20Word%20Abbreviation.rs)

```rust
// @desc see:https://leetcode.com/problems/word-abbreviation/description/

use std::collections::HashMap;

impl Solution {
    pub fn words_abbreviation(dict: Vec<String>) -> Vec<String> {
        let mut count: HashMap<(&str, &str, usize), usize> = HashMap::new();
        for s in &dict {
            let n = s.len();
            let suffix = &s[n - 1..];
            for i in 1..n {
                let prefix = &s[..i];
                let k = n - i - 1;
                *count.entry((prefix, suffix, k)).or_default() += 1;
            }
        }
        let mut res = vec![];
        for s in &dict {
            let n = s.len();
            let suffix = &s[n - 1..];
            for i in 1..n {
                let prefix = &s[..i];
                let k = n - i - 1;
                if let Some(1) = count.get(&(prefix, suffix, k)) {
                    if k <= 1 {
                        res.push(s.to_string());
                    } else {
                        res.push(format!("{}{}{}", prefix, k, suffix));
                    }
                    break;
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #527](https://leetcode.cn/problems/word-abbreviation/description/) · [LeetCode #527](https://leetcode.com/problems/word-abbreviation/description/)。
