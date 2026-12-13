# [3913. 按频率对元音排序 (Sort Vowels by Frequency)](https://leetcode.cn/problems/sort-vowels-by-frequency/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-vowels-by-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-vowels-by-frequency/description/) | 源码：[JavaScript](./3913%20Sort%20Vowels%20by%20Frequency.js) · [Go](./3913%20Sort%20Vowels%20by%20Frequency.go) · [Rust](./3913%20Sort%20Vowels%20by%20Frequency.rs)

## 题目描述

<p data-end="271" data-start="95">给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>仅重新排列字符串中的<strong>&nbsp;元音字母</strong>，使它们按照出现频率的&nbsp;<strong>非递增&nbsp;</strong>顺序排列。</p>

<p>如果多个元音字母的&nbsp;<strong>出现频率&nbsp;</strong>相同，则按照它们在 <code>s</code> 中&nbsp;<strong>首次出现&nbsp;</strong>的位置排序。</p>

<p>返回修改后的字符串。</p>

<p>元音字母为 <code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code> 和 <code>'u'</code>。</p>

<p>字母的&nbsp;<strong>出现频率&nbsp;</strong>是指它在字符串中出现的次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "leetcode"</span></p>

<p><strong>输出：</strong> <span class="example-io">"leetcedo"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符串中的元音字母为 <code>['e', 'e', 'o', 'e']</code>，其出现频率为：<code>e = 3</code>，<code>o = 1</code>。</li>
	<li>按出现频率非递增排序后，再放回原来的元音位置，得到 <code>"leetcedo"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aeiaaioooa"</span></p>

<p><strong>输出：</strong> <span class="example-io">"aaaaoooiie"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符串中的元音字母为 <code>['a', 'e', 'i', 'a', 'a', 'i', 'o', 'o', 'o', 'a']</code>，其出现频率为：<code>a = 4</code>，<code>o = 3</code>，<code>i = 2</code>，<code>e = 1</code>。</li>
	<li>按出现频率非递增排序后，再放回原来的元音位置，得到 <code>"aaaaoooiie"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "baeiou"</span></p>

<p><strong>输出：</strong> <span class="example-io">"baeiou"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>每个元音字母都恰好出现一次，因此它们的出现频率相同。</li>
	<li>所以它们会按照首次出现的位置保持相对顺序，字符串保持不变。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 自定义排序

> **思考**
>
> 若对整串排序再写回，辅音位置会被打乱。题目只重排元音，且同频时须保持各元音首次出现的相对顺序。
>
> 先扫描一遍，用计数器统计元音频次，并把首次出现的元音依次记入列表，再按频次非增排序该列表。第二次扫描时，用指针按排序后的顺序消耗次数，把原元音位替换为当前应写入的字母。
>
> 辅音原位不动，频次耗尽则指针右移，保证高频元音优先填满。

我们可以用一个哈希表 $\textit{cnt}$ 来记录每个元音字母的出现频率。我们还需要一个列表 $\textit{vowels}$ 来记录字符串中出现过的元音字母，按照它们在字符串中首次出现的位置排序。

我们对 $\textit{vowels}$ 列表进行自定义排序，按照出现频率的非递增顺序排序。

最后，我们遍历字符串，将元音字母替换为 $\textit{vowels}$ 列表中对应的字母，并更新哈希表中的频率。当某个元音字母的频率变为 0 时，我们就将 $\textit{vowels}$ 列表中的指针向后移动一位。

时间复杂度 $O(n + |\Sigma| \log |\Sigma|)$，空间复杂度 $O(n + |\Sigma|)$。其中 $n$ 是字符串的长度，而 $\Sigma$ 是字符串中出现过的元音字母集合。

## Solution Explanation (English)

### Solution 1: Counting + Custom Sorting

> **Thinking**
>
> Sorting the whole string would move consonants. Only vowels are rearranged, and ties must keep the relative order of first appearances.
>
> A first scan counts vowel frequencies and records each vowel at its first occurrence; that list is then sorted by frequency decreasing. A second scan consumes the sorted list with a pointer, writing the current vowel onto original vowel positions.
>
> Consonants stay put; when a vowel's remaining count hits zero the pointer advances, so higher-frequency vowels are written first.

We can use a hash table $\textit{cnt}$ to record the frequency of each vowel. We also need a list $\textit{vowels}$ to store the vowels that appear in the string, ordered by their first occurrence.

We then sort the $\textit{vowels}$ list with a custom comparator: vowels are sorted in non-increasing order of their frequency.

Finally, we traverse the string, replacing each vowel with the corresponding letter from the $\textit{vowels}$ list, and update the frequency in the hash table. When the frequency of a vowel becomes 0, we move the pointer in the $\textit{vowels}$ list forward by one.

The time complexity is $O(n + |\Sigma| \log |\Sigma|)$, and the space complexity is $O(n + |\Sigma|)$, where $n$ is the length of the string and $\Sigma$ is the set of vowels that appear in the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["扫描统计各元音频次 cnt，并按首次出现顺序记入列表 vowels"]
    A --> B["按 cnt 频次降序对 vowels 稳定排序"]
    B --> C["二次遍历 s，用指针 ptr 指向当前待填充元音"]
    C --> D{"当前字符为元音?"}
    D -->|"是"| E["填入 vowels[ptr]，消耗其次数并在耗尽时 ptr 右移"]
    D -->|"否"| F["辅音原位保留"]
    E --> C
    F --> C
    C -->|"扫描完毕"| Z(["返回重排后的字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3913 Sort Vowels by Frequency.js](./3913%20Sort%20Vowels%20by%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-vowels-by-frequency/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function sortVowels(s) {
    const st = new Set('aeiou');
    const vowels = [];
    const cnt = new Map();
    for (const c of s){
        if (!st.has(c)) {
            continue;
        }
        if (!cnt.has(c)) {
            vowels.push(c);
        }
        cnt.set(c, (cnt.get(c) || 0) + 1);
    }
    vowels.sort((a, b)=>(cnt.get(b) || 0) - (cnt.get(a) || 0));
    const ans = s.split('');
    let i = 0;
    for(let k = 0; k < s.length; k++){
        let c = s[k];
        if (!st.has(c)) {
            continue;
        }
        c = vowels[i];
        ans[k] = c;
        cnt.set(c, (cnt.get(c) || 0) - 1);
        if (cnt.get(c) === 0) {
            i++;
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[3913 Sort Vowels by Frequency.go](./3913%20Sort%20Vowels%20by%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/sort-vowels-by-frequency/description/

func sortVowels(s string) string {
	st := map[rune]bool{'a': true, 'e': true, 'i': true, 'o': true, 'u': true}
	var vowels []rune
	cnt := make(map[rune]int)
	for _, c := range s {
		if !st[c] {
			continue
		}
		if _, ok := cnt[c]; !ok {
			vowels = append(vowels, c)
		}
		cnt[c]++
	}
	sort.Slice(vowels, func(i, j int) bool {
		return cnt[vowels[i]] > cnt[vowels[j]]
	})
	ans := []rune(s)
	i := 0
	for k, c := range s {
		if !st[c] {
			continue
		}
		char := vowels[i]
		ans[k] = char
		cnt[char]--
		if cnt[char] == 0 {
			i++
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[3913 Sort Vowels by Frequency.rs](./3913%20Sort%20Vowels%20by%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-vowels-by-frequency/description/

use std::cmp::Reverse;

impl Solution {
    pub fn sort_vowels(s: String) -> String {
        let mut s = s.into_bytes();
        let mut states = b"aeiou".map(|c| (0_u32, u32::MAX, c));

        (0..).zip(&s).for_each(|(i, c)| {
            let state = &mut states[match c {
                b'a' => 0,
                b'e' => 1,
                b'i' => 2,
                b'o' => 3,
                b'u' => 4,
                _ => return,
            }];

            state.0 += 1;

            if state.1 == u32::MAX {
                state.1 = i;
            }
        });

        states.sort_unstable_by_key(|state| (Reverse(state.0), state.1));

        let mut cursor = 0;

        for c in &mut s {
            if matches!(c, b'a' | b'e' | b'i' | b'o' | b'u') {
                let state = loop {
                    let state = &mut states[cursor];

                    if state.0 == 0 {
                        cursor += 1;
                    } else {
                        break state;
                    }
                };

                state.0 -= 1;
                *c = state.2;
            }
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3913](https://leetcode.cn/problems/sort-vowels-by-frequency/description/) · [LeetCode #3913](https://leetcode.com/problems/sort-vowels-by-frequency/description/)。
