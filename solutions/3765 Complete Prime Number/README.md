# [3765. 完全质数 (Complete Prime Number)](https://leetcode.cn/problems/complete-prime-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/complete-prime-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/complete-prime-number/description/) | 源码：[JavaScript](./3765%20Complete%20Prime%20Number.js) · [Go](./3765%20Complete%20Prime%20Number.go) · [Rust](./3765%20Complete%20Prime%20Number.rs)

## 题目描述

<p>给你一个整数 <code>num</code>。</p>

<p>如果一个数 <code>num</code> 的每一个 <strong>前缀</strong> 和每一个 <strong>后缀</strong> 都是 <strong>质数</strong>，则称该数为 <strong>完全质数</strong>。</p>

<p>如果 <code>num</code> 是完全质数，返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p><strong>注意</strong>：</p>

<ul>
	<li>一个数的 <strong>前缀</strong> 是由该数的 <strong>前</strong> <code>k</code> 位数字构成的。</li>
	<li>一个数的 <strong>后缀</strong> 是由该数的 <strong>后</strong> <code>k</code> 位数字构成的。</li>
	<li><strong>质数</strong> 是大于 1 且只有两个因子（1 和它本身）的自然数。</li>
	<li>个位数只有在它是 <strong>质数</strong> 时才被视为完全质数。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">num = 23</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>num = 23</code> 的前缀是 2 和 23，它们都是质数。</li>
	<li><code>num = 23</code> 的后缀是 3 和 23，它们都是质数。</li>
	<li>所有的前缀和后缀都是质数，所以 23 是完全质数，答案是 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">num = 39</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>num = 39</code> 的前缀是 3 和 39。3 是质数，但 39 不是质数。</li>
	<li><code>num = 39</code> 的后缀是 9 和 39。9 和 39 都不是质数。</li>
	<li>至少有一个前缀或后缀不是质数，所以 39 不是完全质数，答案是 <code>false</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">num = 7</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>7 是质数，所以它的所有前缀和后缀都是质数，答案是 <code>true</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 完全质数要求每一个前缀与每一个后缀都是质数。 $\textit{num}\le 10^9$，前缀、后缀各 $O(\log n)$ 个，对每个数做 $O(\sqrt{x})$ 判定即可。从左累加构造前缀，从右按权构造后缀。

我们定义一个函数 $\textit{is\_prime}(x)$ 来判断一个数 $x$ 是否为质数。具体地，如果 $x < 2$，则 $x$ 不是质数；否则，我们检查从 $2$ 到 $\sqrt{x}$ 的所有整数 $i$，如果存在某个 $i$ 能整除 $x$，则 $x$ 不是质数，否则 $x$ 是质数。

接下来，我们将整数 $\textit{num}$ 转换为字符串 $s$，并依次检查 $s$ 的每个前缀和后缀所对应的整数是否为质数。对于前缀，我们从左到右构造整数 $x$，对于后缀，我们从右到左构造整数 $x$。如果在检查过程中发现某个前缀或后缀对应的整数不是质数，则返回 $\textit{false}$；如果所有前缀和后缀对应的整数都是质数，则返回 $\textit{true}$。

时间复杂度 $O(\sqrt{n} \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是整数 $\textit{num}$ 的大小。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> A complete prime needs every prefix and every suffix to be prime. $\textit{num}\le 10^9$ yields only $O(\log n)$ prefixes and suffixes, each tested in $O(\sqrt{x})$. Prefixes are built by appending digits from the left; suffixes by accumulating from the right with place value.

We define a function $\textit{is\_prime}(x)$ to determine whether a number $x$ is prime. Specifically, if $x < 2$, then $x$ is not prime; otherwise, we check all integers $i$ from $2$ to $\sqrt{x}$. If there exists some $i$ that divides $x$, then $x$ is not prime; otherwise, $x$ is prime.

Next, we convert the integer $\textit{num}$ to a string $s$, and sequentially check whether the integer corresponding to each prefix and suffix of $s$ is prime. For prefixes, we construct the integer $x$ from left to right; for suffixes, we construct the integer $x$ from right to left. If during the checking process we find that the integer corresponding to some prefix or suffix is not prime, we return $\textit{false}$; if all integers corresponding to prefixes and suffixes are prime, we return $\textit{true}$.

The time complexity is $O(\sqrt{n} \log n)$, and the space complexity is $O(\log n)$, where $n$ is the value of the integer $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num"]) --> A["从左到右逐位累加构造所有前缀并判定 isPrime"]
    A --> B{"任一前缀非质数?"}
    B -->|"是"| C(["直接返回 false"])
    B -->|"否"| D["从右到左按 10 的幂次构造所有后缀并判定 isPrime"]
    D --> E{"全部后缀均为质数?"}
    E -->|"是"| Z(["返回 true"])
    E -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3765 Complete Prime Number.js](./3765%20Complete%20Prime%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/complete-prime-number/description/
 */

/**
 * @param {number} num
 * @return {boolean}
 */
function completePrime(num) {
    const isPrime = (x)=>{
        if (x < 2) return false;
        for(let i = 2; i * i <= x; i++){
            if (x % i === 0) {
                return false;
            }
        }
        return true;
    };
    const s = String(num);
    let x = 0;
    for(let i = 0; i < s.length; i++){
        x = x * 10 + (s.charCodeAt(i) - 48);
        if (!isPrime(x)) {
            return false;
        }
    }
    x = 0;
    let p = 1;
    for(let i = s.length - 1; i >= 0; i--){
        x = p * (s.charCodeAt(i) - 48) + x;
        p *= 10;
        if (!isPrime(x)) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[3765 Complete Prime Number.go](./3765%20Complete%20Prime%20Number.go)

```go
// @desc see:https://leetcode.com/problems/complete-prime-number/description/

func completePrime(num int) bool {
    isPrime := func(x int) bool {
        if x < 2 {
            return false
        }
        for i := 2; i*i <= x; i++ {
            if x%i == 0 {
                return false
            }
        }
        return true
    }

    s := strconv.Itoa(num)

    x := 0
    for i := 0; i < len(s); i++ {
        x = x*10 + int(s[i]-'0')
        if !isPrime(x) {
            return false
        }
    }

    x = 0
    p := 1
    for i := len(s) - 1; i >= 0; i-- {
        x = p*int(s[i]-'0') + x
        p *= 10
        if !isPrime(x) {
            return false
        }
    }

    return true
}
```

### Rust

> 源码：[3765 Complete Prime Number.rs](./3765%20Complete%20Prime%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/complete-prime-number/description/

impl Solution {
    pub fn complete_prime(num: i32) -> bool {
        fn is_prime(x: i64) -> bool {
            if x < 2 {
                return false;
            }
            let mut i = 2i64;
            while i <= x / i {
                if x % i == 0 {
                    return false;
                }
                i += 1;
            }
            true
        }

        let s = num.to_string();
        let bytes = s.as_bytes();
        let mut x = 0i64;
        for &b in bytes {
            x = x * 10 + (b - b'0') as i64;
            if !is_prime(x) {
                return false;
            }
        }

        x = 0;
        let mut p = 1i64;
        for &b in bytes.iter().rev() {
            x += p * (b - b'0') as i64;
            p *= 10;
            if !is_prime(x) {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3765](https://leetcode.cn/problems/complete-prime-number/description/) · [LeetCode #3765](https://leetcode.com/problems/complete-prime-number/description/)。
