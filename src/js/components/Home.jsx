import React, { useEffect, useState } from "react";
import { Todo } from "./Todo";

//create your first component
const Home = () => {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);

  const handleInputChange = (event) => {
    if (event.key === "Enter") {
      addTodo();
    }
  };
  const addTodo = async () => {
    if (inputValue.length === 0){
      alert("ToDo must be more than 0 letters");
      return;
    }
    const response = await fetch("https://playground.4geeks.com/todo/todos/JoshB",{
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "label": inputValue,
        "is_done": false
      }),
    });
    if(!response.ok) {
      console.log('error: ', response.status, response.statusText);
      return;
    }
    const data = await response.json();
    getToDos();
    setInputValue("");
    return data;
  };

  const createUser = async() => {
    const response = await fetch ("https://playground.4geeks.com/todo/users/JoshB", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      }
    })
    if(!response.ok){
      getToDos();
      return;
    }
    const data = await response.json();
    return data;
  }

  const getToDos = async() => {
    const response = await fetch("https://playground.4geeks.com/todo/users/JoshB");
    if(!response.ok) {
      console.log('error: ', response.status, response.statusText);
      return;
    }
    const data = await response.json();
    setTodos(data.todos);
    return data;
  }

  useEffect(()=>{
    createUser()
  },[])

  return (
    <div className="w-50 m-auto">
      <h1 className="text-center mt-5">To Do List!</h1>
      <div className="d-flex justify-content-center">
        <input
          type="text"
          className="me-2 rounded-3"
          value={inputValue}
		  //todos.
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={handleInputChange}
        />
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => addTodo()}
        >
          Add Task
        </button>
      </div>
      <div className="">
        {todos.map((todo, index) => (
          <Todo
            todoValue={todo.label}
            setTodos={setTodos}
            id={todo.id}
            key={todo.id}
            todos={todos}
			      isPinned={todo.is_done}
            getToDos={getToDos}
          />
        ))}
      </div>
      <div
        className={`row py-2 rounded-3 ${todos.length < 1 ? "bg-success-subtle" : "bg-primary-subtle"}`}
      >
        <p className="text-end mb-0">
          {todos.length === 1
            ? `${todos.length} item left!`
            : `${todos.length} items left!`}
        </p>
      </div>
      <div className="mt-5 text-center">
        <p>
          Made by <strong className="text-danger">love</strong> by JBeanCode
        </p>
      </div>
    </div>
  );
};

export default Home;
