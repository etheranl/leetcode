# [293. 翻转游戏 (Flip Game) 🔒](https://leetcode.cn/problems/flip-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/flip-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flip-game/description/) | 源码：[JavaScript](./293%20Flip%20Game.js) · [Go](./293%20Flip%20Game.go) · [Rust](./293%20Flip%20Game.rs)

## 题目描述

<p>你和朋友玩一个叫做「翻转游戏」的游戏。游戏规则如下：</p>

<p>给你一个字符串 <code>currentState</code> ，其中只含 <code>'+'</code> 和 <code>'-'</code> 。你和朋友轮流将 <strong>连续 </strong>的两个 <code>"++"</code> 反转成 <code>"--"</code> 。当一方无法进行有效的翻转时便意味着游戏结束，则另一方获胜。</p>

<p>计算并返回 <strong>一次有效操作</strong> 后，字符串 <code>currentState</code> 所有的可能状态，返回结果可以按 <strong>任意顺序</strong> 排列。如果不存在可能的有效操作，请返回一个空列表 <code>[]</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>currentState = "++++"
<strong>输出：</strong>["--++","+--+","++--"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>currentState = "+"
<strong>输出：</strong>[]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= currentState.length <= 500</code></li>
	<li><code>currentState[i]</code> 不是 <code>'+'</code> 就是 <code>'-'</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历 + 模拟

> **思考**
>
> 一步是把某一处连续两个 $+$ 翻成 $-$。扫描相邻对，遇到 $++$ 则翻转为一种后继并还原，收集全部可能。

我们遍历字符串，如果当前字符和下一个字符都是 `+`，那么我们就将这两个字符变成 `-`，然后将结果加入到结果数组中，再将这两个字符变回 `+`。

遍历结束后，返回结果数组即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$ 或 $O(1)$。其中 $n$ 是字符串长度。

## Solution Explanation (English)

### Solution 1: Traversal + Simulation

> **Thinking**
>
> A move flips one occurrence of $++$ to $--$. Scan adjacent pairs, flip each $++$, record the string, and restore.

We traverse the string. If the current character and the next character are both `+`, we change these two characters to `-`, add the result to the result array, and then change these two characters back to `+`.

After the traversal ends, we return the result array.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$ or $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入状态串 currentState"]) --> A["初始化结果数组 ans, 指针 i = 0"]
    A --> B{"i 小于 len - 1?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C{"s[i] 与 s[i+1] 均为 +?"}
    C -->|"是"| D["临时翻为 -- 存入 ans 后还原为 ++"]
    C -->|"否"| E["i++ 继续向后扫描"]
    D --> E
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[293 Flip Game.js](./293%20Flip%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flip-game/description/
 */

function generatePossibleNextMoves(currentState) {
    const s = currentState.split('');
    const ans = [];
    for(let i = 0; i < s.length - 1; ++i){
        if (s[i] === '+' && s[i + 1] === '+') {
            s[i] = s[i + 1] = '-';
            ans.push(s.join(''));
            s[i] = s[i + 1] = '+';
        }
    }
    return ans;
}
```

### Go

> 源码：[293 Flip Game.go](./293%20Flip%20Game.go)

```go
// @desc see:https://leetcode.com/problems/flip-game/description/

func generatePossibleNextMoves(currentState string) (ans []string) {
	s := []byte(currentState)
	for i := 0; i < len(s)-1; i++ {
		if s[i] == '+' && s[i+1] == '+' {
			s[i], s[i+1] = '-', '-'
			ans = append(ans, string(s))
			s[i], s[i+1] = '+', '+'
		}
	}
	return
}
```

### Rust

> 源码：[293 Flip Game.rs](./293%20Flip%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/flip-game/description/

impl Solution {
    pub fn generate_possible_next_moves(s: String) -> Vec<String> {
        let mut res: Vec<String> = vec![];
        let n = s.len();
        for i in 1..n {
            if &s[i - 1..=i] == "++" {
                res.push(format!("{}{}{}", &s[0..i - 1], "--", &s[i + 1..]));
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
- 题目来源：[力扣中文 #293](https://leetcode.cn/problems/flip-game/description/) · [LeetCode #293](https://leetcode.com/problems/flip-game/description/)。
