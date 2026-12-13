# [1256. 加密数字 (Encode Number) 🔒](https://leetcode.cn/problems/encode-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/encode-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/encode-number/description/) | 源码：[JavaScript](./1256%20Encode%20Number.js) · [Go](./1256%20Encode%20Number.go) · [Rust](./1256%20Encode%20Number.rs)

## 题目描述

<p>给你一个非负整数 <code>num</code> ，返回它的「加密字符串」。</p>

<p>加密的过程是把一个整数用某个未知函数进行转化，你需要从下表推测出该转化函数：</p>

<p><img alt="" src="./images/encode_number.png" style="height: 360px; width: 164px;"></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = 23
<strong>输出：</strong>&quot;1000&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = 107
<strong>输出：</strong>&quot;101100&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 编码表按 $0,1,00,01,\ldots$ 排列，即所有二进制串的字典序。 $\textit{num}+1$ 的二进制去掉最高位的 $1$，剩下的恰是第 $\textit{num}$ 个这样的串。 $\textit{num}$ 达 $10^9$，不能列表，位运算一次完成。

我们将 $\textit{num}$ 加一，然后将其转换为二进制字符串，去掉最高位的 $1$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为 $\textit{num}$ 的大小。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> The table is $0,1,00,01,\ldots$, i.e. all binary strings in order. The bits of $\textit{num}+1$ without the leading $1$ are exactly the $\textit{num}$-th such string. $\textit{num}$ reaches $10^9$, so we cannot list them; one bit trick suffices.

We add one to $\textit{num}$, then convert it to a binary string and remove the highest bit $1$.

The time complexity is $O(\log n)$, and the space complexity is $O(\log n)$, where $n$ is the size of $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 num"]) --> A["计算 num + 1"]
    A --> B["转换为二进制字符串表示"]
    B --> C["截取并丢弃最高位的前导 1"]
    C --> Z(["返回剩余二进制串作为编码"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1256 Encode Number.js](./1256%20Encode%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/encode-number/description/
 */

function encode(num) {
    ++num;
    let s = num.toString(2);
    return s.slice(1);
}
```

### Go

> 源码：[1256 Encode Number.go](./1256%20Encode%20Number.go)

```go
// @desc see:https://leetcode.com/problems/encode-number/description/

func encode(num int) string {
	num++
	s := strconv.FormatInt(int64(num), 2)
	return s[1:]
}
```

### Rust

> 源码：[1256 Encode Number.rs](./1256%20Encode%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/encode-number/description/

impl Solution {
    pub fn encode(num: i32) -> String {
        format!("{:b}", num + 1)[1..].to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1256](https://leetcode.cn/problems/encode-number/description/) · [LeetCode #1256](https://leetcode.com/problems/encode-number/description/)。
