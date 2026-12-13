// @desc see:https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/description/

/**
 * Definition for a binary tree node.
 * type Node struct {
 *     Val byte
 *     Left *Node
 *     Right *Node
 * }
 */

func expTree(s string) *Node {
	precedence := map[byte]int{'+': 1, '-': 1, '*': 2, '/': 2}
	var opStack []byte
	var nodeStack []*Node

	processOperator := func() {
		op := opStack[len(opStack)-1]
		opStack = opStack[:len(opStack)-1]
		right := nodeStack[len(nodeStack)-1]
		left := nodeStack[len(nodeStack)-2]
		nodeStack = nodeStack[:len(nodeStack)-2]
		nodeStack = append(nodeStack, &Node{Val: op, Left: left, Right: right})
	}

	for i := 0; i < len(s); i++ {
		ch := s[i]
		if ch >= '0' && ch <= '9' {
			nodeStack = append(nodeStack, &Node{Val: ch})
		} else if ch == '(' {
			opStack = append(opStack, ch)
		} else if ch == ')' {
			for len(opStack) > 0 && opStack[len(opStack)-1] != '(' {
				processOperator()
			}
			opStack = opStack[:len(opStack)-1]
		} else if prec, ok := precedence[ch]; ok {
			for len(opStack) > 0 && opStack[len(opStack)-1] != '(' && precedence[opStack[len(opStack)-1]] >= prec {
				processOperator()
			}
			opStack = append(opStack, ch)
		}
	}

	for len(opStack) > 0 {
		processOperator()
	}

	return nodeStack[0]
}
