# [4022. 无限字符串里第 K 个数字 (K-th Digit in Infinite String)](https://leetcode.cn/problems/k-th-digit-in-infinite-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/k-th-digit-in-infinite-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-th-digit-in-infinite-string/description/) | 源码：[JavaScript](./4022%20K-th%20Digit%20in%20Infinite%20String.js) · [Go](./4022%20K-th%20Digit%20in%20Infinite%20String.go) · [Rust](./4022%20K-th%20Digit%20in%20Infinite%20String.rs)

## 题目描述

<p>给你一个整数 <code>k</code> 。</p>

<p>一个 <strong>无限</strong> 字符串是通过将所有&nbsp;<strong>正</strong> 整数的 <strong>十进制</strong> 表示不添加任何分隔符&nbsp;<strong>拼接</strong> 而成的字符串。</p>

<p>对于每个非负整数 <code>b</code> ，块 <code>b</code> 包含从 <code>10 * b</code> 到 <code>10 * b + 9</code> 的 <strong>正</strong> 整数。每个块中的整数按以下方式附加：</p>

<ul>
	<li>如果 <code>b</code> 是偶数，则按 <strong>递增</strong> 顺序附加整数。</li>
	<li>如果 <code>b</code> 是奇数，则按 <strong>递减</strong> 顺序附加整数。</li>
</ul>

<p>因此，字符串以整数 1 到 9 开始，接着是 19 到 10 ，然后是 20 到 29 ，接着是 39 到 30 ，依此类推。</p>

<p>返回该字符串的第 <code>k</code>&nbsp;位数字（下标从 1 开始）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>字符串的开头为 <code>"123<u>4</u>56789.."</code> 。第 4&nbsp;位数字是 <code>'4'</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">k = 15</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>字符串的开头为 <code>"12345678919181<u>7</u>.."</code> 。第 15&nbsp;位数字是 <code>'7'</code> 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">k = 11</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>字符串的开头为 <code>"1234567891<u>9</u>.."</code> 。第 11&nbsp;位数字是 <code>'9'</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> $k$ 可以很大，不能真正拼接那条无限字符串。数字按位数分块，每一块的长度都有闭式，因而可以从较短的位数开始整段减去，直到落入某一位数、某一块。
>
> 块 $b$ 含十个 $d$ 位数，偶数块递增、奇数块递减。用块内偏移还原出整数，再取出对应数位。
>
> 整个定位过程只依赖对 $k$ 的除法与取模，时间为 $O(\log k)$。

无限字符串按块拼接：块 $b$ 包含从 $10b$ 到 $10b+9$ 的正整数（块 $0$ 从 $1$ 开始），偶数块递增、奇数块递减。

先处理 $1$ 到 $9$（共 $9$ 位数字）。之后按位数 $d = 2, 3, \ldots$ 分组： $d$ 位数对应的块为 $b \in [10^{d-2}, 10^{d-1} - 1]$，共 $9 \times 10^{d-2}$ 个块；每个块有 $10$ 个数、每个数 $d$ 位，故每块共 $10d$ 位。

不断减去整组的位数，直到定位到 $k$ 所在的组。再根据组内偏移算出块号 $b$ 和块内位置，按 $b$ 的奇偶确定该位置对应的整数，并取出对应数位。

时间复杂度 $O(\log k)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> $k$ can be huge, so we cannot materialise the infinite string. Numbers are grouped by digit length, and each group's length has a closed form, so we subtract whole groups of short lengths until $k$ falls into one length and one block.
>
> Block $b$ holds ten $d$-digit integers, increasing on even $b$ and decreasing on odd $b$. The offset inside the block recovers the integer, and we read the requested digit.
>
> The whole location uses only division and remainders of $k$, in $O(\log k)$ time.

The infinite string is formed by concatenating blocks: block $b$ contains the positive integers from $10b$ to $10b+9$ (block $0$ starts from $1$). Even blocks are appended in increasing order, and odd blocks in decreasing order.

We first handle $1$ through $9$ ($9$ digits in total). Then we group by the number of digits $d = 2, 3, \ldots$: $d$-digit numbers correspond to blocks $b \in [10^{d-2}, 10^{d-1} - 1]$, i.e., $9 \times 10^{d-2}$ blocks. Each block has $10$ numbers of $d$ digits, so each block contributes $10d$ digits.

We subtract the total number of digits of each group until we locate the group that contains the $k$-th digit. Then we compute the block index $b$ and the position within the block from the remaining offset, determine the corresponding integer according to the parity of $b$, and extract the required digit.

The time complexity is $O(\log k)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入下标 k"]) --> A{"k ≤ 9?"}
    A -->|"是"| Z1(["直接返回 k"])
    A -->|"否"| B["令 k -= 9, 按位数 d 从 2 起整段扣除块总长"]
    B --> C["定位目标块号 b 及块内偏移位置"]
    C --> D{"块号 b 为偶数还是奇数?"}
    D -->|"偶数"| E["按递增顺序还原目标整数"]
    D -->|"奇数"| F["按递减顺序还原目标整数"]
    E --> Z2(["取出整数对应位上的数字返回"])
    F --> Z2
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4022 K-th Digit in Infinite String.js](./4022%20K-th%20Digit%20in%20Infinite%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-th-digit-in-infinite-string/description/
 */

/**
 * @param {number} k
 * @return {number}
 */
function kthDigit(k) {
    if (k <= 9) {
        return k;
    }
    k -= 9;
    let d = 2;
    let start = 1;
    let size = 0;
    while(true){
        const cnt = 9 * Math.pow(10, d - 2);
        size = 10 * d;
        if (k <= cnt * size) {
            break;
        }
        k -= cnt * size;
        d++;
        start *= 10;
    }
    const b = start + Math.floor((k - 1) / size);
    const pos = (k - 1) % size;
    const i = Math.floor(pos / d);
    let num;
    if (b % 2 === 0) {
        num = 10 * b + i;
    } else {
        num = 10 * b + 9 - i;
    }
    return Number(String(num)[pos % d]);
}
```

### Go

> 源码：[4022 K-th Digit in Infinite String.go](./4022%20K-th%20Digit%20in%20Infinite%20String.go)

```go
// @desc see:https://leetcode.com/problems/k-th-digit-in-infinite-string/description/

func kthDigit(k int64) int {
	if k <= 9 {
		return int(k)
	}

	k -= 9
	var d int64 = 2
	var start int64 = 1
	var size int64

	for {
		cnt := int64(9) * int64(math.Pow10(int(d-2)))
		size = 10 * d

		if k <= cnt*size {
			break
		}

		k -= cnt * size
		d++
		start *= 10
	}

	b := start + (k-1)/size
	pos := (k - 1) % size

	i := pos / d

	var num int64
	if b%2 == 0 {
		num = 10*b + i
	} else {
		num = 10*b + 9 - i
	}

	s := strconv.FormatInt(num, 10)

	return int(s[pos%d] - '0')
}
```

### Rust

> 源码：[4022 K-th Digit in Infinite String.rs](./4022%20K-th%20Digit%20in%20Infinite%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/k-th-digit-in-infinite-string/description/

impl Solution {
    pub fn kth_digit(k: i64) -> i32 {
        if k <= 9 {
            return k as i32;
        }

        let mut k = k - 9;
        let mut d: i64 = 2;
        let mut start: i64 = 1;
        let mut cnt: i64 = 9;
        let mut size: i64;

        loop {
            size = 10 * d;
            if (k as i128) <= (cnt as i128) * (size as i128) {
                break;
            }
            k -= cnt * size;
            d += 1;
            start *= 10;
            cnt *= 10;
        }

        let b = start + (k - 1) / size;
        let pos = (k - 1) % size;
        let i = pos / d;

        let num = if b % 2 == 0 {
            10 * b + i
        } else {
            10 * b + 9 - i
        };

        let s = num.to_string();
        (s.as_bytes()[(pos % d) as usize] - b'0') as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4022](https://leetcode.cn/problems/k-th-digit-in-infinite-string/description/) · [LeetCode #4022](https://leetcode.com/problems/k-th-digit-in-infinite-string/description/)。
