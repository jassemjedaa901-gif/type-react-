import React from 'react';

// Define the shape of props for the Greeting component
interface GreetingProps {
  name: string;
}

// Functional component that displays a personalized greeting
const Greeting: React.FC<GreetingProps> = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};

// Export the component as default
export default Greeting;
