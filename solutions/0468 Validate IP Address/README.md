# [468. 验证IP地址 (Validate IP Address)](https://leetcode.cn/problems/validate-ip-address/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/validate-ip-address/description/) · [LeetCode 英文题面](https://leetcode.com/problems/validate-ip-address/description/) | 源码：[JavaScript](./468%20Validate%20IP%20Address.js) · [Go](./468%20Validate%20IP%20Address.go) · [Rust](./468%20Validate%20IP%20Address.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>queryIP</code>。如果是有效的 IPv4 地址，返回 <code>"IPv4"</code> ；如果是有效的 IPv6 地址，返回 <code>"IPv6"</code> ；如果不是上述类型的 IP 地址，返回 <code>"Neither"</code> 。</p>

<p><strong>有效的IPv4地址</strong> 是 <code>“x1.x2.x3.x4”</code> 形式的IP地址。 其中&nbsp;<code>0 &lt;= x<sub>i</sub>&nbsp;&lt;= 255</code>&nbsp;且&nbsp;<code>x<sub>i</sub></code>&nbsp;<strong>不能包含</strong> 前导零。例如:&nbsp;<code>“192.168.1.1”</code>&nbsp;、 <code>“192.168.1.0”</code> 为有效IPv4地址， <code>“192.168.01.1”</code> 为无效IPv4地址; <code>“192.168.1.00”</code> 、 <code>“192.168@1.1”</code> 为无效IPv4地址。</p>

<p><strong>一个有效的IPv6地址&nbsp;</strong>是一个格式为<code>“x1:x2:x3:x4:x5:x6:x7:x8”</code> 的IP地址，其中:</p>

<ul>
	<li><code>1 &lt;= x<sub>i</sub>.length &lt;= 4</code></li>
	<li><code>x<sub>i</sub></code>&nbsp;是一个 <strong>十六进制字符串</strong> ，可以包含数字、小写英文字母( <code>'a'</code> 到 <code>'f'</code> )和大写英文字母( <code>'A'</code> 到 <code>'F'</code> )。</li>
	<li>在&nbsp;<code>x<sub>i</sub></code>&nbsp;中允许前导零。</li>
</ul>

<p>例如 <code>"2001:0db8:85a3:0000:0000:8a2e:0370:7334"</code> 和 <code>"2001:db8:85a3:0:0:8A2E:0370:7334"</code> 是有效的 IPv6 地址，而 <code>"2001:0db8:85a3::8A2E:037j:7334"</code> 和 <code>"02001:0db8:85a3:0000:0000:8a2e:0370:7334"</code> 是无效的 IPv6 地址。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>queryIP = "172.16.254.1"
<strong>输出：</strong>"IPv4"
<strong>解释：</strong>有效的 IPv4 地址，返回 "IPv4"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>queryIP = "2001:0db8:85a3:0:0:8A2E:0370:7334"
<strong>输出：</strong>"IPv6"
<strong>解释：</strong>有效的 IPv6 地址，返回 "IPv6"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>queryIP = "256.256.256.256"
<strong>输出：</strong>"Neither"
<strong>解释：</strong>既不是 IPv4 地址，又不是 IPv6 地址
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>queryIP</code> 仅由英文字母，数字，字符 <code>'.'</code> 和 <code>':'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 要区分 IPv4、IPv6 与非法。正则可以写，但前导零、空段、字符集等边界更容易在拆分后逐段检查。
>
> 按 `.` 分成 $4$ 段判 IPv4：禁止前导零，必须是 $0$– $255$ 的数字。按 `:` 分成 $8$ 段判 IPv6：长度 $1$– $4$ 且均为十六进制。都不满足则 $\texttt{Neither}$。
>
> 先 IPv4 再 IPv6，两种格式的分隔符不同，不会同时成立。空段会在长度或 $\texttt{isdigit}$ 检查中失败。

我们可以定义两个函数 `isIPv4` 和 `isIPv6` 来判断一个字符串是否是有效的 IPv4 地址和 IPv6 地址。

函数 `isIPv4` 的实现如下：

1. 我们首先判断字符串 `s` 是否以 `.` 结尾，如果是的话，说明 `s` 不是一个有效的 IPv4 地址，直接返回 `false`。
1. 然后我们将字符串 `s` 以 `.` 分割成一个字符串数组 `ss`，如果 `ss` 的长度不等于 `4`，说明 `s` 不是一个有效的 IPv4 地址，直接返回 `false`。
1. 对于数组 `ss` 中的每个字符串 `t`，我们判断：
    - 如果 `t` 的长度大于 `1` 且 `t` 的第一个字符是 `0`，说明 `t` 不是一个有效的 IPv4 地址，直接返回 `false`。
    - 如果 `t` 不是一个数字或者 `t` 不在 `0` 到 `255` 的范围内，说明 `t` 不是一个有效的 IPv4 地址，直接返回 `false`。
1. 如果上述条件都不满足，说明 `s` 是一个有效的 IPv4 地址，返回 `true`。

函数 `isIPv6` 的实现如下：

1. 我们首先判断字符串 `s` 是否以 `:` 结尾，如果是的话，说明 `s` 不是一个有效的 IPv6 地址，直接返回 `false`。
1. 然后我们将字符串 `s` 以 `:` 分割成一个字符串数组 `ss`，如果 `ss` 的长度不等于 `8`，说明 `s` 不是一个有效的 IPv6 地址，直接返回 `false`。
1. 对于数组 `ss` 中的每个字符串 `t`，我们判断：
    - 如果 `t` 的长度小于 `1` 或大于 `4`，说明 `t` 不是一个有效的 IPv6 地址，直接返回 `false`。
    - 如果 `t` 中的字符不全是 `0` 到 `9` 和 `a` 到 `f`（不区分大小写），说明 `t` 不是一个有效的 IPv6 地址，直接返回 `false`。
1. 如果上述条件都不满足，说明 `s` 是一个有效的 IPv6 地址，返回 `true`。

最后，我们调用 `isIPv4` 和 `isIPv6` 函数判断 `queryIP` 是不是一个有效的 IPv4 地址或 IPv6 地址，如果都不是，返回 `Neither`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{queryIP}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Classify IPv4, IPv6, or neither. A regex can work, but leading zeros, empty chunks, and the alphabet are easier after an explicit split.
>
> IPv4: four `.`-chunks, no leading zero, each a number in $0$– $255$. IPv6: eight `:`-chunks of length $1$– $4$ in hex. Otherwise $\texttt{Neither}$.
>
> Try IPv4 then IPv6; the separators differ, so both cannot hold. Empty chunks fail the length or digit checks.

We can define two functions `isIPv4` and `isIPv6` to determine whether a string is a valid IPv4 address and IPv6 address.

The implementation of the function `isIPv4` is as follows:

1. We first check if the string `s` ends with `.`. If so, `s` is not a valid IPv4 address, and we directly return `false`.
1. Then we split the string `s` by `.` into a string array `ss`. If the length of `ss` is not `4`, `s` is not a valid IPv4 address, and we directly return `false`.
1. For each string `t` in the array `ss`, we check:
    - If the length of `t` is greater than `1` and the first character of `t` is `0`, `t` is not a valid IPv4 address, and we directly return `false`.
    - If `t` is not a number or `t` is not in the range of `0` to `255`, `t` is not a valid IPv4 address, and we directly return `false`.
1. If none of the above conditions are met, `s` is a valid IPv4 address, and we return `true`.

The implementation of the function `isIPv6` is as follows:

1. We first check if the string `s` ends with `:`. If so, `s` is not a valid IPv6 address, and we directly return `false`.
1. Then we split the string `s` by `:` into a string array `ss`. If the length of `ss` is not `8`, `s` is not a valid IPv6 address, and we directly return `false`.
1. For each string `t` in the array `ss`, we check:
    - If the length of `t` is less than `1` or greater than `4`, `t` is not a valid IPv6 address, and we directly return `false`.
    - If the characters in `t` are not all between `0` and `9` and `a` and `f` (case insensitive), `t` is not a valid IPv6 address, and we directly return `false`.
1. If none of the above conditions are met, `s` is a valid IPv6 address, and we return `true`.

Finally, we call the `isIPv4` and `isIPv6` functions to determine if `queryIP` is a valid IPv4 address or IPv6 address. If it is neither, we return `Neither`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{queryIP}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入地址字符串 queryIP"]) --> A{"按 '.' 拆分正好 4 段且每段合规?"}
    A -->|"是"| B(["返回 IPv4"])
    A -->|"否"| C{"按 ':' 拆分正好 8 段且每段合规?"}
    C -->|"是"| D(["返回 IPv6"])
    C -->|"否"| E(["返回 Neither"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[468 Validate IP Address.js](./468%20Validate%20IP%20Address.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/validate-ip-address/description/
 */

/**
 * @param {string} queryIP
 * @return {string}
 */
var validIPAddress = function (queryIP) {
  if (/^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/.test(queryIP)) return 'IPv4';
  if (/^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/.test(queryIP)) return 'IPv6';
  return 'Neither';
};
```

### Go

> 源码：[468 Validate IP Address.go](./468%20Validate%20IP%20Address.go)

```go
// @desc see:https://leetcode.com/problems/validate-ip-address/description/

func validIPAddress(queryIP string) string {
	if isIPv4(queryIP) {
		return "IPv4"
	}
	if isIPv6(queryIP) {
		return "IPv6"
	}
	return "Neither"
}

func isIPv4(s string) bool {
	if strings.HasSuffix(s, ".") {
		return false
	}
	ss := strings.Split(s, ".")
	if len(ss) != 4 {
		return false
	}
	for _, t := range ss {
		if len(t) == 0 || (len(t) > 1 && t[0] == '0') {
			return false
		}
		x := convert(t)
		if x < 0 || x > 255 {
			return false
		}
	}
	return true
}

func isIPv6(s string) bool {
	if strings.HasSuffix(s, ":") {
		return false
	}
	ss := strings.Split(s, ":")
	if len(ss) != 8 {
		return false
	}
	for _, t := range ss {
		if len(t) < 1 || len(t) > 4 {
			return false
		}
		for _, c := range t {
			if !unicode.IsDigit(c) && !strings.ContainsRune("0123456789abcdefABCDEF", c) {
				return false
			}
		}
	}
	return true
}

func convert(s string) int {
	x := 0
	for _, c := range s {
		if !unicode.IsDigit(c) {
			return -1
		}
		x = x*10 + int(c-'0')
		if x > 255 {
			return x
		}
	}
	return x
}
```

### Rust

> 源码：[468 Validate IP Address.rs](./468%20Validate%20IP%20Address.rs)

```rust
// @desc see:https://leetcode.com/problems/validate-ip-address/description/

impl Solution {
    pub fn valid_ip_address(query_ip: String) -> String {
        if Self::is_ipv4(&query_ip) {
            return "IPv4".to_string();
        }
        if Self::is_ipv6(&query_ip) {
            return "IPv6".to_string();
        }
        "Neither".to_string()
    }

    fn is_ipv4(s: &str) -> bool {
        if s.ends_with('.') {
            return false;
        }
        let ss: Vec<&str> = s.split('.').collect();
        if ss.len() != 4 {
            return false;
        }
        for t in ss {
            if t.is_empty() || (t.len() > 1 && t.starts_with('0')) {
                return false;
            }
            match Self::convert(t) {
                Some(x) if x <= 255 => {
                    continue;
                }
                _ => {
                    return false;
                }
            }
        }
        true
    }

    fn is_ipv6(s: &str) -> bool {
        if s.ends_with(':') {
            return false;
        }
        let ss: Vec<&str> = s.split(':').collect();
        if ss.len() != 8 {
            return false;
        }
        for t in ss {
            if t.len() < 1 || t.len() > 4 {
                return false;
            }
            if !t.chars().all(|c| c.is_digit(16)) {
                return false;
            }
        }
        true
    }

    fn convert(s: &str) -> Option<i32> {
        let mut x = 0;
        for c in s.chars() {
            if !c.is_digit(10) {
                return None;
            }
            x = x * 10 + (c.to_digit(10).unwrap() as i32);
            if x > 255 {
                return Some(x);
            }
        }
        Some(x)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #468](https://leetcode.cn/problems/validate-ip-address/description/) · [LeetCode #468](https://leetcode.com/problems/validate-ip-address/description/)。
