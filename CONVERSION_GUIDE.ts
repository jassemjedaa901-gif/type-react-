/**
 * ═══════════════════════════════════════════════════════════════
 * JAVASCRIPT TO TYPESCRIPT CONVERSION GUIDE
 * ═══════════════════════════════════════════════════════════════
 */

/**
 * ───────────────────────────────────────────────────────────────
 * STEP-BY-STEP CONVERSION PROCESS
 * ───────────────────────────────────────────────────────────────
 */

// STEP 1: Change File Extensions
// ───────────────────────────────────────────────────────────────
// FROM: Greeting.js, Counter.js
// TO:   Greeting.tsx, Counter.tsx
// WHY:  .tsx extension tells the compiler this file contains JSX
//       .ts is for pure TypeScript without JSX


// STEP 2: Add Type Imports
// ───────────────────────────────────────────────────────────────
// JAVASCRIPT:
//   import React from 'react';
//   import React, { Component } from 'react';
//
// TYPESCRIPT (same import, but now we'll use types from React):
//   import React, { Component } from 'react';
//   - Everything else is the same


// STEP 3: Create Interfaces for Props & State
// ───────────────────────────────────────────────────────────────
// INTERFACES are TypeScript's way of defining the shape of objects
//
// FOR FUNCTIONAL COMPONENTS:
//   interface GreetingProps {
//     name: string;  // Props must have a 'name' that is a string
//   }
//
// FOR CLASS COMPONENTS:
//   interface CounterState {
//     count: number;  // State must have a 'count' that is a number
//   }


// STEP 4: Add Type Annotations to Component Declarations
// ───────────────────────────────────────────────────────────────
// 
// FUNCTIONAL COMPONENTS (Code 01):
// BEFORE:
//   const Greeting = ({ name }) => { ... }
//
// AFTER:
//   const Greeting: React.FC<GreetingProps> = ({ name }) => { ... }
//   
//   Breakdown:
//   - React.FC = React Functional Component
//   - <GreetingProps> = Generic type parameter specifying props shape
//   - This tells TypeScript what props are valid for this component
//
//
// CLASS COMPONENTS (Code 02):
// BEFORE:
//   class Counter extends Component { ... }
//
// AFTER:
//   class Counter extends Component<CounterProps, CounterState> { ... }
//   
//   Breakdown:
//   - Component<Props, State> = Generic with two type parameters
//   - First parameter <CounterProps> = what props this component accepts
//   - Second parameter <CounterState> = what the state object looks like
//   - This ensures type safety for this.setState() and this.state


// STEP 5: Type Class Component Methods
// ───────────────────────────────────────────────────────────────
// BEFORE:
//   increment = () => {
//     this.setState({ count: this.state.count + 1 });
//   };
//
// AFTER:
//   increment = (): void => {
//     this.setState({ count: this.state.count + 1 });
//   };
//
//   Explanation:
//   - (): void => means "this method takes no parameters and returns nothing"
//   - void is a TypeScript type for functions that don't return a value
//   - This is optional but helps with code clarity and IDE support


// STEP 6: Type the Render Method
// ───────────────────────────────────────────────────────────────
// BEFORE:
//   render() {
//     return ( ... )
//   }
//
// AFTER:
//   render(): React.ReactNode {
//     return ( ... )
//   }
//
//   Explanation:
//   - React.ReactNode is the return type for JSX rendering
//   - This explicitly tells TypeScript what the method returns


/**
 * ───────────────────────────────────────────────────────────────
 * KEY DIFFERENCES SUMMARY
 * ───────────────────────────────────────────────────────────────
 */

// FUNCTIONAL COMPONENT (Greeting)
// ────────────────────────────────
// JavaScript:
//   const Greeting = ({ name }) => <div>Hello, {name}!</div>;
//
// TypeScript:
//   interface GreetingProps { name: string; }
//   const Greeting: React.FC<GreetingProps> = ({ name }) => 
//     <div>Hello, {name}!</div>;
//
// What changed:
// ✓ Added interface for props
// ✓ Added React.FC<GreetingProps> type annotation
// ✓ TypeScript now checks that 'name' is a string
// ✓ IDE can autocomplete and show errors


// CLASS COMPONENT (Counter)
// ─────────────────────────
// JavaScript:
//   class Counter extends Component {
//     state = { count: 0 };
//     increment = () => { this.setState({ count: this.state.count + 1 }); };
//     render() { ... }
//   }
//
// TypeScript:
//   interface CounterState { count: number; }
//   interface CounterProps {}
//   class Counter extends Component<CounterProps, CounterState> {
//     state: CounterState = { count: 0 };
//     increment = (): void => { this.setState({ count: this.state.count + 1 }); };
//     render(): React.ReactNode { ... }
//   }
//
// What changed:
// ✓ Added interfaces for state and props
// ✓ Added <CounterProps, CounterState> generics to Component
// ✓ Typed the state property explicitly
// ✓ Typed increment method return value
// ✓ Typed render method return value


/**
 * ───────────────────────────────────────────────────────────────
 * TYPESCRIPT BENEFITS
 * ───────────────────────────────────────────────────────────────
 */

// 1. TYPE SAFETY
//    - Prevents passing wrong types to components
//    - Catches errors at compile-time, not runtime
//
// 2. BETTER IDE SUPPORT
//    - Autocomplete for props and state
//    - Jump-to-definition features
//    - Rename refactoring
//
// 3. DOCUMENTATION
//    - Types serve as inline documentation
//    - Clear what props a component expects
//
// 4. EARLY ERROR DETECTION
//    - Errors caught before the code runs
//    - Prevents runtime crashes
//
// 5. REFACTORING CONFIDENCE
//    - Safe to refactor with TypeScript's help
//    - Compiler tells you what broke


/**
 * ───────────────────────────────────────────────────────────────
 * COMMON PATTERNS IN TYPESCRIPT REACT
 * ───────────────────────────────────────────────────────────────
 */

// Pattern 1: Optional Props
// interface UserProps {
//   name: string;
//   age?: number;  // ? means optional
// }

// Pattern 2: Union Types
// interface ButtonProps {
//   variant: 'primary' | 'secondary' | 'danger';
// }

// Pattern 3: Event Handlers
// const handleClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
//   console.log(e);
// };

// Pattern 4: setState with Type
// this.setState<'count'>({ count: 5 });

// Pattern 5: Generic Components
// function Container<T>({ items }: { items: T[] }): JSX.Element {
//   return <div>{items.length}</div>;
// }


/**
 * ───────────────────────────────────────────────────────────────
 * BEST PRACTICES
 * ───────────────────────────────────────────────────────────────
 */

// DO:
// ✓ Create interfaces for all props and state
// ✓ Use React.FC or React.Component with generics
// ✓ Type event handlers properly
// ✓ Export types along with components
// ✓ Use const for components (arrow functions)
//
// DON'T:
// ✗ Use 'any' type (defeats the purpose of TypeScript)
// ✗ Skip typing props and state
// ✗ Create very complex nested interfaces
// ✗ Override TypeScript's type checking with 'as any'
