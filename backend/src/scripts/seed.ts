import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { Session } from '../models/Session.js';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Session.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Hash passwords
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create Harsh
    const harsh = await User.create({
      email: 'harsh@example.com',
      passwordHash: hashedPassword,
      name: 'Harsh',
      role: 'user',
      tokenUsageDaily: 150,
      tokenUsageTotal: 1200,
    });

    // Create Nishant
    const nishant = await User.create({
      email: 'nishant@example.com',
      passwordHash: hashedPassword,
      name: 'Nishant',
      role: 'user',
      tokenUsageDaily: 200,
      tokenUsageTotal: 1500,
    });

    console.log('✅ Created users: Harsh and Nishant');

    // Create chat sessions for Harsh
    const harshSessions = [
      {
        userId: harsh._id,
        sessionId: `session_harsh_1_${Date.now()}`,
        provider: 'openai',
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: 'Explain quantum computing in simple terms',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          },
          {
            role: 'assistant',
            content: 'Quantum computing is a revolutionary approach to computation that uses quantum mechanical phenomena. Unlike classical computers that use bits (0 or 1), quantum computers use quantum bits or "qubits" that can exist in multiple states simultaneously through a property called superposition.\n\nThink of it like this: a classical bit is like a coin that must be either heads or tails, while a qubit is like a coin spinning in the air - it\'s both heads and tails at the same time until you look at it.\n\nKey concepts:\n1. **Superposition**: Qubits can be in multiple states at once\n2. **Entanglement**: Qubits can be correlated with each other in ways that classical bits cannot\n3. **Quantum Interference**: Quantum algorithms use interference to amplify correct answers and cancel out wrong ones\n\nThis allows quantum computers to solve certain problems exponentially faster than classical computers, particularly in areas like cryptography, drug discovery, and optimization problems.',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          },
        ],
        metadata: {
          totalTokens: 245,
          totalCost: 0.00735,
          messageCount: 2,
          title: 'Quantum Computing Explained',
        },
        lastActivity: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        isActive: false,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
      {
        userId: harsh._id,
        sessionId: `session_harsh_2_${Date.now()}`,
        provider: 'openai',
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: 'Write a Python function to reverse a string',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Yesterday
          },
          {
            role: 'assistant',
            content: 'Here\'s a simple Python function to reverse a string:\n\n```python\ndef reverse_string(s):\n    """Reverse a string using slicing.\"\"\"\n    return s[::-1]\n\n# Example usage:\noriginal = "Hello, World!"\nreversed_str = reverse_string(original)\nprint(reversed_str)  # Output: !dlroW ,olleH\n```\n\nAlternatively, here are a few other methods:\n\n**Method 2: Using reversed() and join()**\n```python\ndef reverse_string(s):\n    return \'\'.join(reversed(s))\n```\n\n**Method 3: Using a loop**\n```python\ndef reverse_string(s):\n    result = \'\'\n    for char in s:\n        result = char + result\n    return result\n```\n\nThe first method using slicing `[::-1]` is the most Pythonic and efficient way!',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          },
        ],
        metadata: {
          totalTokens: 189,
          totalCost: 0.00189,
          messageCount: 2,
          title: 'Python String Reversal',
        },
        lastActivity: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        isActive: false,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
      {
        userId: harsh._id,
        sessionId: `session_harsh_3_${Date.now()}`,
        provider: 'gemini',
        model: 'gemini-flash-latest',
        messages: [
          {
            role: 'user',
            content: 'What are the best practices for REST API design?',
            timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
          },
          {
            role: 'assistant',
            content: 'Here are the key best practices for REST API design:\n\n**1. Use HTTP Methods Correctly**\n- GET: Retrieve resources\n- POST: Create new resources\n- PUT: Update/replace entire resources\n- PATCH: Partial updates\n- DELETE: Remove resources\n\n**2. Use Meaningful Resource Names**\n- Use nouns, not verbs: `/users` not `/getUsers`\n- Use plural names: `/users/123` not `/user/123`\n- Hierarchical structure: `/users/123/orders`\n\n**3. Proper Status Codes**\n- 200: Success\n- 201: Created\n- 400: Bad request\n- 401: Unauthorized\n- 404: Not found\n- 500: Server error\n\n**4. Versioning**\n- Include version in URL: `/api/v1/users`\n- Or use headers: `Accept: application/vnd.api+json;version=1`\n\n**5. Filtering, Sorting, and Pagination**\n- `/users?page=2&limit=10`\n- `/products?sort=price&order=desc`\n- `/posts?category=tech&status=published`\n\n**6. Security**\n- Use HTTPS\n- Implement authentication (JWT, OAuth)\n- Rate limiting\n- Input validation\n\n**7. Documentation**\n- Use Swagger/OpenAPI\n- Provide examples\n- Keep it up-to-date\n\n**8. Error Handling**\n```json\n{\n  "error": {\n    "code": "INVALID_EMAIL",\n    "message": "Email format is invalid",\n    "details": "user@example"\n  }\n}\n```',
            timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
          },
        ],
        metadata: {
          totalTokens: 312,
          totalCost: 0.00156,
          messageCount: 2,
          title: 'REST API Best Practices',
        },
        lastActivity: new Date(Date.now() - 3 * 60 * 60 * 1000),
        isActive: true, // This one is the most recent for Harsh
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
    ];

    // Create chat sessions for Nishant
    const nishantSessions = [
      {
        userId: nishant._id,
        sessionId: `session_nishant_1_${Date.now()}`,
        provider: 'gemini',
        model: 'gemini-2.5-pro',
        messages: [
          {
            role: 'user',
            content: 'Explain the difference between SQL and NoSQL databases',
            timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
          },
          {
            role: 'assistant',
            content: '**SQL vs NoSQL Databases:**\n\n**SQL (Relational) Databases:**\n- **Structure**: Fixed schema with tables, rows, and columns\n- **Examples**: MySQL, PostgreSQL, Oracle, SQL Server\n- **Data Model**: Relational with foreign keys\n- **Scaling**: Vertical (add more power to existing server)\n- **ACID**: Strong consistency guarantees\n- **Best for**: Complex queries, transactions, structured data\n\n**Pros:**\n✓ Strong consistency\n✓ Complex joins and relationships\n✓ ACID compliance\n✓ Mature ecosystem\n\n**Cons:**\n✗ Rigid schema\n✗ Difficult horizontal scaling\n✗ Can be slower with large datasets\n\n**NoSQL Databases:**\n- **Structure**: Flexible schema (document, key-value, graph, column)\n- **Examples**: MongoDB, Cassandra, Redis, Neo4j\n- **Data Model**: Various (documents, key-value pairs, graphs)\n- **Scaling**: Horizontal (add more servers)\n- **CAP**: Eventually consistent (often)\n- **Best for**: Large-scale, flexible data, real-time applications\n\n**Pros:**\n✓ Flexible schema\n✓ Easy horizontal scaling\n✓ Fast for simple queries\n✓ Great for unstructured data\n\n**Cons:**\n✗ Limited complex queries\n✗ Eventual consistency\n✗ Less mature in some areas\n\n**When to use which:**\n- **SQL**: Banking, e-commerce, traditional business apps\n- **NoSQL**: Social media, IoT, real-time analytics, content management',
            timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          },
        ],
        metadata: {
          totalTokens: 298,
          totalCost: 0.00447,
          messageCount: 2,
          title: 'SQL vs NoSQL Databases',
        },
        lastActivity: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        isActive: false,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
      {
        userId: nishant._id,
        sessionId: `session_nishant_2_${Date.now()}`,
        provider: 'openai',
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: 'How do I center a div in CSS?',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Yesterday
          },
          {
            role: 'assistant',
            content: 'Here are the most common and modern ways to center a div in CSS:\n\n**1. Flexbox (Recommended)**\n```css\n.parent {\n  display: flex;\n  justify-content: center; /* horizontal */\n  align-items: center;     /* vertical */\n  height: 100vh;\n}\n```\n\n**2. Grid**\n```css\n.parent {\n  display: grid;\n  place-items: center;\n  height: 100vh;\n}\n```\n\n**3. Absolute Positioning + Transform**\n```css\n.child {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n```\n\n**4. Margin Auto (Horizontal Only)**\n```css\n.child {\n  width: 300px;\n  margin: 0 auto;\n}\n```\n\n**5. Modern: Flexbox with Margin**\n```css\n.parent {\n  display: flex;\n  height: 100vh;\n}\n\n.child {\n  margin: auto;\n}\n```\n\nThe Flexbox and Grid methods are the most modern and flexible. Choose Flexbox for most cases!',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          },
          {
            role: 'user',
            content: 'What about centering text inside the div?',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 60000),
          },
          {
            role: 'assistant',
            content: 'To center text inside a div, use:\n\n**Horizontal Centering:**\n```css\n.div {\n  text-align: center;\n}\n```\n\n**Vertical Centering (if specific height):**\n```css\n.div {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 200px;\n}\n```\n\n**Or with line-height:**\n```css\n.div {\n  line-height: 200px; /* same as height */\n  height: 200px;\n  text-align: center;\n}\n```\n\nFor multiline text, Flexbox is best!',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 60000),
          },
        ],
        metadata: {
          totalTokens: 267,
          totalCost: 0.00801,
          messageCount: 4,
          title: 'CSS Centering Techniques',
        },
        lastActivity: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        isActive: false,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
      {
        userId: nishant._id,
        sessionId: `session_nishant_3_${Date.now()}`,
        provider: 'gemini',
        model: 'gemini-flash-latest',
        messages: [
          {
            role: 'user',
            content: 'Create a React component for a todo list',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          },
          {
            role: 'assistant',
            content: 'Here\'s a complete React Todo List component with TypeScript:\n\n```tsx\nimport React, { useState } from \'react\';\n\ninterface Todo {\n  id: number;\n  text: string;\n  completed: boolean;\n}\n\nconst TodoList: React.FC = () => {\n  const [todos, setTodos] = useState<Todo[]>([]);\n  const [input, setInput] = useState(\'\');\n\n  const addTodo = () => {\n    if (input.trim()) {\n      setTodos([\n        ...todos,\n        {\n          id: Date.now(),\n          text: input,\n          completed: false,\n        },\n      ]);\n      setInput(\'\');\n    }\n  };\n\n  const toggleTodo = (id: number) => {\n    setTodos(\n      todos.map((todo) =>\n        todo.id === id ? { ...todo, completed: !todo.completed } : todo\n      )\n    );\n  };\n\n  const deleteTodo = (id: number) => {\n    setTodos(todos.filter((todo) => todo.id !== id));\n  };\n\n  return (\n    <div className="max-w-md mx-auto p-6">\n      <h1 className="text-2xl font-bold mb-4">My Todo List</h1>\n      \n      <div className="flex gap-2 mb-4">\n        <input\n          type="text"\n          value={input}\n          onChange={(e) => setInput(e.target.value)}\n          onKeyPress={(e) => e.key === \'Enter\' && addTodo()}\n          placeholder="Add a new todo..."\n          className="flex-1 px-4 py-2 border rounded"\n        />\n        <button\n          onClick={addTodo}\n          className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"\n        >\n          Add\n        </button>\n      </div>\n\n      <ul className="space-y-2">\n        {todos.map((todo) => (\n          <li\n            key={todo.id}\n            className="flex items-center gap-2 p-3 bg-gray-50 rounded"\n          >\n            <input\n              type="checkbox"\n              checked={todo.completed}\n              onChange={() => toggleTodo(todo.id)}\n              className="w-5 h-5"\n            />\n            <span\n              className={`flex-1 ${\n                todo.completed ? \'line-through text-gray-400\' : \'\'\n              }`}\n            >\n              {todo.text}\n            </span>\n            <button\n              onClick={() => deleteTodo(todo.id)}\n              className="px-3 py-1 text-red-500 hover:bg-red-50 rounded"\n            >\n              Delete\n            </button>\n          </li>\n        ))}\n      </ul>\n\n      {todos.length === 0 && (\n        <p className="text-center text-gray-400 mt-8">No todos yet!</p>\n      )}\n    </div>\n  );\n};\n\nexport default TodoList;\n```\n\nFeatures:\n- ✅ Add todos\n- ✅ Mark as completed\n- ✅ Delete todos\n- ✅ TypeScript support\n- ✅ Tailwind CSS styling\n- ✅ Enter key support',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          },
        ],
        metadata: {
          totalTokens: 456,
          totalCost: 0.00228,
          messageCount: 2,
          title: 'React Todo List Component',
        },
        lastActivity: new Date(Date.now() - 2 * 60 * 60 * 1000),
        isActive: false,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
      {
        userId: nishant._id,
        sessionId: `session_nishant_4_${Date.now()}`,
        provider: 'openai',
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: 'Explain async/await in JavaScript',
            timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
          },
          {
            role: 'assistant',
            content: '**Async/Await in JavaScript** is syntactic sugar built on top of Promises, making asynchronous code look and behave more like synchronous code.\n\n**Basic Syntax:**\n```javascript\nasync function fetchData() {\n  try {\n    const response = await fetch(\'https://api.example.com/data\');\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error(\'Error:\', error);\n  }\n}\n```\n\n**Key Concepts:**\n\n1. **`async` keyword**: Declares an async function that returns a Promise\n2. **`await` keyword**: Pauses execution until Promise resolves\n3. **Error handling**: Use try/catch blocks\n\n**Before Async/Await (Promises):**\n```javascript\nfetch(\'https://api.example.com/data\')\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.error(error));\n```\n\n**With Async/Await:**\n```javascript\nasync function getData() {\n  try {\n    const response = await fetch(\'https://api.example.com/data\');\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error(error);\n  }\n}\n```\n\n**Multiple Async Operations:**\n```javascript\n// Sequential (slower)\nasync function sequential() {\n  const user = await fetchUser();\n  const posts = await fetchPosts();\n  return { user, posts };\n}\n\n// Parallel (faster)\nasync function parallel() {\n  const [user, posts] = await Promise.all([\n    fetchUser(),\n    fetchPosts()\n  ]);\n  return { user, posts };\n}\n```\n\n**Benefits:**\n- Cleaner, more readable code\n- Better error handling\n- Easier debugging\n- Looks synchronous but non-blocking',
            timestamp: new Date(Date.now() - 30 * 60 * 1000),
          },
        ],
        metadata: {
          totalTokens: 378,
          totalCost: 0.01134,
          messageCount: 2,
          title: 'JavaScript Async/Await',
        },
        lastActivity: new Date(Date.now() - 30 * 60 * 1000),
        isActive: true, // This is the most recent for Nishant
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
    ];

    // Insert sessions
    await Session.insertMany([...harshSessions, ...nishantSessions]);
    console.log('✅ Created chat sessions for both users');

    // Display summary
    console.log('\n📊 Seed Summary:');
    console.log('================');
    console.log(`👤 Harsh (harsh@example.com)`);
    console.log(`   Password: password123`);
    console.log(`   Sessions: ${harshSessions.length}`);
    console.log(`   - Quantum Computing (2 days ago)`);
    console.log(`   - Python String Reversal (yesterday)`);
    console.log(`   - REST API Best Practices (3 hours ago)`);
    console.log('');
    console.log(`👤 Nishant (nishant@example.com)`);
    console.log(`   Password: password123`);
    console.log(`   Sessions: ${nishantSessions.length}`);
    console.log(`   - SQL vs NoSQL (5 days ago)`);
    console.log(`   - CSS Centering (yesterday)`);
    console.log(`   - React Todo List (2 hours ago)`);
    console.log(`   - JavaScript Async/Await (30 minutes ago)`);
    console.log('\n✅ Database seeded successfully!');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
