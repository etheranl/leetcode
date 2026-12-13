# [2390. 从字符串中移除星号 (Removing Stars From a String)](https://leetcode.cn/problems/removing-stars-from-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/removing-stars-from-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/removing-stars-from-a-string/description/) | 源码：[JavaScript](./2390%20Removing%20Stars%20From%20a%20String.js) · [Go](./2390%20Removing%20Stars%20From%20a%20String.go) · [Rust](./2390%20Removing%20Stars%20From%20a%20String.rs)

## 题目描述

<p>给你一个包含若干星号 <code>*</code> 的字符串 <code>s</code> 。</p>

<p>在一步操作中，你可以：</p>

<ul>
	<li>选中 <code>s</code> 中的一个星号。</li>
	<li>移除星号 <strong>左侧</strong> 最近的那个 <strong>非星号</strong> 字符，并移除该星号自身。</li>
</ul>

<p>返回移除 <strong>所有</strong> 星号之后的字符串<strong>。</strong></p>

<p><strong>注意：</strong></p>

<ul>
	<li>生成的输入保证总是可以执行题面中描述的操作。</li>
	<li>可以证明结果字符串是唯一的。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "leet**cod*e"
<strong>输出：</strong>"lecoe"
<strong>解释：</strong>从左到右执行移除操作：
- 距离第 1 个星号最近的字符是 "lee<em><strong>t</strong></em>**cod*e" 中的 't' ，s 变为 "lee*cod*e" 。
- 距离第 2 个星号最近的字符是 "le<em><strong>e</strong></em>*cod*e" 中的 'e' ，s 变为 "lecod*e" 。
- 距离第 3 个星号最近的字符是 "leco<em><strong>d</strong></em>*e" 中的 'd' ，s 变为 "lecoe" 。
不存在其他星号，返回 "lecoe" 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "erase*****"
<strong>输出：</strong>""
<strong>解释：</strong>整个字符串都会被移除，所以返回空字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母和星号 <code>*</code> 组成</li>
	<li><code>s</code> 可以执行上述操作</li>
</ul>

## 解题思路（中文）

### 方法一：栈模拟

> **思考**
>
> 每个星号删除其左侧最近的非星号。 $n \le 10^5$，模拟多次扫描字符串会重复移动。
>
> 栈中只保留尚未被删的字母：遇字母入栈，遇星号弹栈。最后拼接即为结果。

我们可以使用栈模拟操作过程。遍历字符串 $s$，如果当前字符不是星号，则将其入栈；如果当前字符是星号，则将栈顶元素出栈。

最后我们将栈中元素拼接成字符串返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack Simulation

> **Thinking**
>
> A star deletes the closest letter to its left. $n \le 10^5$, so repeated scans would reshuffle the same characters.
>
> A stack keeps letters that still survive: push a letter, pop on a star. The join of the stack is the answer.

We can use a stack to simulate the operation process. Traverse the string $s$, and if the current character is not an asterisk, push it onto the stack; if the current character is an asterisk, pop the top element from the stack.

Finally, concatenate the elements in the stack into a string and return it.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含星号字符串 s"]) --> A["初始化字符栈 stk，逐字符遍历 s"]
    A --> B{"当前字符 c == 星号 *?"}
    B -->|"是"| C["弹出栈顶最近非星号字符"]
    B -->|"否"| D["将字符 c 压入栈 stk"]
    C --> E{"是否遍历完字符串 s?"}
    D --> E
    E -->|"否"| A
    E -->|"是"| Z(["拼接栈中剩余字符并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2390 Removing Stars From a String.js](./2390%20Removing%20Stars%20From%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/removing-stars-from-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function removeStars(s) {
    const ans = [];
    for (const c of s){
        if (c === '*') {
            ans.pop();
        } else {
            ans.push(c);
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[2390 Removing Stars From a String.go](./2390%20Removing%20Stars%20From%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/removing-stars-from-a-string/description/

func removeStars(s string) string {
	ans := []rune{}
	for _, c := range s {
		if c == '*' {
			ans = ans[:len(ans)-1]
		} else {
			ans = append(ans, c)
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[2390 Removing Stars From a String.rs](./2390%20Removing%20Stars%20From%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/removing-stars-from-a-string/description/

impl Solution {
    pub fn remove_stars(s: String) -> String {
        let mut ans = String::new();
        for &c in s.as_bytes().iter() {
            if c == b'*' {
                ans.pop();
            } else {
                ans.push(char::from(c));
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2390](https://leetcode.cn/problems/removing-stars-from-a-string/description/) · [LeetCode #2390](https://leetcode.com/problems/removing-stars-from-a-string/description/)。
