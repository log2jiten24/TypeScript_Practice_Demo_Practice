const user = 'John Doe';
const age = 30;
const isActive = true;

function greetUser(name: string, age: number, isActive: boolean): string {
	return `Hello, my name is ${name}, I am ${age} years old and I am currently ${isActive ? 'active' : 'inactive'}.`;
}

const obj_details = greetUser(user, age, isActive);
console.log(`User Details: ${obj_details}`);



