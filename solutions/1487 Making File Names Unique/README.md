# [1487. 保证文件名唯一 (Making File Names Unique)](https://leetcode.cn/problems/making-file-names-unique/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/making-file-names-unique/description/) · [LeetCode 英文题面](https://leetcode.com/problems/making-file-names-unique/description/) | 源码：[JavaScript](./1487%20Making%20File%20Names%20Unique.js) · [Go](./1487%20Making%20File%20Names%20Unique.go) · [Rust](./1487%20Making%20File%20Names%20Unique.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串数组 <code>names</code> 。你将会在文件系统中创建 <code>n</code> 个文件夹：在第 <code>i</code> 分钟，新建名为 <code>names[i]</code> 的文件夹。</p>

<p>由于两个文件 <strong>不能</strong> 共享相同的文件名，因此如果新建文件夹使用的文件名已经被占用，系统会以 <code>(k)</code> 的形式为新文件夹的文件名添加后缀，其中 <code>k</code> 是能保证文件名唯一的 <strong>最小正整数</strong> 。</p>

<p>返回长度为<em> <code>n</code></em> 的字符串数组，其中 <code>ans[i]</code> 是创建第 <code>i</code> 个文件夹时系统分配给该文件夹的实际名称。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>names = [&quot;pes&quot;,&quot;fifa&quot;,&quot;gta&quot;,&quot;pes(2019)&quot;]
<strong>输出：</strong>[&quot;pes&quot;,&quot;fifa&quot;,&quot;gta&quot;,&quot;pes(2019)&quot;]
<strong>解释：</strong>文件系统将会这样创建文件名：
&quot;pes&quot; --&gt; 之前未分配，仍为 &quot;pes&quot;
&quot;fifa&quot; --&gt; 之前未分配，仍为 &quot;fifa&quot;
&quot;gta&quot; --&gt; 之前未分配，仍为 &quot;gta&quot;
&quot;pes(2019)&quot; --&gt; 之前未分配，仍为 &quot;pes(2019)&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>names = [&quot;gta&quot;,&quot;gta(1)&quot;,&quot;gta&quot;,&quot;avalon&quot;]
<strong>输出：</strong>[&quot;gta&quot;,&quot;gta(1)&quot;,&quot;gta(2)&quot;,&quot;avalon&quot;]
<strong>解释：</strong>文件系统将会这样创建文件名：
&quot;gta&quot; --&gt; 之前未分配，仍为 &quot;gta&quot;
&quot;gta(1)&quot; --&gt; 之前未分配，仍为 &quot;gta(1)&quot;
&quot;gta&quot; --&gt; 文件名被占用，系统为该名称添加后缀 (k)，由于 &quot;gta(1)&quot; 也被占用，所以 k = 2 。实际创建的文件名为 &quot;gta(2)&quot; 。
&quot;avalon&quot; --&gt; 之前未分配，仍为 &quot;avalon&quot;
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>names = [&quot;onepiece&quot;,&quot;onepiece(1)&quot;,&quot;onepiece(2)&quot;,&quot;onepiece(3)&quot;,&quot;onepiece&quot;]
<strong>输出：</strong>[&quot;onepiece&quot;,&quot;onepiece(1)&quot;,&quot;onepiece(2)&quot;,&quot;onepiece(3)&quot;,&quot;onepiece(4)&quot;]
<strong>解释：</strong>当创建最后一个文件夹时，最小的正有效 k 为 4 ，文件名变为 &quot;onepiece(4)&quot;。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>names = [&quot;wano&quot;,&quot;wano&quot;,&quot;wano&quot;,&quot;wano&quot;]
<strong>输出：</strong>[&quot;wano&quot;,&quot;wano(1)&quot;,&quot;wano(2)&quot;,&quot;wano(3)&quot;]
<strong>解释：</strong>每次创建文件夹 &quot;wano&quot; 时，只需增加后缀中 k 的值即可。</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>names = [&quot;kaido&quot;,&quot;kaido(1)&quot;,&quot;kaido&quot;,&quot;kaido(1)&quot;]
<strong>输出：</strong>[&quot;kaido&quot;,&quot;kaido(1)&quot;,&quot;kaido(2)&quot;,&quot;kaido(1)(1)&quot;]
<strong>解释：</strong>注意，如果含后缀文件名被占用，那么系统也会按规则在名称后添加新的后缀 (k) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= names.length &lt;= 5 * 10^4</code></li>
	<li><code>1 &lt;= names[i].length &lt;= 20</code></li>
	<li><code>names[i]</code> 由小写英文字母、数字和/或圆括号组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n\le 5\times 10^4$，需按出现顺序分配不冲突的文件名。哈希表记下每个名字下一次可尝试的后缀 $k$，冲突则试 $\textit{name}(k),\textit{name}(k+1),\ldots$ 直到未占用，并更新该前缀的下一个 $k$。

我们可以用哈希表 $d$ 记录每个文件夹的最小可用编号，其中 $d[\textit{name}] = k$ 表示文件夹 $\textit{name}$ 的最小可用编号为 $k$。初始时， $d$ 中没有任何文件夹，因此 $d$ 为空。

接下来遍历文件夹数组，对于每个文件名 $\textit{name}$：

- 如果 $\textit{name}$ 在 $d$ 中，说明文件夹 $\textit{name}$ 已经存在，我们需要找到一个新的文件夹名字。我们可以不断地尝试 $\textit{name}(k)$，其中 $k$ 从 $d[\textit{name}]$ 开始，直到找到一个文件夹名字 $\textit{name}(k)$ 不存在于 $d$ 中为止。我们将 $\textit{name}(k)$ 加入 $d$ 中，并将 $d[\textit{name}]$ 更新为 $k + 1$。然后我们将 $\textit{name}$ 更新为 $\textit{name}(k)$。
- 如果 $\textit{name}$ 不在 $d$ 中，我们可以直接将 $\textit{name}$ 加入 $d$ 中，并将 $d[\textit{name}]$ 更新为 $1$。
- 接着我们将 $\textit{name}$ 加入答案数组。然后继续遍历下一个文件名。

遍历完所有文件名后，我们即可得到答案数组。

> 在以下代码实现中，我们直接修改文件名数组 $\textit{names}$，而不使用额外的答案数组。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为数组 $\textit{names}$ 中所有文件名的长度之和。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> $n\le 5\times 10^4$. Assign names in order without clashes. A map stores the next suffix $k$ to try; on a collision, probe $\textit{name}(k),\textit{name}(k+1),\ldots$ until free, then bump $k$.

We can use a hash table $d$ to record the minimum available index for each folder name, where $d[\textit{name}] = k$ means the minimum available index for the folder $\textit{name}$ is $k$. Initially, $d$ is empty since there are no folders.

Next, we iterate through the folder names array. For each file name $\textit{name}$:

- If $\textit{name}$ is already in $d$, it means the folder $\textit{name}$ already exists, and we need to find a new folder name. We can keep trying $\textit{name}(k)$, where $k$ starts from $d[\textit{name}]$, until we find a folder name $\textit{name}(k)$ that does not exist in $d$. We add $\textit{name}(k)$ to $d$, update $d[\textit{name}]$ to $k + 1$, and then update $\textit{name}$ to $\textit{name}(k)$.
- If $\textit{name}$ is not in $d$, we can directly add $\textit{name}$ to $d$ and set $d[\textit{name}]$ to $1$.
- Then, we add $\textit{name}$ to the answer array and continue to the next file name.

After traversing all file names, we obtain the answer array.

> In the code implementation below, we directly modify the $\textit{names}$ array without using an extra answer array.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the sum of the lengths of all file names in the $\textit{names}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 names 字符串数组"]) --> A["初始化可用后缀表 d"]
    A --> B["遍历文件名 name"]
    B --> C{"d 中已存在 name?"}
    C -->|"否"| D["直接保留 name 并记 d[name] = 1"]
    C -->|"是"| E["取 k = d[name] 递增试探直到 name(k) 未在 d 中"]
    E --> F["更新 d[name] = k + 1，记 d[name(k)] = 1"]
    D --> Z(["遍历结束返回结果数组"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1487 Making File Names Unique.js](./1487%20Making%20File%20Names%20Unique.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/making-file-names-unique/description/
 */

/**
 * @param {string[]} names
 * @return {string[]}
 */
function getFolderNames(names) {
    let d = new Map();
    for(let i = 0; i < names.length; ++i){
        if (d.has(names[i])) {
            let k = d.get(names[i]) || 0;
            while(d.has(names[i] + '(' + k + ')')){
                ++k;
            }
            d.set(names[i], k);
            names[i] += '(' + k + ')';
        }
        d.set(names[i], 1);
    }
    return names;
}
```

### Go

> 源码：[1487 Making File Names Unique.go](./1487%20Making%20File%20Names%20Unique.go)

```go
// @desc see:https://leetcode.com/problems/making-file-names-unique/description/

func getFolderNames(names []string) []string {
	d := map[string]int{}
	for i, name := range names {
		if k, ok := d[name]; ok {
			for {
				newName := fmt.Sprintf("%s(%d)", name, k)
				if d[newName] == 0 {
					d[name] = k + 1
					names[i] = newName
					break
				}
				k++
			}
		}
		d[names[i]] = 1
	}
	return names
}
```

### Rust

> 源码：[1487 Making File Names Unique.rs](./1487%20Making%20File%20Names%20Unique.rs)

```rust
// @desc see:https://leetcode.com/problems/making-file-names-unique/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::hash::{Hash, Hasher};
use std::str;

const MAX_NAME_LENGTH: usize = 23;

#[derive(Clone)]
struct Name {
    buffer: [u8; MAX_NAME_LENGTH],
    length: u8,
}

impl Name {
    fn new(name: &[u8]) -> Self {
        let n = name.len();

        assert!(n <= MAX_NAME_LENGTH);

        let mut result = Self {
            buffer: [0; MAX_NAME_LENGTH],
            length: n as _,
        };

        result.buffer[..n].copy_from_slice(name);

        result
    }

    fn as_slice(&self) -> &[u8] {
        &self.buffer[..usize::from(self.length)]
    }
}

impl PartialEq for Name {
    fn eq(&self, other: &Self) -> bool {
        self.as_slice() == other.as_slice()
    }
}

impl Eq for Name {}

impl Hash for Name {
    fn hash<H: Hasher>(&self, state: &mut H) {
        self.as_slice().hash(state);
        self.length.hash(state);
    }
}

impl Solution {
    pub fn get_folder_names(names: Vec<String>) -> Vec<String> {
        use std::io::Write;

        let mut names = names;
        let mut used = HashMap::<Name, u32>::new();

        for name in &mut names {
            let stack_name = Name::new(name.as_bytes());

            match used.entry(stack_name.clone()) {
                Entry::Occupied(entry) => {
                    let mut temp_stack_name = stack_name.clone();
                    let mut i = *entry.get();
                    let mut base_length = usize::from(temp_stack_name.length);

                    temp_stack_name.buffer[base_length] = b'(';

                    base_length += 1;

                    loop {
                        let mut writer = &mut temp_stack_name.buffer[base_length..];

                        write!(writer, "{i})").unwrap();

                        temp_stack_name.length = (MAX_NAME_LENGTH - writer.len()) as _;

                        match used.entry(temp_stack_name.clone()) {
                            Entry::Occupied(_) => i += 1,
                            Entry::Vacant(entry) => {
                                entry.insert(1);

                                break;
                            }
                        }
                    }

                    used.insert(stack_name, i);

                    name.push_str(
                        str::from_utf8(&temp_stack_name.buffer[base_length - 1..usize::from(temp_stack_name.length)])
                            .unwrap(),
                    );
                }
                Entry::Vacant(entry) => {
                    entry.insert(1);
                }
            }
        }

        names
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1487](https://leetcode.cn/problems/making-file-names-unique/description/) · [LeetCode #1487](https://leetcode.com/problems/making-file-names-unique/description/)。
