# [3860. 不同邮件组 (Unique Email Groups) 🔒](https://leetcode.cn/problems/unique-email-groups/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-email-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-email-groups/description/) | 源码：[JavaScript](./3860%20Unique%20Email%20Groups.js) · [Go](./3860%20Unique%20Email%20Groups.go) · [Rust](./3860%20Unique%20Email%20Groups.rs)

## 题目描述

<p>给定一个字符串数组&nbsp;<code>emails</code>，其中每个字符串是一个有效的邮件地址。</p>

<p>如果两个邮件地址的 <strong>规范化</strong> 本地名称和 <strong>规范化</strong> 域名名称 <strong>都相同</strong>，则属于同一组。</p>

<p>规范化规则如下：</p>

<ul>
	<li>本地名称是 <code>'@'</code> 符号 <strong>之前</strong> 的部分。
    <ul>
    	<li>忽略所有点&nbsp;<code>'.'</code>。</li>
    	<li>忽略第一个 <code>'+'</code> 之后的所有内容，如果存在的话。</li>
    	<li>转换为小写。</li>
    </ul>
    </li>
    <li>域名是 <code>'@'</code> 符号 <strong>后面</strong> 的部分。
    <ul>
    	<li>转换为小写。</li>
    </ul>
    </li>
</ul>

<p>返回一个整数，表示规范化后的 <strong>不同</strong> 电子邮件组的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>emails = ["test.email+alex@leetcode.com", "test.e.mail+bob.cathy@leetcode.com", "testemail+david@lee.tcode.com"]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>示例：</strong></p>
</div>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">邮件地址</th>
			<th style="border: 1px solid black;">本地名称</th>
			<th style="border: 1px solid black;">规范化本地名称</th>
			<th style="border: 1px solid black;">域名</th>
			<th style="border: 1px solid black;">规范化域名</th>
			<th style="border: 1px solid black;">最终邮件地址</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">test.email+alex@leetcode.com</td>
			<td style="border: 1px solid black;">test.email+alex</td>
			<td style="border: 1px solid black;">testemail</td>
			<td style="border: 1px solid black;">leetcode.com</td>
			<td style="border: 1px solid black;">leetcode.com</td>
			<td style="border: 1px solid black;">testemail@leetcode.com</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">test.e.mail+bob.cathy@leetcode.com</td>
			<td style="border: 1px solid black;">test.e.mail+bob.cathy</td>
			<td style="border: 1px solid black;">testemail</td>
			<td style="border: 1px solid black;">leetcode.com</td>
			<td style="border: 1px solid black;">leetcode.com</td>
			<td style="border: 1px solid black;">testemail@leetcode.com</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">testemail+david@lee.tcode.com</td>
			<td style="border: 1px solid black;">testemail+david</td>
			<td style="border: 1px solid black;">testemail</td>
			<td style="border: 1px solid black;">lee.tcode.com</td>
			<td style="border: 1px solid black;">lee.tcode.com</td>
			<td style="border: 1px solid black;">testemail@lee.tcode.com</td>
		</tr>
	</tbody>
</table>

<p>不同的邮件地址是 [<code>"testemail@leetcode.com"</code>, <code>"testemail@lee.tcode.com"</code>]。因此，答案是 2。</p>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>emails = ["A@B.com", "a@b.com", "ab+xy@b.com", "a.b@b.com"]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>示例：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">邮件地址</th>
			<th style="border: 1px solid black;">本地名称</th>
			<th style="border: 1px solid black;">规范化本地名称</th>
			<th style="border: 1px solid black;">域名</th>
			<th style="border: 1px solid black;">规范化域名</th>
			<th style="border: 1px solid black;">最终邮件地址</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">A@B.com</td>
			<td style="border: 1px solid black;">A</td>
			<td style="border: 1px solid black;">a</td>
			<td style="border: 1px solid black;">B.com</td>
			<td style="border: 1px solid black;">b.com</td>
			<td style="border: 1px solid black;">a@b.com</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">a@b.com</td>
			<td style="border: 1px solid black;">a</td>
			<td style="border: 1px solid black;">a</td>
			<td style="border: 1px solid black;">b.com</td>
			<td style="border: 1px solid black;">b.com</td>
			<td style="border: 1px solid black;">a@b.com</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">ab+xy@b.com</td>
			<td style="border: 1px solid black;">ab+xy</td>
			<td style="border: 1px solid black;">ab</td>
			<td style="border: 1px solid black;">b.com</td>
			<td style="border: 1px solid black;">b.com</td>
			<td style="border: 1px solid black;">ab@b.com</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">a.b@b.com</td>
			<td style="border: 1px solid black;">a.b</td>
			<td style="border: 1px solid black;">ab</td>
			<td style="border: 1px solid black;">b.com</td>
			<td style="border: 1px solid black;">b.com</td>
			<td style="border: 1px solid black;">ab@b.com</td>
		</tr>
	</tbody>
</table>

<p>不同的邮件地址是&nbsp;[<code>"a@b.com"</code>, <code>"ab@b.com"</code>]。因此，答案是 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>emails = ["a.b+c.d+e@DoMain.com", "ab+xyz@domain.com", "ab@domain.com"]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">邮件地址</th>
			<th style="border: 1px solid black;">本地名称</th>
			<th style="border: 1px solid black;">规范化本地名称</th>
			<th style="border: 1px solid black;">域名</th>
			<th style="border: 1px solid black;">规范化域名</th>
			<th style="border: 1px solid black;">最终邮件地址</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">a.b+c.d+e@DoMain.com</td>
			<td style="border: 1px solid black;">a.b+c.d+e</td>
			<td style="border: 1px solid black;">ab</td>
			<td style="border: 1px solid black;">DoMain.com</td>
			<td style="border: 1px solid black;">domain.com</td>
			<td style="border: 1px solid black;">ab@domain.com</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">ab+xyz@domain.com</td>
			<td style="border: 1px solid black;">ab+xyz</td>
			<td style="border: 1px solid black;">ab</td>
			<td style="border: 1px solid black;">domain.com</td>
			<td style="border: 1px solid black;">domain.com</td>
			<td style="border: 1px solid black;">ab@domain.com</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">ab@domain.com</td>
			<td style="border: 1px solid black;">ab</td>
			<td style="border: 1px solid black;">ab</td>
			<td style="border: 1px solid black;">domain.com</td>
			<td style="border: 1px solid black;">domain.com</td>
			<td style="border: 1px solid black;">ab@domain.com</td>
		</tr>
	</tbody>
</table>

<p>所有邮件地址规范化为&nbsp;<code>"ab@domain.com"</code>。因此，答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= emails.length &lt;= 1000</code></li>
	<li><code>1 &lt;= emails[i].length &lt;= 100</code></li>
	<li><code>emails[i]</code>&nbsp;包含大小写英文字母，数字，以及字符&nbsp;<code>'.'</code>，<code>'+'</code>&nbsp;和&nbsp;<code>'@'</code>。</li>
	<li>每个&nbsp;<code>emails[i]</code>&nbsp;包含 <strong>恰好</strong>&nbsp;一个&nbsp;<code>'@'</code> 字符。</li>
	<li>所有本地名称和域名都不为空；本地名不能以&nbsp;<code>'+'</code> 开头。</li>
	<li>域名以 <code>".com"</code> 后缀结尾，并且在 <code>".com"</code> 之前至少包含一个字符。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 规范化后相同的邮箱算一组，求组数。邮箱至多 $1000$ 个，按规则变换后投入集合即可。
>
> 本地名去点、截断首个 $+$ 之后，再与域名一并转小写。
>
> 集合去重后的大小即不同组数。
>
> 每个地址处理一次，与变换规则一一对应。

我们可以使用一个哈希表 $st$ 来存储每个邮箱地址的规范化结果。对于每个邮箱地址，我们按照题目要求进行规范化处理：

- 将邮箱地址分为本地名和域名两部分。
- 对于本地名，去掉所有的点 `.`，并且如果存在加号 `+`，则去掉加号及其后面的部分。最后将本地名转换为小写。
- 对于域名，将其转换为小写。
- 将规范化后的本地名、@ 分隔符和域名拼接起来，得到规范化后的邮箱地址，并将其加入哈希表 $st$ 中。

最后，哈希表 $st$ 中的元素个数即为唯一邮箱组的数量。

时间复杂度 $O(nm)$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别是邮箱地址的数量和每个邮箱地址的平均长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Emails that normalize to the same string form one group. At most $1000$ addresses, so transform and insert into a set.
>
> Strip dots from the local part, cut at the first $+$, and lowercase both local and domain.
>
> The set size is the number of distinct groups.
>
> Each address is processed once, matching the stated rules.

We can use a hash set $st$ to store the normalized result of each email address. For each email address, we normalize it according to the problem requirements:

- Split the email address into a local name and a domain name.
- For the local name, remove all dots `.`, and if a plus sign `+` exists, remove the plus sign and everything after it. Then convert the local name to lowercase.
- For the domain name, convert it to lowercase.
- Concatenate the normalized local name, the @ separator, and the normalized domain name to obtain the normalized email address, and add it to the hash set $st$.

Finally, the number of elements in the hash set $st$ is the number of unique email groups.

The time complexity is $O(nm)$, and the space complexity is $O(nm)$, where $n$ and $m$ are the number of email addresses and the average length of each email address, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入邮箱列表 emails"]) --> A["初始化哈希集合 st"]
    A --> B["遍历邮箱并按 @ 拆分为 local 与 domain"]
    B --> C["local 截断首个加号后内容、去点号并转小写"]
    C --> D["domain 转小写后与 local 拼接存入 st"]
    D --> B
    B -->|"全部处理完"| Z(["返回集合大小 st.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3860 Unique Email Groups.js](./3860%20Unique%20Email%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-email-groups/description/
 */

function uniqueEmailGroups(emails) {
    const st = new Set();
    for (const email of emails){
        let [local, domain] = email.split('@');
        local = local.split('+')[0].replace(/\./g, '').toLowerCase();
        domain = domain.toLowerCase();
        const normalized = local + '@' + domain;
        st.add(normalized);
    }
    return st.size;
}
```

### Go

> 源码：[3860 Unique Email Groups.go](./3860%20Unique%20Email%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/unique-email-groups/description/

func uniqueEmailGroups(emails []string) int {
	st := make(map[string]struct{})

	for _, email := range emails {
		parts := strings.Split(email, "@")
		local := parts[0]
		domain := parts[1]

		if idx := strings.Index(local, "+"); idx != -1 {
			local = local[:idx]
		}

		local = strings.ReplaceAll(local, ".", "")
		local = strings.ToLower(local)
		domain = strings.ToLower(domain)

		normalized := local + "@" + domain
		st[normalized] = struct{}{}
	}

	return len(st)
}
```

### Rust

> 源码：[3860 Unique Email Groups.rs](./3860%20Unique%20Email%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-email-groups/description/

use std::collections::HashSet;

impl Solution {
    pub fn unique_email_groups(emails: Vec<String>) -> i32 {
        let mut set = HashSet::with_capacity(emails.len());
        for email in emails {
            if let Some((local, domain)) = email.split_once('@') {
                let local_part = local.split('+').next().unwrap_or("");
                let mut norm = String::with_capacity(email.len());
                for ch in local_part.chars() {
                    if ch != '.' {
                        norm.push(ch.to_ascii_lowercase());
                    }
                }
                norm.push('@');
                norm.push_str(&domain.to_ascii_lowercase());
                set.insert(norm);
            }
        }
        set.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3860](https://leetcode.cn/problems/unique-email-groups/description/) · [LeetCode #3860](https://leetcode.com/problems/unique-email-groups/description/)。
