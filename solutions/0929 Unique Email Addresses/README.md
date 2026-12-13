# [929. 独特的电子邮件地址 (Unique Email Addresses)](https://leetcode.cn/problems/unique-email-addresses/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-email-addresses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-email-addresses/description/) | 源码：[JavaScript](./929%20Unique%20Email%20Addresses.js) · [Go](./929%20Unique%20Email%20Addresses.go) · [Rust](./929%20Unique%20Email%20Addresses.rs)

## 题目描述

<p>每个 <strong>有效电子邮件地址</strong> 都由一个 <strong>本地名</strong> 和一个 <strong>域名</strong> 组成，以 <code>'@'</code> 符号分隔。除小写字母之外，电子邮件地址还可以含有一个或多个&nbsp;<code>'.'</code> 或 <code>'+'</code> 。</p>

<ul>
	<li>例如，在&nbsp;<code>alice@leetcode.com</code>中，&nbsp;<code>alice</code>&nbsp;是 <strong>本地名</strong> ，而&nbsp;<code>leetcode.com</code>&nbsp;是 <strong>域名</strong> 。</li>
</ul>

<p>如果在电子邮件地址的<strong> 本地名 </strong>部分中的某些字符之间添加句点（<code>'.'</code>），则发往那里的邮件将会转发到本地名中没有点的同一地址。请注意，此规则 <strong>不适用于域名</strong> 。</p>

<ul>
	<li>例如，<code>"alice.z@leetcode.com”</code> 和 <code>“alicez@leetcode.com”</code>&nbsp;会转发到同一电子邮件地址。</li>
</ul>

<p>如果在<strong> 本地名 </strong>中添加加号（<code>'+'</code>），则会忽略第一个加号后面的所有内容。这允许过滤某些电子邮件。同样，此规则 <strong>不适用于域名</strong> 。</p>

<ul>
	<li>例如 <code>m.y+name@email.com</code> 将转发到 <code>my@email.com</code>。</li>
</ul>

<p>可以同时使用这两个规则。</p>

<p>给你一个字符串数组 <code>emails</code>，我们会向每个 <code>emails[i]</code> 发送一封电子邮件。返回实际收到邮件的不同地址数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>emails = ["test.email+alex@leetcode.com","test.e.mail+bob.cathy@leetcode.com","testemail+david@lee.tcode.com"]
<strong>输出：</strong>2
<strong>解释：</strong>实际收到邮件的是 "testemail@leetcode.com" 和 "testemail@lee.tcode.com"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>emails = ["a@leetcode.com","b@leetcode.com","c@leetcode.com"]
<strong>输出：</strong>3
</pre>

<p><br />
<strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= emails.length &lt;= 100</code></li>
	<li><code>1 &lt;= emails[i].length&nbsp;&lt;= 100</code></li>
	<li><code>emails[i]</code> 由小写英文字母、<code>'+'</code>、<code>'.'</code> 和 <code>'@'</code> 组成</li>
	<li>每个 <code>emails[i]</code> 都包含有且仅有一个 <code>'@'</code> 字符</li>
	<li>所有本地名和域名都不为空</li>
	<li>本地名不会以 <code>'+'</code> 字符作为开头</li>
	<li>域名以&nbsp;<code>".com"</code> 后缀结尾。</li>
	<li>域名在&nbsp;<code>".com"</code> 后缀前至少包含一个字符</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 规则只作用于 `@` 左侧：忽略 `.`，并丢掉第一个 `+` 及其后内容。规范化后相同的地址应只计一次。对每个邮箱按规则改写本地名，再与域名拼回，放入集合，集合大小即为答案。

我们可以用一个哈希表 $s$ 来存储所有的电子邮件地址，然后遍历数组 $\textit{emails}$，对于每个电子邮件地址，我们将其分为本地名和域名两部分，然后对本地名进行处理，去掉所有的点号和加号后面的字符，最后将处理后的本地名和域名拼接起来，加入哈希表 $s$ 中。

最后返回哈希表 $s$ 的大小即可。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为所有电子邮件地址的长度之和。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Only the local part is rewritten: dots are dropped, and everything from the first `+` onward is ignored. Addresses that become identical after this rule should count once. Normalize each email into a set; the set size is the answer.

We can use a hash table $s$ to store all unique email addresses. Then, we traverse the array $\textit{emails}$. For each email address, we split it into the local part and the domain part. We process the local part by removing all dots and ignoring characters after a plus sign. Finally, we concatenate the processed local part with the domain part and add it to the hash table $s$.

In the end, we return the size of the hash table $s$.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the total length of all email addresses.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入邮箱数组 emails"]) --> A["初始化空集合 set"]
    A --> B["按 @ 拆分为本地名 local 与域名 domain"]
    B --> C["遍历 local: 忽略 '.' 并遇到 '+' 即截断"]
    C --> D["拼接规范化地址并加入集合 set"]
    D --> Z(["返回集合大小 set.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[929 Unique Email Addresses.js](./929%20Unique%20Email%20Addresses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-email-addresses/description/
 */

/**
 * @param {string[]} emails
 * @return {number}
 */
var numUniqueEmails = function (emails) {
    const s = new Set();
    for (const email of emails) {
        const [local, domain] = email.split('@');
        let t = '';
        for (const c of local) {
            if (c === '.') {
                continue;
            }
            if (c === '+') {
                break;
            }
            t += c;
        }
        s.add(t + '@' + domain);
    }
    return s.size;
};
```

### Go

> 源码：[929 Unique Email Addresses.go](./929%20Unique%20Email%20Addresses.go)

```go
// @desc see:https://leetcode.com/problems/unique-email-addresses/description/

func numUniqueEmails(emails []string) int {
	s := make(map[string]struct{})
	for _, email := range emails {
		parts := strings.Split(email, "@")
		local := parts[0]
		domain := parts[1]
		var t strings.Builder
		for _, c := range local {
			if c == '.' {
				continue
			}
			if c == '+' {
				break
			}
			t.WriteByte(byte(c))
		}
		s[t.String()+"@"+domain] = struct{}{}
	}
	return len(s)
}
```

### Rust

> 源码：[929 Unique Email Addresses.rs](./929%20Unique%20Email%20Addresses.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-email-addresses/description/

use std::collections::HashSet;

impl Solution {
    pub fn num_unique_emails(emails: Vec<String>) -> i32 {
        let mut s = HashSet::new();

        for email in emails {
            let parts: Vec<&str> = email.split('@').collect();
            let local = parts[0];
            let domain = parts[1];
            let mut t = String::new();
            for c in local.chars() {
                if c == '.' {
                    continue;
                }
                if c == '+' {
                    break;
                }
                t.push(c);
            }
            s.insert(format!("{}@{}", t, domain));
        }

        s.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #929](https://leetcode.cn/problems/unique-email-addresses/description/) · [LeetCode #929](https://leetcode.com/problems/unique-email-addresses/description/)。
