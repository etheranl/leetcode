# [1189. “气球” 的最大数量 (Maximum Number of Balloons)](https://leetcode.cn/problems/maximum-number-of-balloons/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-balloons/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-balloons/description/) | 源码：[JavaScript](./1189%20Maximum%20Number%20of%20Balloons.js) · [Go](./1189%20Maximum%20Number%20of%20Balloons.go) · [Rust](./1189%20Maximum%20Number%20of%20Balloons.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>text</code>，你需要使用 <code>text</code> 中的字母来拼凑尽可能多的单词&nbsp;<strong>"balloon"（气球）</strong>。</p>

<p>字符串&nbsp;<code>text</code> 中的每个字母最多只能被使用一次。请你返回最多可以拼凑出多少个单词&nbsp;<strong>"balloon"</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><strong><img alt="" src="./images/1536_ex1_upd.jpeg" style="height: 35px; width: 154px;" /></strong></p>

<pre>
<strong>输入：</strong>text = "nlaebolko"
<strong>输出：</strong>1
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><strong><img alt="" src="./images/1536_ex2_upd.jpeg" style="height: 35px; width: 233px;" /></strong></p>

<pre>
<strong>输入：</strong>text = "loonbalxballpoon"
<strong>输出：</strong>2
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>text = "leetcode"
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 10<sup>4</sup></code></li>
	<li><code>text</code>&nbsp;全部由小写英文字母组成</li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与&nbsp;<a href="https://leetcode.cn/problems/rearrange-characters-to-make-target-string/">2287. 重排字符形成目标字符串</a>&nbsp;相同。</p>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> `balloon` 各字母需求为 $b,a,l\times 2,o\times 2,n$。统计 `text` 频次后把 $l$、 $o$ 折半，再在 $b,a,l,o,n$ 上取最小，即最多能拼出的单词数。不必反复从串中删除。

我们统计字符串 `text` 中每个字母出现的次数，然后将其中字母 `'o'` 和 `'l'` 的出现次数分别除以 2，这是因为单词 `balloon` 中字母 `'o'` 和 `'l'` 都出现了 2 次。

接着，我们遍历单词 `balon` 中的每个字母，统计每个字母在字符串 `text` 中出现的次数的最小值，这个最小值就是单词 `balloon` 在字符串 `text` 中出现的最大次数。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $\textit{text}$ 的长度；而 $C$ 为字符集大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> `balloon` needs $b,a$, two $l$, two $o$, and $n$. After counting `text`, halve $l$ and $o$ and take the min over $b,a,l,o,n$. There is no need to delete letters from the string repeatedly.

We count the frequency of each letter in the string `text`, and then divide the frequency of the letters 'o' and 'l' by 2, because the word `balloon` contains the letters 'o' and 'l' twice.

Next, we traverse each letter in the word `balon`, and find the minimum frequency of each letter in the string `text`. This minimum frequency is the maximum number of times the word `balloon` can appear in the string `text`.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $\textit{text}$, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 text"]) --> A["统计 text 中 26 个小写字母出现次数 cnt"]
    A --> B["因 balloon 含双倍 l 和 o, 将其频次整除 2"]
    B --> C["提取 b, a, l/2, o/2, n 五个可用份数"]
    C --> D["取这五项份数的最小值"]
    D --> Z(["返回最多可拼出的单词数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1189 Maximum Number of Balloons.js](./1189%20Maximum%20Number%20of%20Balloons.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-balloons/description/
 */

/**
 * @param {string} text
 * @return {number}
 */
function maxNumberOfBalloons(text) {
    const cnt = new Array(26).fill(0);
    for (const c of text){
        cnt[c.charCodeAt(0) - 97]++;
    }
    return Math.min(cnt[0], cnt[1], cnt[11] >> 1, cnt[14] >> 1, cnt[13]);
}
```

### Go

> 源码：[1189 Maximum Number of Balloons.go](./1189%20Maximum%20Number%20of%20Balloons.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-balloons/description/

func maxNumberOfBalloons(text string) int {
	cnt := [26]int{}
	for _, c := range text {
		cnt[c-'a']++
	}
	cnt['l'-'a'] >>= 1
	cnt['o'-'a'] >>= 1
	ans := 1 << 30
	for _, c := range "balon" {
		if x := cnt[c-'a']; ans > x {
			ans = x
		}
	}
	return ans
}
```

### Rust

> 源码：[1189 Maximum Number of Balloons.rs](./1189%20Maximum%20Number%20of%20Balloons.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-balloons/description/

impl Solution {
    pub fn max_number_of_balloons(text: String) -> i32 {
        let mut arr = [0; 5];
        for c in text.chars() {
            match c {
                'b' => {
                    arr[0] += 1;
                }
                'a' => {
                    arr[1] += 1;
                }
                'l' => {
                    arr[2] += 1;
                }
                'o' => {
                    arr[3] += 1;
                }
                'n' => {
                    arr[4] += 1;
                }
                _ => {}
            }
        }
        arr[2] /= 2;
        arr[3] /= 2;
        let mut res = i32::MAX;
        for num in arr {
            res = res.min(num);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1189](https://leetcode.cn/problems/maximum-number-of-balloons/description/) · [LeetCode #1189](https://leetcode.com/problems/maximum-number-of-balloons/description/)。
