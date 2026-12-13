# [3606. 优惠券校验器 (Coupon Code Validator)](https://leetcode.cn/problems/coupon-code-validator/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/coupon-code-validator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/coupon-code-validator/description/) | 源码：[JavaScript](./3606%20Coupon%20Code%20Validator.js) · [Go](./3606%20Coupon%20Code%20Validator.go) · [Rust](./3606%20Coupon%20Code%20Validator.rs)

## 题目描述

<p>给你三个长度为 <code>n</code> 的数组，分别描述 <code>n</code> 个优惠券的属性：<code>code</code>、<code>businessLine</code> 和 <code>isActive</code>。其中，第 <code>i</code> 个优惠券具有以下属性：</p>

<ul>
	<li><code>code[i]</code>：一个 <strong>字符串</strong>，表示优惠券的标识符。</li>
	<li><code>businessLine[i]</code>：一个 <strong>字符串</strong>，表示优惠券所属的业务类别。</li>
	<li><code>isActive[i]</code>：一个 <strong>布尔值</strong>，表示优惠券是否当前有效。</li>
</ul>

<p>当以下所有条件都满足时，优惠券被认为是&nbsp;<strong>有效的&nbsp;</strong>：</p>

<ol>
	<li><code>code[i]</code> 不能为空，并且仅由字母数字字符（a-z、A-Z、0-9）和下划线（<code>_</code>）组成。</li>
	<li><code>businessLine[i]</code> 必须是以下四个类别之一：<code>"electronics"</code>、<code>"grocery"</code>、<code>"pharmacy"</code>、<code>"restaurant"</code>。</li>
	<li><code>isActive[i]</code> 为 <strong>true&nbsp;</strong>。</li>
</ol>

<p>返回所有&nbsp;<strong>有效优惠券的标识符&nbsp;</strong>组成的数组，按照以下规则排序：</p>

<ul>
	<li>先按照其 <strong>businessLine</strong> 的顺序排序：<code>"electronics"</code>、<code>"grocery"</code>、<code>"pharmacy"</code>、<code>"restaurant"</code>。</li>
	<li>在每个类别内，再按照 <strong>标识符的字典序（升序）</strong>排序。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">code = ["SAVE20","","PHARMA5","SAVE@20"], businessLine = ["restaurant","grocery","pharmacy","restaurant"], isActive = [true,true,true,true]</span></p>

<p><strong>输出：</strong> <span class="example-io">["PHARMA5","SAVE20"]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个优惠券有效。</li>
	<li>第二个优惠券的标识符为空（无效）。</li>
	<li>第三个优惠券有效。</li>
	<li>第四个优惠券的标识符包含特殊字符 <code>@</code>（无效）。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">code = ["GROCERY15","ELECTRONICS_50","DISCOUNT10"], businessLine = ["grocery","electronics","invalid"], isActive = [false,true,true]</span></p>

<p><strong>输出：</strong> <span class="example-io">["ELECTRONICS_50"]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个优惠券无效，因为它未激活。</li>
	<li>第二个优惠券有效。</li>
	<li>第三个优惠券无效，因为其业务类别无效。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == code.length == businessLine.length == isActive.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= code[i].length, businessLine[i].length &lt;= 100</code></li>
	<li><code>code[i]</code> 和 <code>businessLine[i]</code> 由可打印的 ASCII 字符组成。</li>
	<li><code>isActive[i]</code> 的值为 <code>true</code> 或 <code>false</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n\le 100$，直接按规则过滤即可，无需更复杂的索引结构。有效券须标识符非空且仅含字母、数字与下划线，业务属于给定四类，且处于激活状态。
>
> 先收集满足条件的下标，再按 $(\textit{businessLine},\textit{code})$ 排序，最后按下标取出标识符。排序键与题目的类别优先级、字典序要求一致。

我们可以直接模拟题目中的条件来筛选出有效的优惠券。具体步骤如下：

1. **检查标识符**：对于每个优惠券的标识符，检查它是否非空，并且只包含字母、数字和下划线。
2. **检查业务类别**：检查每个优惠券的业务类别是否属于给定的四个有效类别之一。
3. **检查激活状态**：检查每个优惠券是否处于激活状态。
4. **收集有效优惠券**：将所有满足上述条件的优惠券的 id 收集起来。
5. **排序**：根据业务类别和标识符对有效优惠券进行排序。
6. **返回结果**：返回排序后的有效优惠券的标识符列表。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是优惠券的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> With $n\le 100$, filtering by the stated rules is enough. A valid coupon has a non-empty identifier of letters, digits, and underscores, a business line among the four allowed values, and an active flag.
>
> Collect qualifying indices, sort them by $(\textit{businessLine},\textit{code})$, then emit the identifiers. The sort keys match the required category order and lexicographic tie-break.

We can directly simulate the conditions described in the problem to filter out valid coupons. The specific steps are as follows:

1. **Check Identifier**: For each coupon's identifier, check whether it is non-empty and contains only letters, digits, and underscores.
2. **Check Business Category**: Check whether each coupon's business category belongs to one of the four valid categories.
3. **Check Activation Status**: Check whether each coupon is active.
4. **Collect Valid Coupons**: Collect the ids of all coupons that satisfy the above conditions.
5. **Sort**: Sort the valid coupons by business category and identifier.
6. **Return Result**: Return the list of identifiers of the sorted valid coupons.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of coupons.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 code、businessLine 与 isActive"]) --> A["初始化有效下标列表与合法业务集合"]
    A --> B["逐个检查优惠券是否激活且业务合法"]
    B --> C["校验标识符非空且仅含字母数字与下划线"]
    C --> D{"全部条件满足?"}
    D -->|"是"| E["收集下标 i 到有效列表"]
    D -->|"否"| B
    E --> F["按 (businessLine, code) 字典序排序下标"]
    F --> Z(["按排序后顺序提取优惠券码返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3606 Coupon Code Validator.js](./3606%20Coupon%20Code%20Validator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/coupon-code-validator/description/
 */

/**
 * @param {string[]} code
 * @param {string[]} businessLine
 * @param {boolean[]} isActive
 * @return {string[]}
 */
function validateCoupons(code, businessLine, isActive) {
    const idx = [];
    const bs = new Set([
        'electronics',
        'grocery',
        'pharmacy',
        'restaurant'
    ]);
    const check = (s)=>{
        if (s.length === 0) return false;
        for(let i = 0; i < s.length; i++){
            const c = s[i];
            if (!/[a-zA-Z0-9_]/.test(c)) {
                return false;
            }
        }
        return true;
    };
    for(let i = 0; i < code.length; i++){
        if (isActive[i] && bs.has(businessLine[i]) && check(code[i])) {
            idx.push(i);
        }
    }
    idx.sort((i, j)=>{
        if (businessLine[i] !== businessLine[j]) {
            return businessLine[i] < businessLine[j] ? -1 : 1;
        }
        return code[i] < code[j] ? -1 : 1;
    });
    return idx.map((i)=>code[i]);
}
```

### Go

> 源码：[3606 Coupon Code Validator.go](./3606%20Coupon%20Code%20Validator.go)

```go
// @desc see:https://leetcode.com/problems/coupon-code-validator/description/

func validateCoupons(code []string, businessLine []string, isActive []bool) []string {
	idx := []int{}
	bs := map[string]struct{}{
		"electronics": {},
		"grocery":     {},
		"pharmacy":    {},
		"restaurant":  {},
	}

	check := func(s string) bool {
		if len(s) == 0 {
			return false
		}
		for _, c := range s {
			if !unicode.IsLetter(c) && !unicode.IsDigit(c) && c != '_' {
				return false
			}
		}
		return true
	}

	for i := range code {
		if isActive[i] {
			if _, ok := bs[businessLine[i]]; ok && check(code[i]) {
				idx = append(idx, i)
			}
		}
	}

	sort.Slice(idx, func(i, j int) bool {
		if businessLine[idx[i]] != businessLine[idx[j]] {
			return businessLine[idx[i]] < businessLine[idx[j]]
		}
		return code[idx[i]] < code[idx[j]]
	})

	ans := make([]string, 0, len(idx))
	for _, i := range idx {
		ans = append(ans, code[i])
	}
	return ans
}
```

### Rust

> 源码：[3606 Coupon Code Validator.rs](./3606%20Coupon%20Code%20Validator.rs)

```rust
// @desc see:https://leetcode.com/problems/coupon-code-validator/description/

use std::collections::HashSet;

impl Solution {
    pub fn validate_coupons(
        code: Vec<String>,
        business_line: Vec<String>,
        is_active: Vec<bool>,
    ) -> Vec<String> {
        fn check(s: &str) -> bool {
            if s.is_empty() {
                return false;
            }
            s.chars().all(|c| c.is_ascii_alphanumeric() || c == '_')
        }

        let bs: HashSet<&str> = ["electronics", "grocery", "pharmacy", "restaurant"]
            .iter()
            .copied()
            .collect();

        let mut idx: Vec<usize> = Vec::new();
        for i in 0..code.len() {
            if is_active[i] && bs.contains(business_line[i].as_str()) && check(&code[i]) {
                idx.push(i);
            }
        }

        idx.sort_by(|&i, &j| {
            let cmp = business_line[i].cmp(&business_line[j]);
            if cmp == std::cmp::Ordering::Equal {
                code[i].cmp(&code[j])
            } else {
                cmp
            }
        });

        idx.into_iter().map(|i| code[i].clone()).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3606](https://leetcode.cn/problems/coupon-code-validator/description/) · [LeetCode #3606](https://leetcode.com/problems/coupon-code-validator/description/)。
