# [3324. 出现在屏幕上的字符串序列 (Find the Sequence of Strings Appeared on the Screen)](https://leetcode.cn/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/) | 源码：[JavaScript](./3324%20Find%20the%20Sequence%20of%20Strings%20Appeared%20on%20the%20Screen.js) · [Go](./3324%20Find%20the%20Sequence%20of%20Strings%20Appeared%20on%20the%20Screen.go) · [Rust](./3324%20Find%20the%20Sequence%20of%20Strings%20Appeared%20on%20the%20Screen.rs)

## 题目描述

<p>给你一个字符串 <code>target</code>。</p>

<p>Alice 将会使用一种特殊的键盘在她的电脑上输入 <code>target</code>，这个键盘<strong> 只有两个 </strong>按键：</p>

<ul>
	<li>按键 1：在屏幕上的字符串后追加字符 <code>'a'</code>。</li>
	<li>按键 2：将屏幕上字符串的 <strong>最后一个 </strong>字符更改为英文字母表中的 <strong>下一个</strong> 字符。例如，<code>'c'</code> 变为 <code>'d'</code>，<code>'z'</code> 变为 <code>'a'</code>。</li>
</ul>

<p><strong>注意</strong>，最初屏幕上是一个<em>空</em>字符串 <code>""</code>，所以她<strong> 只能</strong> 按按键 1。</p>

<p>请你考虑按键次数 <strong>最少</strong> 的情况，按字符串出现顺序，返回 Alice 输入 <code>target</code> 时屏幕上出现的所有字符串列表。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">target = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">["a","aa","ab","aba","abb","abc"]</span></p>

<p><strong>解释：</strong></p>

<p>Alice 按键的顺序如下：</p>

<ul>
	<li>按下按键 1，屏幕上的字符串变为 <code>"a"</code>。</li>
	<li>按下按键 1，屏幕上的字符串变为 <code>"aa"</code>。</li>
	<li>按下按键 2，屏幕上的字符串变为 <code>"ab"</code>。</li>
	<li>按下按键 1，屏幕上的字符串变为 <code>"aba"</code>。</li>
	<li>按下按键 2，屏幕上的字符串变为 <code>"abb"</code>。</li>
	<li>按下按键 2，屏幕上的字符串变为 <code>"abc"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">target = "he"</span></p>

<p><strong>输出：</strong> <span class="example-io">["a","b","c","d","e","f","g","h","ha","hb","hc","hd","he"]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target.length &lt;= 400</code></li>
	<li><code>target</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 屏幕从空串开始，每次追加一个字母或把末位沿字母表推进。 $|\textit{target}| \le 400$，按目标逐位模拟即可。
>
> 对目标的每一位，从 $\texttt{a}$ 依次追加到当前前缀，直到追加出该位为止。中间每一个串都是题目要求记录的屏幕状态。
>
> 因此不必搜索按键序列，沿 $\textit{ascii\_lowercase}$ 走到目标字符即得到全部中间结果。

我们可以模拟 Alice 按键的过程，从空字符串开始，每次按键后更新字符串，直到得到目标字符串。

时间复杂度 $O(n^2|\Sigma|)$。其中 $n$ 是目标字符串的长度，而 $\Sigma$ 是字符集，这里是小写字母集合，因此 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The screen starts empty; each key appends a letter or advances the last one. With $|\textit{target}| \le 400$, we can simulate letter by letter.
>
> For each target character we append $\texttt{a}$, then $\texttt{b}$, and so on onto the current prefix until that character appears. Every intermediate string is part of the required sequence.
>
> No search over keypresses is needed: walking $\textit{ascii\_lowercase}$ up to the target letter records every screen state.

We can simulate Alice's typing process, starting from an empty string and updating the string after each keystroke until the target string is obtained.

The time complexity is $O(n^2|\Sigma|)$, where $n$ is the length of the target string and $\Sigma$ is the character set, which in this case is the set of lowercase letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标字符串 target"]) --> A["初始化结果列表 ans，当前屏幕前缀为空"]
    A --> B["外层遍历 target 的每个目标字符 c"]
    B --> C["内层从字母 a 步进枚举到 c"]
    C --> D["将当前前缀拼上枚举字母得到新串并加入 ans"]
    D --> E{"到达目标字符 c?"}
    E -->|"否"| C
    E -->|"是"| F["保留该前缀，进入 target 下一位"]
    F --> B
    B --> Z(["返回屏幕出现过的字符串序列 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3324 Find the Sequence of Strings Appeared on the Screen.js](./3324%20Find%20the%20Sequence%20of%20Strings%20Appeared%20on%20the%20Screen.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/
 */

/**
 * @param {string} target
 * @return {string[]}
 */
function stringSequence(target) {
    const ans = [];
    for (const c of target){
        let s = ans.length > 0 ? ans[ans.length - 1] : '';
        for(let a = 'a'.charCodeAt(0); a <= c.charCodeAt(0); a++){
            const t = s + String.fromCharCode(a);
            ans.push(t);
        }
    }
    return ans;
}
```

### Go

> 源码：[3324 Find the Sequence of Strings Appeared on the Screen.go](./3324%20Find%20the%20Sequence%20of%20Strings%20Appeared%20on%20the%20Screen.go)

```go
// @desc see:https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/

func stringSequence(target string) (ans []string) {
	for _, c := range target {
		s := ""
		if len(ans) > 0 {
			s = ans[len(ans)-1]
		}
		for a := 'a'; a <= c; a++ {
			t := s + string(a)
			ans = append(ans, t)
		}
	}
	return
}
```

### Rust

> 源码：[3324 Find the Sequence of Strings Appeared on the Screen.rs](./3324%20Find%20the%20Sequence%20of%20Strings%20Appeared%20on%20the%20Screen.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/

impl Solution {
    pub fn string_sequence(target: String) -> Vec<String> {
        let result_length = target.bytes().map(usize::from).sum::<usize>() - usize::from(b'a' - 1) * target.len();
        let mut result = Vec::with_capacity(result_length);
        let mut s = String::with_capacity(target.len());

        for c in target.into_bytes() {
            s.push('a');
            result.push(s.clone());

            for c in b'b'..=c {
                s.pop();
                s.push(char::from(c));
                result.push(s.clone());
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3324](https://leetcode.cn/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/) · [LeetCode #3324](https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/)。
