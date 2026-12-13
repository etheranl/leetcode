# [2384. 最大回文数字 (Largest Palindromic Number)](https://leetcode.cn/problems/largest-palindromic-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-palindromic-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-palindromic-number/description/) | 源码：[JavaScript](./2384%20Largest%20Palindromic%20Number.js) · [Go](./2384%20Largest%20Palindromic%20Number.go) · [Rust](./2384%20Largest%20Palindromic%20Number.rs)

## 题目描述

<p>给你一个仅由数字（<code>0 - 9</code>）组成的字符串 <code>num</code> 。</p>

<p>请你找出能够使用 <code>num</code> 中数字形成的 <strong>最大回文</strong> 整数，并以字符串形式返回。该整数不含 <strong>前导零</strong> 。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>你 <strong>无需</strong> 使用 <code>num</code> 中的所有数字，但你必须使用 <strong>至少</strong> 一个数字。</li>
	<li>数字可以重新排序。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = "444947137"
<strong>输出：</strong>"7449447"
<strong>解释：</strong>
从 "<em><strong>44494</strong></em><em><strong>7</strong></em>13<em><strong>7</strong></em>" 中选用数字 "4449477"，可以形成回文整数 "7449447" 。
可以证明 "7449447" 是能够形成的最大回文整数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = "00009"
<strong>输出：</strong>"9"
<strong>解释：</strong>
可以证明 "9" 能够形成的最大回文整数。
注意返回的整数不应含前导零。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 10<sup>5</sup></code></li>
	<li><code>num</code> 由数字（<code>0 - 9</code>）组成</li>
</ul>

## 解题思路（中文）

### 方法一：统计 + 贪心

> **思考**
>
> 用给定数字重排成最大回文，可丢弃部分数字。 $n \le 10^5$，应按数位贪心而非搜索排列。
>
> 统计频次后，最大的奇数次数字做中心并留偶数次。再从 $0$ 到 $9$ 把一半贴到两侧。去掉两端的 $0$；若空则答案为 $0$。

用 $\textit{cnt}$ 数组记录每个数字出现的次数。

回文数字需要满足回文串中最多有一个数字出现了奇数次，因此我们先找最大的、出现了奇数次的数字 $v$（也可能不存在），作为回文数字的中间数字，对应的 $\textit{cnt}$ 减 $1$。

接下来我们从回文数字中间，按数字从小到大的顺序，往左右两边扩散（也可以枚举回文串的右半部分，然后将右半部分反转，得到左半部分）。这样我们可以得到一个“可能”含有前导零的回文串。

我们去除回文串的前导零，若回文串为空，则返回“0”。否则返回该回文串。

时间复杂度 $O(n)$。其中 $n$ 为 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rearrange the digits into the largest palindrome, discarding some if needed. $n \le 10^5$, so we greedy on digit counts rather than permutations.
>
> After counting, the largest odd-count digit becomes the center (leaving an even count). Half of each remaining count is mirrored from $0$ to $9$. Strip zeros; if nothing remains, the answer is $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num"]) --> A["统计 0 到 9 频次 cnt，选最大奇数次数字为中心"]
    A --> B["从 9 到 0 将成对数字 cnt[d]/2 次放入左半"]
    B --> C{"左半存在前导零?"}
    C -->|"是"| D["去除前导零"]
    C -->|"否"| E["保留左半"]
    D --> F{"左右与中心皆为空?"}
    E --> F
    F -->|"是"| G(["返回字符串 0"])
    F -->|"否"| Z(["拼接 左半 + 中心 + 反转左半 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2384 Largest Palindromic Number.js](./2384%20Largest%20Palindromic%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-palindromic-number/description/
 */

/**
 * @param {string} num
 * @return {string}
 */
function largestPalindromic(num) {
    const count = new Array(10).fill(0);
    for (const c of num){
        count[c]++;
    }
    while(count.reduce((r, v)=>v % 2 === 1 ? r + 1 : r, 0) > 1){
        for(let i = 0; i < 10; i++){
            if (count[i] % 2 === 1) {
                count[i]--;
                break;
            }
        }
    }
    let res = [];
    let oddIndex = -1;
    for(let i = 9; i >= 0; i--){
        if (count[i] % 2 == 1) {
            oddIndex = i;
            count[i] -= 1;
        }
        res.push(...new Array(count[i] >> 1).fill(i));
    }
    if (oddIndex !== -1) {
        res.push(oddIndex);
    }
    const n = res.length;
    for(let i = 0; i < n; i++){
        if (res[i] !== 0) {
            res = res.slice(i);
            if (oddIndex !== -1) {
                res.push(...[
                    ...res.slice(0, res.length - 1)
                ].reverse());
            } else {
                res.push(...[
                    ...res
                ].reverse());
            }
            return res.join('');
        }
    }
    return '0';
}
```

### Go

> 源码：[2384 Largest Palindromic Number.go](./2384%20Largest%20Palindromic%20Number.go)

```go
// @desc see:https://leetcode.com/problems/largest-palindromic-number/description/

func largestPalindromic(num string) string {
	cnt := make([]int, 10)
	for _, c := range num {
		cnt[c-'0']++
	}
	ans := ""
	for i := 9; i >= 0; i-- {
		if cnt[i]%2 == 1 {
			ans = strconv.Itoa(i)
			cnt[i]--
			break
		}
	}
	for i := 0; i < 10; i++ {
		if cnt[i] > 0 {
			cnt[i] >>= 1
			s := strings.Repeat(strconv.Itoa(i), cnt[i])
			ans = s + ans + s
		}
	}
	ans = strings.Trim(ans, "0")
	if ans == "" {
		return "0"
	}
	return ans
}
```

### Rust

> 源码：[2384 Largest Palindromic Number.rs](./2384%20Largest%20Palindromic%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-palindromic-number/description/

use std::iter;

impl Solution {
    pub fn largest_palindromic(num: String) -> String {
        let mut counts = [0_u32; 16];

        for digit in num.bytes() {
            counts[(usize::from(digit) - usize::from(b'0')) & 15] += 1;
        }

        let counts = <&[_; 10]>::try_from(&counts[..10]).unwrap();
        let mut result = num.into_bytes();

        result.clear();

        if counts.iter().rposition(|&count| count > 1).is_some_and(|i| i != 0) {
            for (digit, &count) in (b'0'..=b'9').zip(counts).rev() {
                result.extend(iter::repeat_n(digit, (count / 2) as _));
            }

            if let Some(i) = counts.iter().rposition(|&count| count & 1 != 0) {
                result.push(b'0' + i as u8);
            }

            for (digit, &count) in (b'0'..=b'9').zip(counts) {
                result.extend(iter::repeat_n(digit, (count / 2) as _));
            }
        } else {
            let i = counts.iter().rposition(|&count| count != 0).unwrap_or(0);

            result.push(b'0' + i as u8);
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2384](https://leetcode.cn/problems/largest-palindromic-number/description/) · [LeetCode #2384](https://leetcode.com/problems/largest-palindromic-number/description/)。
