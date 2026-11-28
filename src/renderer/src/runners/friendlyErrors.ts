// Turns common JavaScript error messages into plain English for beginners.
// Each rule: a pattern to look for in the browser's message, and what to say instead.
// $1, $2 are replaced with the parts of the message inside ( ) in the pattern.

type FriendlyRule = {
  pattern: RegExp
  explanation: string
}

// The order matters: the first rule that matches wins.
const rules: FriendlyRule[] = [
  // ----- React -----
  // Hook rules (from the "React hooks" track).
  {
    pattern: /Rendered (?:more|fewer) hooks than/,
    explanation: 'A hook only ran some of the time. Hooks must run every time, in the same order: put them at the top of the component, never inside an if, a loop, or after an early return.'
  },
  {
    pattern: /change in the order of Hooks/,
    explanation: 'The hooks ran in a different order than last time. Put every hook at the top of the component, never inside an if or a loop.'
  },
  {
    pattern: /Maximum update depth exceeded/,
    explanation: 'An effect changes state, which draws again, which runs the effect again… forever. Check the list at the end of useEffect: is something in it new on every draw (like a function that isn\'t in useCallback)?'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?ReferenceError: (use[A-Z]\w*) is not defined/,
    explanation: '"$1" isn\'t imported. Add it at the top of the file - import { $1 } from \'react\''
  },
  {
    pattern: /The tag <([a-z][\w-]*)> is unrecognized in this browser/,
    explanation: 'Component names must start with a capital letter. React thought <$1> was an HTML tag. Write it like <App /> instead of <app />.'
  },
  {
    pattern: /Each child in a list should have a unique "key" prop/,
    explanation: 'When you make a list with .map(), give each item a unique key, like <li key={item.id}>.'
  },
  {
    pattern: /Objects are not valid as a React child/,
    explanation: 'You tried to show a whole object on the page. Show one of its values instead, like {user.name}.'
  },
  {
    pattern: /Element type is invalid/,
    explanation: 'React got something that isn\'t a component. Check the import and the export (export default …) and the spelling of the name.'
  },
  {
    pattern: /Too many re-renders/,
    explanation: 'Your component changes its state while drawing itself, so it never stops. Change state inside an event, like onClick={() => setCount(count + 1)}.'
  },
  {
    pattern: /Invalid hook call/,
    explanation: 'Hooks like useState must be called at the top of a component function, not inside loops, ifs or normal functions.'
  },
  {
    pattern: /You provided a `value` prop to a form field without an `onChange` handler/,
    explanation: 'An input has value={…} but no onChange, so typing can\'t change it. Add onChange={(event) => …} that updates the state.'
  },
  {
    pattern: /An error occurred in the <(\w+)> component/,
    explanation: 'The error above happened inside the <$1> component. Fix that one first (you can ignore the "error boundary" part).'
  },
  {
    pattern: /Cannot find the file "(.+)"/,
    explanation: 'There is no file called $1. Check the name in your import (capital letters matter).'
  },
  // ----- JavaScript -----
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?ReferenceError: (\S+) is not defined/,
    explanation: '"$1" doesn\'t exist. Check the spelling (capital letters matter too), or create it before using it.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?ReferenceError: Cannot access '(\S+)' before initialization/,
    explanation: 'You used "$1" on a line above the one that creates it. Move the line that creates it higher up.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?TypeError: (\S+) is not a function/,
    explanation: '"$1" is not a function, so you can\'t call it with ( ). Check the spelling.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?TypeError: Cannot read properties of (undefined|null) \(reading '(.+)'\)/,
    explanation: 'You tried to use .$2 on something that is $1 (empty). Check the thing before the dot.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?TypeError: Cannot set properties of (undefined|null) \(setting '(.+)'\)/,
    explanation: 'You tried to set .$2 on something that is $1 (empty). Check the thing before the dot.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?TypeError: Assignment to constant variable/,
    explanation: 'You tried to change a const. If the value needs to change, create it with let instead.'
  },
  // Async and fetch mistakes (from the "Async & data" track).
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?TypeError: Failed to fetch/,
    explanation: 'fetch couldn\'t load that address. The preview has no internet: use the practice API, like https://api.example.com/users.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?SyntaxError: .*(?:is not valid JSON|Unexpected end of JSON input)/,
    explanation: 'The text you tried to read as JSON isn\'t JSON. Check what you gave to JSON.parse.'
  },
  {
    pattern: /^(?:Uncaught )?SyntaxError: await is only valid in async functions/,
    explanation: 'await only works inside an async function. Add async before the function, like async function load() { … }.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?SyntaxError: (?:Unexpected end of input|missing \) after)/,
    explanation: 'Something isn\'t closed. Check that every ( has a ), every { has a } and every quote is closed.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?SyntaxError: Invalid or unexpected token/,
    explanation: 'There is a character JavaScript doesn\'t understand. Often it\'s a quote that isn\'t closed.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?SyntaxError: Unexpected (?:token|identifier|string|number)/,
    explanation: 'JavaScript found something it didn\'t expect here. Look for a missing comma, bracket or quote.'
  },
  {
    pattern: /^(?:Uncaught (?:\(in promise\) )?)?SyntaxError: Identifier '(\S+)' has already been declared/,
    explanation: '"$1" is created twice. Use let or const only the first time; after that, just use the name.'
  }
]

// Returns the friendly explanation, or '' if we don't have one for this message.
export function explainError(message: string): string {
  return explainWithRules(rules, message)
}

function explainWithRules(ruleList: FriendlyRule[], message: string): string {
  for (const rule of ruleList) {
    const match = message.match(rule.pattern)
    if (match) {
      return rule.explanation.replaceAll('$1', match[1] ?? '').replaceAll('$2', match[2] ?? '')
    }
  }
  return ''
}

// ----- TypeScript type errors -----
// TypeScript gives every error a number (code). These are the ones beginners meet most.

const typeRules: Record<number, FriendlyRule> = {
  2322: {
    pattern: /Type '(.+)' is not assignable to type '(.+)'/,
    explanation: 'This value is $1, but it should be $2.'
  },
  2345: {
    pattern: /Argument of type '(.+)' is not assignable to parameter of type '(.+)'/,
    explanation: 'You gave the function $1, but it expects $2.'
  },
  2304: {
    pattern: /Cannot find name '(.+)'/,
    explanation: '"$1" doesn\'t exist. Check the spelling, or create it first.'
  },
  7006: {
    pattern: /Parameter '(.+)' implicitly has an 'any' type/,
    explanation: 'Say what type the input "$1" is, for example $1: number or $1: string.'
  },
  2339: {
    pattern: /Property '(.+)' does not exist on type '(.+)'/,
    explanation: '.$1 doesn\'t exist on this value ($2). Check the spelling.'
  },
  2554: {
    pattern: /Expected (\d+) arguments?, but got (\d+)/,
    explanation: 'This function needs $1 input(s), but you gave it $2.'
  },
  2741: {
    pattern: /Property '(.+)' is missing in type/,
    explanation: 'The object is missing "$1". Add it.'
  },
  2353: {
    pattern: /Object literal may only specify known properties, and '(.+)' does not exist/,
    explanation: '"$1" is not part of this type. Check the spelling, or remove it.'
  },
  2355: {
    pattern: /must return a value/,
    explanation: 'This function says it returns a value, but it doesn\'t (always) return one.'
  },
  2588: {
    pattern: /Cannot assign to '(.+)' because it is a constant/,
    explanation: '"$1" is a const, so it can\'t change. Use let if it needs to change.'
  },
  18047: {
    pattern: /'(.+)' is possibly 'null'/,
    explanation: '"$1" might be null (for example, querySelector finds nothing). If you\'re sure it exists, add ! after it, like querySelector("#name")!'
  },
  18048: {
    pattern: /'(.+)' is possibly 'undefined'/,
    explanation: '"$1" might be undefined (it\'s optional). Check it first, for example with if ($1 !== undefined) { … }'
  },
  // Syntax mistakes (TypeScript and JSX files)
  2657: {
    pattern: /JSX expressions must have one parent element/,
    explanation: 'A component must return ONE outer element. Wrap everything in <div> … </div> or <> … </>.'
  },
  17008: {
    pattern: /JSX element '(.+)' has no corresponding closing tag/,
    explanation: '<$1> is opened but never closed. Add </$1>, or write it as <$1 /> if it has nothing inside.'
  },
  17002: {
    pattern: /Expected corresponding JSX closing tag for '(.+)'/,
    explanation: 'The closing tag doesn\'t match. <$1> must be closed with </$1>.'
  },
  1005: {
    pattern: /'(.+)' expected/,
    explanation: 'Something is missing here: a $1'
  },
  1109: {
    pattern: /Expression expected/,
    explanation: 'A value is missing here. Look for an extra comma, bracket or operator.'
  },
  1128: {
    pattern: /Declaration or statement expected/,
    explanation: 'There is a bracket or brace too many (or too few) nearby.'
  }
}

// TypeScript's type names → words a beginner knows.
function describeType(typeName: string): string {
  if (typeName === 'string') return 'text (a string)'
  if (typeName === 'number') return 'a number'
  if (typeName === 'boolean') return 'true/false (a boolean)'
  if (typeName.startsWith('"')) return 'the text ' + typeName
  if (/^-?\d/.test(typeName)) return 'the number ' + typeName
  return 'type ' + typeName
}

export function explainTypeError(code: number, message: string): string {
  const rule = typeRules[code]
  if (rule === undefined) {
    return ''
  }
  // For "not assignable" errors, put the type names into plain words.
  if (code === 2322 || code === 2345) {
    const match = message.match(rule.pattern)
    if (match) {
      return rule.explanation.replaceAll('$1', describeType(match[1])).replaceAll('$2', describeType(match[2]))
    }
  }
  return explainWithRules([rule], message)
}
