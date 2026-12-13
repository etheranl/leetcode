# [3799. 单词方块 II (Word Squares II)](https://leetcode.cn/problems/word-squares-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`回溯`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/word-squares-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-squares-ii/description/) | 源码：[JavaScript](./3799%20Word%20Squares%20II.js) · [Go](./3799%20Word%20Squares%20II.go) · [Rust](./3799%20Word%20Squares%20II.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>，包含一组&nbsp;<strong>互不相同</strong>&nbsp;且由小写英文字母组成的四字母字符串。</p>

<p><strong>单词方块&nbsp;</strong>由 4 个&nbsp;<strong>互不相同</strong> 的单词组成：<code>top</code>, <code>left</code>, <code>right</code> 和 <code>bottom</code>，它们按如下方式排列：</p>

<ul>
	<li><code>top</code> 形成<strong>&nbsp;顶部行</strong>&nbsp;。</li>
	<li><code>bottom</code> 形成&nbsp;<strong>底部行</strong>&nbsp;。</li>
	<li><code>left</code> 形成<strong>&nbsp;左侧列</strong>（从上到下）。</li>
	<li><code>right</code> 形成<strong>&nbsp;右侧列</strong>（从上到下）。</li>
</ul>

<p>它必须满足以下条件：</p>

<ul>
	<li><code>top[0] == left[0]</code>, <code>top[3] == right[0]</code></li>
	<li><code>bottom[0] == left[3]</code>, <code>bottom[3] == right[3]</code></li>
</ul>

<p>返回所有满足题目要求的&nbsp;<strong>不同 </strong>单词方块，按 4 元组 <code>(top, left, right, bottom)​​​​​​​</code> 的<strong>&nbsp;字典序升序&nbsp;</strong>排序。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">words = ["able","area","echo","also"]</span></p>

<p><strong>输出:</strong> <span class="example-io">[["able","area","echo","also"],["area","able","also","echo"]]</span></p>

<p><strong>解释:</strong></p>

<p>有且仅有两个符合题目要求的四字母单词方块：</p>

<ul>
	<li><code>"able"</code> (top), <code>"area"</code> (left), <code>"echo"</code> (right), <code>"also"</code> (bottom)
	<ul>
		<li><code>top[0] == left[0] == 'a'</code></li>
		<li><code>top[3] == right[0] == 'e'</code></li>
		<li><code>bottom[0] == left[3] == 'a'</code></li>
		<li><code>bottom[3] == right[3] == 'o'</code></li>
	</ul>
	</li>
	<li><code>"area"</code> (top), <code>"able"</code> (left), <code>"also"</code> (right), <code>"echo"</code> (bottom)
	<ul>
		<li>对角的所有约束均满足。</li>
	</ul>
	</li>
</ul>

<p>因此，答案为 <code>[["able","area","echo","also"],["area","able","also","echo"]]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">words = ["code","cafe","eden","edge"]</span></p>

<p><strong>输出:</strong> <span class="example-io">[]</span></p>

<p><strong>解释:</strong></p>

<p>没有任何四个单词的组合可以满足所有四个角的约束。因此，答案为空数组 <code>[]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= words.length &lt;= 15</code></li>
	<li><code>words[i].length == 4</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
	<li>所有 <code>words[i]</code> 都&nbsp;<strong>互不相同&nbsp;</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 单词互不相同且长度均为 $4$，总数不超过 $15$，可以枚举四个不同下标。排序后四重循环取出 $\textit{top},\textit{left},\textit{right},\textit{bottom}$，检查四个角字母是否分别相等，满足则加入答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The words are distinct $4$-letter strings and there are at most $15$ of them, so we may enumerate four distinct indices. After sorting, four nested loops pick $\textit{top},\textit{left},\textit{right},\textit{bottom}$ and keep a tuple when the four corner letters match.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互不相同的 4 字母单词数组 words"]) --> A["将 words 按字典序升序排列"]
    A --> B["四重循环枚举互异下标取 top, left, right, bottom"]
    B --> C{"四角字母是否均匹配相等?"}
    C -->|"是"| D["将该四元组加入答案列表"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| Z(["返回所有合法单词方块"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3799 Word Squares II.js](./3799%20Word%20Squares%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-squares-ii/description/
 */

/**
 * @param {string[]} words
 * @return {string[][]}
 */
function wordSquares(words) {
    words.sort();
    const n = words.length;
    const ans = [];
    for(let i = 0; i < n; i++){
        const top = words[i];
        for(let j = 0; j < n; j++){
            if (j !== i) {
                const left = words[j];
                for(let k = 0; k < n; k++){
                    if (k !== j && k !== i) {
                        const right = words[k];
                        for(let h = 0; h < n; h++){
                            if (h !== k && h !== j && h !== i) {
                                const bottom = words[h];
                                if (top[0] === left[0] && top[3] === right[0] && bottom[0] === left[3] && bottom[3] === right[3]) {
                                    ans.push([
                                        top,
                                        left,
                                        right,
                                        bottom
                                    ]);
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3799 Word Squares II.go](./3799%20Word%20Squares%20II.go)

```go
// @desc see:https://leetcode.com/problems/word-squares-ii/description/

func wordSquares(words []string) [][]string {
	sort.Strings(words)
	n := len(words)
	ans := [][]string{}

	for i := 0; i < n; i++ {
		top := words[i]
		for j := 0; j < n; j++ {
			if j != i {
				left := words[j]
				for k := 0; k < n; k++ {
					if k != j && k != i {
						right := words[k]
						for h := 0; h < n; h++ {
							if h != k && h != j && h != i {
								bottom := words[h]
								if top[0] == left[0] &&
									top[3] == right[0] &&
									bottom[0] == left[3] &&
									bottom[3] == right[3] {
									ans = append(ans, []string{top, left, right, bottom})
								}
							}
						}
					}
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3799 Word Squares II.rs](./3799%20Word%20Squares%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/word-squares-ii/description/

impl Solution {
    pub fn word_squares(mut words: Vec<String>) -> Vec<Vec<String>> {
        words.sort_unstable();
        let n = words.len();
        let mut ans = Vec::new();
        for i in 0..n {
            let top = words[i].as_bytes();
            for j in 0..n {
                if j == i {
                    continue;
                }
                let left = words[j].as_bytes();
                if top[0] != left[0] {
                    continue;
                }
                for k in 0..n {
                    if k == j || k == i {
                        continue;
                    }
                    let right = words[k].as_bytes();
                    if top[3] != right[0] {
                        continue;
                    }
                    for h in 0..n {
                        if h == k || h == j || h == i {
                            continue;
                        }
                        let bottom = words[h].as_bytes();
                        if bottom[0] == left[3] && bottom[3] == right[3] {
                            ans.push(vec![
                                words[i].clone(),
                                words[j].clone(),
                                words[k].clone(),
                                words[h].clone(),
                            ]);
                        }
                    }
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3799](https://leetcode.cn/problems/word-squares-ii/description/) · [LeetCode #3799](https://leetcode.com/problems/word-squares-ii/description/)。
