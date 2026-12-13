# [93. 复原 IP 地址 (Restore IP Addresses)](https://leetcode.cn/problems/restore-ip-addresses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/restore-ip-addresses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/restore-ip-addresses/description/) | 源码：[JavaScript](./93%20Restore%20IP%20Addresses.js) · [Go](./93%20Restore%20IP%20Addresses.go) · [Rust](./93%20Restore%20IP%20Addresses.rs)

## 题目描述

<p><strong>有效 IP 地址</strong> 正好由四个整数（每个整数位于 <code>0</code> 到 <code>255</code> 之间组成，且不能含有前导 <code>0</code>），整数之间用 <code>'.'</code> 分隔。</p>

<ul>
	<li>例如：<code>"0.1.2.201"</code> 和<code> "192.168.1.1"</code> 是 <strong>有效</strong> IP 地址，但是 <code>"0.011.255.245"</code>、<code>"192.168.1.312"</code> 和 <code>"192.168@1.1"</code> 是 <strong>无效</strong> IP 地址。</li>
</ul>

<p>给定一个只包含数字的字符串 <code>s</code> ，用以表示一个 IP 地址，返回所有可能的<strong>有效 IP 地址</strong>，这些地址可以通过在 <code>s</code> 中插入&nbsp;<code>'.'</code> 来形成。你 <strong>不能</strong>&nbsp;重新排序或删除 <code>s</code> 中的任何数字。你可以按 <strong>任何</strong> 顺序返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "25525511135"
<strong>输出：</strong>["255.255.11.135","255.255.111.35"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "0000"
<strong>输出：</strong>["0.0.0.0"]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "101023"
<strong>输出：</strong>["1.0.10.23","1.0.102.3","10.1.0.23","10.10.2.3","101.0.2.3"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 20</code></li>
	<li><code>s</code> 仅由数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 合法 IP 必须切成恰好四段，每段取值在 $0$– $255$ 且不能有前导零。 $n \le 20$，枚举三个切点在时间上可行，但前导零、越界、段数不足等边界分散在三重循环里，实现容易疏漏。
>
> 更自然的结构是回溯：从位置 $i$ 起尝试取 $1$– $3$ 位作为下一段，合法再继续往下切。段数恰为 $4$ 且字符串用尽才收入答案；段数已满或下标越界则停止。非法前缀尽早剪掉。

我们定义一个函数 $\textit{dfs}(i)$，表示从字符串 $s$ 的第 $i$ 位开始，搜索能够组成的 IP 地址列表。

函数 $\textit{dfs}(i)$ 的执行步骤如下：

如果 $i$ 大于等于字符串 $s$ 的长度，说明已经完成了四段 IP 地址的拼接，判断是否满足四段 IP 地址的要求，如果满足则将当前 $\textit{IP}$ 加入答案。

如果 $i$ 小于字符串 $s$ 的长度，此时还需要拼接 $\textit{IP}$ 地址的一段，此时需要确定这一段 $\textit{IP}$ 地址的值。如果该值大于 $255$，或者当前位置 $i$ 为 $0$ 且 $i$ 之后的若干位的数值大于 $0$，则说明不满足要求，直接返回。否则，将其加入 $\textit{IP}$ 地址列表，并继续搜索下一段 $\textit{IP}$ 地址。

时间复杂度 $O(3^4 n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> An IP is exactly four segments, each $0$– $255$ with no leading zeros. $n \le 20$, so enumerating three cuts works, but leading zeros, overflow, and segment count scatter across nested loops.
>
> Backtracking is the natural shape: from index $i$, try $1$– $3$ digits as the next segment, and recurse if valid. Collect only when we have four segments and the string is consumed; stop if we already have four or run past the end. Prune illegal prefixes early.

We define a function $\textit{dfs}(i)$, which represents the list of IP addresses that can be formed starting from the $i$th position of string $s$.

The execution steps of function $\textit{dfs}(i)$ are as follows:

If $i$ is greater than or equal to the length of string $s$, it means that we have completed the splicing of four segments of the IP address. At this point, we need to check whether it meets the requirements of the four segments of the IP address. If it does, add the current $\textit{IP}$ to the answer.

If $i$ is less than the length of string $s$, it means that we still need to splice a segment of the IP address. At this point, we need to determine the value of this segment of the IP address. If the value is greater than $255$, or the current position $i$ is $0$ and the value of several positions after $i$ is greater than $0$, it means that it does not meet the requirements, so we return directly. Otherwise, add it to the IP address list, and continue to search for the next segment of the IP address.

The time complexity is $O(3^4 n)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s"]) --> A["调用回溯 dfs(start=0, parts)"]
    A --> B{"已切满 4 段?"}
    B -->|"是"| C{"start 恰好用尽 s 长度?"}
    C -->|"是"| D["拼接 IP 存入结果并回溯"]
    C -->|"否"| E["直接返回剪枝"]
    B -->|"否"| F["试取 1~3 位校验无前导零且 ≤ 255"]
    F --> G["压入合法段递归后弹出回溯"]
    G --> Z(["返回全部合法 IP"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[93 Restore IP Addresses.js](./93%20Restore%20IP%20Addresses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/restore-ip-addresses/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var restoreIpAddresses = function (s) {
  const result = [], parts = [];
  const dfs = (start) => {
    if (parts.length === 4) {
      if (start === s.length) result.push(parts.join('.'));
      return;
    }
    for (let len = 1; len <= 3 && start + len <= s.length; len++) {
      const part = s.slice(start, start + len);
      if ((len > 1 && part[0] === '0') || Number(part) > 255) break;
      parts.push(part);
      dfs(start + len);
      parts.pop();
    }
  };
  dfs(0);
  return result;
};
```

### Go

> 源码：[93 Restore IP Addresses.go](./93%20Restore%20IP%20Addresses.go)

```go
// @desc see:https://leetcode.com/problems/restore-ip-addresses/description/

func restoreIpAddresses(s string) (ans []string) {
	n := len(s)
	t := []string{}
	var dfs func(int)
	dfs = func(i int) {
		if i >= n && len(t) == 4 {
			ans = append(ans, strings.Join(t, "."))
			return
		}
		if i >= n || len(t) == 4 {
			return
		}
		x := 0
		for j := i; j < i+3 && j < n; j++ {
			x = x*10 + int(s[j]-'0')
			if x > 255 || (j > i && s[i] == '0') {
				break
			}
			t = append(t, s[i:j+1])
			dfs(j + 1)
			t = t[:len(t)-1]
		}
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[93 Restore IP Addresses.rs](./93%20Restore%20IP%20Addresses.rs)

```rust
// @desc see:https://leetcode.com/problems/restore-ip-addresses/description/

impl Solution {
    fn is_component(slice: &str) -> bool {
        if slice.starts_with('0') {
            slice.len() == 1
        } else {
            slice.parse::<u8>().is_ok()
        }
    }

    pub fn restore_ip_addresses(s: String) -> Vec<String> {
        let mut result = Vec::new();

        for length_1 in 1.max(s.len().saturating_sub(9))..=3.min(s.len().saturating_sub(3)) {
            let (first, s) = s.split_at(length_1);

            if Self::is_component(first) {
                for length_2 in 1.max(s.len().saturating_sub(6))..=3.min(s.len().saturating_sub(2)) {
                    let (second, s) = s.split_at(length_2);

                    if Self::is_component(second) {
                        for length_3 in 1.max(s.len().saturating_sub(3))..=3.min(s.len().saturating_sub(1)) {
                            let (third, s) = s.split_at(length_3);

                            if Self::is_component(third) && Self::is_component(s) {
                                result.push(format!("{first}.{second}.{third}.{s}"));
                            }
                        }
                    }
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #93](https://leetcode.cn/problems/restore-ip-addresses/description/) · [LeetCode #93](https://leetcode.com/problems/restore-ip-addresses/description/)。
