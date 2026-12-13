# [1108. IP 地址无效化 (Defanging an IP Address)](https://leetcode.cn/problems/defanging-an-ip-address/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/defanging-an-ip-address/description/) · [LeetCode 英文题面](https://leetcode.com/problems/defanging-an-ip-address/description/) | 源码：[JavaScript](./1108%20Defanging%20an%20IP%20Address.js) · [Go](./1108%20Defanging%20an%20IP%20Address.go) · [Rust](./1108%20Defanging%20an%20IP%20Address.rs)

## 题目描述

<p>给你一个有效的 <a href="https://baike.baidu.com/item/IPv4" target="_blank">IPv4</a> 地址&nbsp;<code>address</code>，返回这个 IP 地址的无效化版本。</p>

<p>所谓无效化&nbsp;IP 地址，其实就是用&nbsp;<code>&quot;[.]&quot;</code>&nbsp;代替了每个 <code>&quot;.&quot;</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>address = &quot;1.1.1.1&quot;
<strong>输出：</strong>&quot;1[.]1[.]1[.]1&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>address = &quot;255.100.50.0&quot;
<strong>输出：</strong>&quot;255[.]100[.]50[.]0&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>给出的&nbsp;<code>address</code>&nbsp;是一个有效的 IPv4 地址</li>
</ul>

## 解题思路（中文）

### 方法一：直接替换

> **思考**
>
> 题目只要求把每个 `.` 换成 `[.]`，并不需要校验或拆分各段。一次线性替换（或库函数 `replace`）即可，时间与地址长度成正比。

我们直接将字符串中的 `'.'` 替换为 `'[.]'` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Direct Replacement

> **Thinking**
>
> The task is only to replace every `.` with `[.]`; the address need not be parsed or validated. A single linear `replace` suffices and runs in time proportional to the string length.

We can directly replace the `'.'` in the string with `'[.]'`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 IP 字符串 address"]) --> A["遍历或按英文句点分割原字符串"]
    A --> B["将每个句点替换为方括号包裹的点"]
    B --> C["按原顺序重新拼接各段字符"]
    C --> Z(["返回无效化后的地址字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1108 Defanging an IP Address.js](./1108%20Defanging%20an%20IP%20Address.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/defanging-an-ip-address/description/
 */

/**
 * @param {string} address
 * @return {string}
 */
function defangIPaddr(address) {
    return address.split('.').join('[.]');
}
```

### Go

> 源码：[1108 Defanging an IP Address.go](./1108%20Defanging%20an%20IP%20Address.go)

```go
// @desc see:https://leetcode.com/problems/defanging-an-ip-address/description/

func defangIPaddr(address string) string {
	return strings.Replace(address, ".", "[.]", -1)
}
```

### Rust

> 源码：[1108 Defanging an IP Address.rs](./1108%20Defanging%20an%20IP%20Address.rs)

```rust
// @desc see:https://leetcode.com/problems/defanging-an-ip-address/description/

impl Solution {
    pub fn defang_i_paddr(address: String) -> String {
        address.replace('.', "[.]")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1108](https://leetcode.cn/problems/defanging-an-ip-address/description/) · [LeetCode #1108](https://leetcode.com/problems/defanging-an-ip-address/description/)。
