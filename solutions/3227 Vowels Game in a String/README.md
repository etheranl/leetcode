# [3227. 字符串元音游戏 (Vowels Game in a String)](https://leetcode.cn/problems/vowels-game-in-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数学`、`字符串`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/vowels-game-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/vowels-game-in-a-string/description/) | 源码：[JavaScript](./3227%20Vowels%20Game%20in%20a%20String.js) · [Go](./3227%20Vowels%20Game%20in%20a%20String.go) · [Rust](./3227%20Vowels%20Game%20in%20a%20String.rs)

## 题目描述

<p>小红和小明在玩一个字符串元音游戏。</p>

<p>给你一个字符串 <code>s</code>，小红和小明将轮流参与游戏，小红<strong> 先 </strong>开始：</p>

<ul>
	<li>在小红的回合，她必须移除 <code>s</code> 中包含 <strong>奇数 </strong>个元音的任意 <strong>非空</strong> <span data-keyword="substring">子字符串</span>。</li>
	<li>在小明的回合，他必须移除 <code>s</code> 中包含 <strong>偶数 </strong>个元音的任意 <strong>非空</strong> <span data-keyword="substring">子字符串</span>。</li>
</ul>

<p>第一个无法在其回合内进行移除操作的玩家输掉游戏。假设小红和小明都采取 <strong>最优策略 </strong>。</p>

<p>如果小红赢得游戏，返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>英文元音字母包括：<code>a</code>, <code>e</code>, <code>i</code>, <code>o</code>, 和 <code>u</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "leetcoder"</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong><br />
小红可以执行如下移除操作来赢得游戏：</p>

<ul>
	<li>小红先手，她可以移除加下划线的子字符串 <code>s = "<u><strong>leetco</strong></u>der"</code>，其中包含 3 个元音。结果字符串为 <code>s = "der"</code>。</li>
	<li>小明接着，他可以移除加下划线的子字符串 <code>s = "<u><strong>d</strong></u>er"</code>，其中包含 0 个元音。结果字符串为 <code>s = "er"</code>。</li>
	<li>小红再次操作，她可以移除整个字符串 <code>s = "<strong><u>er</u></strong>"</code>，其中包含 1 个元音。</li>
	<li>又轮到小明，由于字符串为空，无法执行移除操作，因此小红赢得游戏。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "bbcd"</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong><br />
小红在她的第一回合无法执行移除操作，因此小红输掉了游戏。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 双方轮流删除元音个数为奇的子串，不能行动者负。 $n\le 10^5$，按博弈树搜索不可行，但元音总数 $k$ 已决定胜负。
>
> $k=0$ 时先手无法行动； $k$ 为奇数时可删整串； $k$ 为偶数时可删掉 $k-1$ 个元音，留下一个使后手无法行动。因此只要存在一个元音，先手必胜，扫一遍即可。

我们不妨记字符串中元音字母的个数为 $k$。

如果 $k = 0$，即字符串中没有元音字母，那么小红无法移除任何子字符串，小明直接获胜。

如果 $k$ 为奇数，那么小红可以移除整个字符串，小红直接获胜。

如果 $k$ 为偶数，那么小红可以移除 $k - 1$ 个元音字母，此时剩下一个元音字母，小明无法移除任何子字符串，小红直接获胜。

综上所述，如果字符串中包含元音字母，那么小红获胜，否则小明获胜。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> Players delete a substring with an odd vowel count; the one who cannot move loses. $n\le 10^5$ rules out a game tree, but the vowel count $k$ already decides the winner.
>
> If $k=0$ the first player cannot move; if $k$ is odd she deletes the whole string; if $k$ is even she deletes $k-1$ vowels and leaves one, so the second player cannot move. Hence any vowel wins for Alice; one scan suffices.

Let's denote the number of vowels in the string as $k$.

If $k = 0$, meaning there are no vowels in the string, then Little Red cannot remove any substring, and Little Ming wins directly.

If $k$ is odd, then Little Red can remove the entire string, resulting in a direct win for Little Red.

If $k$ is even, then Little Red can remove $k - 1$ vowels, leaving one vowel in the string. In this case, Little Ming cannot remove any substring, leading to a direct win for Little Red.

In conclusion, if the string contains vowels, then Little Red wins; otherwise, Little Ming wins.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["从左到右扫描字符 c"]
    A --> B{"c 是否为元音 a/e/i/o/u?"}
    B -->|"是"| C(["元音总数 ≥ 1，Alice 必胜返回 true"])
    B -->|"否"| D{"是否扫描到字符串末尾?"}
    D -->|"否"| A
    D -->|"是"| Z(["无元音可删，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3227 Vowels Game in a String.js](./3227%20Vowels%20Game%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/vowels-game-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function doesAliceWin(s) {
    const vowels = 'aeiou';
    for (const c of s){
        if (vowels.includes(c)) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[3227 Vowels Game in a String.go](./3227%20Vowels%20Game%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/vowels-game-in-a-string/description/

func doesAliceWin(s string) bool {
	vowels := "aeiou"
	for _, c := range s {
		if strings.ContainsRune(vowels, c) {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[3227 Vowels Game in a String.rs](./3227%20Vowels%20Game%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/vowels-game-in-a-string/description/

impl Solution {
    pub fn does_alice_win(s: String) -> bool {
        let vowels = "aeiou";
        for c in s.chars() {
            if vowels.contains(c) {
                return true;
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3227](https://leetcode.cn/problems/vowels-game-in-a-string/description/) · [LeetCode #3227](https://leetcode.com/problems/vowels-game-in-a-string/description/)。
