import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Todos() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["todos"],
        queryFn: () => axios.get("https://jsonplaceholder.typicode.com/todos").then(r => r.data),
    });

    if (isLoading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка</p>;

    return (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <h2>Todos</h2>
            <ul>
                {data.slice(0, 15).map(todo => (
                    <li key={todo.id}>
                        <input type="checkbox" checked={todo.completed} readOnly /> {todo.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}
