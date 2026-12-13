// @desc see:https://leetcode.com/problems/design-search-autocomplete-system/description/

import "sort"

type acTrieNode struct {
	children map[byte]*acTrieNode
	count    int
}

type acCandidate struct {
	sentence string
	count    int
}

type AutocompleteSystem struct {
	trie    *acTrieNode
	cur     *acTrieNode
	current []byte
}

func Constructor(sentences []string, times []int) AutocompleteSystem {
	root := &acTrieNode{children: make(map[byte]*acTrieNode)}
	sys := AutocompleteSystem{
		trie: root,
		cur:  root,
	}
	for i, s := range sentences {
		sys.insert(s, times[i])
	}
	return sys
}

func (this *AutocompleteSystem) insert(sentence string, count int) {
	node := this.trie
	for i := 0; i < len(sentence); i++ {
		ch := sentence[i]
		if node.children[ch] == nil {
			node.children[ch] = &acTrieNode{children: make(map[byte]*acTrieNode)}
		}
		node = node.children[ch]
	}
	node.count += count
}

func (this *AutocompleteSystem) search(node *acTrieNode, prefix []byte, candidates *[]acCandidate) {
	if node.count > 0 {
		*candidates = append(*candidates, acCandidate{
			sentence: string(prefix),
			count:    node.count,
		})
	}
	for ch, child := range node.children {
		prefix = append(prefix, ch)
		this.search(child, prefix, candidates)
		prefix = prefix[:len(prefix)-1]
	}
}

func (this *AutocompleteSystem) Input(c byte) []string {
	if c == '#' {
		this.insert(string(this.current), 1)
		this.current = this.current[:0]
		this.cur = this.trie
		return []string{}
	}

	this.current = append(this.current, c)
	if this.cur != nil {
		this.cur = this.cur.children[c]
	}
	if this.cur == nil {
		return []string{}
	}

	var candidates []acCandidate
	buf := append([]byte(nil), this.current...)
	this.search(this.cur, buf, &candidates)

	sort.Slice(candidates, func(i, j int) bool {
		if candidates[i].count != candidates[j].count {
			return candidates[i].count > candidates[j].count
		}
		return candidates[i].sentence < candidates[j].sentence
	})

	limit := len(candidates)
	if limit > 3 {
		limit = 3
	}
	res := make([]string, limit)
	for i := 0; i < limit; i++ {
		res[i] = candidates[i].sentence
	}
	return res
}
