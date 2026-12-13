# [1773. 统计匹配检索规则的物品数量 (Count Items Matching a Rule)](https://leetcode.cn/problems/count-items-matching-a-rule/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-items-matching-a-rule/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-items-matching-a-rule/description/) | 源码：[JavaScript](./1773%20Count%20Items%20Matching%20a%20Rule.js) · [Go](./1773%20Count%20Items%20Matching%20a%20Rule.go) · [Rust](./1773%20Count%20Items%20Matching%20a%20Rule.rs)

## 题目描述

<p>给你一个数组 <code>items</code> ，其中 <code>items[i] = [type<sub>i</sub>, color<sub>i</sub>, name<sub>i</sub>]</code> ，描述第 <code>i</code> 件物品的类型、颜色以及名称。</p>

<p>另给你一条由两个字符串 <code>ruleKey</code> 和 <code>ruleValue</code> 表示的检索规则。</p>

<p>如果第 <code>i</code> 件物品能满足下述条件之一，则认为该物品与给定的检索规则 <strong>匹配</strong> ：</p>

<ul>
	<li><code>ruleKey == "type"</code> 且 <code>ruleValue == type<sub>i</sub></code> 。</li>
	<li><code>ruleKey == "color"</code> 且 <code>ruleValue == color<sub>i</sub></code> 。</li>
	<li><code>ruleKey == "name"</code> 且 <code>ruleValue == name<sub>i</sub></code> 。</li>
</ul>

<p>统计并返回 <strong>匹配检索规则的物品数量</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>items = [["phone","blue","pixel"],["computer","silver","lenovo"],["phone","gold","iphone"]], ruleKey = "color", ruleValue = "silver"
<strong>输出：</strong>1
<strong>解释：</strong>只有一件物品匹配检索规则，这件物品是 ["computer","silver","lenovo"] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>items = [["phone","blue","pixel"],["computer","silver","phone"],["phone","gold","iphone"]], ruleKey = "type", ruleValue = "phone"
<strong>输出：</strong>2
<strong>解释：</strong>只有两件物品匹配检索规则，这两件物品分别是 ["phone","blue","pixel"] 和 ["phone","gold","iphone"] 。注意，["computer","silver","phone"] 未匹配检索规则。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= items.length <= 10<sup>4</sup></code></li>
	<li><code>1 <= type<sub>i</sub>.length, color<sub>i</sub>.length, name<sub>i</sub>.length, ruleValue.length <= 10</code></li>
	<li><code>ruleKey</code> 等于 <code>"type"</code>、<code>"color"</code> 或 <code>"name"</code></li>
	<li>所有字符串仅由小写字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数模拟

> **思考**
>
> 规则键只有 $\textit{type}/\textit{color}/\textit{name}$ 三种，对应物品三元组的三个下标。扫一遍计数匹配即可。
>
> 用键的首字母映射到 $0/1/2$，统计 $v[i]=\textit{ruleValue}$ 的个数。

由于 `ruleKey` 只可能是 `"type"`、`"color"` 或 `"name"`，我们可以直接取 `ruleKey` 的第一个字符来确定 `item` 的下标 $i$。然后遍历 `items` 数组，统计 `item[i] == ruleValue` 的个数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{items}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The rule key is one of $\textit{type}/\textit{color}/\textit{name}$, i.e. one of the three item fields. A single scan counts matches.
>
> Map the key's first letter to $0/1/2$ and count rows whose field equals $\textit{ruleValue}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 items, ruleKey, ruleValue"]) --> A["映射下标 key: type→0, color→1, name→2"]
    A --> B["初始化计数 ans = 0，遍历每个物品 v"]
    B --> C{"v[key] == ruleValue?"}
    C -->|"是"| D["计数 ans 加 1"]
    C -->|"否"| E["跳过当前物品"]
    D --> Z(["遍历结束返回 ans"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1773 Count Items Matching a Rule.js](./1773%20Count%20Items%20Matching%20a%20Rule.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-items-matching-a-rule/description/
 */

/**
 * @param {string[][]} items
 * @param {string} ruleKey
 * @param {string} ruleValue
 * @return {number}
 */
function countMatches(items, ruleKey, ruleValue) {
    const key = ruleKey === 'type' ? 0 : ruleKey === 'color' ? 1 : 2;
    return items.reduce((r, v)=>r + (v[key] === ruleValue ? 1 : 0), 0);
}
```

### Go

> 源码：[1773 Count Items Matching a Rule.go](./1773%20Count%20Items%20Matching%20a%20Rule.go)

```go
// @desc see:https://leetcode.com/problems/count-items-matching-a-rule/description/

func countMatches(items [][]string, ruleKey string, ruleValue string) (ans int) {
	i := map[byte]int{'t': 0, 'c': 1, 'n': 2}[ruleKey[0]]
	for _, v := range items {
		if v[i] == ruleValue {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1773 Count Items Matching a Rule.rs](./1773%20Count%20Items%20Matching%20a%20Rule.rs)

```rust
// @desc see:https://leetcode.com/problems/count-items-matching-a-rule/description/

impl Solution {
    pub fn count_matches(items: Vec<Vec<String>>, rule_key: String, rule_value: String) -> i32 {
        let key = if rule_key == "type" {
            0
        } else if rule_key == "color" {
            1
        } else {
            2
        };
        items.iter().filter(|v| v[key] == rule_value).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1773](https://leetcode.cn/problems/count-items-matching-a-rule/description/) · [LeetCode #1773](https://leetcode.com/problems/count-items-matching-a-rule/description/)。
