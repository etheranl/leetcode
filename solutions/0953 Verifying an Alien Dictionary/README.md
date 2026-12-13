# [953. 验证外星语词典 (Verifying an Alien Dictionary)](https://leetcode.cn/problems/verifying-an-alien-dictionary/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/verifying-an-alien-dictionary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/verifying-an-alien-dictionary/description/) | 源码：[JavaScript](./953%20Verifying%20an%20Alien%20Dictionary.js) · [Go](./953%20Verifying%20an%20Alien%20Dictionary.go) · [Rust](./953%20Verifying%20an%20Alien%20Dictionary.rs)

## 题目描述

<p>某种外星语也使用英文小写字母，但可能顺序 <code>order</code> 不同。字母表的顺序（<code>order</code>）是一些小写字母的排列。</p>

<p>给定一组用外星语书写的单词 <code>words</code>，以及其字母表的顺序 <code>order</code>，只有当给定的单词在这种外星语中按字典序排列时，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["hello","leetcode"], order = "hlabcdefgijkmnopqrstuvwxyz"
<strong>输出：</strong>true
<strong>解释：</strong>在该语言的字母表中，'h' 位于 'l' 之前，所以单词序列是按字典序排列的。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["word","world","row"], order = "worldabcefghijkmnpqstuvxyz"
<strong>输出：</strong>false
<strong>解释：</strong>在该语言的字母表中，'d' 位于 'l' 之后，那么 words[0] > words[1]，因此单词序列不是按字典序排列的。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["apple","app"], order = "abcdefghijklmnopqrstuvwxyz"
<strong>输出：</strong>false
<strong>解释：</strong>当前三个字符 "app" 匹配时，第二个字符串相对短一些，然后根据词典编纂规则 "apple" > "app"，因为 'l' > '∅'，其中 '∅' 是空白字符，定义为比任何其他字符都小（<a href="https://baike.baidu.com/item/%E5%AD%97%E5%85%B8%E5%BA%8F" target="_blank">更多信息</a>）。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= words.length <= 100</code></li>
	<li><code>1 <= words[i].length <= 20</code></li>
	<li><code>order.length == 26</code></li>
	<li>在 <code>words[i]</code> 和 <code>order</code> 中的所有字符都是英文小写字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按外星字母序判断单词是否非降。逐对比较相邻词当然可以，按位扫描也能一次判定：第 $i$ 位的外星序必须非降，且较短词在该位视为更小。若某一列所有相邻位都严格上升，则后续列不必再看。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Check that the words are nondecreasing in an alien alphabet. Adjacent pairwise compares work; a column scan also decides it: position $i$ must be nondecreasing in alien order, treating a missing letter as smaller. If every adjacent pair already differs at this column, later columns can be ignored.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与字母序 order"]) --> A["构建字符到排名映射表 rank"]
    A --> B["遍历相邻单词对 s1=words[i-1], s2=words[i]"]
    B --> C["找到首个不同字符位置 k"]
    C --> D{"存在不同字符且 rank[s1] 大于 rank[s2]?"}
    D -->|"是"| F(["返回 false"])
    D -->|"否"| E{"全相同前缀且 s1 长于 s2?"}
    E -->|"是"| F
    E -->|"否"| Z(["全部相邻对合法返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[953 Verifying an Alien Dictionary.js](./953%20Verifying%20an%20Alien%20Dictionary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/verifying-an-alien-dictionary/description/
 */

/**
 * @param {string[]} words
 * @param {string} order
 * @return {boolean}
 */
function isAlienSorted(words, order) {
    const map = new Map();
    for (const c of order){
        map.set(c, map.size);
    }
    const n = words.length;
    for(let i = 1; i < n; i++){
        const s1 = words[i - 1];
        const s2 = words[i];
        const m = Math.min(s1.length, s2.length);
        let isEqual = false;
        for(let j = 0; j < m; j++){
            if (map.get(s1[j]) > map.get(s2[j])) {
                return false;
            }
            if (map.get(s1[j]) < map.get(s2[j])) {
                isEqual = true;
                break;
            }
        }
        if (!isEqual && s1.length > s2.length) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[953 Verifying an Alien Dictionary.go](./953%20Verifying%20an%20Alien%20Dictionary.go)

```go
// @desc see:https://leetcode.com/problems/verifying-an-alien-dictionary/description/

func isAlienSorted(words []string, order string) bool {
	m := make([]int, 26)
	for i, c := range order {
		m[c-'a'] = i
	}
	for i := 0; i < 20; i++ {
		prev := -1
		valid := true
		for _, x := range words {
			curr := -1
			if i < len(x) {
				curr = m[x[i]-'a']
			}
			if prev > curr {
				return false
			}
			if prev == curr {
				valid = false
			}
			prev = curr
		}
		if valid {
			break
		}
	}
	return true
}
```

### Rust

> 源码：[953 Verifying an Alien Dictionary.rs](./953%20Verifying%20an%20Alien%20Dictionary.rs)

```rust
// @desc see:https://leetcode.com/problems/verifying-an-alien-dictionary/description/

use std::collections::HashMap;
impl Solution {
    pub fn is_alien_sorted(words: Vec<String>, order: String) -> bool {
        let n = words.len();
        let mut map = HashMap::new();
        order.as_bytes().iter().enumerate().for_each(|(i, &v)| {
            map.insert(v, i);
        });
        for i in 1..n {
            let s1 = words[i - 1].as_bytes();
            let s2 = words[i].as_bytes();
            let mut is_equal = true;
            for i in 0..s1.len().min(s2.len()) {
                if map.get(&s1[i]) > map.get(&s2[i]) {
                    return false;
                }
                if map.get(&s1[i]) < map.get(&s2[i]) {
                    is_equal = false;
                    break;
                }
            }
            if is_equal && s1.len() > s2.len() {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #953](https://leetcode.cn/problems/verifying-an-alien-dictionary/description/) · [LeetCode #953](https://leetcode.com/problems/verifying-an-alien-dictionary/description/)。
