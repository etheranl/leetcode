# [3481. 应用替换 (Apply Substitutions) 🔒](https://leetcode.cn/problems/apply-substitutions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-substitutions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-substitutions/description/) | 源码：[JavaScript](./3481%20Apply%20Substitutions.js) · [Go](./3481%20Apply%20Substitutions.go) · [Rust](./3481%20Apply%20Substitutions.rs)

## 题目描述

<p data-end="384" data-start="34">给定一个&nbsp;<code>replacements</code>&nbsp;映射和一个可能包含格式为 <code>%var%</code> <strong>占位符&nbsp;</strong>的字符串&nbsp;<code>text</code>，其中每个&nbsp;<code>var</code>&nbsp;对应&nbsp;<code>replacements</code>&nbsp;中的一个键。每个替换值本身可能包含 <strong>一个或多个</strong> 此类<strong>占位符</strong>。每个 <strong>占位符</strong> 都被与其相应的替换键对应的值替换。</p>

<p data-end="353" data-start="34">返回完全替换后 <strong>不</strong> 含任何 <strong>占位符</strong> 的&nbsp;<code>text</code>&nbsp;字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>replacements = [["A","abc"],["B","def"]], text = "%A%_%B%"</span></p>

<p><strong>输出：</strong><span class="example-io">"abc_def"</span></p>

<p><strong>解释：</strong></p>

<ul data-end="238" data-start="71">
	<li data-end="138" data-start="71">映射将&nbsp;<code data-end="101" data-start="96">"A"</code> 与&nbsp;<code data-end="114" data-start="107">"abc"</code>&nbsp;关联，并将&nbsp;<code data-end="124" data-start="119">"B"</code> 与&nbsp;<code data-end="137" data-start="130">"def"</code>&nbsp;关联。</li>
	<li data-end="203" data-start="139">用&nbsp;<code data-end="167" data-start="160">"abc"</code>&nbsp;替换文本中的&nbsp;<code data-end="154" data-start="149">%A%</code>，并用&nbsp;<code data-end="190" data-start="183">"def"</code>&nbsp;替换文本中的&nbsp;<code data-end="177" data-start="172">%B%</code>。</li>
	<li data-end="238" data-start="204">最终文本变为&nbsp;<code data-end="237" data-start="226">"abc_def"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>replacements = [["A","bce"],["B","ace"],["C","abc%B%"]], text = "%A%_%B%_%C%"</span></p>

<p><span class="example-io"><b>输出：</b>"bce_ace_abcace"</span></p>

<p><strong>解释：</strong></p>

<ul data-end="541" data-is-last-node="" data-is-only-node="" data-start="255">
	<li data-end="346" data-start="255">映射将&nbsp;<code data-end="285" data-start="280">"A"</code> 与&nbsp;<code data-end="298" data-start="291">"bce"</code>&nbsp;关联，<code data-end="305" data-start="300">"B"</code> 与&nbsp;<code data-end="318" data-start="311">"ace"</code>&nbsp;关联，以及&nbsp;<code data-end="329" data-start="324">"C"</code> 与&nbsp;<code data-end="345" data-start="335">"abc%B%"</code>&nbsp;关联。</li>
	<li data-end="411" data-start="347">用&nbsp;<code data-end="375" data-start="368">"bce"</code>&nbsp;替换文本中的&nbsp;<code data-end="362" data-start="357">%A%</code>，并用&nbsp;<code data-end="398" data-start="391">"ace"</code>&nbsp;替换文本中的&nbsp;<code data-end="385" data-start="380">%B%</code>。</li>
	<li data-end="496" data-start="412">接着，对于&nbsp;<code data-end="429" data-start="424">%C%</code>，用&nbsp;<code data-end="474" data-start="467">"ace"</code> 替换&nbsp;<code data-end="461" data-start="451">"abc%B%"</code>&nbsp;中的&nbsp;<code data-end="447" data-start="442">%B%</code>&nbsp;来得到&nbsp;<code data-end="495" data-start="485">"abcace"</code>。</li>
	<li data-end="541" data-is-last-node="" data-start="497">最终文本变为&nbsp;<code data-end="540" data-start="522">"bce_ace_abcace"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="1432" data-start="1398"><code>1 &lt;= replacements.length &lt;= 10</code></li>
	<li data-end="1683" data-start="1433"><code data-end="1465" data-start="1451">replacements</code>&nbsp;中的每个元素是一个双值列表&nbsp;<code data-end="1502" data-start="1488">[key, value]</code>，其中：
	<ul data-end="1683" data-start="1513">
		<li data-end="1558" data-start="1513"><code data-end="1520" data-start="1515">key</code>&nbsp;是一个大写英语字母。</li>
		<li data-end="1683" data-start="1561"><code data-end="1570" data-start="1563">value</code>&nbsp;是一个最多有 8 个字符，可能包含 0 个或更多格式为&nbsp;<code data-end="1682" data-start="1673">%&lt;key&gt;%</code> 的占位符的非空字符串。</li>
	</ul>
	</li>
	<li data-end="726" data-start="688">所有的替换键互不相同。</li>
	<li data-end="1875" data-start="1723"><code>text</code>&nbsp;字符串是通过从替换映射中随机串联所有 key 占位符（格式为 <code>%&lt;key&gt;%</code>）而形成的，以虚线分隔。</li>
	<li data-end="1942" data-start="1876"><code>text.length == 4 * replacements.length - 1</code></li>
	<li data-end="2052" data-start="1943"><code>text</code>&nbsp;或任何替换值中的每个占位符对应&nbsp;<code>replacements</code> 映射中的一个键。</li>
	<li data-end="2265" data-start="2205">替换键之间没有循环依赖。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 递归

> **思考**
>
> 占位符 $\%\textit{key}\%$ 要换成映射值，而值里还可以再套占位符。替换键无环且至多 $10$ 个，递归展开即可。
>
> 若只做一层替换，嵌套占位符会留下百分号。先建哈希表，再对当前串找一对 $\%$。
>
> $\textit{dfs}$ 取出中间的键，先完全展开 $d[\textit{key}]$，再拼回左右两侧并继续处理右段。题面保证每个占位符都有定义。

我们用一个哈希表 $d$ 来存储替换的映射关系，然后定义一个函数 $\textit{dfs}$ 来递归地替换字符串中的占位符。

函数 $\textit{dfs}$ 的执行逻辑如下：

1. 在字符串 $s$ 中查找第一个占位符的起始位置 $i$，如果找不到，则返回 $s$；
2. 在字符串 $s$ 中查找第一个占位符的结束位置 $j$，如果找不到，则返回 $s$；
3. 截取占位符的键值 $\textit{key}$，然后递归地替换占位符的值 $d[\textit{key}]$；
4. 返回替换后的字符串。

在主函数中，我们调用 $\textit{dfs}$ 函数，传入文本字符串 $\textit{text}$，并返回结果。

时间复杂度 $O(m + n \times L)$，空间复杂度 $O(m + n \times L)$。其中 $m$ 为替换映射的长度，而 $n$ 和 $L$ 分别为文本字符串的长度和占位符的平均长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Recursion

> **Thinking**
>
> Placeholders $\%\textit{key}\%$ expand to mapped values that may themselves contain placeholders. There is no cycle and at most $10$ keys, so recursion is enough.
>
> A single-level replace would leave nested percent signs. We build a hash map, then find the next pair of $\%$.
>
> $\textit{dfs}$ fully expands $d[\textit{key}]$ first, concatenates the left side, and continues on the right. Every placeholder is defined.

We use a hash table $d$ to store the substitution mapping, and then define a function $\textit{dfs}$ to recursively replace the placeholders in the string.

The execution logic of the function $\textit{dfs}$ is as follows:

1. Find the starting position $i$ of the first placeholder in the string $s$. If not found, return $s$;
2. Find the ending position $j$ of the first placeholder in the string $s$. If not found, return $s$;
3. Extract the key of the placeholder, and then recursively replace the value of the placeholder $d[\textit{key}]$;
4. Return the replaced string.

In the main function, we call the $\textit{dfs}$ function, pass in the text string $\textit{text}$, and return the result.

The time complexity is $O(m + n \times L)$, and the space complexity is $O(m + n \times L)$, where $m$ is the length of the substitution mapping, and $n$ and $L$ are the length of the text string and the average length of the placeholders, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 replacements 与 text"]) --> A["将映射关系存入哈希表 d"]
    A --> B["定义 dfs(s) 查找串内成对百分号包围的键 key"]
    B --> C{"找到占位符?"}
    C -->|"否"| D(["返回当前完整展开字符串"])
    C -->|"是"| E["递归调用 dfs(d[key]) 展开内部嵌套占位符"]
    E --> F["替换当前键并递归处理右段继续展开"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3481 Apply Substitutions.js](./3481%20Apply%20Substitutions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-substitutions/description/
 */

function applySubstitutions(replacements, text) {
    const d = {};
    for (const [key, value] of replacements){
        d[key] = value;
    }
    const dfs = (s)=>{
        const i = s.indexOf('%');
        if (i === -1) {
            return s;
        }
        const j = s.indexOf('%', i + 1);
        if (j === -1) {
            return s;
        }
        const key = s.slice(i + 1, j);
        const replacement = dfs(d[key] ?? '');
        return s.slice(0, i) + replacement + dfs(s.slice(j + 1));
    };
    return dfs(text);
}
```

### Go

> 源码：[3481 Apply Substitutions.go](./3481%20Apply%20Substitutions.go)

```go
// @desc see:https://leetcode.com/problems/apply-substitutions/description/

func applySubstitutions(replacements [][]string, text string) string {
	d := make(map[string]string)
	for _, e := range replacements {
		d[e[0]] = e[1]
	}
	var dfs func(string) string
	dfs = func(s string) string {
		i := strings.Index(s, "%")
		if i == -1 {
			return s
		}
		j := strings.Index(s[i+1:], "%")
		if j == -1 {
			return s
		}
		j += i + 1
		key := s[i+1 : j]
		replacement := dfs(d[key])
		return s[:i] + replacement + dfs(s[j+1:])
	}

	return dfs(text)
}
```

### Rust

> 源码：[3481 Apply Substitutions.rs](./3481%20Apply%20Substitutions.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-substitutions/description/

use std::collections::HashMap;

impl Solution {
    pub fn apply_substitutions(replacements: Vec<Vec<String>>, text: String) -> String {
        let d: HashMap<&str, &str> = replacements
            .iter()
            .map(|e| (e[0].as_str(), e[1].as_str()))
            .collect();

        fn dfs(s: &str, d: &HashMap<&str, &str>) -> String {
            if let Some(i) = s.find('%')
                && let Some(j_rel) = s[i + 1..].find('%')
            {
                let j = i + 1 + j_rel;
                let key = &s[i + 1..j];
                let replacement = d.get(key).map(|&v| dfs(v, d)).unwrap_or_default();
                let mut res = String::with_capacity(s.len());
                res.push_str(&s[..i]);
                res.push_str(&replacement);
                res.push_str(&dfs(&s[j + 1..], d));
                return res;
            }
            s.to_string()
        }

        dfs(&text, &d)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3481](https://leetcode.cn/problems/apply-substitutions/description/) · [LeetCode #3481](https://leetcode.com/problems/apply-substitutions/description/)。
