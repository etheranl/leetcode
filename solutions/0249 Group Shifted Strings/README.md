# [249. 移位字符串分组 (Group Shifted Strings) 🔒](https://leetcode.cn/problems/group-shifted-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/group-shifted-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/group-shifted-strings/description/) | 源码：[JavaScript](./249%20Group%20Shifted%20Strings.js) · [Go](./249%20Group%20Shifted%20Strings.go) · [Rust](./249%20Group%20Shifted%20Strings.rs)

## 题目描述

<p>对字符串进行 “移位” 的操作：</p>

<ul>
	<li><strong>右移</strong>：将字符串中每个字母都变为其在字母表中 <strong>后续</strong> 的字母，其中用 'a' 替换 'z'。比如，<code>"abc"</code>&nbsp;能够右移为&nbsp;<code>"bcd"</code>，<code>"xyz"</code>&nbsp;能够右移为&nbsp;<code>"yza"</code>。</li>
	<li><strong>左移</strong>：将字符串中每个字母都变为其在字母表中 <b>之前</b>&nbsp;的字母，其中用 'z' 替换 'a'。比如，<code>"bcd"</code>&nbsp;能够左移为&nbsp;<code>"abc"</code>，<code>"yza"</code>&nbsp;能够左移为&nbsp;<code>"xyz"</code>。</li>
</ul>

<p>我们可以不断地向两个方向移动字符串，形成 <strong>无限的移位序列</strong>。</p>

<ul>
	<li>例如，移动&nbsp;<code>"abc"</code>&nbsp;来形成序列：<code>... &lt;-&gt; "abc" &lt;-&gt; "bcd" &lt;-&gt; ... &lt;-&gt; "xyz" &lt;-&gt; "yza" &lt;-&gt; ... &lt;-&gt; "zab" &lt;-&gt; "abc" &lt;-&gt; ...</code></li>
</ul>

<p>给定一个字符串数组&nbsp;<code>strings</code>，将属于相同移位序列的所有&nbsp;<code>strings[i]</code>&nbsp;进行分组。你可以以 <strong>任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">strings = ["abc","bcd","acef","xyz","az","ba","a","z"]</span></p>

<p><strong>输出：</strong><span class="example-io">[["acef"],["a","z"],["abc","bcd","xyz"],["az","ba"]]</span></p>

<p>&nbsp;</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">strings = ["a"]</span></p>

<p><strong>输出：</strong><span class="example-io">[["a"]]</span></p>

<p>&nbsp;</p>
</div>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= strings.length &lt;= 200</code></li>
	<li><code>1 &lt;= strings[i].length &lt;= 50</code></li>
	<li><code>strings[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 同一移位组的字符串，相邻字母差值序列相同。把每个串平移到以 $a$ 开头，即可作为分组键。
>
> 哈希表按该规范串归类，最后输出各组。

我们用一个哈希表 $g$ 来存储每个字符串移位后且首位为 '`a`' 的字符串。即 $g[t]$ 表示所有字符串移位后字符串为 $t$ 的字符串集合。

我们遍历每个字符串，对于每个字符串，我们计算其移位后的字符串 $t$，然后将其加入到 $g[t]$ 中。

最后，我们将 $g$ 中的所有值取出来，即为答案。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Strings in one shift group share the same sequence of letter gaps. Translating each string so that it starts with $a$ yields a grouping key.
>
> A hash map buckets by that canonical form, and the buckets are the answer.

We use a hash table $g$ to store each string after shifting and with the first character as '`a`'. That is, $g[t]$ represents the set of all strings that become $t$ after shifting.

We iterate through each string. For each string, we calculate its shifted string $t$, and then add it to $g[t]$.

Finally, we take out all the values in $g$, which is the answer.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the sum of the lengths of all strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 strings"]) --> A["初始化哈希表 groups 存放分组"]
    A --> B["遍历每个字符串 s"]
    B --> C["计算首字母到 'a' 的循环偏移量 shift"]
    C --> D["将 s 每个字母按 shift 模 26 平移得规范键 key"]
    D --> E["将原串 s 加入 groups[key] 列表"]
    E --> B
    B --> Z(["输出 groups 的全部值列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[249 Group Shifted Strings.js](./249%20Group%20Shifted%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/group-shifted-strings/description/
 */

/**
 * @param {string[]} strings
 * @return {string[][]}
 */
var groupStrings = function(strings) {
  const groups = new Map();

  for (const str of strings) {
    const key = getShiftKey(str);
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(str);
  }

  return Array.from(groups.values());

  function getShiftKey(str) {
    if (str.length === 1) return 'single';
    const key = [];
    for (let i = 1; i < str.length; i++) {
      let diff = str.charCodeAt(i) - str.charCodeAt(i - 1);
      if (diff < 0) diff += 26;
      key.push(diff);
    }
    return key.join(',');
  }
};
```

### Go

> 源码：[249 Group Shifted Strings.go](./249%20Group%20Shifted%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/group-shifted-strings/description/

func groupStrings(strings []string) [][]string {
	g := make(map[string][]string)
	for _, s := range strings {
		t := []byte(s)
		diff := t[0] - 'a'
		for i := range t {
			t[i] -= diff
			if t[i] < 'a' {
				t[i] += 26
			}
		}
		g[string(t)] = append(g[string(t)], s)
	}
	ans := make([][]string, 0, len(g))
	for _, v := range g {
		ans = append(ans, v)
	}
	return ans
}
```

### Rust

> 源码：[249 Group Shifted Strings.rs](./249%20Group%20Shifted%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/group-shifted-strings/description/

use std::collections::HashMap;

impl Solution {
    pub fn group_strings(strings: Vec<String>) -> Vec<Vec<String>> {
        let mut hm: HashMap<Vec<u8>, Vec<String>> = HashMap::new();
        for s in strings {
            let mut v: Vec<u8> = s.bytes().collect();
            v = v.iter().map(|b| (b + 26 - v[0]) % 26).collect();
            hm.entry(v).or_default().push(s);
        }
        hm.into_iter().map(|(_, v)| v).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #249](https://leetcode.cn/problems/group-shifted-strings/description/) · [LeetCode #249](https://leetcode.com/problems/group-shifted-strings/description/)。
