# [609. 在系统中查找重复文件 (Find Duplicate File in System)](https://leetcode.cn/problems/find-duplicate-file-in-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-duplicate-file-in-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-duplicate-file-in-system/description/) | 源码：[JavaScript](./609%20Find%20Duplicate%20File%20in%20System.js) · [Go](./609%20Find%20Duplicate%20File%20in%20System.go) · [Rust](./609%20Find%20Duplicate%20File%20in%20System.rs)

## 题目描述

<p>给你一个目录信息列表&nbsp;<code>paths</code> ，包括目录路径，以及该目录中的所有文件及其内容，请你按路径返回文件系统中的所有重复文件。答案可按 <strong>任意顺序</strong> 返回。</p>

<p>一组重复的文件至少包括 <strong>两个 </strong>具有完全相同内容的文件。</p>

<p><strong>输入 </strong>列表中的单个目录信息字符串的格式如下：</p>

<ul>
	<li><code>"root/d1/d2/.../dm f1.txt(f1_content) f2.txt(f2_content) ... fn.txt(fn_content)"</code></li>
</ul>

<p>这意味着，在目录&nbsp;<code>root/d1/d2/.../dm</code>&nbsp;下，有 <code>n</code> 个文件 ( <code>f1.txt</code>,&nbsp;<code>f2.txt</code>&nbsp;...&nbsp;<code>fn.txt</code> ) 的内容分别是 ( <code>f1_content</code>,&nbsp;<code>f2_content</code>&nbsp;...&nbsp;<code>fn_content</code> ) 。注意：<code>n &gt;= 1</code> 且 <code>m &gt;= 0</code> 。如果 <code>m = 0</code> ，则表示该目录是根目录。</p>

<p><strong>输出 </strong>是由 <strong>重复文件路径组</strong> 构成的列表。其中每个组由所有具有相同内容文件的文件路径组成。文件路径是具有下列格式的字符串：</p>

<ul>
	<li><code>"directory_path/file_name.txt"</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>paths = ["root/a 1.txt(abcd) 2.txt(efgh)","root/c 3.txt(abcd)","root/c/d 4.txt(efgh)","root 4.txt(efgh)"]
<strong>输出：</strong>[["root/a/2.txt","root/c/d/4.txt","root/4.txt"],["root/a/1.txt","root/c/3.txt"]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>paths = ["root/a 1.txt(abcd) 2.txt(efgh)","root/c 3.txt(abcd)","root/c/d 4.txt(efgh)"]
<strong>输出：</strong>[["root/a/2.txt","root/c/d/4.txt"],["root/a/1.txt","root/c/3.txt"]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= paths.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= paths[i].length &lt;= 3000</code></li>
	<li><code>1 &lt;= sum(paths[i].length) &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>paths[i]</code> 由英文字母、数字、字符 <code>'/'</code>、<code>'.'</code>、<code>'('</code>、<code>')'</code> 和 <code>' '</code> 组成</li>
	<li>你可以假设在同一目录中没有任何文件或目录共享相同的名称。</li>
	<li>你可以假设每个给定的目录信息代表一个唯一的目录。目录路径和文件信息用单个空格分隔。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>假设您有一个真正的文件系统，您将如何搜索文件？广度搜索还是宽度搜索？</li>
	<li>如果文件内容非常大（GB级别），您将如何修改您的解决方案？</li>
	<li>如果每次只能读取 1 kb 的文件，您将如何修改解决方案？</li>
	<li>修改后的解决方案的时间复杂度是多少？其中最耗时的部分和消耗内存的部分是什么？如何优化？</li>
	<li>如何确保您发现的重复文件不是误报？</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 重复由文件内容相等定义，路径格式把目录和「文件名(内容)」挤在同一字符串里。两两比较内容在路径数较大时代价过高。
>
> 按空格拆目录与文件，再按括号切开文件名与内容，以内容为键收集路径。长度大于 $1$ 的桶即重复组。

我们创建一个哈希表 $d$，其中键是文件内容，值是具有相同内容的文件路径列表。

接下来，我们遍历 $\textit{paths}$，对于每个路径，我们将其分割成目录路径和文件信息。对于每个文件信息，我们提取出文件名和文件内容，并将文件路径添加到哈希表 $d$ 中对应文件内容的列表中。

最后，我们返回哈希表 $d$ 中所有具有多个文件路径的值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{paths}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Duplicates are defined by equal content, but each path packs a directory and `name(content)` into one string. Pairwise comparison does not scale.
>
> Split the directory from file tokens, then split each token at the parenthesis. Group paths by content and keep buckets of size greater than $1$.

We create a hash table $d$, where the key is the file content and the value is a list of file paths with the same content.

Next, we iterate over $\textit{paths}$. For each path, we split it into the directory path and file information. For each file entry, we extract the file name and file content, and append the file path to the corresponding list in hash table $d$.

Finally, we return all values in hash table $d$ that have more than one file path.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{paths}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入路径字符串数组 paths"]) --> A["按空格拆出根目录 root 与各文件信息"]
    A --> B["按括号切分出文件名 name 与文件内容 content"]
    B --> C["以 content 为键将完整路径存入哈希表 d"]
    C --> D["遍历 d 中所有路径列表"]
    D --> E["过滤长度大于 1 的列表作为重复组"]
    E --> Z(["返回所有重复文件路径组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[609 Find Duplicate File in System.js](./609%20Find%20Duplicate%20File%20in%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-duplicate-file-in-system/description/
 */

/**
 * @param {string[]} paths
 * @return {string[][]}
 */
function findDuplicate(paths) {
    const d = new Map();
    for (const p of paths){
        const [root, ...fs] = p.split(' ');
        for (const f of fs){
            const [name, content] = f.split(/\(|\)/g).filter(Boolean);
            const t = d.get(content) ?? [];
            t.push(root + '/' + name);
            d.set(content, t);
        }
    }
    return [
        ...d.values()
    ].filter((e)=>e.length > 1);
}
```

### Go

> 源码：[609 Find Duplicate File in System.go](./609%20Find%20Duplicate%20File%20in%20System.go)

```go
// @desc see:https://leetcode.com/problems/find-duplicate-file-in-system/description/

func findDuplicate(paths []string) [][]string {
	d := map[string][]string{}
	for _, p := range paths {
		ps := strings.Split(p, " ")
		for i := 1; i < len(ps); i++ {
			j := strings.IndexByte(ps[i], '(')
			content := ps[i][j+1 : len(ps[i])-1]
			name := ps[0] + "/" + ps[i][:j]
			d[content] = append(d[content], name)
		}
	}
	ans := [][]string{}
	for _, e := range d {
		if len(e) > 1 {
			ans = append(ans, e)
		}
	}
	return ans
}
```

### Rust

> 源码：[609 Find Duplicate File in System.rs](./609%20Find%20Duplicate%20File%20in%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/find-duplicate-file-in-system/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_duplicate(paths: Vec<String>) -> Vec<Vec<String>> {
        let mut content_to_path = HashMap::<_, Vec<_>>::new();
        let mut path_buffer = String::new();

        for path in &paths {
            let mut path_iter = path.split(' ');
            let dir = path_iter.next().unwrap();

            path_buffer.push_str(dir);
            path_buffer.push('/');

            let dir_length = path_buffer.len();

            for file in path_iter {
                let mut file_iter = file.split(['(', ')']);
                let file_name = file_iter.next().unwrap();
                let file_content = file_iter.next().unwrap();

                path_buffer.push_str(file_name);

                content_to_path
                    .entry(file_content)
                    .and_modify(|paths| paths.push(path_buffer.clone()))
                    .or_insert_with(|| vec![path_buffer.clone()]);

                path_buffer.truncate(dir_length);
            }

            path_buffer.clear();
        }

        content_to_path
            .into_values()
            .filter_map(|value| if value.len() < 2 { None } else { Some(value) })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #609](https://leetcode.cn/problems/find-duplicate-file-in-system/description/) · [LeetCode #609](https://leetcode.com/problems/find-duplicate-file-in-system/description/)。
