# [299. 猜数字游戏 (Bulls and Cows)](https://leetcode.cn/problems/bulls-and-cows/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/bulls-and-cows/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bulls-and-cows/description/) | 源码：[JavaScript](./299%20Bulls%20and%20Cows.js) · [Go](./299%20Bulls%20and%20Cows.go) · [Rust](./299%20Bulls%20and%20Cows.rs)

## 题目描述

<p>你在和朋友一起玩 <a href="https://baike.baidu.com/item/%E7%8C%9C%E6%95%B0%E5%AD%97/83200?fromtitle=Bulls+and+Cows&amp;fromid=12003488&amp;fr=aladdin" target="_blank">猜数字（Bulls and Cows）</a>游戏，该游戏规则如下：</p>

<p>写出一个秘密数字，并请朋友猜这个数字是多少。朋友每猜测一次，你就会给他一个包含下述信息的提示：</p>

<ul>
	<li>猜测数字中有多少位属于数字和确切位置都猜对了（称为 "Bulls"，公牛），</li>
	<li>有多少位属于数字猜对了但是位置不对（称为 "Cows"，奶牛）。也就是说，这次猜测中有多少位非公牛数字可以通过重新排列转换成公牛数字。</li>
</ul>

<p>给你一个秘密数字&nbsp;<code>secret</code> 和朋友猜测的数字&nbsp;<code>guess</code> ，请你返回对朋友这次猜测的提示。</p>

<p>提示的格式为 <code>"xAyB"</code> ，<code>x</code> 是公牛个数， <code>y</code> 是奶牛个数，<code>A</code> 表示公牛，<code>B</code>&nbsp;表示奶牛。</p>

<p>请注意秘密数字和朋友猜测的数字都可能含有重复数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>secret = "1807", guess = "7810"
<strong>输出：</strong>"1A3B"
<strong>解释：</strong>数字和位置都对（公牛）用 '|' 连接，数字猜对位置不对（奶牛）的采用斜体加粗标识。
"1807"
  |
"<em><strong>7</strong></em>8<em><strong>10</strong></em>"</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>secret = "1123", guess = "0111"
<strong>输出：</strong>"1A1B"
<strong>解释：</strong>数字和位置都对（公牛）用 '|' 连接，数字猜对位置不对（奶牛）的采用斜体加粗标识。
"1123"        "1123"
  |      or     |
"01<em><strong>1</strong></em>1"        "011<em><strong>1</strong></em>"
注意，两个不匹配的 1 中，只有一个会算作奶牛（数字猜对位置不对）。通过重新排列非公牛数字，其中仅有一个 1 可以成为公牛数字。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= secret.length, guess.length &lt;= 1000</code></li>
	<li><code>secret.length == guess.length</code></li>
	<li><code>secret</code> 和 <code>guess</code> 仅由数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 公牛是同位置同数字，母牛是数字出现但位置不同。先统计同位置匹配数 $x$，对其余位置分别计数。
>
> 每个数字对母牛的贡献为两侧计数的最小值，求和得 $y$。

我们创建两个计数器 $\textit{cnt1}$ 和 $\textit{cnt2}$，分别用来统计秘密数字和朋友猜测的数字中每个数字出现的次数。同时，我们创建一个变量 $x$ 来统计公牛的数量。

然后我们遍历秘密数字和朋友猜测的数字，如果当前数字相同，我们就将 $x$ 加一。否则，我们分别将秘密数字和朋友猜测的数字中的当前数字的计数加一。

最后，我们遍历 $\textit{cnt1}$ 中的每个数字，取 $\textit{cnt1}$ 和 $\textit{cnt2}$ 中当前数字的计数的最小值，然后将这个最小值加到变量 $y$ 中。

最后，我们返回 $x$ 和 $y$ 的值。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是秘密数字和朋友猜测的数字的长度，而 $|\Sigma|$ 是字符集的大小，本题中字符集为数字，所以 $|\Sigma| = 10$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Bulls are equal digits in the same place; cows are matching digits in different places. Count same-position matches as $x$, and tally the remaining digits on each side.
>
> Each digit contributes $\min$ of the two leftover counts to $y$.

We create two counters, $\textit{cnt1}$ and $\textit{cnt2}$, to count the occurrence of each digit in the secret number and the friend's guess respectively. At the same time, we create a variable $x$ to count the number of bulls.

Then we iterate through the secret number and the friend's guess. If the current digit is the same, we increment $x$ by one. Otherwise, we increment the count of the current digit in the secret number and the friend's guess respectively.

Finally, we iterate through each digit in $\textit{cnt1}$, take the minimum count of the current digit in $\textit{cnt1}$ and $\textit{cnt2}$, and add this minimum value to the variable $y$.

In the end, we return the values of $x$ and $y$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the secret number and the friend's guess, and $|\Sigma|$ is the size of the character set. In this problem, the character set is digits, so $|\Sigma| = 10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 secret 与 guess"]) --> A["初始化 bulls=0 及两串 0~9 频次数组"]
    A --> B["逐位遍历对比 secret[i] 与 guess[i]"]
    B --> C{"同位数字相同?"}
    C -->|"是"| D["bulls++"]
    C -->|"否"| E["分别累加两数字频次计数"]
    D --> F["遍历 0~9 累加两侧频次最小值作为 cows"]
    E --> F
    F --> Z(["返回 bulls A cows B"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[299 Bulls and Cows.js](./299%20Bulls%20and%20Cows.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bulls-and-cows/description/
 */

/**
 * @param {string} secret
 * @param {string} guess
 * @return {string}
 */
var getHint = function (secret, guess) {
  const count = new Array(10).fill(0);
  let bulls = 0, cows = 0;
  for (let i = 0; i < secret.length; i++) {
    const s = Number(secret[i]), g = Number(guess[i]);
    if (s === g) {
      bulls++;
      continue;
    }
    if (count[s]++ < 0) cows++;
    if (count[g]-- > 0) cows++;
  }
  return bulls + 'A' + cows + 'B';
};
```

### Go

> 源码：[299 Bulls and Cows.go](./299%20Bulls%20and%20Cows.go)

```go
// @desc see:https://leetcode.com/problems/bulls-and-cows/description/

func getHint(secret string, guess string) string {
	x, y := 0, 0
	cnt1 := [10]int{}
	cnt2 := [10]int{}
	for i, c := range secret {
		a, b := int(c-'0'), int(guess[i]-'0')
		if a == b {
			x++
		} else {
			cnt1[a]++
			cnt2[b]++
		}
	}
	for i, c := range cnt1 {
		y += min(c, cnt2[i])

	}
	return fmt.Sprintf("%dA%dB", x, y)
}
```

### Rust

> 源码：[299 Bulls and Cows.rs](./299%20Bulls%20and%20Cows.rs)

```rust
// @desc see:https://leetcode.com/problems/bulls-and-cows/description/

impl Solution {
    pub fn get_hint(secret: String, guess: String) -> String {
        let mut secret_digits = [0; 10];
        let mut bulls = 0;
        let mut cows = 0;

        for (s, g) in secret.bytes().zip(guess.bytes()) {
            if s == g {
                bulls += 1;
            } else {
                secret_digits[usize::from(s - b'0')] += 1;
            }
        }

        for (s, g) in secret.bytes().zip(guess.bytes()) {
            if s != g {
                let count = &mut secret_digits[usize::from(g - b'0')];

                if *count != 0 {
                    *count -= 1;

                    cows += 1;
                }
            }
        }

        format!("{bulls}A{cows}B")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #299](https://leetcode.cn/problems/bulls-and-cows/description/) · [LeetCode #299](https://leetcode.com/problems/bulls-and-cows/description/)。
