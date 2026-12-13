// @desc see:https://leetcode.com/problems/basic-calculator-iv/description/

import (
	"sort"
	"strconv"
	"strings"
)

type calcTerm struct {
	coeff int
	vars  []string
}

func newCalcTerm(coeff int, vars []string) *calcTerm {
	v := append([]string(nil), vars...)
	sort.Strings(v)
	return &calcTerm{coeff: coeff, vars: v}
}

func (t *calcTerm) multiply(other *calcTerm) *calcTerm {
	vars := make([]string, 0, len(t.vars)+len(other.vars))
	vars = append(vars, t.vars...)
	vars = append(vars, other.vars...)
	sort.Strings(vars)
	return &calcTerm{coeff: t.coeff * other.coeff, vars: vars}
}

func (t *calcTerm) String() string {
	if t.coeff == 0 {
		return ""
	}
	if len(t.vars) == 0 {
		return strconv.Itoa(t.coeff)
	}
	return strconv.Itoa(t.coeff) + "*" + strings.Join(t.vars, "*")
}

type calcExpr struct {
	terms []*calcTerm
}

func (e *calcExpr) add(other *calcExpr, mult int) *calcExpr {
	termMap := make(map[string]*calcTerm, len(e.terms))
	for _, t := range e.terms {
		termMap[strings.Join(t.vars, "*")] = t
	}
	for _, t := range other.terms {
		key := strings.Join(t.vars, "*")
		if existing, ok := termMap[key]; ok {
			existing.coeff += t.coeff * mult
		} else {
			nt := newCalcTerm(t.coeff*mult, t.vars)
			e.terms = append(e.terms, nt)
			termMap[key] = nt
		}
	}
	filtered := e.terms[:0]
	for _, t := range e.terms {
		if t.coeff != 0 {
			filtered = append(filtered, t)
		}
	}
	e.terms = filtered
	return e
}

func (e *calcExpr) subtract(other *calcExpr) *calcExpr {
	return e.add(other, -1)
}

func (e *calcExpr) multiply(other *calcExpr) *calcExpr {
	res := &calcExpr{}
	for _, t1 := range e.terms {
		for _, t2 := range other.terms {
			prod := t1.multiply(t2)
			if prod.coeff != 0 {
				res.add(&calcExpr{terms: []*calcTerm{prod}}, 1)
			}
		}
	}
	return res
}

func (e *calcExpr) toStringArray() []string {
	sort.Slice(e.terms, func(i, j int) bool {
		a, b := e.terms[i], e.terms[j]
		if len(a.vars) != len(b.vars) {
			return len(a.vars) > len(b.vars)
		}
		for k := 0; k < len(a.vars); k++ {
			if a.vars[k] != b.vars[k] {
				return a.vars[k] < b.vars[k]
			}
		}
		return false
	})
	res := make([]string, 0, len(e.terms))
	for _, t := range e.terms {
		if s := t.String(); s != "" {
			res = append(res, s)
		}
	}
	return res
}

func basicCalculatorIV(expression string, evalvars []string, evalints []int) []string {
	evalMap := make(map[string]int, len(evalvars))
	for i, v := range evalvars {
		evalMap[v] = evalints[i]
	}

	type token struct {
		kind byte // '+', '-', '*', '(', ')', 'v', 'n'
		str  string
		num  int
	}

	var tokens []token
	for i := 0; i < len(expression); {
		c := expression[i]
		if c == ' ' {
			i++
			continue
		}
		if c == '+' || c == '-' || c == '*' || c == '(' || c == ')' {
			tokens = append(tokens, token{kind: c})
			i++
			continue
		}
		if c >= 'a' && c <= 'z' {
			start := i
			for i < len(expression) && expression[i] >= 'a' && expression[i] <= 'z' {
				i++
			}
			tokens = append(tokens, token{kind: 'v', str: expression[start:i]})
			continue
		}
		if c >= '0' && c <= '9' {
			val := 0
			for i < len(expression) && expression[i] >= '0' && expression[i] <= '9' {
				val = val*10 + int(expression[i]-'0')
				i++
			}
			tokens = append(tokens, token{kind: 'n', num: val})
			continue
		}
		i++
	}

	var parseExpr func(pos int) (*calcExpr, int)
	var parseTerm func(pos int) (*calcExpr, int)
	var parseFactor func(pos int) (*calcExpr, int)

	parseExpr = func(pos int) (*calcExpr, int) {
		left, pos := parseTerm(pos)
		for pos < len(tokens) && (tokens[pos].kind == '+' || tokens[pos].kind == '-') {
			op := tokens[pos].kind
			right, nextPos := parseTerm(pos + 1)
			if op == '+' {
				left = left.add(right, 1)
			} else {
				left = left.subtract(right)
			}
			pos = nextPos
		}
		return left, pos
	}

	parseTerm = func(pos int) (*calcExpr, int) {
		left, pos := parseFactor(pos)
		for pos < len(tokens) && tokens[pos].kind == '*' {
			right, nextPos := parseFactor(pos + 1)
			left = left.multiply(right)
			pos = nextPos
		}
		return left, pos
	}

	parseFactor = func(pos int) (*calcExpr, int) {
		tok := tokens[pos]
		if tok.kind == '(' {
			expr, nextPos := parseExpr(pos + 1)
			return expr, nextPos + 1
		}
		if tok.kind == 'v' {
			if val, ok := evalMap[tok.str]; ok {
				return &calcExpr{terms: []*calcTerm{newCalcTerm(val, nil)}}, pos + 1
			}
			return &calcExpr{terms: []*calcTerm{newCalcTerm(1, []string{tok.str})}}, pos + 1
		}
		return &calcExpr{terms: []*calcTerm{newCalcTerm(tok.num, nil)}}, pos + 1
	}

	res, _ := parseExpr(0)
	return res.toStringArray()
}
