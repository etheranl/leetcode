# [751. IP 到 CIDR (IP to CIDR) 🔒](https://leetcode.cn/problems/ip-to-cidr/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/ip-to-cidr/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ip-to-cidr/description/) | 源码：[JavaScript](./751%20IP%20to%20CIDR.js) · [Go](./751%20IP%20to%20CIDR.go) · [Rust](./751%20IP%20to%20CIDR.rs)

## 题目描述

<p><strong>IP地址</strong> 是一个格式化的 32位 无符号整数，每组 8位 被打印为一个十进制数字和，点字符&nbsp;<code>'.'</code>&nbsp;起到了分组的作用。</p>

<ul>
	<li>例如，二进制数 <code>00001111 10001000 11111111 01101011</code>&nbsp;( 为清晰起见增加了空格)被格式化为IP地址将是 <code>“15.136.255.107”</code> 。</li>
</ul>

<p><strong>CIDR块</strong> 是一种用来表示一组特定IP地址的格式。字符串形式，由基础IP地址、斜杠和前缀长度 <code>k</code> 组成。它所覆盖的地址是所有IP地址的 <strong>前 <code>k</code> 位</strong> 与基础IP地址相同的IP地址。</p>

<ul>
	<li>例如， <code>“123.45.67.89/20”</code> 是一个前缀长度为 <code>20</code> 的&nbsp;<strong>CIDR块</strong>。任何二进制表示形式匹配 <code>01111011 00101101 0100xxxx xxxxxxxx</code> 的IP地址，其中 <code>x</code> 可以是 <code>0</code> 或 <code>1</code> ，都在CIDR块覆盖的集合中。</li>
</ul>

<p>给你一个起始IP地址&nbsp;<code>ip</code>&nbsp;和我们需要覆盖的IP地址数量 <code>n</code> 。你的目标是使用 <strong>尽可能少的CIDR块</strong> 来&nbsp;<strong>覆盖范围&nbsp;<code>[ip, ip + n - 1]</code>&nbsp;内的所有IP地址</strong>&nbsp;。不应该覆盖范围之外的其他IP地址。</p>

<p>返回 <em>包含IP地址范围的 <strong>CIDR块</strong> 的 <strong>最短</strong> 列表。如果有多个答案，返回其中 <strong>任何</strong> 一个&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>ip = "255.0.0.7", n = 10
<strong>输出：</strong>["255.0.0.7/32","255.0.0.8/29","255.0.0.16/32"]
<strong>解释：
</strong>需要覆盖的IP地址有:
- 255.0.0.7 -&gt; 11111111 00000000 00000000 00000111
- 255.0.0.8 -&gt; 11111111 00000000 00000000 00001000
- 255.0.0.9 -&gt; 11111111 00000000 00000000 00001001
- 255.0.0.10 -&gt; 11111111 00000000 00000000 00001010
- 255.0.0.11 -&gt; 11111111 00000000 00000000 00001011
- 255.0.0.12 -&gt; 11111111 00000000 00000000 00001100
- 255.0.0.13 -&gt; 11111111 00000000 00000000 00001101
- 255.0.0.14 -&gt; 11111111 00000000 00000000 00001110
- 255.0.0.15 -&gt; 11111111 00000000 00000000 00001111
- 255.0.0.16 -&gt; 11111111 00000000 00000000 00010000
CIDR区块“255.0.0.7/32”包含第一个地址。
CIDR区块255.0.0.8/29包含中间的8个地址(二进制格式为11111111 00000000 00000000 00001xxx)。
CIDR区块“255.0.0.16/32”包含最后一个地址。
请注意，虽然CIDR区块“255.0.0.0/28”覆盖了所有的地址，但它也包括范围之外的地址，所以我们不能使用它。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入：</strong>ip = "117.145.102.62", n = 8
<b>输出：</b>["117.145.102.62/31","117.145.102.64/30","117.145.102.68/31"]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>7 &lt;= ip.length &lt;= 15</code></li>
	<li><code>ip</code>&nbsp;是一个有效的&nbsp;<strong>IPv4</strong>&nbsp;，形式为&nbsp;<code>"a.b.c.d"</code>&nbsp;，其中&nbsp;<code>a</code>,&nbsp;<code>b</code>,&nbsp;<code>c</code>,&nbsp;&nbsp;<code>d</code>&nbsp;是&nbsp;<code>[0, 255]</code>&nbsp;范围内的整数</li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li>每个隐含地址&nbsp;<code>ip + x</code>&nbsp;(&nbsp;<code>x &lt; n</code>) 都是有效的 IPv4 地址</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要把从某个 IPv4 出发的连续 $n$ 个地址表示成尽量少的 CIDR 块。仓库中各语言题解代码为空，思路仍按贪心最长前缀来写。
>
> 当前起点能覆盖的最长合法块，受对齐（低位零的个数）与剩余个数的限制，取二者较小者作为掩码长度。输出一块后起点加上块大小、减少剩余，直到 $n=0$。
>
> IP 与整数互转后，块大小为 $2^{32-\textit{mask}}$。这样每块都尽量大且不越出给定范围。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Cover $n$ consecutive IPv4 addresses with as few CIDR blocks as possible. The language tabs in this repo are empty; the usual construction is a greedy longest prefix.
>
> From the current start, the longest aligned block is limited by trailing zeros of the address and by how many IPs remain. Emit that block, advance the start, and decrease $n$.
>
> Convert IP to an integer; a block of mask $m$ covers $2^{32-m}$ addresses and never overshoots the range.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起始 ip 与数量 n"]) --> A["将 IPv4 转为 32 位整数 start"]
    A --> B{"剩余地址数 n 大于 0?"}
    B -->|"是"| C["取 start 最低位 1 确定对齐上限，并受限于 n"]
    C --> D["取不超过上限的最大 2 的幂作块大小并算掩码"]
    D --> E["生成 CIDR 串，start 推进且 n 减去块大小"]
    E --> B
    B -->|"否"| Z(["返回 CIDR 列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[751 IP to CIDR.js](./751%20IP%20to%20CIDR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ip-to-cidr/description/
 */

/**
 * @param {string} ip
 * @param {number} n
 * @return {string[]}
 */
var ipToCIDR = function(ip, n) {
  let start = ipToNumber(ip);
  const result = [];

  while (n > 0) {
    let rightmostOneBit = start & (-start);
    if (rightmostOneBit === 0) rightmostOneBit = 4294967296;

    let blockSize = Math.min(rightmostOneBit, n);
    let temp = blockSize;
    while ((temp & (temp - 1)) !== 0) {
      temp = temp & (temp - 1);
    }
    blockSize = temp;

    let prefixLength = 32;
    let mask = blockSize;
    while (mask > 1) {
      mask >>>= 1;
      prefixLength--;
    }

    result.push(`${numberToIp(start)}/${prefixLength}`);

    start += blockSize;
    n -= blockSize;
  }

  return result;

  function ipToNumber(ip) {
    const parts = ip.split('.').map(Number);
    return (parts[0] << 24) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
  }

  function numberToIp(num) {
    return [
      (num >>> 24) & 255,
      (num >>> 16) & 255,
      (num >>> 8) & 255,
      num & 255
    ].join('.');
  }
};
```

### Go

> 源码：[751 IP to CIDR.go](./751%20IP%20to%20CIDR.go)

```go
// @desc see:https://leetcode.com/problems/ip-to-cidr/description/

import (
	"fmt"
	"strconv"
	"strings"
)

func ipToCIDR(ip string, n int) []string {
	parts := strings.Split(ip, ".")
	var start uint64
	for _, p := range parts {
		v, _ := strconv.ParseUint(p, 10, 64)
		start = (start << 8) | v
	}

	var result []string
	for n > 0 {
		rightmostOneBit := start & -start
		if start == 0 {
			rightmostOneBit = uint64(1) << 32
		}

		blockSize := rightmostOneBit
		if uint64(n) < blockSize {
			blockSize = uint64(n)
		}
		for blockSize&(blockSize-1) != 0 {
			blockSize &= blockSize - 1
		}

		prefixLength := 32
		for mask := blockSize; mask > 1; mask >>= 1 {
			prefixLength--
		}

		cidr := fmt.Sprintf("%d.%d.%d.%d/%d",
			(start>>24)&255,
			(start>>16)&255,
			(start>>8)&255,
			start&255,
			prefixLength,
		)
		result = append(result, cidr)

		start += blockSize
		n -= int(blockSize)
	}

	return result
}
```

### Rust

> 源码：[751 IP to CIDR.rs](./751%20IP%20to%20CIDR.rs)

```rust
// @desc see:https://leetcode.com/problems/ip-to-cidr/description/

use std::net::Ipv4Addr;

impl Solution {
    pub fn ip_to_cidr(ip: String, n: i32) -> Vec<String> {
        let mut range = n as i64;
        let mut res: Vec<String> = vec![];
        let addr: Ipv4Addr = ip.parse().unwrap();
        let mut ip: i64 = 0;
        for &byte in addr.octets().iter() {
            ip <<= 8;
            ip |= byte as i64;
        }
        while range > 0 {
            let mut step = ip & -ip;
            while step > range as i64 {
                step >>= 1;
            }
            res.push(Self::cidr(ip, step));
            ip += step;
            range -= step;
        }
        res
    }

    fn cidr(ip: i64, mut step: i64) -> String {
        let addr = Ipv4Addr::new(
            (ip >> 24) as u8,
            (ip >> 16) as u8,
            (ip >> 8) as u8,
            ip as u8,
        );
        let mut len = 0;
        while step > 0 {
            len += 1;
            step >>= 1;
        }
        format!("{}/{}", addr, 33 - len)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #751](https://leetcode.cn/problems/ip-to-cidr/description/) · [LeetCode #751](https://leetcode.com/problems/ip-to-cidr/description/)。
