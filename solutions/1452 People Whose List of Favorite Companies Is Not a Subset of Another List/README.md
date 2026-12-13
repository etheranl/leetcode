# [1452. 收藏清单 (People Whose List of Favorite Companies Is Not a Subset of Another List)](https://leetcode.cn/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/) | 源码：[JavaScript](./1452%20People%20Whose%20List%20of%20Favorite%20Companies%20Is%20Not%20a%20Subset%20of%20Another%20List.js) · [Go](./1452%20People%20Whose%20List%20of%20Favorite%20Companies%20Is%20Not%20a%20Subset%20of%20Another%20List.go) · [Rust](./1452%20People%20Whose%20List%20of%20Favorite%20Companies%20Is%20Not%20a%20Subset%20of%20Another%20List.rs)

## 题目描述

<p>给你一个数组 <code>favoriteCompanies</code> ，其中 <code>favoriteCompanies[i]</code> 是第 <code>i</code> 名用户收藏的公司清单（<strong>下标从 0 开始</strong>）。</p>

<p>请找出不是其他任何人收藏的公司清单的子集的收藏清单，并返回该清单下标<em>。</em>下标需要按升序排列<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>favoriteCompanies = [[&quot;leetcode&quot;,&quot;google&quot;,&quot;facebook&quot;],[&quot;google&quot;,&quot;microsoft&quot;],[&quot;google&quot;,&quot;facebook&quot;],[&quot;google&quot;],[&quot;amazon&quot;]]
<strong>输出：</strong>[0,1,4] 
<strong>解释：</strong>
favoriteCompanies[2]=[&quot;google&quot;,&quot;facebook&quot;] 是 favoriteCompanies[0]=[&quot;leetcode&quot;,&quot;google&quot;,&quot;facebook&quot;] 的子集。
favoriteCompanies[3]=[&quot;google&quot;] 是 favoriteCompanies[0]=[&quot;leetcode&quot;,&quot;google&quot;,&quot;facebook&quot;] 和 favoriteCompanies[1]=[&quot;google&quot;,&quot;microsoft&quot;] 的子集。
其余的收藏清单均不是其他任何人收藏的公司清单的子集，因此，答案为 [0,1,4] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>favoriteCompanies = [[&quot;leetcode&quot;,&quot;google&quot;,&quot;facebook&quot;],[&quot;leetcode&quot;,&quot;amazon&quot;],[&quot;facebook&quot;,&quot;google&quot;]]
<strong>输出：</strong>[0,1] 
<strong>解释：</strong>favoriteCompanies[2]=[&quot;facebook&quot;,&quot;google&quot;] 是 favoriteCompanies[0]=[&quot;leetcode&quot;,&quot;google&quot;,&quot;facebook&quot;] 的子集，因此，答案为 [0,1] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>favoriteCompanies = [[&quot;leetcode&quot;],[&quot;google&quot;],[&quot;facebook&quot;],[&quot;amazon&quot;]]
<strong>输出：</strong>[0,1,2,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;favoriteCompanies.length &lt;= 100</code></li>
	<li><code>1 &lt;=&nbsp;favoriteCompanies[i].length &lt;= 500</code></li>
	<li><code>1 &lt;=&nbsp;favoriteCompanies[i][j].length &lt;= 20</code></li>
	<li><code>favoriteCompanies[i]</code> 中的所有字符串 <strong>各不相同</strong> 。</li>
	<li>用户收藏的公司清单也 <strong>各不相同</strong> ，也就是说，即便我们按字母顺序排序每个清单， <code>favoriteCompanies[i] != favoriteCompanies[j] </code>仍然成立。</li>
	<li>所有字符串仅包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n\le 100$、每人至多 $500$ 家公司，公司名较长。把公司映射成整数后用集合表示清单，再双重循环用子集运算判断是否被他人包含。
>
> 清单互不相同，因此只需检查是否存在 $j\neq i$ 使 $\textit{nums}[i]\subseteq\textit{nums}[j]$。

我们可以将每个公司映射到一个唯一的整数，然后对于每个人，我们将他们收藏的公司转换为整数集合，最后判断是否存在一个人的收藏公司是另一个人的子集。

时间复杂度 $O(nmk + n^2m)$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别是 $\textit{favoriteCompanies}$ 的长度和每个公司清单的平均长度，而 $k$ 是每个公司的平均长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> $n\le 100$ and each list has at most $500$ names. Map company names to integers, store each list as a set, and test subset relations in a double loop.
>
> Lists are unique, so person $i$ stays if no $j\neq i$ satisfies $\textit{nums}[i]\subseteq\textit{nums}[j]$.

We can map each company to a unique integer. Then, for each person, we convert their favorite companies into a set of integers. Finally, we check if the favorite companies of one person are a subset of another person's favorite companies.

The time complexity is $O(nmk + n^2m)$, and the space complexity is $O(nm)$, where $n$ and $m$ are the lengths of $\textit{favoriteCompanies}$ and the average length of each company's list, respectively, and $k$ is the average length of each company.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入各人收藏清单 favoriteCompanies"]) --> A["将所有公司名哈希映射为唯一整数，每人清单转为集合 nums[i]"]
    A --> B["外层枚举人员下标 i = 0 到 n - 1"]
    B --> C["内层检查是否存在另一人 j ≠ i 使 nums[i] ⊆ nums[j]"]
    C --> D{"找到包含自己的其他清单 j?"}
    D -->|"是"| E["下标 i 为子集，不计入答案"]
    D -->|"否"| F["将下标 i 追加到结果列表 ans"]
    E --> G["继续枚举下一个 i 直至结束"]
    F --> G
    G --> Z(["返回升序下标列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1452 People Whose List of Favorite Companies Is Not a Subset of Another List.js](./1452%20People%20Whose%20List%20of%20Favorite%20Companies%20Is%20Not%20a%20Subset%20of%20Another%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/
 */

/**
 * @param {string[][]} favoriteCompanies
 * @return {number[]}
 */
function peopleIndexes(favoriteCompanies) {
    const n = favoriteCompanies.length;
    const d = new Map();
    let idx = 0;
    const nums = Array.from({
        length: n
    }, ()=>new Set());
    for(let i = 0; i < n; i++){
        for (const s of favoriteCompanies[i]){
            if (!d.has(s)) {
                d.set(s, idx++);
            }
            nums[i].add(d.get(s));
        }
    }
    const check = (a, b)=>{
        for (const x of a){
            if (!b.has(x)) {
                return false;
            }
        }
        return true;
    };
    const ans = [];
    for(let i = 0; i < n; i++){
        let ok = true;
        for(let j = 0; j < n && ok; j++){
            if (i !== j && check(nums[i], nums[j])) {
                ok = false;
            }
        }
        if (ok) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[1452 People Whose List of Favorite Companies Is Not a Subset of Another List.go](./1452%20People%20Whose%20List%20of%20Favorite%20Companies%20Is%20Not%20a%20Subset%20of%20Another%20List.go)

```go
// @desc see:https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/

func peopleIndexes(favoriteCompanies [][]string) (ans []int) {
	n := len(favoriteCompanies)
	d := make(map[string]int)
	idx := 0
	nums := make([]map[int]struct{}, n)

	for i := 0; i < n; i++ {
		nums[i] = make(map[int]struct{})
		for _, s := range favoriteCompanies[i] {
			if _, ok := d[s]; !ok {
				d[s] = idx
				idx++
			}
			nums[i][d[s]] = struct{}{}
		}
	}

	check := func(a, b map[int]struct{}) bool {
		for x := range a {
			if _, ok := b[x]; !ok {
				return false
			}
		}
		return true
	}
	for i := 0; i < n; i++ {
		ok := true
		for j := 0; j < n && ok; j++ {
			if i != j && check(nums[i], nums[j]) {
				ok = false
			}
		}
		if ok {
			ans = append(ans, i)
		}
	}

	return
}
```

### Rust

> 源码：[1452 People Whose List of Favorite Companies Is Not a Subset of Another List.rs](./1452%20People%20Whose%20List%20of%20Favorite%20Companies%20Is%20Not%20a%20Subset%20of%20Another%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/

use std::cmp::Reverse;
use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn people_indexes(favorite_companies: Vec<Vec<String>>) -> Vec<i32> {
        let mut ids = HashMap::new();

        let mut favorite_companies = (0..)
            .zip(favorite_companies)
            .map(|(i, list)| {
                (
                    i,
                    list.into_iter()
                        .map(|company| {
                            let candidate = ids.len();

                            *ids.entry(company).or_insert(candidate as u16)
                        })
                        .collect::<HashSet<_>>(),
                )
            })
            .collect::<Vec<_>>();

        favorite_companies.sort_unstable_by_key(|(_, list)| Reverse(list.len()));

        let mut result = Vec::new();

        for (i, list) in &favorite_companies {
            let mut iter = favorite_companies.iter();

            loop {
                if let Some((_, prev)) = iter.next().filter(|(_, prev)| list.len() < prev.len()) {
                    if list.iter().all(|company| prev.contains(company)) {
                        break;
                    }
                } else {
                    result.push(*i);

                    break;
                }
            }
        }

        result.sort_unstable();

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1452](https://leetcode.cn/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/) · [LeetCode #1452](https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/)。
