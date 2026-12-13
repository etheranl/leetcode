# [831. 隐藏个人信息 (Masking Personal Information)](https://leetcode.cn/problems/masking-personal-information/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/masking-personal-information/description/) · [LeetCode 英文题面](https://leetcode.com/problems/masking-personal-information/description/) | 源码：[JavaScript](./831%20Masking%20Personal%20Information.js) · [Go](./831%20Masking%20Personal%20Information.go) · [Rust](./831%20Masking%20Personal%20Information.rs)

## 题目描述

<p>给你一条个人信息字符串 <code>s</code> ，可能表示一个 <strong>邮箱地址</strong> ，也可能表示一串 <strong>电话号码</strong> 。返回按如下规则 <strong>隐藏</strong> 个人信息后的结果：</p>

<p><u><strong>电子邮件地址：</strong></u></p>

<p>一个电子邮件地址由以下部分组成：</p>

<ul>
	<li>一个 <strong>名字</strong> ，由大小写英文字母组成，后面跟着</li>
	<li>一个 <code>'@'</code> 字符，后面跟着</li>
	<li>一个 <strong>域名</strong> ，由大小写英文字母和一个位于中间的 <code>'.'</code> 字符组成。<code>'.'</code> 不会是域名的第一个或者最后一个字符。</li>
</ul>

<p>要想隐藏电子邮件地址中的个人信息：</p>

<ul>
	<li><strong>名字</strong> 和 <strong>域名</strong> 部分的大写英文字母应当转换成小写英文字母。</li>
	<li><strong>名字</strong> 中间的字母（即，除第一个和最后一个字母外）必须用 5 个 <code>"*****"</code> 替换。</li>
</ul>

<p><u><strong>电话号码：</strong></u></p>

<p>一个电话号码应当按下述格式组成：</p>

<ul>
	<li>电话号码可以由 10-13 位数字组成</li>
	<li>后 10 位构成 <strong>本地号码</strong></li>
	<li>前面剩下的 0-3 位，构成 <strong>国家代码</strong></li>
	<li>利用 <code>{'+', '-', '(', ')', ' '}</code> 这些 <strong>分隔字符</strong> 按某种形式对上述数字进行分隔</li>
</ul>

<p>要想隐藏电话号码中的个人信息：</p>

<ul>
	<li>移除所有 <strong>分隔字符</strong></li>
	<li>隐藏个人信息后的电话号码应该遵从这种格式：
	<ul>
		<li><code>"***-***-XXXX"</code> 如果国家代码为 0 位数字</li>
		<li><code>"+*-***-***-XXXX"</code> 如果国家代码为 1 位数字</li>
		<li><code>"+**-***-***-XXXX"</code> 如果国家代码为 2 位数字</li>
		<li><code>"+***-***-***-XXXX"</code> 如果国家代码为 3 位数字</li>
	</ul>
	</li>
	<li><code>"XXXX"</code> 是最后 4 位 <strong>本地号码</strong></li>
</ul>
&nbsp;

<div class="top-view__1vxA">
<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "LeetCode@LeetCode.com"
<strong>输出：</strong>"l*****e@leetcode.com"
<strong>解释：</strong>s 是一个电子邮件地址。
名字和域名都转换为小写，名字的中间用 5 个 * 替换。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "AB@qq.com"
<strong>输出：</strong>"a*****b@qq.com"
<strong>解释：</strong>s 是一个电子邮件地址。
名字和域名都转换为小写，名字的中间用 5 个 * 替换。
注意，尽管 "ab" 只有两个字符，但中间仍然必须有 5 个 * 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "1(234)567-890"
<strong>输出：</strong>"***-***-7890"
<strong>解释：</strong>s 是一个电话号码。
共计 10 位数字，所以本地号码为 10 位数字，国家代码为 0 位数字。
因此，隐藏后的电话号码应该是 "***-***-7890" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s</code> 是一个 <strong>有效</strong> 的电子邮件或者电话号码</li>
	<li>如果 <code>s</code> 是一个电子邮件：
	<ul>
		<li><code>8 &lt;= s.length &lt;= 40</code></li>
		<li><code>s</code> 是由大小写英文字母，恰好一个 <code>'@'</code> 字符，以及 <code>'.'</code> 字符组成</li>
	</ul>
	</li>
	<li>如果 <code>s</code> 是一个电话号码：
	<ul>
		<li><code>10 &lt;= s.length &lt;= 20</code></li>
		<li><code>s</code> 是由数字、空格、字符 <code>'('</code>、<code>')'</code>、<code>'-'</code> 和 <code>'+'</code> 组成</li>
	</ul>
	</li>
</ul>
</div>
</div>
</div>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 输入保证是合法邮箱或电话，按第一种字符是否为字母分支处理即可，无需复杂解析。
>
> 邮箱转小写后保留首尾字母与域名；电话只留数字，按国家码位数决定是否加 `+***-` 前缀，本地号统一掩成后四位可见。

根据题目描述，我们可以先判断字符串 $s$ 是电子邮件还是电话号码，然后分别处理。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The input is a valid email or phone number, so the first character being a letter is enough to branch. No general parser is required.
>
> Emails are lowercased, keeping the first and last name letters plus the domain. Phones keep digits only: a country-code prefix of stars if needed, and a local number whose last four digits stay visible.

According to the problem description, we can first determine whether the string $s$ is an email or a phone number, and then handle it accordingly.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入信息串 s"]) --> A{"s 中是否含有 @ 符号?"}
    A -->|"是"| B["转小写保留首字母、*****、末字母及域名"]
    B --> Z1(["返回掩码后邮箱"])
    A -->|"否"| C["过滤提取所有数字组成串 t"]
    C --> D{"国家码位数 cnt = t.length - 10 大于 0?"}
    D -->|"是"| E["生成国际前缀 + 与 cnt 个 * 和 -"]
    D -->|"否"| F["无国家码前缀"]
    E --> Z2(["拼接 ***-***- 与后四位数字返回"])
    F --> Z2
```

## 代码实现 / Implementation

### JavaScript

> 源码：[831 Masking Personal Information.js](./831%20Masking%20Personal%20Information.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/masking-personal-information/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function maskPII(s) {
    const i = s.indexOf('@');
    if (i !== -1) {
        let ans = s[0].toLowerCase() + '*****';
        for(let j = i - 1; j < s.length; ++j){
            ans += s.charAt(j).toLowerCase();
        }
        return ans;
    }
    let t = '';
    for (const c of s){
        if (/\d/.test(c)) {
            t += c;
        }
    }
    const cnt = t.length - 10;
    const suf = `***-***-${t.substring(t.length - 4)}`;
    return cnt === 0 ? suf : `+${'*'.repeat(cnt)}-${suf}`;
}
```

### Go

> 源码：[831 Masking Personal Information.go](./831%20Masking%20Personal%20Information.go)

```go
// @desc see:https://leetcode.com/problems/masking-personal-information/description/

func maskPII(s string) string {
	i := strings.Index(s, "@")
	if i != -1 {
		s = strings.ToLower(s)
		return s[0:1] + "*****" + s[i-1:]
	}
	t := []rune{}
	for _, c := range s {
		if c >= '0' && c <= '9' {
			t = append(t, c)
		}
	}
	s = string(t)
	cnt := len(s) - 10
	suf := "***-***-" + s[len(s)-4:]
	if cnt == 0 {
		return suf
	}
	return "+" + strings.Repeat("*", cnt) + "-" + suf
}
```

### Rust

> 源码：[831 Masking Personal Information.rs](./831%20Masking%20Personal%20Information.rs)

```rust
// @desc see:https://leetcode.com/problems/masking-personal-information/description/

impl Solution {
    pub fn mask_pii(s: String) -> String {
        let mut s = s;

        let (range, mask) = if let Some(i) = s.find('@') {
            s[..1].make_ascii_lowercase();
            s[i - 1..i].make_ascii_lowercase();
            s[i + 1..].make_ascii_lowercase();

            (1..i - 1, "*****")
        } else {
            let mut s_vec = s.into_bytes();

            s_vec.retain(u8::is_ascii_digit);

            s = String::from_utf8(s_vec).unwrap();

            match s.len() {
                10 => (0..6, "***-***-"),
                11 => (0..7, "+*-***-***-"),
                12 => (0..8, "+**-***-***-"),
                _ => (0..9, "+***-***-***-"),
            }
        };

        s.replace_range(range, mask);

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #831](https://leetcode.cn/problems/masking-personal-information/description/) · [LeetCode #831](https://leetcode.com/problems/masking-personal-information/description/)。
