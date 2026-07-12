const faqs = [
    {
        question: "what is html",
        answer: "HTML stands for HyperText Markup Language. It is used to create web pages."
    },
    {
        question: "what is css",
        answer: "CSS is used to style web pages."
    },
    {
    question: "hello",
    answer: "Hello! 👋 Welcome to the FAQ Chatbot. How can I help you today?"
},
{
    question: "hi",
    answer: "Hi! 😊 How can I assist you?"
},
{
    question: "hey",
    answer: "Hey! 👋 What would you like to know?"
},
{
    question: "good morning",
    answer: "Good Morning! ☀️ How can I help you today?"
},
{
    question: "good afternoon",
    answer: "Good Afternoon! 😊 How can I assist you?"
},
{
    question: "good evening",
    answer: "Good Evening! 🌙 How can I help you?"
},
{
    question: "thank you",
    answer: "You're welcome! 😊 Happy to help."
},
{
    question: "thanks",
    answer: "You're welcome! Have a great day! 😊"
},
{
    question: "bye",
    answer: "Goodbye! 👋 Have a nice day."
},
    {
        question: "what is javascript",
        answer: "JavaScript is used to make web pages interactive."
    },
    {
        question: "what is python",
        answer: "Python is a programming language."
    },
    {
        question: "what is github",
        answer: "GitHub is a platform for storing and managing code."
    },
    {
        question: "what is ai",
        answer: "AI stands for Artificial Intelligence."
    },
    {
        question: "what is c",
        answer: "C is a powerful programming language widely used for system programming."
    },
    {
        question: "what is c++",
        answer: "C++ is an extension of C that supports object-oriented programming."
    },
    {
        question: "what is github",
        answer: "GitHub is a platform for hosting and managing code using Git."
    },
    {
        question: "what is git",
        answer: "Git is a version control system used to track changes in source code."
    },
    {
        question: "what is react",
        answer: "React is a JavaScript library used to build user interfaces."
    },
    {
        question: "what is node js",
        answer: "Node.js allows JavaScript to run outside the browser."
    },
    {
        question: "what is express js",
        answer: "Express.js is a web framework for Node.js."
    },
    {
        question: "what is api",
        answer: "API stands for Application Programming Interface. It allows applications to communicate with each other."
    },
    {
        question: "what is database",
        answer: "A database is a collection of organized data that can be stored and accessed efficiently."
    },
    {
        question: "what is sql",
        answer: "SQL is a language used to manage and query databases."
    },
    {
        question: "what is mysql",
        answer: "MySQL is a popular relational database management system."
    },
    {
        question: "what is mongodb",
        answer: "MongoDB is a NoSQL database that stores data in JSON-like documents."
    },
    {
        question: "what is object oriented programming",
        answer: "Object-Oriented Programming (OOP) is a programming paradigm based on objects and classes."
    },
    {
        question: "what is variable",
        answer: "A variable is a named container used to store data."
    },
    {
        question: "what is function",
        answer: "A function is a reusable block of code that performs a specific task."
    },
    {
        question: "what is loop",
        answer: "A loop is used to repeat a block of code multiple times."
    },
    {
        question: "what is array",
        answer: "An array is a collection of multiple values stored in a single variable."
    },
    {
        question: "what is string",
        answer: "A string is a sequence of characters used to represent text."
    },
    {
        question: "what is boolean",
        answer: "A boolean data type has only two values: true and false."
    },
    {
        question: "what is debugging",
        answer: "Debugging is the process of finding and fixing errors in a program."
    },
    {
        question: "what is compiler",
        answer: "A compiler converts source code into machine code before execution."
    },
    {
        question: "what is interpreter",
        answer: "An interpreter executes source code line by line."
    },
    
    {
        question: "bye",
        answer: "Goodbye! 👋 Keep Learning and Happy Coding!"
    }
];

function sendMessage() {

    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const userQuestion = input.value.trim();

    if(userQuestion === ""){
        return;
    }

    // User Message
    chatBox.innerHTML += `
        <div class="user-message">
            ${userQuestion}
        </div>
    `;

    let botAnswer = ` You can ask questions about:

• HTML
• CSS
• JavaScript
• Python
• Java
• C
• C++
• React
• Node.js
• Express.js
• Git
• GitHub
• SQL
• MySQL
• MongoDB
• Variables
• Functions
• Loops
• Arrays
• OOP
`;

    const search = userQuestion.toLowerCase();

    for(let faq of faqs){

        if(search.includes(faq.question) || faq.question.includes(search)){
            botAnswer = faq.answer;
            break;
        }

    }

    // Bot Message
    chatBox.innerHTML += `
        <div class="bot-message">
            ${botAnswer}
        </div>
    `;

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;

}

// Press Enter to Send
document.getElementById("userInput").addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        sendMessage();
    }

});